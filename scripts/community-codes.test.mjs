import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

// Real route, pipeline and catalog; only Supabase, page fetching and email delivery are replaced.
const catalog = Object.fromEntries(["lib/data/tools-data", "lib/data/deals-data"].map(path => [`@/${path}`, loadCatalogModule(`${path}.ts`)]));
const partner = "beehiiv", ordinary = "webflow-test-brand";
const brand = { slug: ordinary, name: "Example Studio", website: "https://www.example.com", pricingUrl: "https://www.example.com/pricing" };
const tools = { ...catalog["@/lib/data/tools-data"],
  getToolBySlug: slug => slug === ordinary ? brand : slug === "gone-brand" ? { ...brand, slug, providerStatus: "unavailable" } : catalog["@/lib/data/tools-data"].getToolBySlug(slug),
};
const good = `<title>Example Studio</title><p>Use code LAUNCH50 for 50% off annual plans. New customers only.</p><p>${"Plan work in the Example Studio workspace. ".repeat(5)}</p>`;
const plain = `<title>Example Studio</title><p>${"Plan work in the Example Studio workspace. ".repeat(5)}</p>`;

const read = (row, path) => path.split(/->>?/).reduce((value, name) => value?.[name], row);
const contains = (value, part) => part && typeof part === "object" ? Object.entries(part).every(([name, item]) => contains(value?.[name], item)) : value === part;

function harness({ pages = {}, robots = 404, databaseError, user = null, limited } = {}) {
  const state = { rows: [], fetched: [], emails: [], after: [], revalidated: [], queries: 0, limits: [], databaseError, pages, robots, beforeUpdate: undefined };
  const from = () => {
    const filters = []; let action = "select", value, max = Infinity;
    const run = async () => {
      state.queries += 1;
      if (state.databaseError) return { data: null, error: state.databaseError };
      if (action === "insert") { const row = { id: randomUUID(), status: "pending", created_at: new Date().toISOString(), updated_at: new Date().toISOString(), ...structuredClone(value) }; state.rows.push(row); return { data: [row], error: null }; }
      if (action === "update") state.beforeUpdate?.();
      const rows = state.rows.filter(row => filters.every(filter => filter(row))).slice(0, max);
      if (action === "update") rows.forEach(row => Object.assign(row, structuredClone(value)));
      return { data: structuredClone(rows), error: null };
    };
    const query = {
      select: () => query, order: () => query, abortSignal: () => query, limit: count => { max = count; return query; },
      insert: next => { action = "insert"; value = next; return query; }, update: next => { action = "update"; value = next; return query; },
      eq: (name, wanted) => { filters.push(row => read(row, name) === wanted); return query; },
      in: (name, wanted) => { filters.push(row => wanted.includes(read(row, name))); return query; },
      contains: (name, wanted) => { filters.push(row => contains(read(row, name), wanted)); return query; },
      gt: (name, wanted) => { filters.push(row => read(row, name) > wanted); return query; },
      gte: (name, wanted) => { filters.push(row => read(row, name) >= wanted); return query; },
      lte: (name, wanted) => { filters.push(row => read(row, name) <= wanted); return query; },
      single: async () => { const { data, error } = await run(); return { data: data?.[0] ?? null, error }; },
      maybeSingle: async () => { const { data, error } = await run(); return { data: data?.[0] ?? null, error }; },
      then: (done, fail) => run().then(done, fail),
    };
    return query;
  };
  delete globalThis[Symbol.for("saasfolio.communityCodes")];
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service";
  const shared = {
    "server-only": {}, ...catalog, "@/lib/data/tools-data": tools,
    "@/lib/brand-discounts": { hasBrandDiscountPage: () => true },
    "next/server": { NextResponse: Response, after: task => state.after.push(task) },
    "next/cache": { revalidatePath: path => state.revalidated.push(path) },
    "@/lib/server/supabase": {
      isSupabaseConfigured: () => true, serviceClient: () => ({ from }), currentUser: async () => user, publicUser: ({ id, email }) => ({ id, email }),
      enforceLimit: async (_request, action) => { state.limits.push(action); if (limited) throw new shared["@/lib/server/http"].HttpError(429, "Too many attempts."); },
    },
    "@/lib/server/source-fetch.mjs": { pinnedPublicPage: async url => {
      state.fetched.push(url);
      const page = url.endsWith("/robots.txt") ? state.robots : state.pages[url] ?? 404;
      return typeof page === "number" ? { status: page, url } : { status: 200, url, html: page };
    } },
  };
  // One module graph, so classes and caches are shared as they are in the app.
  shared["@/lib/server/http"] = loadCatalogModule("lib/server/http.ts", shared);
  const email = loadCatalogModule("lib/server/transactional-email.ts", shared);
  shared["@/lib/server/transactional-email"] = { ...email, sendTransactionalEmail: async message => { state.emails.push(message); return true; } };
  // Page requests are spaced by a second in production; tests skip only the wait.
  const engine = loadCatalogModule("lib/server/code-review.mjs", shared);
  shared["@/lib/server/code-review.mjs"] = { ...engine, reviewSources: (input, deps) => engine.reviewSources(input, { ...deps, wait: async () => {} }) };
  for (const name of ["code-submission", "community-codes", "code-pipeline"]) shared[`@/lib/server/${name}`] = loadCatalogModule(`lib/server/${name}.ts`, shared);
  const post = (path, body, origin = "https://saasfolio.tech") => loadCatalogModule(`app/${path}/route.ts`, shared).POST(new Request(`https://saasfolio.tech/${path}`, { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify(body) }));
  return Object.assign(state, {
    submit: (fields = {}, origin) => post("api/inquiries", { ...submission, ...fields }, origin), status: (fields, origin) => post("api/codes/status", fields, origin),
    settle: async () => { for (const task of state.after.splice(0)) await task(); },
    due: () => state.rows.forEach(row => { if (row.payload.review.nextCheckAt) row.payload.review.nextCheckAt = "2026-01-01T00:00:00.000Z"; }),
    ...shared["@/lib/server/code-pipeline"], ...shared["@/lib/server/community-codes"],
  });
}
const submission = { kind: "submission", submissionType: "code", toolSlug: ordinary, code: "Launch50", codeType: "coupon", discountPercentage: 90, discountDescription: "Half price on annual plans", terms: "New customers only", expirationDate: "", sourceUrl: "https://www.example.com/pricing?ref=me", founderEmail: "Visitor@Example.org", consent: true };

test("a signed-out visitor's code is saved, checked after the response, published and emailed", async () => {
  const app = harness({ pages: { "https://www.example.com/pricing": good } });
  const response = await app.submit({ toolName: "Fake", websiteUrl: "https://evil.example", sourceChecked: true, review: { decision: "approved" } });
  assert.equal(response.status, 201);
  const body = await response.json();
  assert.equal(body.review.decision, "checking"); assert.ok(body.review.nextCheckAt); assert.deepEqual(Object.keys(body).sort(), ["id", "message", "review"]);
  assert.equal(app.fetched.length, 0, "the response does not wait for page checks");
  const [row] = app.rows;
  assert.equal(row.email, "visitor@example.org"); assert.equal(row.payload.toolName, "Example Studio"); assert.equal(row.payload.websiteUrl, "https://www.example.com/");
  assert.equal(row.payload.sourceUrl, "https://www.example.com/pricing");
  await app.settle();
  assert.equal(row.status, "resolved"); assert.equal(row.payload.review.decision, "approved");
  assert.equal(row.payload.review.discountPercentage, 50, "the page's figure replaces the submitted 90%");
  assert.deepEqual(app.revalidated, [`/discounts/${ordinary}`, `/tools/${ordinary}`, "/coupon-codes"]);
  assert.deepEqual(app.emails.map(message => message.idempotencyKey), [`code-approved:${row.id}`]);
  assert.match(app.emails[0].text, /not a checkout test/); assert.match(app.emails[0].html, /used to submit a discount code to SaaSFolio/);
  const codes = await app.getCommunityCodes(ordinary);
  assert.equal(codes.length, 1);
  assert.deepEqual({ ...codes[0], approvedAt: "", lastCheckedAt: "" }, { id: row.id, toolSlug: ordinary, code: "Launch50", summary: "50% off Example Studio", discountPercentage: 50, terms: "New customers only", expirationDate: "", evidence: "provider-page", evidenceHost: "example.com", approvedAt: "", lastCheckedAt: "" });
  assert.doesNotMatch(JSON.stringify(codes), /visitor@|https?:|Half price/i);
  assert.deepEqual(await app.getCommunityCodes("hostinger"), []);
});

test("invalid submissions are refused with a clear message and nothing is saved", async () => {
  const app = harness();
  for (const [fields, message] of [
    [{ toolSlug: "not-a-brand" }, /directory/], [{ toolSlug: "gone-brand" }, /directory/], [{ toolSlug: undefined }, /tool slug/], [{ code: "a b" }, /3 to 40/], [{ code: "X".repeat(41) }, /3 to 40/],
    [{ codeType: "gift" }, /code type/], [{ discountPercentage: 101 }, /between 0 and 100/], [{ terms: "see https://evil.example" }, /Remove links/], [{ discountDescription: "<b>50%</b>" }, /Remove links/],
    [{ expirationDate: "2020-01-01" }, /future expiry/], [{ expirationDate: "2099-02-31" }, /future expiry/], [{ sourceUrl: "http://example.com" }, /HTTPS/], [{ sourceUrl: "https://127.0.0.1/x" }, /HTTPS/], [{ founderEmail: "nope" }, /email/], [{ consent: "true" }, /agree/], [{ companyWebsite: "spam" }, /try again/],
  ]) {
    const response = await app.submit(fields);
    assert.equal(response.status, 400, JSON.stringify(fields)); assert.match((await response.json()).error, message);
  }
  assert.equal((await app.submit({}, "https://attacker.example")).status, 403);
  assert.equal(app.rows.length, 0);
  assert.equal((await harness({ limited: true }).submit()).status, 429);
  assert.equal((await harness({ databaseError: { message: "402" } }).submit()).status, 503);
});

test("a signed-in visitor's account address is used", async () => {
  const app = harness({ user: { id: "user-1", email: "Member@Example.org" } });
  assert.equal((await app.submit({ founderEmail: "other@example.org" })).status, 201);
  assert.equal(app.rows[0].email, "member@example.org");
});

test("codes SaaSFolio already lists are declined at once without a fetch or email", async () => {
  const app = harness();
  const listed = catalog["@/lib/data/deals-data"].DEALS_DATA.find(deal => deal.code);
  const cases = [[{ toolSlug: "julius-ai", code: "pratham50offyj" }, /already listed/]];
  if (listed) cases.push([{ toolSlug: listed.toolSlug, code: listed.code.toLowerCase() }, /already listed/]);
  for (const [fields, reason] of cases) {
    const response = await app.submit(fields), body = await response.json();
    assert.equal(response.status, 201); assert.equal(body.review.decision, "declined"); assert.match(body.review.reason, reason); assert.equal(body.review.nextCheckAt, undefined);
  }
  await app.settle();
  assert.ok(app.rows.every(row => row.status === "rejected"));
  assert.equal(app.fetched.length, 0); assert.equal(app.emails.length, 0);
  assert.equal((await (await app.submit({ codeType: "referral" })).json()).review.decision, "checking", "other brands treat a referral code like any code");
});

test("partner-brand codes, personal referral codes included, are listed as unconfirmed and capped", async () => {
  const app = harness();
  for (let index = 0; index < 11; index++) {
    const response = await app.submit({ toolSlug: partner, codeType: "referral", code: `FRIEND${index}`, founderEmail: `person${index}@example.org` });
    assert.equal((await response.json()).review.decision, "checking"); await app.settle();
  }
  const codes = await app.getCommunityCodes(partner);
  assert.equal(codes.length, 10);
  assert.ok(codes.every(item => item.evidence === "unconfirmed" && item.evidenceHost === "" && item.discountPercentage === 0 && item.terms === "" && !JSON.stringify(item).includes("example.org")));
  assert.equal(app.rows.at(-1).status, "reviewing", "past the cap the normal retries apply");
});

test("one address lists two unconfirmed codes per brand, and an owner's removal sticks", async () => {
  const app = harness();
  for (const code of ["MINE1", "MINE2", "MINE3"]) { await app.submit({ toolSlug: partner, code }); await app.settle(); }
  assert.deepEqual(app.rows.map(row => row.status), ["resolved", "resolved", "reviewing"]);
  app.rows[0].status = "rejected";
  await app.submit({ toolSlug: partner, code: "mine1", founderEmail: "second@example.org" }); await app.settle();
  assert.equal(app.rows.at(-1).status, "reviewing");
});

test("hosting partners list unconfirmed codes too", async () => {
  process.env.HOSTING_AFFILIATE_URLS = JSON.stringify({ hostinger: "https://hostinger.com/partner" });
  try {
    const app = harness(); await app.submit({ toolSlug: "hostinger", codeType: "referral" }); await app.settle();
    assert.equal(app.rows[0].payload.review.evidence, "unconfirmed");
  } finally { delete process.env.HOSTING_AFFILIATE_URLS; }
});

test("pending codes are capped per address and brand", async () => {
  const app = harness();
  for (const code of ["CODE001", "CODE002", "CODE003"]) assert.equal((await app.submit({ code })).status, 201);
  assert.equal((await app.submit({ code: "CODE004" })).status, 429);
  assert.equal((await app.submit({ code: "CODE004", founderEmail: "someone@example.org" })).status, 201);
});

test("a blocked source is retried four times and then declined, never approved", async () => {
  const app = harness({ pages: { "https://www.example.com/pricing": 403, "https://www.example.com/": 403 } });
  await app.submit(); await app.settle();
  const [row] = app.rows;
  assert.equal(row.status, "reviewing"); assert.equal(row.payload.review.attempts, 1);
  assert.deepEqual(app.emails.map(message => message.idempotencyKey), [`code-received:${row.id}`]);
  assert.equal((await app.reviewDueCodes()).checked, 0, "not due yet");
  for (const attempt of [2, 3]) { app.due(); assert.equal((await app.reviewDueCodes()).retry, 1); assert.equal(row.payload.review.attempts, attempt); }
  app.due(); assert.equal((await app.reviewDueCodes()).declined, 1);
  assert.equal(row.status, "rejected"); assert.match(row.payload.review.reason, /could not be verified/);
  assert.equal(app.emails.at(-1).idempotencyKey, `code-declined:${row.id}`);
  app.due(); assert.equal((await app.reviewDueCodes()).checked, 0);
  assert.deepEqual(await app.getCommunityCodes(ordinary), []);
});

test("a published code is withdrawn after two readable checks without it", async () => {
  const app = harness({ pages: { "https://www.example.com/pricing": good, "https://www.example.com/": plain } });
  await app.submit(); await app.settle();
  app.pages["https://www.example.com/pricing"] = plain;
  app.due(); assert.equal((await app.reviewDueCodes()).refreshed, 1);
  assert.equal((await app.getCommunityCodes(ordinary)).length, 1);
  app.due(); assert.equal((await app.reviewDueCodes()).withdrawn, 1);
  assert.equal(app.rows[0].status, "rejected"); assert.equal(app.rows[0].payload.review.decision, "withdrawn");
  assert.deepEqual(await app.getCommunityCodes(ordinary), []);
});

test("a second submission of a published code is declined as a duplicate", async () => {
  const app = harness({ pages: { "https://www.example.com/pricing": good } });
  await app.submit(); await app.settle();
  await app.submit({ code: "LAUNCH50", founderEmail: "second@example.org" }); await app.settle();
  assert.equal(app.rows[1].status, "rejected"); assert.match(app.rows[1].payload.review.reason, /already listed/);
});

test("concurrent runs check a code once, and a conflicting change is never overwritten", async () => {
  const app = harness({ pages: { "https://www.example.com/pricing": good } });
  await app.submit(); app.after.length = 0;
  const summaries = await Promise.all([app.reviewDueCodes(), app.reviewDueCodes()]);
  assert.equal(summaries.reduce((total, summary) => total + summary.approved, 0), 1);
  assert.equal(app.emails.length, 1); assert.equal(app.fetched.filter(url => url.endsWith("/pricing")).length, 1);

  const closed = harness({ pages: { "https://www.example.com/pricing": good } });
  await closed.submit(); closed.after.length = 0;
  let updates = 0;
  closed.beforeUpdate = () => { if (++updates === 2) Object.assign(closed.rows[0], { status: "rejected", updated_at: "2030-01-01T00:00:00.000Z" }); };
  assert.equal((await closed.reviewDueCodes()).conflict, 1);
  assert.equal(closed.rows[0].status, "rejected"); assert.equal(closed.emails.length, 0); assert.deepEqual(closed.revalidated, []);
});

test("an interrupted review still reaches a final decision", async () => {
  const app = harness({ pages: { "https://www.example.com/pricing": good } });
  await app.submit(); app.after.length = 0;
  app.rows[0].payload.review.attempts = 4; app.due();
  assert.equal((await app.reviewDueCodes()).declined, 1); assert.equal(app.fetched.length, 0);
});

test("a database outage gives pages an empty list quickly, without repeated queries", async () => {
  const app = harness({ databaseError: { message: "exceed_egress_quota", code: "402" } });
  assert.deepEqual(await app.getCommunityCodes(ordinary), []); assert.deepEqual(await app.getCommunityCodes("hostinger"), []);
  assert.equal(app.queries, 1);
  assert.equal((await app.reviewDueCodes()).unavailable, true);
});

test("public reads re-validate every stored field", async () => {
  const app = harness({ pages: { "https://www.example.com/pricing": good } });
  await app.submit(); await app.settle();
  const [row] = app.rows, original = structuredClone(row.payload);
  assert.ok(app.publicCode(row));
  for (const change of [{ evidence: "checkout" }, { evidenceHost: "https://evil.example/x" }, { lastCheckedAt: "2026-01-01T00:00:00Z" }, { expirationDate: "2026-01-01" }, { expirationDate: "soon" }, { decision: "checking" }, { approvedAt: "" }]) {
    assert.equal(app.publicCode({ id: row.id, payload: { ...original, review: { ...original.review, ...change } } }), undefined, JSON.stringify(change));
  }
  for (const change of [{ code: "<script>" }, { toolSlug: "missing" }, { toolSlug: "gone-brand" }, { redacted: true }]) assert.equal(app.publicCode({ id: row.id, payload: { ...original, ...change } }), undefined, JSON.stringify(change));
  assert.equal(app.publicCode({ id: row.id, payload: { ...original, review: { ...original.review, discountPercentage: 500, terms: "visit evil.com" } } }).discountPercentage, 0);
  assert.equal(app.publicCode(null), undefined);
});

test("receipt status needs the matching email and gives one answer to every mismatch", async () => {
  const app = harness(); await app.submit();
  const receipt = app.rows[0].id, email = "visitor@example.org";
  const ok = await app.status({ receipt, email });
  assert.equal(ok.status, 200);
  const { review } = await ok.json();
  assert.equal(review.decision, "checking"); assert.deepEqual(Object.keys(review).sort(), ["decision", "nextCheckAt", "reason"]);
  app.rows.push({ id: randomUUID(), kind: "submission", email, status: "pending", payload: { submissionType: "brand" } });
  const errors = [];
  for (const body of [{ receipt, email: "other@example.org" }, { receipt: randomUUID(), email }, { receipt: app.rows[1].id, email }]) {
    const response = await app.status(body); assert.equal(response.status, 404); errors.push((await response.json()).error);
  }
  assert.equal(new Set(errors).size, 1);
  assert.equal((await app.status({ receipt: "x", email })).status, 400);
  assert.equal((await app.status({ receipt, email }, "https://attacker.example")).status, 403);
  app.rows[0].status = "rejected";
  assert.equal((await (await app.status({ receipt, email })).json()).review.decision, "declined");
});

test("CODE_AUTO_REVIEW=false pauses decisions but keeps submissions", async () => {
  process.env.CODE_AUTO_REVIEW = "false";
  try {
    const app = harness({ pages: { "https://www.example.com/pricing": good } });
    assert.equal((await app.submit()).status, 201); await app.settle();
    assert.equal((await app.reviewDueCodes()).checked, 0); assert.equal(app.fetched.length, 0); assert.equal(app.rows[0].status, "pending");
  } finally { delete process.env.CODE_AUTO_REVIEW; }
});
