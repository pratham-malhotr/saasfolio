import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { getToolBySlug } from "@/lib/data/tools-data";
import { getAffiliateProgram } from "@/lib/data/affiliate-links";
import { getPublishedOffers } from "@/lib/published-catalog";
import { HttpError } from "@/lib/server/http";
import { serviceClient } from "@/lib/server/supabase";
import { codeAlertConfirmEmail, codeAlertEmail, sendTransactionalEmail, transactionalEmailConfigured } from "@/lib/server/transactional-email";

// A visitor asks for one email when a brand without a code gets one. The address is
// confirmed first, used once, and deleted right after that email is sent.

const DAY = 86_400_000, UNCONFIRMED_DAYS = 7, MAX_OPEN_PER_ADDRESS = 20;
const unavailable = () => new HttpError(503, "Email alerts are temporarily unavailable. Please try again later.");

export function alertToken(id: string) {
  const secret = process.env.RATE_LIMIT_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) throw unavailable();
  return createHmac("sha256", secret).update(`code-alert:${id}`).digest("hex");
}
function validToken(id: string, token: string) {
  const expected = Buffer.from(alertToken(id)), given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** The strongest current code for a brand, or undefined while there is none. */
function currentCode(slug: string) {
  const offer = getPublishedOffers().filter(deal => deal.toolSlug === slug && deal.code)
    .sort((a, b) => Number(Boolean(b.cartTest)) - Number(Boolean(a.cartTest)) || b.discountPercentage - a.discountPercentage)[0];
  return offer?.code || getAffiliateProgram(slug)?.code;
}

export async function requestCodeAlert(address: string, slug: string) {
  const tool = getToolBySlug(slug);
  if (!tool || tool.providerStatus === "unavailable") throw new HttpError(400, "Choose a brand from our catalog.");
  if (currentCode(tool.slug)) throw new HttpError(409, `${tool.name} already has a code on its page. Reload to see it.`);
  if (!transactionalEmailConfigured()) throw unavailable();
  const db = serviceClient();
  const { count, error: countError } = await db.from("code_alerts").select("id", { count: "exact", head: true }).eq("email", address);
  if (countError) throw unavailable();
  if ((count || 0) >= MAX_OPEN_PER_ADDRESS) throw new HttpError(429, "This address already has many open alerts.");
  const { data, error } = await db.from("code_alerts").insert({ email: address, tool_slug: tool.slug }).select("id").single();
  // Already asked for: answer the same way, so the form never reveals who signed up.
  if (error?.code === "23505") return;
  if (error || !data) throw unavailable();
  if (!await sendTransactionalEmail(codeAlertConfirmEmail({ to: address, brand: tool.name, id: data.id, token: alertToken(data.id) }))) {
    await db.from("code_alerts").delete().eq("id", data.id);
    throw unavailable();
  }
}

export async function answerCodeAlert(id: string, token: string, action: string) {
  if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id) || !/^[a-f0-9]{64}$/.test(token) || !validToken(id, token)) throw new HttpError(400, "This link is not valid.");
  const db = serviceClient();
  if (action === "stop") {
    const { error } = await db.from("code_alerts").delete().eq("id", id);
    if (error) throw unavailable();
    return { state: "stopped" as const };
  }
  const { data, error } = await db.from("code_alerts").update({ confirmed_at: new Date().toISOString() }).eq("id", id).select("tool_slug").maybeSingle();
  if (error) throw unavailable();
  if (!data) throw new HttpError(404, "This alert has ended. You can ask for a new one on the brand's page.");
  return { state: "confirmed" as const, brand: getToolBySlug(data.tool_slug)?.name || data.tool_slug, path: `/discounts/${data.tool_slug}` };
}

/** Hourly: emails everyone whose brand now has a code, then deletes the address. */
export async function sendDueCodeAlerts() {
  const summary = { waiting: 0, sent: 0, failed: 0 };
  if (!transactionalEmailConfigured()) return summary;
  const db = serviceClient();
  await db.from("code_alerts").delete().is("confirmed_at", null).lt("created_at", new Date(Date.now() - UNCONFIRMED_DAYS * DAY).toISOString());
  const { data, error } = await db.from("code_alerts").select("id,email,tool_slug").not("confirmed_at", "is", null).is("sending_at", null).order("created_at").limit(500);
  if (error) throw new Error("alerts could not be read");
  for (const alert of data || []) {
    const tool = getToolBySlug(alert.tool_slug), code = tool && currentCode(tool.slug);
    if (!tool || !code) { summary.waiting++; continue; }
    // Claim the row first, so two server processes cannot both send it.
    const { data: claimed } = await db.from("code_alerts").update({ sending_at: new Date().toISOString() }).eq("id", alert.id).is("sending_at", null).select("id");
    if (!claimed?.length) continue;
    if (await sendTransactionalEmail(codeAlertEmail({ to: alert.email, brand: tool.name, slug: tool.slug, code, id: alert.id }))) {
      await db.from("code_alerts").delete().eq("id", alert.id);
      summary.sent++;
    } else {
      await db.from("code_alerts").update({ sending_at: null }).eq("id", alert.id);
      summary.failed++;
    }
  }
  return summary;
}

const started = Symbol.for("saasfolio.codeAlertScheduler");
export function startCodeAlertScheduler() {
  const scope = globalThis as typeof globalThis & { [started]?: boolean };
  if (scope[started] || process.env.CODE_ALERTS === "false") return;
  scope[started] = true;
  const run = async () => {
    try {
      const summary = await sendDueCodeAlerts();
      if (summary.sent || summary.failed) console.info(`[code-alerts] sent=${summary.sent} failed=${summary.failed} waiting=${summary.waiting}`);
    } catch (error) { console.warn(`[code-alerts] run failed: ${error instanceof Error ? error.message : "unknown"}`); }
  };
  setTimeout(run, 4 * 60_000).unref();
  setInterval(run, 3_600_000).unref();
}
