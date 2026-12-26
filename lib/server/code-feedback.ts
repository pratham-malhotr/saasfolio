import "server-only";
import { createHash } from "node:crypto";
import type { CodeReports } from "@/components/deals/CodeFeedback";
import { getToolBySlug } from "@/lib/data/tools-data";
import { sameCode } from "@/lib/server/code-review.mjs";
import { listedCodes } from "@/lib/server/code-submission";
import { getCommunityCodes } from "@/lib/server/community-codes";
import { HttpError } from "@/lib/server/http";
import { isSupabaseConfigured, serviceClient } from "@/lib/server/supabase";

/** Vote totals for one brand, keyed by lower-case code. Read them with codeReports. */
export type CodeFeedbackCounts = Record<string, CodeReports>;

const TYPE = "code-feedback";
/** The column is required. This is not an address, and no account can have it. */
const PLACEHOLDER_EMAIL = "code-feedback@invalid";
/** Sorts vote totals after every real inquiry in the owner's inbox. */
const INBOX_LAST = "2000-01-01T00:00:00.000Z";
const DAY_MS = 86_400_000, WINDOW_DAYS = 30;
const FRESH_MS = 5 * 60_000, FAILURE_MS = 60_000, TIMEOUT_MS = 2500, WRITE_TIMEOUT_MS = 5000;
const PAGE = 1000, WRITE_ATTEMPTS = 6;

type Brands = Map<string, CodeFeedbackCounts>;
type Cache = { at: number; ttl: number; brands: Brands; pending?: Promise<Brands> };
// Pages and route handlers are bundled separately; share one copy.
const key = Symbol.for("saasfolio.codeFeedback");
const scope = globalThis as typeof globalThis & { [key]?: Cache };

const utcDay = (time: number) => new Date(time).toISOString().slice(0, 10);
const count = (value: unknown) => Number.isSafeInteger(value) && Number(value) > 0 ? Number(value) : 0;
const unavailable = () => new HttpError(503, "Your report could not be saved right now. Please try again later.");

export function isCodeFeedbackRow(row: { payload?: unknown }) {
  return (row.payload as { submissionType?: unknown } | null | undefined)?.submissionType === TYPE;
}

/** The brand and code as SaaSFolio currently lists them, or undefined. */
export async function listedCode(toolSlug: string, code: string): Promise<{ toolSlug: string; code: string } | undefined> {
  const slug = getToolBySlug(toolSlug)?.slug;
  if (!slug) return undefined;
  const listed = listedCodes(slug).find(item => sameCode(item, code)) || (await getCommunityCodes(slug)).find(item => sameCode(item.code, code))?.code;
  return listed ? { toolSlug: slug, code: listed } : undefined;
}

/** One fixed row per brand, code and day, so simultaneous first votes collide instead of duplicating. */
function rowId(toolSlug: string, code: string, day: string) {
  const hex = createHash("sha256").update(JSON.stringify([TYPE, toolSlug, code.toLowerCase(), day])).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

/** Adds one vote to today's total. Pass only a pair returned by listedCode. */
export async function recordCodeFeedback(toolSlug: string, code: string, worked: boolean) {
  const db = serviceClient(), day = utcDay(Date.now()), id = rowId(toolSlug, code, day);
  const signal = AbortSignal.timeout(WRITE_TIMEOUT_MS);
  for (let attempt = 0; attempt < WRITE_ATTEMPTS; attempt++) {
    if (attempt) await new Promise(resolve => setTimeout(resolve, Math.random() * 40 * attempt));
    const { data: row, error } = await db.from("inquiries").select("payload,updated_at").eq("id", id).abortSignal(signal).maybeSingle();
    if (error) throw unavailable();
    const totals = { worked: count(row?.payload?.worked) + Number(worked), failed: count(row?.payload?.failed) + Number(!worked) };
    const payload = { submissionType: TYPE, toolSlug, code, day, ...totals };
    if (!row) {
      const { error: insertError } = await db.from("inquiries").insert({ id, kind: "submission", email: PLACEHOLDER_EMAIL, status: "resolved", payload, created_at: INBOX_LAST, updated_at: new Date().toISOString() }).abortSignal(signal);
      if (!insertError) return;
      if (insertError.code !== "23505") throw unavailable();
      continue; // Another vote created the row first.
    }
    // The table has no updated_at trigger, so set it here and always move it forward.
    const updated_at = new Date(Math.max(Date.now(), (Date.parse(row.updated_at) || 0) + 1)).toISOString();
    const { data, error: updateError } = await db.from("inquiries").update({ payload, updated_at }).eq("id", id).eq("updated_at", row.updated_at).select("id").abortSignal(signal);
    if (updateError) throw unavailable();
    if (data?.length === 1) return;
  }
  throw unavailable();
}

async function loadFeedback(previous?: Cache): Promise<Brands> {
  let brands: Brands = previous?.brands || new Map(), ttl = FAILURE_MS;
  try {
    const now = Date.now(), today = utcDay(now), firstDay = utcDay(now - (WINDOW_DAYS - 1) * DAY_MS);
    // Rounded so that Next's fetch cache, which keys on the address, can never
    // serve an answer older than one window to a revalidating page.
    const since = new Date(Math.floor(now / FRESH_MS) * FRESH_MS - WINDOW_DAYS * DAY_MS).toISOString();
    const db = serviceClient(), signal = AbortSignal.timeout(TIMEOUT_MS), next: Brands = new Map();
    // Every page or nothing: a partial read would show totals that are too low.
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await db.from("inquiries").select("payload").eq("kind", "submission").eq("status", "resolved")
        .contains("payload", { submissionType: TYPE }).gte("updated_at", since).order("id", { ascending: true }).range(from, from + PAGE - 1).abortSignal(signal);
      if (error || !Array.isArray(data)) throw new Error("unavailable");
      for (const { payload } of data) {
        if (typeof payload?.toolSlug !== "string" || typeof payload.code !== "string" || typeof payload.day !== "string" || payload.day < firstDay || payload.day > today) continue;
        const codes = next.get(payload.toolSlug) || {}, name = payload.code.toLowerCase(), total = codeReports(codes, name);
        codes[name] = { worked: (total?.worked || 0) + count(payload.worked), failed: (total?.failed || 0) + count(payload.failed) };
        next.set(payload.toolSlug, codes);
      }
      if (data.length < PAGE) break;
    }
    brands = next; ttl = FRESH_MS;
  } catch { /* An outage keeps the last good totals, or none. */ }
  scope[key] = { at: Date.now(), ttl, brands };
  return brands;
}

/** Visitor reports of the last 30 days for one brand. Never throws; {} when storage is down. */
export async function getCodeFeedback(toolSlug: string): Promise<CodeFeedbackCounts> {
  try {
    const slug = getToolBySlug(toolSlug)?.slug;
    if (!slug || !isSupabaseConfigured()) return {};
    const cache = scope[key];
    let brands: Brands;
    if (cache?.pending) brands = await cache.pending;
    else if (cache && Date.now() - cache.at < cache.ttl) brands = cache.brands;
    else {
      const pending = loadFeedback(cache);
      scope[key] = { at: 0, ttl: 0, brands: cache?.brands || new Map(), pending };
      brands = await pending;
    }
    return brands.get(slug) || {};
  } catch { return {}; }
}

export function codeReports(feedback: CodeFeedbackCounts, code: string): CodeReports | undefined {
  const name = code.toLowerCase();
  return Object.hasOwn(feedback, name) ? feedback[name] : undefined;
}
