import "server-only";
import type { CodeEvidence, CommunityCode } from "@/lib/community-codes";
import { getToolBySlug } from "@/lib/data/tools-data";
import { MAX_AGE_MS, confirmedTerms, pastDate, sameCode, validCodeFormat, validDate } from "@/lib/server/code-review.mjs";
import { listedCodes } from "@/lib/server/code-submission";
import { isSupabaseConfigured, serviceClient } from "@/lib/server/supabase";

const FRESH_MS = 5 * 60_000;
const FAILURE_MS = 60_000;
const TIMEOUT_MS = 2500;
type Cache = { at: number; ttl: number; codes: CommunityCode[]; pending?: Promise<CommunityCode[]> };
// Pages, route handlers and the scheduler are bundled separately; share one copy.
const key = Symbol.for("saasfolio.communityCodes");
const scope = globalThis as typeof globalThis & { [key]?: Cache };

export function clearCommunityCodes() { delete scope[key]; }

const isoTime = (value: unknown) => typeof value === "string" && Number.isFinite(Date.parse(value)) ? new Date(value).toISOString() : undefined;

/** Rebuild one public record field by field. Returns undefined for anything unexpected. */
export function publicCode(row: unknown, now = Date.now()): CommunityCode | undefined {
  const { id, payload } = (row || {}) as { id?: unknown; payload?: Record<string, unknown> };
  const review = payload?.review as Record<string, unknown> | undefined;
  if (typeof id !== "string" || !payload || payload.redacted || payload.submissionType !== "code" || review?.decision !== "approved") return undefined;
  const tool = typeof payload.toolSlug === "string" ? getToolBySlug(payload.toolSlug) : undefined;
  const evidence = (["provider-page", "publisher-page", "unconfirmed"] as CodeEvidence[]).find(item => item === review.evidence);
  const approvedAt = isoTime(review.approvedAt), lastCheckedAt = isoTime(review.lastCheckedAt);
  const evidenceHost = typeof review.evidenceHost === "string" && /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(review.evidenceHost) ? review.evidenceHost : evidence === "unconfirmed" ? "" : undefined;
  if (!tool || tool.providerStatus === "unavailable" || !validCodeFormat(payload.code) || !evidence || evidenceHost === undefined || !approvedAt || !lastCheckedAt) return undefined;
  const checked = Date.parse(lastCheckedAt);
  if (checked > now + 60_000 || now - checked > MAX_AGE_MS) return undefined;
  const expirationDate = review.expirationDate || "";
  if (expirationDate && !validDate(expirationDate) || pastDate(expirationDate as string, now)) return undefined;
  // A visitor's claimed figure is never shown, so an unconfirmed code has none.
  const percentage = evidence !== "unconfirmed" && Number.isInteger(review.discountPercentage) ? Number(review.discountPercentage) : 0;
  const discountPercentage = percentage > 0 && percentage <= 100 ? percentage : 0;
  const terms = evidence !== "unconfirmed" && typeof review.terms === "string" ? confirmedTerms(review.terms, review.terms) : "";
  return {
    id, toolSlug: tool.slug, code: String(payload.code),
    // Built from what the source page states, never from the submitter's description.
    summary: discountPercentage ? `${discountPercentage}% off ${tool.name}` : evidence === "unconfirmed" ? `${tool.name} code from a visitor` : `${tool.name} discount code`,
    discountPercentage, terms, expirationDate: expirationDate as string, evidence, evidenceHost, approvedAt, lastCheckedAt,
  };
}

async function loadCodes(previous?: Cache): Promise<CommunityCode[]> {
  const now = Date.now();
  let codes = previous?.codes || [], ttl = FAILURE_MS;
  try {
    // Rounded so that Next's fetch cache, which keys on the address, can never
    // serve an answer older than one window to a revalidating page.
    const oldest = new Date(Math.floor(now / FRESH_MS) * FRESH_MS - MAX_AGE_MS).toISOString();
    const { data, error } = await serviceClient().from("inquiries").select("id,payload")
      .eq("kind", "submission").eq("status", "resolved").contains("payload", { submissionType: "code", review: { decision: "approved" } })
      .gte("payload->review->>lastCheckedAt", oldest).order("created_at", { ascending: true }).limit(1000)
      .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
    if (!error && Array.isArray(data)) {
      codes = data.flatMap(row => publicCode(row, now) || []);
      ttl = FRESH_MS;
    }
  } catch { /* An outage keeps the last good list, or none. */ }
  scope[key] = { at: Date.now(), ttl, codes };
  return codes;
}

/** Confirmed visitor codes of every brand, newest first, for the coupon-code page. Never throws. */
export async function getConfirmedCommunityCodes(): Promise<CommunityCode[]> {
  await getCommunityCodes("hostinger"); // fills the shared cache
  const brands = [...new Set((scope[key]?.codes || []).filter(item => item.evidence !== "unconfirmed").map(item => item.toolSlug))];
  const lists = await Promise.all(brands.map(getCommunityCodes));
  return lists.flat().filter(item => item.evidence !== "unconfirmed").sort((left, right) => right.approvedAt.localeCompare(left.approvedAt)).slice(0, 60);
}

/** Listed visitor codes for one brand, confirmed ones first. Never throws. */
export async function getCommunityCodes(toolSlug: string): Promise<CommunityCode[]> {
  try {
    const slug = getToolBySlug(toolSlug)?.slug;
    if (!slug || !isSupabaseConfigured()) return [];
    const cache = scope[key];
    let codes: CommunityCode[];
    if (cache?.pending) codes = await cache.pending;
    else if (cache && Date.now() - cache.at < cache.ttl) codes = cache.codes;
    else {
      const pending = loadCodes(cache);
      scope[key] = { at: 0, ttl: 0, codes: cache?.codes || [], pending };
      codes = await pending;
    }
    const now = Date.now(), listed = codes.some(item => item.toolSlug === slug) ? listedCodes(slug) : [];
    return codes.filter((item, index) => item.toolSlug === slug && !pastDate(item.expirationDate, now) && now - Date.parse(item.lastCheckedAt) <= MAX_AGE_MS &&
      !listed.some(code => sameCode(code, item.code)) &&
      codes.findIndex(other => other.toolSlug === slug && sameCode(other.code, item.code)) === index)
      .sort((left, right) => Number(left.evidence === "unconfirmed") - Number(right.evidence === "unconfirmed"));
  } catch { return []; }
}
