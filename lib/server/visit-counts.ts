import "server-only";
import { publicAnalyticsPath } from "@/lib/analytics-policy.mjs";
import { getToolBySlug } from "@/lib/data/tools-data";
import { getArticleBySlug } from "@/lib/data/articles-data";
import { formsConfigured, serviceClient } from "@/lib/server/supabase";

// Daily totals only: no cookie, address, browser detail or visitor identifier is read into them.
export type VisitEvent = "page_view" | "code_copy" | "offer_click";
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|node|axios|fetch/i;
const pending = new Map<string, number>();
let timer: NodeJS.Timeout | undefined;

/** Unknown addresses are grouped, so made-up paths cannot fill the table. */
function knownPath(value: unknown) {
  const path = publicAnalyticsPath(value);
  const detail = path?.match(/^\/(tools|discounts|articles|deals)\/(?:category\/)?([a-z0-9-]+)$/);
  if (!detail || path!.startsWith("/deals/")) return detail ? "/deals/*" : path;
  return (detail[1] === "articles" ? getArticleBySlug(detail[2]) : getToolBySlug(detail[2])) ? path : undefined;
}

export function countVisit(event: VisitEvent, subject: unknown, userAgent: string | null) {
  if (!userAgent || BOT.test(userAgent) || !formsConfigured()) return;
  const name = event === "page_view" ? knownPath(subject) : typeof subject === "string" ? getToolBySlug(subject)?.slug : undefined;
  if (!name) return;
  const key = `${event} ${name}`;
  if (!pending.has(key) && pending.size >= 3000) return;
  pending.set(key, (pending.get(key) || 0) + 1);
  timer ??= setTimeout(() => { timer = undefined; void save(); }, 60_000);
  timer.unref?.();
}

async function save() {
  const batch = [...pending].map(([key, total]) => ({ event: key.slice(0, key.indexOf(" ")), subject: key.slice(key.indexOf(" ") + 1), total }));
  pending.clear();
  // Totals are a guide, not accounting: a failed write loses at most one minute.
  try { await serviceClient().rpc("add_visit_counts", { batch }); } catch { /* next minute starts again */ }
}
