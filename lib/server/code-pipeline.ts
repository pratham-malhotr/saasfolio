import "server-only";
import { revalidatePath } from "next/cache";
import type { CodeReviewStatus } from "@/lib/community-codes";
import { hasBrandDiscountPage } from "@/lib/brand-discounts";
import { getAllTools } from "@/lib/data/tools-data";
import { DAY, MAX_ATTEMPTS, MAX_UNCONFIRMED, MAX_UNCONFIRMED_PER_PERSON, codeShaped, decideApproved, decidePending, definiteFailure, reviewSources, sameCode } from "@/lib/server/code-review.mjs";
import { codeBrand, isCodePartner, listedCodes, publicReview, type StoredReview } from "@/lib/server/code-submission";
import { clearCommunityCodes } from "@/lib/server/community-codes";
import { HttpError } from "@/lib/server/http";
import { notifyIndexNow } from "@/lib/server/indexnow";
import { pinnedPublicPage } from "@/lib/server/source-fetch.mjs";
import { isSupabaseConfigured, serviceClient } from "@/lib/server/supabase";
import { codeApprovedEmail, codeDeclinedEmail, codeReceivedEmail, codeWithdrawnEmail, sendTransactionalEmail } from "@/lib/server/transactional-email";

type Database = ReturnType<typeof serviceClient>;
type Row = { id: string; email: string; status: string; updated_at: string; payload: Record<string, unknown> | null };
type Outcome = "approved" | "declined" | "retry" | "refreshed" | "withdrawn" | "conflict" | "skipped";
export type CodeReviewSummary = { checked: number; unavailable: boolean } & Record<Outcome, number>;

const COLUMNS = "id,email,status,updated_at,payload";
// A claim holds the row this long, well past the 60-second review budget.
const CLAIM_MS = 10 * 60_000;
const RUN_BUDGET_MS = 40 * 60_000;
const MAX_BACKGROUND = 3;
/** Overall bound on undecided codes; each one is decided within about four days. */
const MAX_OPEN = 1000;
const OPEN = ["pending", "reviewing"];

export function codeReviewsEnabled() {
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return process.env.CODE_AUTO_REVIEW !== "false" && isSupabaseConfigured() && Boolean(service && !service.includes("your-service"));
}

/** Per-brand and per-address caps, in addition to the request limit. */
export async function assertCodeCapacity(db: Database, address: string, toolSlug: string) {
  const base = () => db.from("inquiries").select("id").eq("kind", "submission").eq("email", address);
  // The brand cap counts only codes that have had no check yet. Those clear within
  // the hour, so junk waiting for its retries cannot lock other visitors out.
  const [recent, waiting, brandWaiting, open] = await Promise.all([
    base().contains("payload", { submissionType: "code" }).gt("created_at", new Date(Date.now() - DAY).toISOString()).limit(10),
    base().contains("payload", { submissionType: "code", toolSlug }).in("status", OPEN).limit(3),
    db.from("inquiries").select("id").eq("kind", "submission").contains("payload", { submissionType: "code", toolSlug, review: { attempts: 0 } }).in("status", OPEN).limit(25),
    db.from("inquiries").select("id").eq("kind", "submission").contains("payload", { submissionType: "code" }).in("status", OPEN).limit(MAX_OPEN),
  ]);
  if (recent.error || waiting.error || brandWaiting.error || open.error) throw new HttpError(503, "Your submission could not be saved. Please try again or contact us by email.");
  if ((open.data?.length || 0) >= MAX_OPEN) throw new HttpError(429, "Many codes are being checked right now. Please try again tomorrow.");
  if ((recent.data?.length || 0) >= 10) throw new HttpError(429, "You have reached today's limit for code submissions. Please try again tomorrow.");
  if ((waiting.data?.length || 0) >= 3 || (brandWaiting.data?.length || 0) >= 25) throw new HttpError(429, "Several codes for this brand are still being checked. Please try again once they are decided.");
}

function storedReview(row: Row): StoredReview | undefined {
  const review = row.payload?.review as StoredReview | undefined;
  return row.payload && !row.payload.redacted && row.payload.submissionType === "code" && review && typeof review === "object" ? review : undefined;
}

/** Compare-and-set on updated_at. Returns the new version, or undefined if another writer won. */
async function saveReview(db: Database, row: Row, review: StoredReview, status: string): Promise<Row | undefined> {
  // The table has no updated_at trigger, so set it here and always move it forward.
  const updated_at = new Date(Math.max(Date.now(), (Date.parse(row.updated_at) || 0) + 1)).toISOString();
  const payload = { ...row.payload, review };
  const { data, error } = await db.from("inquiries").update({ status, payload, updated_at })
    .eq("id", row.id).eq("updated_at", row.updated_at).eq("status", row.status).select("updated_at");
  if (error) throw new HttpError(503, "The review could not be saved.");
  return Array.isArray(data) && data.length === 1 ? { ...row, status, payload, updated_at: String(data[0].updated_at) } : undefined;
}

async function listedForBrand(db: Database, row: Row, toolSlug: string, code: string) {
  const { data, error } = await db.from("inquiries").select("id,email,payload").eq("kind", "submission").eq("status", "resolved")
    .contains("payload", { submissionType: "code", toolSlug, review: { decision: "approved" } }).limit(200);
  if (error || !Array.isArray(data)) throw new HttpError(503, "Existing codes could not be read.");
  const others = data.filter(other => other.id !== row.id);
  const unconfirmed = others.filter(other => other.payload?.review?.evidence === "unconfirmed");
  return { duplicate: others.some(other => sameCode(other.payload?.code, code)), unconfirmed: unconfirmed.length, own: unconfirmed.filter(other => other.email === row.email).length };
}

/** A code an owner closed, or that a page called expired, needs page evidence to return. */
async function closedBefore(db: Database, row: Row, toolSlug: string, code: string) {
  const { data, error } = await db.from("inquiries").select("id,payload").eq("kind", "submission").eq("status", "rejected")
    .contains("payload", { submissionType: "code", toolSlug }).order("updated_at", { ascending: false }).limit(1000);
  if (error || !Array.isArray(data)) throw new HttpError(503, "Earlier codes could not be read.");
  // Older records may be out of view, so a full result counts as closed.
  return data.length === 1000 || data.some(other => other.id !== row.id && sameCode(other.payload?.code, code) &&
    (["approved", "checking"].includes(other.payload?.review?.decision) || other.payload?.review?.expiredSeen || other.payload?.review?.lastOutcome === "expired"));
}

function refreshPages(slug: string) {
  clearCommunityCodes();
  // Works after a request. The scheduler has no request store, so there the
  // page picks the change up at its own hourly revalidation.
  for (const path of [`/discounts/${slug}`, `/tools/${slug}`, "/coupon-codes"]) {
    try { revalidatePath(path); } catch { /* hourly revalidation applies */ }
  }
}

const asText = (value: unknown) => typeof value === "string" ? value : "";
const hostKey = (website: string) => new URL(website).hostname.replace(/^www\./, "");

let turn: Promise<unknown> = Promise.resolve();
function inTurn<T>(task: () => Promise<T>): Promise<T> {
  const next = turn.then(task, task);
  turn = next.catch(() => undefined);
  return next;
}

/** Search engines hear about confirmed codes only, on pages they may index. */
async function announce(slug: string, evidence?: string) {
  if (evidence && evidence !== "unconfirmed" && hasBrandDiscountPage(slug)) await notifyIndexNow([`/discounts/${slug}`, "/coupon-codes"]);
}

async function reviewRow(db: Database, row: Row): Promise<Outcome> {
  const review = storedReview(row), payload = row.payload;
  if (!review || !payload) return "skipped";
  const live = review.decision === "approved" && row.status === "resolved";
  if (!live && !(review.decision === "checking" && OPEN.includes(row.status))) return "skipped";
  if (Date.parse(review.nextCheckAt || "") > Date.now()) return "skipped";
  const slug = asText(payload.toolSlug), code = asText(payload.code), brand = codeBrand(slug);
  const name = brand?.name || asText(payload.toolName) || "this brand";
  const page = brand?.slug || slug, mail = { to: row.email, receipt: row.id, brand: name, code };

  const finish = async (from: Row, next: StoredReview): Promise<Outcome> => {
    const status = next.decision === "approved" ? "resolved" : next.decision === "checking" ? "reviewing" : "rejected";
    if (!await saveReview(db, from, next, status)) return "conflict";
    if (next.decision === "approved" && !live) { refreshPages(page); await announce(page, next.evidence); await sendTransactionalEmail(codeApprovedEmail({ ...mail, path: hasBrandDiscountPage(page) ? `/discounts/${page}` : `/tools/${page}`, evidenceHost: next.evidenceHost || "" })); return "approved"; }
    if (next.decision === "declined") { await sendTransactionalEmail(codeDeclinedEmail({ ...mail, reason: next.reason })); return "declined"; }
    if (next.decision === "withdrawn") { refreshPages(page); await announce(page, review.evidence); await sendTransactionalEmail(codeWithdrawnEmail({ ...mail, reason: next.reason })); return "withdrawn"; }
    return live ? "refreshed" : "retry";
  };
  const stop = (reason: string) => finish(row, { ...review, decision: live ? "withdrawn" : "declined", reason, decidedAt: new Date().toISOString(), nextCheckAt: undefined });

  if (!brand) return stop("This brand is no longer available in the SaaSFolio directory.");
  const submittedExpiry = asText(payload.expirationDate);
  const failure = definiteFailure({
    code, brand: name, listedCodes: listedCodes(brand.slug),
    expirationDate: live ? asText(review.expirationDate) || submittedExpiry : submittedExpiry,
    text: `${asText(payload.discountDescription)}\n${asText(payload.terms)}`.split(name).join(" "),
  });
  if (failure) return stop(failure);
  if (!live && (await listedForBrand(db, row, brand.slug, code)).duplicate) return stop(`This code is already listed for ${name}.`);
  // Reached only if earlier claims were interrupted before they could decide.
  if (!live && review.attempts >= MAX_ATTEMPTS) return stop(`We could not complete the checks for this ${name} code, so it could not be verified.`);

  // Claim first: a second process, or a crash, cannot repeat the check until the
  // claim lapses, and every claim counts so an interrupted review still ends.
  const claimed: StoredReview = { ...review, attempts: live ? review.attempts : (review.attempts || 0) + 1, nextCheckAt: new Date(Date.now() + CLAIM_MS).toISOString() };
  const held = await saveReview(db, row, claimed, live ? "resolved" : "reviewing");
  if (!held) return "conflict";

  const result = await reviewSources({
    code, brand: name, website: brand.website, pricingUrl: brand.pricingUrl, sourceUrl: asText(payload.sourceUrl) || undefined,
    previousUrl: live ? review.evidenceUrl : undefined,
    sharedHost: getAllTools().some(tool => tool.slug !== brand.slug && URL.canParse(tool.website) && hostKey(tool.website) === hostKey(brand.website)),
  }, { getPage: pinnedPublicPage });
  const context = { brand: name, terms: asText(payload.terms), expirationDate: submittedExpiry };
  const decide = (listUnconfirmed: boolean) => finish(held, (live ? decideApproved : decidePending)(claimed, result, { ...context, listUnconfirmed }) as StoredReview);
  if (live || result.outcome === "found" || !codeShaped(code) || !isCodePartner(brand.slug)) return decide(false);
  // One at a time, with a fresh count, so simultaneous checks cannot pass the caps together.
  return inTurn(async () => {
    const current = await listedForBrand(db, held, brand.slug, code);
    return decide(!current.duplicate && current.unconfirmed < MAX_UNCONFIRMED && current.own < MAX_UNCONFIRMED_PER_PERSON && !await closedBefore(db, held, brand.slug, code));
  });
}

let background = 0;
/**
 * First check of a new submission, run after the response has been sent. If
 * the process is busy or stops, the hourly run picks the row up instead.
 */
export async function reviewNewCode(id: string) {
  if (!codeReviewsEnabled()) return;
  const db = serviceClient();
  let outcome: Outcome | undefined;
  if (background < MAX_BACKGROUND) {
    background += 1;
    try {
      const { data } = await db.from("inquiries").select(COLUMNS).eq("id", id).eq("kind", "submission").maybeSingle();
      if (data) outcome = await reviewRow(db, data as Row);
    } catch { console.warn("[code-review] first check failed; the hourly run will retry"); }
    finally { background -= 1; }
  }
  // A code decided within seconds already produced its decision email.
  if (outcome === "approved" || outcome === "declined") return;
  try {
    const { data } = await db.from("inquiries").select(COLUMNS).eq("id", id).eq("kind", "submission").maybeSingle();
    const row = data as Row | null, review = row && storedReview(row);
    if (row && review?.decision === "checking") await sendTransactionalEmail(codeReceivedEmail({ to: row.email, receipt: row.id, brand: asText(row.payload?.toolName), code: asText(row.payload?.code) }));
  } catch { /* email is optional */ }
}

/** Hourly run: undecided codes that are due, then the daily check of published codes. */
export async function reviewDueCodes({ limit = 25 } = {}): Promise<CodeReviewSummary> {
  const summary: CodeReviewSummary = { checked: 0, unavailable: false, approved: 0, declined: 0, retry: 0, refreshed: 0, withdrawn: 0, conflict: 0, skipped: 0 };
  if (!codeReviewsEnabled()) return summary;
  const started = Date.now(), due = new Date(started).toISOString(), db = serviceClient();
  const queue = (statuses: string[], review: Record<string, unknown>) => db.from("inquiries").select(COLUMNS)
    .eq("kind", "submission").in("status", statuses).contains("payload", { submissionType: "code", review })
    .lte("payload->review->>nextCheckAt", due).order("payload->review->>nextCheckAt", { ascending: true }).limit(limit);
  // First checks have their own share of the run, so a backlog of retries cannot
  // delay them. A row handled in one pass is no longer due in the next.
  const passes: [string[], Record<string, unknown>][] = [[OPEN, { decision: "checking", attempts: 0 }], [["resolved"], { decision: "approved" }], [OPEN, { decision: "checking" }]];
  for (const [statuses, review] of passes) {
    const { data, error } = await queue(statuses, review);
    if (error || !Array.isArray(data)) { summary.unavailable = true; continue; }
    for (const row of data as Row[]) {
      if (Date.now() - started > RUN_BUDGET_MS) return summary;
      summary.checked += 1;
      try { summary[await reviewRow(db, row)] += 1; }
      catch { summary.unavailable = true; }
    }
  }
  return summary;
}

/** Status for a receipt and its email. Undefined for every kind of mismatch. */
export async function getCodeReviewStatus(receipt: string, address: string): Promise<CodeReviewStatus | undefined> {
  const { data, error } = await serviceClient().from("inquiries").select(COLUMNS)
    .eq("id", receipt).eq("kind", "submission").eq("email", address).maybeSingle();
  if (error) throw new HttpError(503, "The status is temporarily unavailable. Please try again shortly.");
  const row = data as Row | null, review = row ? storedReview(row) : undefined;
  if (!row || !review) return undefined;
  // An owner can close a submission from the inbox; that overrides the automation.
  if (row.status === "rejected" && ["checking", "approved"].includes(review.decision)) return { decision: review.decision === "approved" ? "withdrawn" : "declined", reason: "This submission was closed by SaaSFolio." };
  return publicReview(review);
}
