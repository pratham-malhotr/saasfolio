import test from "node:test";
import assert from "node:assert/strict";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

process.env.RATE_LIMIT_SECRET = "test-only-secret";
class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }

// A tiny stand-in for the two Supabase calls the alerts use.
function fixture({ offers = [], sends = true } = {}) {
  const rows = [], mail = [];
  let next = 1;
  const query = (action, values) => {
    const filters = [];
    let single = false, counting = false;
    const match = row => filters.every(check => check(row));
    const chain = {
      eq: (key, value) => (filters.push(row => row[key] === value), chain),
      is: (key, value) => (filters.push(row => (row[key] ?? null) === value), chain),
      not: (key, _operator, value) => (filters.push(row => (row[key] ?? null) !== value), chain),
      lt: (key, value) => (filters.push(row => row[key] < value), chain),
      order: () => chain, limit: () => chain, single: () => (single = true, chain), maybeSingle: () => (single = true, chain),
      select: (_columns, options) => (counting = Boolean(options?.count), chain),
      then: resolve => {
        if (action === "insert") {
          if (rows.some(row => row.email === values.email && row.tool_slug === values.tool_slug)) return resolve({ data: null, error: { code: "23505" } });
          const row = { id: `00000000-0000-4000-8000-${String(next++).padStart(12, "0")}`, created_at: new Date().toISOString(), ...values };
          rows.push(row);
          return resolve({ data: row, error: null });
        }
        const found = rows.filter(match);
        if (action === "update") found.forEach(row => Object.assign(row, values));
        if (action === "delete") found.forEach(row => rows.splice(rows.indexOf(row), 1));
        return resolve({ data: single ? found[0] || null : found, count: counting ? found.length : null, error: null });
      },
    };
    return chain;
  };
  const db = { from: () => ({ insert: values => query("insert", values), update: values => query("update", values), delete: () => query("delete"), select: (columns, options) => query("select").select(columns, options) }) };
  const tools = { demo: { slug: "demo", name: "Demo" }, other: { slug: "other", name: "Other" } };
  const alerts = loadCatalogModule("lib/server/code-alerts.ts", {
    "server-only": {}, "@/lib/server/http": { HttpError }, "@/lib/server/supabase": { serviceClient: () => db },
    "@/lib/data/tools-data": { getToolBySlug: slug => tools[slug] }, "@/lib/data/affiliate-links": { getAffiliateProgram: () => undefined },
    "@/lib/published-catalog": { getPublishedOffers: () => offers },
    "@/lib/server/transactional-email": {
      transactionalEmailConfigured: () => true, sendTransactionalEmail: async message => { if (sends) mail.push(message); return sends; },
      codeAlertConfirmEmail: input => ({ kind: "confirm", ...input }), codeAlertEmail: input => ({ kind: "code", ...input }),
    },
  });
  return { alerts, rows, mail, offers };
}

test("an alert is confirmed, sent once when a code appears, and then deleted", async () => {
  const { alerts, rows, mail, offers } = fixture();
  await alerts.requestCodeAlert("reader@example.com", "demo");
  await alerts.requestCodeAlert("reader@example.com", "demo");
  assert.equal(rows.length, 1);
  assert.deepEqual(mail.map(item => item.kind), ["confirm"], "asking twice sends one email");
  offers.push({ toolSlug: "demo", code: "SAVE10", discountPercentage: 10 });
  assert.equal((await alerts.sendDueCodeAlerts()).sent, 0, "an unconfirmed address gets nothing");
  const { id, token } = mail[0];
  await assert.rejects(alerts.answerCodeAlert(id, "0".repeat(64), "confirm"), /not valid/);
  assert.equal((await alerts.answerCodeAlert(id, token, "confirm")).brand, "Demo");
  assert.equal((await alerts.sendDueCodeAlerts()).sent, 1);
  assert.equal(mail[1].code, "SAVE10");
  assert.equal(rows.length, 0, "the address is deleted after the email");
  assert.equal((await alerts.sendDueCodeAlerts()).sent, 0);
});

test("stop deletes the address, and a brand that has a code needs no alert", async () => {
  const { alerts, rows, mail } = fixture({ offers: [{ toolSlug: "other", code: "NOW", discountPercentage: 5 }] });
  await alerts.requestCodeAlert("reader@example.com", "demo");
  await alerts.answerCodeAlert(mail[0].id, mail[0].token, "stop");
  assert.equal(rows.length, 0);
  await assert.rejects(alerts.requestCodeAlert("reader@example.com", "other"), /already has a code/);
  await assert.rejects(alerts.requestCodeAlert("reader@example.com", "unknown"), /Choose a brand/);
});

test("a failed email keeps nothing when asking and keeps the alert when sending", async () => {
  const failing = fixture({ sends: false });
  await assert.rejects(failing.alerts.requestCodeAlert("reader@example.com", "demo"), /temporarily unavailable/);
  assert.equal(failing.rows.length, 0);
  failing.offers.push({ toolSlug: "demo", code: "SAVE10", discountPercentage: 10 });
  failing.rows.push({ id: "a", email: "reader@example.com", tool_slug: "demo", created_at: new Date().toISOString(), confirmed_at: "2027-01-01" });
  assert.equal((await failing.alerts.sendDueCodeAlerts()).failed, 1);
  assert.equal(failing.rows[0].sending_at, null, "the next run tries again");
});

test("alert emails link to the right page and can be stopped", () => {
  const mail = loadCatalogModule("lib/server/transactional-email.ts", { "server-only": {}, "@/lib/server/hostinger-mail": { mailConfigured: () => false, sendMail: async () => undefined } });
  const confirm = mail.codeAlertConfirmEmail({ to: "a@example.com", brand: "Demo", id: "i", token: "t" });
  assert.match(confirm.text, /\/code-alert\?id=i&token=t&action=confirm/);
  assert.match(confirm.text, /action=stop/);
  assert.match(mail.codeAlertEmail({ to: "a@example.com", brand: "Demo", slug: "demo", code: "SAVE10", id: "i" }).text, /\/discounts\/demo/);
  assert.match(mail.brandApprovedEmail({ to: "a@example.com", brand: "Demo", receipt: "r", path: "/brands/demo" }).text, /\/brands\/demo/);
});

test("visit totals skip robots and group unknown pages", async () => {
  const batches = [];
  const { countVisit } = loadCatalogModule("lib/server/visit-counts.ts", {
    "server-only": {}, "@/lib/server/supabase": { formsConfigured: () => true, serviceClient: () => ({ rpc: async (_name, { batch }) => { batches.push(batch); } }) },
    "@/lib/data/tools-data": { getToolBySlug: slug => slug === "demo" ? { slug } : undefined }, "@/lib/data/articles-data": { getArticleBySlug: () => undefined },
  });
  const original = globalThis.setTimeout;
  let flush;
  globalThis.setTimeout = callback => { flush = callback; return { unref() {} }; };
  try {
    const person = "Mozilla/5.0 (iPhone) Safari/604.1";
    countVisit("page_view", "/discounts/demo", person); countVisit("page_view", "/discounts/demo?utm=1", person);
    countVisit("page_view", "/discounts/made-up", person); countVisit("page_view", "/admin", person);
    countVisit("page_view", "/", "Googlebot/2.1"); countVisit("page_view", "/", null);
    countVisit("offer_click", "demo", person); countVisit("code_copy", "made-up", person);
  } finally { globalThis.setTimeout = original; }
  flush();
  assert.deepEqual(batches, [[{ event: "page_view", subject: "/discounts/demo", total: 2 }, { event: "offer_click", subject: "demo", total: 1 }]]);
});
