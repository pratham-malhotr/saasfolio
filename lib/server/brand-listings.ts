import "server-only";
import { Resolver } from "node:dns/promises";
import { CATEGORIES } from "@/lib/catalog-categories";
import { BRAND_PRICING_MODELS, brandDraftFromSubmission } from "@/lib/brand-submission";
import type { BrandDirectoryEntry } from "@/lib/brand-directory";
import { byBrandName } from "@/lib/brand-directory-filter";
import { getPublishedTools } from "@/lib/published-catalog";
import { normalizePublicHttpsUrl } from "@/lib/public-url.mjs";
import { HttpError, email, text } from "@/lib/server/http";
import { pinnedPublicPage } from "@/lib/server/source-fetch.mjs";
import { serviceClient } from "@/lib/server/supabase";
import { brandHost, brandListingsEnabled, brandVerificationSecret, claimToken } from "@/lib/server/brand-verification";
export { brandHost, brandListingsEnabled, brandVerificationEnabled } from "@/lib/server/brand-verification";
import { brandApprovedEmail, brandDeclinedEmail, sendTransactionalEmail } from "@/lib/server/transactional-email";
import { HOUR, MAX_ATTEMPTS, RETRY_HOURS, checkBrandSite, checkSubmission, comparable } from "@/lib/server/brand-review-rules.mjs";

// Untyped jsonb from Supabase, as the claim code always received it; fields are validated where used.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Inquiry = { updated_at: string; status: string; payload: Record<string, any> | null };
type Database = ReturnType<typeof serviceClient>;

function claimFor(db: Database, secret: string | Buffer, receipt: string, address: string, inquiry: Inquiry | null) {
  const payload = inquiry?.payload;
  const website = normalizePublicHttpsUrl(payload?.websiteUrl);
  if (!inquiry || !payload || payload.submissionType !== "brand" || payload.redacted || !website) return null;
  return { db, inquiry, payload, receipt, address, website, ...claimToken(secret, receipt, address, website) };
}

export async function brandClaim(data: Record<string, unknown>) {
  const secret = brandVerificationSecret();
  if (!brandListingsEnabled() || !secret) throw new HttpError(503, "Online brand verification is temporarily unavailable.");
  const receipt = text(data, "receipt", 36, 36).toLowerCase();
  const address = email(data);
  if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(receipt)) throw new HttpError(400, "Enter the submission reference from your receipt.");
  const db = serviceClient();
  const { data: inquiry, error } = await db.from("inquiries").select("updated_at,status,payload")
    .eq("id", receipt).eq("kind", "submission").eq("email", address).maybeSingle();
  if (error) throw new HttpError(503, "Brand verification is temporarily unavailable.");
  const claim = claimFor(db, secret, receipt, address, inquiry);
  if (!claim) throw new HttpError(404, "No eligible submission matches that reference and email.");
  return claim;
}

type Claim = Awaited<ReturnType<typeof brandClaim>>;

export async function ownsBrandDomain(claim: Claim) {
  const resolver = new Resolver({ timeout: 2500, tries: 1 });
  try {
    const records = await resolver.resolveTxt(`${claim.dnsName}.`);
    return records.some(parts => parts.join("") === claim.dnsValue);
  } catch { return false; }
}

export async function getClaimListing(claim: Claim) {
  const { data, error } = await claim.db.from("brand_listings").select("id,name,hidden_at")
    .eq("inquiry_id", claim.receipt).maybeSingle();
  if (error) throw new HttpError(503, "The listing could not be checked. Please try again.");
  return data?.hidden_at ? null : data;
}

// /brands is rendered per request (its filters are URL parameters), so keep the
// approved-brand list for a few minutes instead of querying Supabase on every
// visit. A failed refresh keeps serving the last good list.
const APPROVED_BRANDS_TTL = 5 * 60_000;
export const NEWEST_BRANDS = 6;
// Untyped RPC rows, validated field by field below.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let approvedBrands: { at: number; rows: any[] } | undefined;

/** Stored in the inquiry payload. An owner can read or overrule it in Supabase. */
type BrandReview = { decision: "checking" | "declined"; attempts: number; reason: string; checkedAt: string; nextCheckAt?: string; domainProven?: boolean };
export type BrandOutcome = { result: "approved"; path?: string } | { result: "declined" | "retry"; reason: string } | { result: "conflict" };

const storedReview = (inquiry: Inquiry) => inquiry.payload?.review as BrandReview | undefined;
export const declineReason = (claim: Claim) => claim.inquiry.status !== "rejected" ? undefined
  : storedReview(claim.inquiry)?.reason || "This submission was closed by SaaSFolio.";

/** Compare-and-set on updated_at, so two processes cannot both record a decision. */
async function saveReview(claim: Claim, review: BrandReview, status: string) {
  // The table has no updated_at trigger, so set it here and always move it forward.
  const updated_at = new Date(Math.max(Date.now(), (Date.parse(claim.inquiry.updated_at) || 0) + 1)).toISOString();
  const { data, error } = await claim.db.from("inquiries").update({ status, updated_at, payload: { ...claim.payload, review } })
    .eq("id", claim.receipt).eq("updated_at", claim.inquiry.updated_at).eq("status", claim.inquiry.status).select("id");
  if (error) throw new HttpError(503, "The review could not be saved.");
  return Array.isArray(data) && data.length === 1;
}

async function listedElsewhere(db: Database, column: "host" | "slug", value: string) {
  const { data, error } = await db.from("brand_listings").select("id").eq(column, value).maybeSingle();
  if (error) throw new HttpError(503, "Existing listings could not be read.");
  return Boolean(data);
}

/** Checks a claim and lists it when it passes. Records nothing when it does not. */
async function decide(claim: Claim, domainProven: boolean): Promise<BrandOutcome> {
  const { payload, host, website, inquiry } = claim;
  if (!["pending", "reviewing"].includes(inquiry.status)) return { result: "conflict" };
  const name = String(payload.toolName), tagline = String(payload.tagline);
  const source = normalizePublicHttpsUrl(payload.pricingUrl);
  if (!source || !CATEGORIES.some(category => category.slug === payload.categorySlug)) return { result: "declined", reason: "The submission is missing a public pricing or documentation page or a listed category." };
  const fixed = checkSubmission({ name, tagline, website, source, features: Array.isArray(payload.keyFeatures) ? payload.keyFeatures.map(String) : [] });
  if (fixed) return { result: "declined", reason: fixed.reason };

  const catalog = getPublishedTools();
  const official = catalog.filter(tool => normalizePublicHttpsUrl(tool.website) && brandHost(tool.website) === host);
  const matched = official.find(tool => comparable(tool.name) === comparable(name));
  const duplicate = { result: "declined" as const, reason: "This website already has a listing on SaaSFolio. If it is your brand and the details are wrong, use our contact page and we will correct them." };
  if (!matched && official.length || await listedElsewhere(claim.db, "host", host)) return duplicate;
  // A different product may already use the name, so fall back to one with the domain.
  const { slug } = brandDraftFromSubmission(payload), fallback = host.replace(/[^a-z0-9]+/g, "-");
  const taken = !matched && (!slug || catalog.some(tool => tool.slug === slug) || await listedElsewhere(claim.db, "slug", slug));

  const site = await checkBrandSite({ name, tagline, website, source, domainProven }, { getPage: pinnedPublicPage });
  if (site.outcome !== "pass") return { result: site.outcome === "decline" ? "declined" : "retry", reason: "reason" in site ? site.reason : "" };

  const { data, error } = await claim.db.rpc("approve_brand_listing", {
    receipt: claim.receipt, reviewed_at: inquiry.updated_at, listing_host: host, listing_slug: matched?.slug || (taken ? fallback : slug),
    reviewed_catalog_slug: matched?.slug || null, method: "automatic",
  });
  if (error) throw new HttpError(503, "Approval could not be confirmed. Please try again.");
  if (typeof data !== "string") return { result: "conflict" };
  // A matched catalog brand already has a page; /brands/<slug> redirects to it.
  return { result: "approved", path: `/brands/${matched?.slug || (taken ? fallback : slug)}` };
}

/**
 * Decides a submission and emails the submitter. A site that cannot be
 * confirmed is read again after 6, 24 and 72 hours before it is declined, so a
 * short outage never costs a genuine brand its listing. A visitor's own check
 * does not use up one of those attempts.
 */
export async function reviewClaim(claim: Claim, { domainProven = false, scheduled = false } = {}): Promise<BrandOutcome> {
  const outcome = await decide(claim, domainProven);
  const mail = { to: claim.address, brand: String(claim.payload.toolName), receipt: claim.receipt };
  if (outcome.result === "approved") {
    // The next /brands render in this process should include the brand right away.
    approvedBrands = undefined;
    await sendTransactionalEmail(brandApprovedEmail({ ...mail, path: outcome.path }));
    return outcome;
  }
  if (outcome.result === "conflict" || outcome.result === "retry" && !scheduled) return outcome;
  const attempts = (storedReview(claim.inquiry)?.attempts || 0) + 1;
  const declined = outcome.result === "declined" || attempts >= MAX_ATTEMPTS;
  const review: BrandReview = { decision: declined ? "declined" : "checking", attempts, reason: outcome.reason, checkedAt: new Date().toISOString(), domainProven,
    ...declined ? {} : { nextCheckAt: new Date(Date.now() + RETRY_HOURS[attempts - 1] * HOUR).toISOString() } };
  if (!await saveReview(claim, review, declined ? "rejected" : "reviewing")) return { result: "conflict" };
  if (declined) await sendTransactionalEmail(brandDeclinedEmail({ ...mail, reason: outcome.reason }));
  return { result: declined ? "declined" : "retry", reason: outcome.reason };
}

export function brandReviewsEnabled() {
  return process.env.BRAND_AUTO_REVIEW !== "false" && brandListingsEnabled() && Boolean(brandVerificationSecret());
}

/** Undefined when the row is not due yet and its domain has not been newly proven. */
async function reviewRow(claim: Claim) {
  if (await getClaimListing(claim)) return undefined;
  const previous = storedReview(claim.inquiry), waiting = Date.parse(previous?.nextCheckAt || "") > Date.now();
  if (waiting && previous?.domainProven) return undefined;
  const domainProven = await ownsBrandDomain(claim);
  return waiting && !domainProven ? undefined : reviewClaim(claim, { domainProven, scheduled: true });
}

/** First check, run after the response to a new submission. The hourly run covers any failure. */
export async function reviewNewBrand(receipt: string, address: string) {
  if (!brandReviewsEnabled()) return;
  try { await reviewRow(await brandClaim({ receipt, email: address })); }
  catch { console.warn("[brand-review] first check failed; the hourly run will retry"); }
}

export type BrandReviewSummary = { checked: number; approved: number; declined: number; retry: number; unavailable: number };
const RUN_BUDGET_MS = 40 * 60_000;

/** Hourly run. Every open submission ends as approved or declined within about four days. */
export async function reviewPendingBrandSubmissions({ limit = 200 } = {}): Promise<BrandReviewSummary> {
  const summary: BrandReviewSummary = { checked: 0, approved: 0, declined: 0, retry: 0, unavailable: 0 };
  const secret = brandVerificationSecret();
  if (!brandReviewsEnabled() || !secret) return summary;
  const db = serviceClient(), started = Date.now();
  const open = () => db.from("inquiries").select("id,email,updated_at,status,payload")
    .eq("kind", "submission").in("status", ["pending", "reviewing"]).contains("payload", { submissionType: "brand" });
  // Due rows have their own query, so rows waiting for a retry cannot crowd them
  // out. Waiting rows follow, because a new DNS record brings their check forward.
  const [due, waiting] = await Promise.all([
    open().or(`payload->review->>nextCheckAt.is.null,payload->review->>nextCheckAt.lte.${new Date(started).toISOString()}`).order("created_at", { ascending: true }).limit(limit),
    open().order("updated_at", { ascending: false }).limit(limit),
  ]);
  if (due.error || waiting.error || !Array.isArray(due.data) || !Array.isArray(waiting.data)) return { ...summary, unavailable: 1 };
  const rows = [...new Map([...waiting.data, ...due.data].map(row => [row.id, row])).values()];
  const first = new Set(due.data.map(row => row.id));
  rows.sort((left, right) => Number(first.has(right.id)) - Number(first.has(left.id)));
  for (const row of rows) {
    if (Date.now() - started > RUN_BUDGET_MS) break;
    const claim = claimFor(db, secret, String(row.id).toLowerCase(), String(row.email), row);
    if (!claim) continue;
    try {
      const outcome = await reviewRow(claim);
      if (!outcome) continue;
      summary.checked += 1;
      if (outcome.result !== "conflict") summary[outcome.result] += 1;
    } catch { summary.unavailable += 1; }
  }
  return summary;
}

async function approvedBrandRows() {
  if (approvedBrands && Date.now() - approvedBrands.at < APPROVED_BRANDS_TTL) return approvedBrands.rows;
  const db = serviceClient();
  const [{ data, error }, added] = await Promise.all([
    db.rpc("list_brand_directory").abortSignal(AbortSignal.timeout(2500)),
    db.from("brand_listings").select("slug,approved_at").order("approved_at", { ascending: false }).limit(NEWEST_BRANDS * 2).abortSignal(AbortSignal.timeout(2500)),
  ]);
  if (error || !Array.isArray(data)) return approvedBrands?.rows ?? null;
  // The dates only feed "Recently added", so the directory works without them.
  const dates = new Map((added.data || []).map(row => [row.slug, String(row.approved_at)]));
  const rows = data.map(row => ({ ...row, added_at: dates.get(row.slug) }));
  approvedBrands = { at: Date.now(), rows };
  return rows;
}

export async function includeApprovedBrands(catalog: BrandDirectoryEntry[]) {
  if (!brandListingsEnabled()) return catalog;
  const data = await approvedBrandRows();
  if (!data) return catalog;
  const brands = new Map(catalog.map(brand => [brand.slug, brand]));
  const hosts = new Set(catalog.flatMap(brand => normalizePublicHttpsUrl(brand.website) ? [brandHost(brand.website)] : []));
  for (const entry of data) {
    const website = normalizePublicHttpsUrl(entry.website);
    if (!website || brandHost(website) !== entry.host) continue;
    const reviewed = brands.get(entry.catalog_slug || entry.slug);
    if (reviewed && normalizePublicHttpsUrl(reviewed.website) && brandHost(reviewed.website) === entry.host) {
      if (entry.sponsored) brands.set(reviewed.slug, { ...reviewed, sponsored: true });
      continue;
    }
    const category = CATEGORIES.find(item => item.slug === entry.category_slug);
    const pricingModel = BRAND_PRICING_MODELS.find(item => item === entry.pricing_model);
    if (!category || !pricingModel || hosts.has(entry.host) || brands.has(entry.slug)) continue;
    const initial = entry.name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase();
    brands.set(entry.slug, { slug: entry.slug, name: entry.name, website, category: category.name, categorySlug: category.slug,
      description: entry.description, pricingModel, letter: /^[A-Z]$/.test(initial) ? initial : "#", codeCount: 0,
      hasFreeOption: false, hasOffer: false, hasGuide: false, listed: false, submitted: true, sponsored: entry.sponsored === true, addedAt: entry.added_at });
  }
  return [...brands.values()].sort((left, right) => byBrandName.compare(left.name, right.name));
}
