import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

// Execute real route handlers with provider SDK boundaries replaced by test doubles.
// No email is sent and no external database or auth account is modified.
const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname, "..");
const testUser = { id: "user-1", email: "owner@example.com", email_confirmed_at: "2026-10-21", user_metadata: { name: "Owner" } };

function platform(options = {}) {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test-project.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service";
  process.env.ADMIN_EMAILS = "owner@example.com";
  const cache = new Map();
  const writes = [];
  const limits = [];
  const rpcCalls = [], authCalls = [];
  const authCookies = new Map();
  let user = options.user || null;
  const database = {
    rpc: async (name, args) => {
      rpcCalls.push({ name, args });
      if (options.rpc?.[name]) return options.rpc[name];
      if (name === "staff_self") return { data: user?.email === testUser.email && user?.email_confirmed_at ? { role: "owner", mfaVerified: options.mfa !== false } : null, error: null };
      if (name === "bootstrap_staff_owner") return { data: false, error: null };
      if (name === "review_inquiries") return { data: [], error: null };
      limits.push(args); return { data: options.limited ? false : true, error: options.limitFailure ? {} : null };
    },
    from(table) {
      const operation = { table, filters: [] };
      const query = {
        insert(value) { operation.action = "insert"; operation.value = value; writes.push(operation); return query; },
        upsert(value) { operation.action = "upsert"; operation.value = value; writes.push(operation); return query; },
        update(value) { operation.action = "update"; operation.value = value; writes.push(operation); return query; },
        delete() { operation.action = "delete"; writes.push(operation); return query; },
        select() { return query; },
        eq(key, value) { operation.filters.push([key, value]); return query; },
        order() { return query; }, or(value) { operation.filters.push(["or", value]); return query; }, limit() { return query; }, gt() { return query; }, range() { return query; },
        in(key, value) { operation.filters.push([key, value]); return query; }, contains(key, value) { operation.filters.push([key, value]); return query; },
        async single() { return { data: options.writeFailure ? null : { id: "92aa27bf-1b80-4de7-a7dc-6fc50c3af820" }, error: options.writeFailure ? {} : null }; },
        async maybeSingle() { return { data: options.selectedRows?.[table] ?? options.row ?? null, error: null }; },
        then(done, fail) { return Promise.resolve({ data: operation.action === "update" ? [{ id: operation.filters.find(([key]) => key === "id")?.[1] }] : options.rows?.[table] || [], error: options.writeFailure ? {} : null }).then(done, fail); },
      };
      return query;
    },
  };
  const auth = {
    admin: { async deleteUser(id, soft) { authCalls.push({ action: "delete", id, soft }); return { error: options.deleteFailure ? {} : null }; } },
    mfa: {
      async listFactors() { return { data: { all: options.factors || [], totp: (options.factors || []).filter(factor => factor.status === "verified") }, error: null }; },
      async getAuthenticatorAssuranceLevel() { return { data: { currentLevel: options.mfa === false ? "aal1" : "aal2" }, error: null }; },
      async enroll() { authCalls.push({ action: "enroll" }); return { data: { id: "00000000-0000-4000-8000-000000000010", totp: { qr_code: "data:image/svg+xml;utf8,test", secret: "test-only-secret" } }, error: null }; },
      async challengeAndVerify(value) { authCalls.push({ action: "verify", ...value }); return { data: {}, error: options.verifyFailure ? {} : null }; },
      async unenroll(value) { authCalls.push({ action: "unenroll", ...value }); return { error: null }; },
    },
    async getUser() { return { data: { user }, error: null }; },
    async signInWithPassword(data) {
      if (data.password !== "correct-password") return { data: { user: null }, error: {} };
      user = testUser; return { data: { user }, error: null };
    },
    async signUp() { return { data: { user: testUser, session: null }, error: null }; },
    async resetPasswordForEmail() { return { error: null }; },
    async updateUser() { return { error: null }; },
    async signOut() { user = null; return { error: null }; },
  };
  const overrides = {
    "server-only": {},
    "next/headers": { cookies: async () => ({
      get: name => authCookies.has(name) ? { name, value: authCookies.get(name) } : undefined,
      getAll: () => [...authCookies].map(([name, value]) => ({ name, value })),
      set: (name, value, options) => { if (options?.maxAge === 0) authCookies.delete(name); else authCookies.set(name, value); },
      delete: name => { authCookies.delete(name); },
    }) },
    "@supabase/ssr": { createServerClient: () => ({ ...database, auth }) },
    "@supabase/supabase-js": { createClient: () => ({ ...database, auth }) },
    "@/lib/data/deals-data": { getDealBySlug: slug => slug === "valid-offer" ? { slug, toolSlug: "example", title: "Valid offer" } : undefined, getHistoricOfferToolSlug: slug => slug === "historic-offer" ? "example" : undefined },
    "@/lib/data/tools-data": { getToolBySlug: slug => ["example", "other-brand"].includes(slug) ? { slug, name: slug } : undefined },
    "@/lib/data/managed-content": { MANAGED_OFFERS: [], RETIRED_MANAGED_OFFERS: new Set() },
    "@/lib/data/articles-data": { getArticleBySlug: slug => slug === "valid-article" ? { slug, title: "Valid article" } : undefined },
    "@/lib/data/offer-snapshot.json": { lastRun: new Date().toISOString(), sources: {} },
    "@/lib/brand-discounts": { hasBrandDiscountPage: () => true },
    ...options.overrides,
  };
  function load(filename) {
    const file = resolve(root, filename);
    if (cache.has(file)) return cache.get(file).exports;
    const loadedModule = { exports: {} }; cache.set(file, loadedModule);
    const source = ts.transpileModule(readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
    const localRequire = name => {
      if (Object.hasOwn(overrides, name)) return overrides[name];
      if (name.startsWith("@/")) return load(`${name.slice(2)}${/\.[mc]?[jt]s$/.test(name) ? "" : ".ts"}`);
      if (name.startsWith(".")) return load(resolve(dirname(file), `${name}${/\.[mc]?[jt]s$/.test(name) ? "" : ".ts"}`));
      return require(name);
    };
    new Function("require", "module", "exports", source)(localRequire, loadedModule, loadedModule.exports);
    return loadedModule.exports;
  }
  return { load, writes, limits, rpcCalls, authCalls };
}
const request = (path, data, options = {}) => new Request(`https://saasfolio.tech${path}`, {
  method: options.method || "POST", headers: { "Content-Type": "application/json", Origin: options.origin || "https://saasfolio.tech" }, body: options.raw || JSON.stringify(data),
});
const context = action => ({ params: Promise.resolve({ action }) });
const contact = { kind: "contact", name: "Test visitor", email: "visitor@example.com", department: "support", subject: "Incorrect listing", message: "Please review this software offer and its conditions." };

test("contact submissions are saved server-side and return the database reference", async () => {
  const app = platform();
  const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", contact));
  assert.equal(response.status, 201);
  assert.equal((await response.json()).id, "92aa27bf-1b80-4de7-a7dc-6fc50c3af820");
  assert.equal(app.writes[0].table, "inquiries");
  assert.equal(app.writes[0].value.email, contact.email);
});

test("code submissions need no account and never inherit a client-supplied verification", async () => {
  const tool = { slug: "example", name: "Example Studio", website: "https://example.com", pricingUrl: "https://example.com/pricing" };
  const overrides = {
    "@/lib/data/tools-data": { getToolBySlug: slug => slug === tool.slug ? tool : undefined, getAllTools: () => [tool] },
    "@/lib/data/deals-data": { getDealsByTool: () => [], getDealBySlug: () => undefined, getHistoricOfferToolSlug: () => undefined },
  };
  const codeSubmission = {
    kind: "submission", submissionType: "code", toolSlug: "example", toolName: "Another name", websiteUrl: "https://attacker.example",
    code: "SAVE20", codeType: "coupon", discountPercentage: 20, discountDescription: "20% off annual plans",
    verificationProof: "https://example.com/pricing", founderEmail: "visitor@example.com", consent: true,
    verificationStatus: "verified", verificationScore: 100, sourceChecked: true, checkoutTested: true,
  };
  for (const user of [null, testUser]) {
    const app = platform({ user, overrides });
    const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", codeSubmission));
    assert.equal(response.status, 201);
    assert.equal((await response.json()).review.decision, "checking");
    const { value, table } = app.writes[0], { payload } = value;
    assert.equal(table, "inquiries"); assert.equal(value.status, undefined);
    assert.equal(value.email, user ? testUser.email : codeSubmission.founderEmail);
    assert.equal(payload.submittedBy?.id, user?.id);
    assert.equal(payload.toolName, tool.name); assert.equal(payload.websiteUrl, "https://example.com/");
    assert.equal(payload.sourceUrl, "https://example.com/pricing");
    assert.equal(payload.checkoutTested, false); assert.equal(payload.review.decision, "checking");
    for (const field of ["verificationStatus", "verificationScore", "sourceChecked"]) assert.equal(payload[field], undefined);
  }
});
test("correction reports retain validated listing identities as unreviewed context", async () => {
  for (const offerSlug of ["valid-offer", "historic-offer"]) {
    const app = platform();
    const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...contact, reportOffer: offerSlug, reportBrand: "example", reportStatus: "verified" }));
    assert.equal(response.status, 201);
    assert.equal(app.writes[0].value.payload.offerSlug, offerSlug);
    assert.equal(app.writes[0].value.payload.brandSlug, "example");
    assert.equal(app.writes[0].value.payload.reportStatus, "unreviewed");
  }
  for (const context of [{ reportOffer: "invented" }, { reportBrand: "invented" }, { reportOffer: "valid-offer", reportBrand: "other-brand" }, { reportOffer: "valid-offer?token=private" }]) {
    const app = platform();
    assert.equal((await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...contact, ...context }))).status, 400);
    assert.equal(app.writes.length, 0);
  }
});
test("offer operations require confirmed MFA staff and validate pagination without provider writes", async () => {
  const url = "https://saasfolio.tech/api/admin/offers";
  for (const [options, status] of [[{}, 401], [{ user: testUser, mfa: false }, 403], [{ user: { ...testUser, email: "visitor@example.test" } }, 403], [{ user: testUser }, 200]]) {
    const app = platform(options);
    const response = await app.load("app/api/admin/offers/route.ts").GET(new Request(url));
    assert.equal(response.status, status);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.equal(app.writes.length, 0);
  }
  for (const query of ["?reason=invented", "?page=-1", "?page=1.5", "?page=Infinity"]) {
    assert.equal((await platform({ user: testUser }).load("app/api/admin/offers/route.ts").GET(new Request(url + query))).status, 400);
  }
});
test("product analytics respect current consent, private routes and privacy signals without disrupting user actions", () => {
  const saved = Object.fromEntries(["window", "location", "navigator", "localStorage"].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  const events = [], browserLocation = { pathname: "/discounts/example", origin: "https://saasfolio.tech", search: "?private=never-send" }, browserNavigator = { doNotTrack: null, globalPrivacyControl: false };
  let consent = null;
  try {
    for (const [key, value] of Object.entries({ window: { gtag: (...args) => events.push(args) }, location: browserLocation, navigator: browserNavigator, localStorage: { getItem: () => consent } })) Object.defineProperty(globalThis, key, { value, configurable: true });
    const { trackProductEvent } = platform().load("lib/client-analytics.ts");
    const copy = () => trackProductEvent("coupon_copy", { result: "copied", code: "NEVER-SEND-CODE" });
    copy(); assert.equal(events.length, 0);
    consent = JSON.stringify({ version: 1, allowed: true, at: Date.now() });
    copy(); assert.equal(events.length, 1);
    assert.equal(events[0][2].page_location, "https://saasfolio.tech/discounts/example");
    assert.ok(!JSON.stringify(events).includes("NEVER-SEND") && !JSON.stringify(events).includes("private="));
    browserNavigator.doNotTrack = "1"; copy();
    browserNavigator.doNotTrack = null; browserNavigator.globalPrivacyControl = true; copy();
    browserNavigator.globalPrivacyControl = false; browserLocation.pathname = "/profile"; copy();
    browserLocation.pathname = "/discounts/example"; consent = JSON.stringify({ version: 1, allowed: false, at: Date.now() }); copy();
    assert.equal(events.length, 1);
    consent = JSON.stringify({ version: 1, allowed: true, at: Date.now() });
    globalThis.window.gtag = () => { throw new Error("Third-party fixture failure"); };
    assert.doesNotThrow(copy);
  } finally {
    for (const [key, descriptor] of Object.entries(saved)) { if (descriptor) Object.defineProperty(globalThis, key, descriptor); else delete globalThis[key]; }
  }
});

test("preflight of an invented code never claims source or checkout verification or writes a submission", async () => {
  const app = platform();
  const route = app.load("app/api/verify-code/route.ts");
  const response = await route.POST(request("/api/verify-code", {
    code: "INVENTED2026", codeType: "coupon", toolName: "Hostinger", websiteUrl: "https://hostinger.com",
    discountPercentage: 20, sourceChecked: true, checkoutTested: true,
  }));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control"), /no-store/);
  const { report } = await response.json();
  assert.equal(report.valid, true);
  assert.equal(report.status, "pending_review");
  assert.equal(report.reviewStatus, "pending");
  assert.equal(report.score, 0);
  assert.equal(report.sourceChecked, false);
  assert.equal(report.checkoutTested, false);
  assert.equal(report.scope, "input-preflight");
  assert.equal(app.writes.length, 0);
});

test("preflight reports invalid input and rejects cross-origin requests without writes", async () => {
  const app = platform();
  const route = app.load("app/api/verify-code/route.ts");
  const input = { code: "SAVE20", codeType: "coupon", toolName: "Hostinger", websiteUrl: "https://127.0.0.1", discountPercentage: "not-a-number", expirationDate: "2099-02-31" };
  const response = await route.POST(request("/api/verify-code", input));
  assert.equal(response.status, 200);
  const { report } = await response.json();
  assert.equal(report.valid, false);
  assert.equal(report.status, "needs_changes");
  for (const id of ["domain", "discount_amount", "expiration"]) assert.equal(report.checks.find(check => check.id === id).passed, false);
  assert.equal((await route.POST(request("/api/verify-code", input, { origin: "https://attacker.example" }))).status, 403);
  assert.equal(app.writes.length, 0);
});

test("invalid, cross-origin, oversized, malformed and honeypot forms do not write", async () => {
  const app = platform(); const route = app.load("app/api/inquiries/route.ts");
  for (const [data, options, status] of [
    [{ ...contact, email: "invalid" }, {}, 400],
    [contact, { origin: "https://attacker.example" }, 403],
    [contact, { raw: "x".repeat(64001) }, 413],
    [contact, { raw: "{" }, 400],
    [{ ...contact, companyWebsite: "spam" }, {}, 400],
    [{ ...contact, kind: "unknown" }, {}, 400],
  ]) assert.equal((await route.POST(request("/api/inquiries", data, options))).status, status);
  assert.equal(app.writes.length, 0);
});

test("rate limits, database failure, and absent configuration never report success", async () => {
  for (const [options, status] of [[{ limited: true }, 429], [{ limitFailure: true }, 503], [{ writeFailure: true }, 503]]) {
    const app = platform(options);
    assert.equal((await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", contact))).status, status);
  }
  const app = platform(); delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  assert.equal((await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", contact))).status, 503);
});

test("password sign-in rejects invented users and signup requires confirmation", async () => {
  const app = platform(); const auth = app.load("app/api/auth/[action]/route.ts");
  assert.equal((await auth.POST(request("/api/auth/login", { email: "test@example.com", password: "wrong" }), context("login"))).status, 401);
  const signedUp = await auth.POST(request("/api/auth/signup", { name: "New member", email: "test@example.com", password: "a-valid-long-password" }), context("signup"));
  assert.equal((await signedUp.json()).user, null);
  const signedIn = await auth.POST(request("/api/auth/login", { email: "owner@example.com", password: "correct-password" }), context("login"));
  assert.equal((await signedIn.json()).user.id, testUser.id);
  await auth.POST(request("/api/auth/logout", {}), context("logout"));
  assert.equal((await (await auth.GET(request("/api/auth/session", {}), context("session"))).json()).user, null);
});

test("private accounts and admin endpoints require verified authorization", async () => {
  let app = platform();
  assert.equal((await app.load("app/api/account/route.ts").GET()).status, 401);
  assert.equal((await app.load("app/api/admin/inquiries/route.ts").GET(new Request("https://saasfolio.tech/api/admin/inquiries"))).status, 401);
  for (const user of [{ ...testUser, email: "other@example.com" }, { ...testUser, email_confirmed_at: null }]) {
    app = platform({ user });
    assert.equal((await app.load("app/api/admin/inquiries/route.ts").GET(new Request("https://saasfolio.tech/api/admin/inquiries"))).status, 403);
  }
  app = platform({ user: testUser });
  assert.equal((await app.load("app/api/admin/inquiries/route.ts").GET(new Request("https://saasfolio.tech/api/admin/inquiries"))).status, 200);
  app = platform({ user: testUser, mfa: false });
  assert.equal((await app.load("app/api/admin/inquiries/route.ts").GET(new Request("https://saasfolio.tech/api/admin/inquiries"))).status, 403);
});

test("saved items use the authenticated user and reject unknown catalog entries", async () => {
  const app = platform({ user: testUser }); const account = app.load("app/api/account/route.ts");
  assert.equal((await account.POST(request("/api/account", { kind: "deal", slug: "valid-offer", user_id: "someone-else" }))).status, 200);
  assert.equal(app.writes[0].value.user_id, testUser.id);
  assert.equal((await account.POST(request("/api/account", { kind: "deal", slug: "missing" }))).status, 404);
  assert.equal((await account.POST(request("/api/account", { kind: "deal", slug: "valid-offer", saved: false }))).status, 200);
  assert.ok(app.writes[1].filters.some(([key, value]) => key === "user_id" && value === testUser.id));
});

test("newsletter requires explicit consent and a configured delivery provider", async () => {
  const app = platform(); const newsletter = app.load("app/api/newsletter/route.ts");
  assert.equal((await newsletter.POST(request("/api/newsletter", { email: "test@example.com" }))).status, 400);
  delete process.env.RESEND_API_KEY;
  assert.equal((await newsletter.POST(request("/api/newsletter", { email: "test@example.com", consent: true }))).status, 503);
  assert.equal(app.writes.length, 0);
});

test("authenticator enrollment recognizes pending factors and never permits verified-factor cancellation", async () => {
  const id = "00000000-0000-4000-8000-000000000010";
  let app = platform({ user: testUser, factors: [{ id, factor_type: "totp", status: "unverified" }] });
  let route = app.load("app/api/auth/mfa/route.ts");
  assert.equal((await (await route.GET()).json()).factors[0].status, "unverified");
  assert.equal((await route.POST(request("/api/auth/mfa", { action: "verify", factorId: id, code: "123456" }))).status, 200);
  assert.equal(app.authCalls[0].action, "verify");
  assert.equal((await route.POST(request("/api/auth/mfa", { action: "verify", factorId: "00000000-0000-4000-8000-000000000011", code: "123456" }))).status, 400);
  app = platform({ user: testUser, mfa: false, factors: [{ id, factor_type: "totp", status: "verified" }] }); route = app.load("app/api/auth/mfa/route.ts");
  assert.equal((await route.POST(request("/api/auth/mfa", { action: "cancel", factorId: id }))).status, 403);
  assert.equal((await route.POST(request("/api/auth/mfa", { action: "enroll" }))).status, 403);
  assert.equal(app.authCalls.length, 0);
});
test("account deletion verifies the explicit request and database authentication before provider removal", async () => {
  const input = { email: testUser.email, confirmation: "DELETE MY ACCOUNT" };
  let app = platform({ user: testUser, rpc: { prepare_account_deletion: { data: null, error: { code: "42501" } } } });
  assert.equal((await app.load("app/api/account/deletion/route.ts").POST(request("/api/account/deletion", input))).status, 403);
  assert.equal(app.authCalls.length, 0);
  app = platform({ user: testUser });
  assert.equal((await app.load("app/api/account/deletion/route.ts").POST(request("/api/account/deletion", { ...input, email: "other@example.test" }))).status, 400);
  assert.equal(app.rpcCalls.some(call => call.name === "prepare_account_deletion"), false);
});
test("failed account removal does not erase linked records or claim success", async () => {
  const app = platform({ user: testUser, deleteFailure: true, rpc: { prepare_account_deletion: { data: "request-id", error: null } } });
  const response = await app.load("app/api/account/deletion/route.ts").POST(request("/api/account/deletion", { email: testUser.email, confirmation: "DELETE MY ACCOUNT" }));
  assert.equal(response.status, 503); assert.equal((await response.json()).code, "ACCOUNT_DELETION_UNCONFIRMED");
  assert.equal(app.rpcCalls.some(call => call.name === "complete_account_deletion"), false);
});
test("account deletion reports incomplete cleanup honestly and supplies a repair reference", async () => {
  for (const failed of [false, true]) {
    const app = platform({ user: testUser, rpc: { prepare_account_deletion: { data: "request-id", error: null }, complete_account_deletion: { data: null, error: failed ? {} : null } } });
    const response = await app.load("app/api/account/deletion/route.ts").POST(request("/api/account/deletion", { email: testUser.email, confirmation: "DELETE MY ACCOUNT" }));
    assert.equal(response.status, failed ? 202 : 200);
    assert.equal((await response.json()).status, failed ? "pending_cleanup" : "deleted");
    assert.deepEqual(app.authCalls[0], { action: "delete", id: testUser.id, soft: false });
  }
});
test("account export is private and excludes authentication secrets and arbitrary provider metadata", async () => {
  const app = platform({ user: { ...testUser, user_metadata: { ...testUser.user_metadata, provider_token: "never-export-this-secret" } }, rows: { saved_items: [{ kind: "deal", slug: "valid-offer", created_at: "2026-10-21" }] } });
  const response = await app.load("app/api/account/export/route.ts").GET(new Request("https://saasfolio.tech/api/account/export"));
  assert.equal(response.status, 200); assert.match(response.headers.get("cache-control"), /private, no-store/); assert.match(response.headers.get("content-disposition"), /attachment/);
  const body = await response.json(); assert.equal(body.savedItems.length, 1); assert.ok(!JSON.stringify(body).includes("never-export"));
});
test("suppressed newsletter addresses do not receive a new confirmation message", async () => {
  const app = platform({ row: { id: "subscriber-id", status: "unsubscribed", delivery_suppressed: true } });
  process.env.RESEND_API_KEY = "test-provider-key"; process.env.NEWSLETTER_FROM_EMAIL = "newsletter@example.test";
  const response = await app.load("app/api/newsletter/route.ts").POST(request("/api/newsletter", { email: "bounced@example.test", consent: true }));
  assert.equal(response.status, 200); assert.equal(app.writes.length, 0);
  delete process.env.RESEND_API_KEY; delete process.env.NEWSLETTER_FROM_EMAIL;
});

test("readiness requires live dependency probes and the current schema, and caches briefly", async () => {
  const original = globalThis.fetch;
  try {
    for (const [schemaVersion, expected] of [[4, 200], [3, 503]]) {
      const app = platform(); let requests = 0;
      globalThis.fetch = async url => { requests++; return new Response(JSON.stringify(String(url).includes("platform_readiness") ? { ready: true, schemaVersion } : {}), { status: 200 }); };
      const ready = app.load("app/api/ready/route.ts");
      assert.equal((await ready.GET()).status, expected);
      assert.equal((await ready.GET()).status, expected); assert.equal(requests, 2);
      const body = await (await ready.GET()).json(); assert.equal(body.checks, undefined); assert.ok(!JSON.stringify(body).includes("test-service"));
    }
    const app = platform(); globalThis.fetch = async () => { throw new Error("provider outage with private credentials"); };
    assert.equal((await app.load("app/api/ready/route.ts").GET()).status, 503);
  } finally { globalThis.fetch = original; }
});
test("health reports forms as unavailable while the database rejects requests", async () => {
  const original = globalThis.fetch;
  try {
    for (const [status, expected] of [[200, true], [402, false], [503, false]]) {
      const app = platform();
      globalThis.fetch = async url => String(url).includes("platform_readiness")
        ? new Response(JSON.stringify(status === 200 ? { ready: true, schemaVersion: 4 } : { message: "restricted" }), { status })
        : new Response("{}", { status: 200 });
      const response = await app.load("app/api/health/route.ts").GET();
      assert.equal(response.status, 200, "liveness does not depend on the database");
      assert.equal((await response.json()).checks.formsConfigured, expected, `database HTTP ${status}`);
    }
  } finally { globalThis.fetch = original; }
});
test("operational status rejects placeholder, missing and incorrect monitoring credentials", async () => {
  const app = platform(); const { authorizedMonitor } = app.load("lib/server/readiness.ts");
  try {
    process.env.MONITORING_TOKEN = "replace-with-a-long-random-monitoring-secret";
    assert.equal(authorizedMonitor(new Request("https://saasfolio.tech", { headers: { authorization: `Bearer ${process.env.MONITORING_TOKEN}` } })), false);
    process.env.MONITORING_TOKEN = "a1b2c3d4e5f6".repeat(4);
    assert.equal(authorizedMonitor(new Request("https://saasfolio.tech")), false);
    assert.equal(authorizedMonitor(new Request("https://saasfolio.tech", { headers: { authorization: "Bearer incorrect" } })), false);
    assert.equal(authorizedMonitor(new Request("https://saasfolio.tech", { headers: { authorization: `Bearer ${process.env.MONITORING_TOKEN}` } })), true);
  } finally { delete process.env.MONITORING_TOKEN; }
});

test("redirects cannot escape the site", () => {
  const { safeRedirect } = platform().load("lib/server/http.ts");
  for (const url of ["//evil.example", "https://evil.example", "/\\evil.example", "/\n/evil.example"]) assert.equal(safeRedirect(url), "/profile");
  assert.equal(safeRedirect("/deals?category=marketing"), "/deals?category=marketing");
});

test("rate limiting ignores spoofed client IP headers unless an ingress header is explicitly trusted", async () => {
  delete process.env.TRUSTED_CLIENT_IP_HEADER; delete process.env.VERCEL;
  const app = platform();
  const { enforceLimit } = app.load("lib/server/supabase.ts");
  await enforceLimit(new Request("https://saasfolio.tech/api/inquiries", { headers: { "cf-connecting-ip": "1.1.1.1", "x-forwarded-for": "2.2.2.2" } }), "test");
  await enforceLimit(new Request("https://saasfolio.tech/api/inquiries", { headers: { "cf-connecting-ip": "3.3.3.3", "x-forwarded-for": "4.4.4.4" } }), "test");
  assert.equal(app.limits[0].bucket_key, app.limits[1].bucket_key);
  process.env.TRUSTED_CLIENT_IP_HEADER = "cf-connecting-ip";
  await enforceLimit(new Request("https://saasfolio.tech/api/inquiries", { headers: { "cf-connecting-ip": "1.1.1.1" } }), "test");
  await enforceLimit(new Request("https://saasfolio.tech/api/inquiries", { headers: { "cf-connecting-ip": "3.3.3.3" } }), "test");
  assert.notEqual(app.limits[2].bucket_key, app.limits[3].bucket_key);
  delete process.env.TRUSTED_CLIENT_IP_HEADER;
});

test("submitted websites reject private addresses, credentials and local-name bypasses", () => {
  const { website } = platform().load("lib/server/http.ts");
  for (const url of ["https://127.0.0.1", "https://[::ffff:127.0.0.1]", "https://admin:secret@example.com", "https://example.internal.", "https://x.localhost", "https://host.home.arpa"]) assert.throws(() => website({ url }, "url"));
  assert.equal(website({ url: "https://example.com./pricing?coupon=SAVE" }, "url"), "https://example.com/pricing?coupon=SAVE");
});

const brandSubmission = {
  kind: "submission", submissionType: "brand", toolName: "Example Studio",
  websiteUrl: "https://example.com", pricingUrl: "https://example.com/pricing",
  tagline: "A collaborative publishing workspace for small teams planning and reviewing their next website.",
  differentiator: "Example Studio helps a small publishing team collect website ideas, assign a reviewer and keep a record of launch decisions. Teams can use a shared project to prepare content and export their work. It requires an internet connection and does not replace the team's hosting provider.",
  categorySlug: "productivity", pricingModel: "Freemium",
  keyFeatures: ["Shared editorial planning", "Project review assignments", "Exportable launch records"],
  contactName: "Example Founder", founderEmail: "founder@example.com", relationship: "Founder / owner", consent: true,
};

test("brand verification requires exact domain proof and qualifying website evidence", async () => {
  const receipt = "92aa27bf-1b80-4de7-a7dc-6fc50c3af820";
  const requestBrand = { receipt, email: brandSubmission.founderEmail };
  const approvedId = "d35ea303-0fe5-4def-9d17-a992c83a7ba5";
  let records = [], blockedSource = false;
  const fetched = [];
  const options = {
    selectedRows: { inquiries: { status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: brandSubmission }, brand_listings: null },
    rpc: { approve_brand_listing: { data: approvedId, error: null } },
    overrides: {
      "node:dns/promises": { Resolver: class {
        async resolveTxt(name) { assert.equal(name, "_saasfolio.example.com."); return records; }
      } },
      "@/lib/published-catalog": { getPublishedTools: () => [] },
      "@/lib/server/source-fetch.mjs": { pinnedPublicPage: async url => {
        fetched.push(url);
        if (url.endsWith("/robots.txt")) return { status: blockedSource ? 403 : 404, url };
        return { status: 200, url, html: url.endsWith("/pricing")
          ? `<title>Example Studio pricing</title><p>${"Compare our plans and documentation for your project. ".repeat(8)}</p>`
          : `<title>Example Studio workspace</title><p>${"Collaborate in the Example Studio workspace with your team. ".repeat(5)}</p>` };
      } },
    },
  };
  const previousSecret = process.env.RATE_LIMIT_SECRET;
  process.env.RATE_LIMIT_SECRET = "a".repeat(64);
  try {
    const app = platform(options);
    const route = app.load("app/api/brands/verify/route.ts");
    const post = async action => {
      const response = await route.POST(request("/api/brands/verify", { ...requestBrand, action }));
      assert.equal(response.status, 200);
      return response.json();
    };
    const instructions = await post("instructions");
    assert.equal(instructions.dnsName, "_saasfolio.example.com");
    assert.match(instructions.dnsValue, /^saasfolio=[a-f0-9]{64}$/);
    assert.equal(instructions.approved, false);
    records = [[instructions.dnsValue + "-invalid"]];
    assert.equal((await post("verify")).status, "record_not_found");
    assert.deepEqual(fetched, []);
    records = [[instructions.dnsValue.slice(0, 12), instructions.dnsValue.slice(12)]];
    blockedSource = true;
    assert.equal((await post("verify")).approved, false);
    assert.equal(app.rpcCalls.some(call => call.name === "approve_brand_listing"), false);
    blockedSource = false;
    assert.equal((await post("verify")).approved, true);
    assert.deepEqual(app.rpcCalls.filter(call => call.name === "approve_brand_listing").map(call => call.args), [{
      receipt, reviewed_at: options.selectedRows.inquiries.updated_at, listing_host: "example.com",
      listing_slug: "example-studio", reviewed_catalog_slug: null, method: "automatic",
    }]);
  } finally {
    if (previousSecret === undefined) delete process.env.RATE_LIMIT_SECRET;
    else process.env.RATE_LIMIT_SECRET = previousSecret;
  }
});

async function withResend(run) {
  const sent = [], previous = { fetch: globalThis.fetch, key: process.env.RESEND_API_KEY, from: process.env.TRANSACTIONAL_FROM_EMAIL, secret: process.env.RATE_LIMIT_SECRET };
  process.env.RESEND_API_KEY = "re_test_key"; process.env.TRANSACTIONAL_FROM_EMAIL = "SaaSFolio <brands@saasfolio.tech>"; process.env.RATE_LIMIT_SECRET = "a".repeat(64);
  globalThis.fetch = async (url, init) => { sent.push({ url, headers: init.headers, body: JSON.parse(init.body) }); return new Response("{}", { status: 200 }); };
  try { await run(sent); } finally {
    globalThis.fetch = previous.fetch;
    for (const [name, value] of [["RESEND_API_KEY", previous.key], ["TRANSACTIONAL_FROM_EMAIL", previous.from], ["RATE_LIMIT_SECRET", previous.secret]]) {
      if (value === undefined) delete process.env[name]; else process.env[name] = value;
    }
  }
}

test("a saved brand submission emails the submitter its DNS verification record once", async () => {
  await withResend(async sent => {
    const id = "92aa27bf-1b80-4de7-a7dc-6fc50c3af820";
    const app = platform({ rpc: { save_brand_submission: { data: id, error: null } } });
    const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...brandSubmission, submissionKey: "6d69cf02-f8c1-4b43-a2ad-1322f266499c" }));
    assert.equal(response.status, 201);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].url, "https://api.resend.com/emails");
    assert.deepEqual(sent[0].body.to, [brandSubmission.founderEmail]);
    assert.equal(sent[0].headers["Idempotency-Key"], `brand-received:${id}`);
    assert.match(sent[0].body.text, /_saasfolio\.example\.com/);
    assert.match(sent[0].body.text, /saasfolio=[a-f0-9]{64}/);
    assert.doesNotMatch(sent[0].body.html, /<script/i);
  });
});

test("a failed email never turns a saved brand submission into an error", async () => {
  await withResend(async () => {
    globalThis.fetch = async () => { throw new Error("network down"); };
    const app = platform({ rpc: { save_brand_submission: { data: "92aa27bf-1b80-4de7-a7dc-6fc50c3af820", error: null } } });
    const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...brandSubmission, submissionKey: "6d69cf02-f8c1-4b43-a2ad-1322f266499c" }));
    assert.equal(response.status, 201);
  });
});

test("automated brand review approves a DNS-proven brand and schedules another check for an unconfirmed one", async () => {
  await withResend(async sent => {
    const verified = "92aa27bf-1b80-4de7-a7dc-6fc50c3af820", unproven = "0f4c7a51-2c3e-4f5b-9a8d-1b2c3d4e5f60";
    const other = { ...brandSubmission, toolName: "Other Tool", websiteUrl: "https://other.example.org", pricingUrl: "https://other.example.org/pricing" };
    let dnsValue;
    const app = platform({
      rows: { inquiries: [
        { id: verified, email: brandSubmission.founderEmail, status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: brandSubmission },
        { id: unproven, email: "someone@example.org", status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: other },
        { id: "11111111-2222-4333-8444-555555555555", email: "x@example.net", status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: { ...brandSubmission, redacted: true } },
      ] },
      selectedRows: { brand_listings: null },
      rpc: { approve_brand_listing: { data: "d35ea303-0fe5-4def-9d17-a992c83a7ba5", error: null } },
      overrides: {
        "node:dns/promises": { Resolver: class { async resolveTxt(name) { return name === "_saasfolio.example.com." ? [[dnsValue]] : []; } } },
        "@/lib/published-catalog": { getPublishedTools: () => [] },
        "@/lib/server/source-fetch.mjs": { pinnedPublicPage: async url => url.endsWith("/robots.txt") ? { status: 404, url } : { status: 200, url, html: url.endsWith("/pricing")
          ? `<title>Example Studio pricing</title><p>${"Compare our plans and documentation for your project. ".repeat(8)}</p>`
          : `<title>Example Studio workspace</title><p>${"Collaborate in the Example Studio workspace with your team. ".repeat(5)}</p>` } },
      },
    });
    dnsValue = app.load("lib/server/brand-verification.ts").brandDnsInstructions(verified, brandSubmission.founderEmail, brandSubmission).dnsValue;
    const summary = await app.load("lib/server/brand-listings.ts").reviewPendingBrandSubmissions();
    assert.deepEqual(summary, { checked: 2, approved: 1, declined: 0, retry: 1, unavailable: 0 });
    const [waiting] = app.writes.filter(write => write.action === "update");
    assert.equal(waiting.value.status, "reviewing"); assert.equal(waiting.value.payload.review.attempts, 1);
    assert.ok(waiting.filters.some(([key, value]) => key === "updated_at" && value === "2026-11-23T00:00:00Z"), "The decision is compare-and-set");
    const approvals = app.rpcCalls.filter(call => call.name === "approve_brand_listing");
    assert.equal(approvals.length, 1);
    assert.equal(approvals[0].args.receipt, verified);
    assert.equal(approvals[0].args.method, "automatic");
    assert.equal(sent.length, 1);
    assert.deepEqual(sent[0].body.to, [brandSubmission.founderEmail]);
    assert.match(sent[0].body.subject, /Example Studio is now listed/);
    assert.equal(sent[0].headers["Idempotency-Key"], `brand-approved:${verified}`);
  });
});

test("automated brand review approves a genuine brand without DNS only when its official site confirms the submission", async () => {
  await withResend(async sent => {
    const genuine = "92aa27bf-1b80-4de7-a7dc-6fc50c3af820", risky = "0f4c7a51-2c3e-4f5b-9a8d-1b2c3d4e5f60", mismatched = "3c9d2e1f-4a5b-4c6d-8e7f-0a1b2c3d4e5f";
    const site = host => ({ websiteUrl: `https://${host}`, pricingUrl: `https://${host}/pricing` });
    const app = platform({
      rows: { inquiries: [
        { id: genuine, email: brandSubmission.founderEmail, status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: { ...brandSubmission, ...site("example.com") } },
        { id: risky, email: "team@example.org", status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: { ...brandSubmission, ...site("example.org"), tagline: "A crypto casino workspace for small teams planning and reviewing their next website." } },
        { id: mismatched, email: "team@example.net", status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: { ...brandSubmission, ...site("example.net"), tagline: "An inventory scanner that tracks warehouse pallets and barcode labels automatically." } },
      ] },
      selectedRows: { brand_listings: null },
      rpc: { approve_brand_listing: { data: "d35ea303-0fe5-4def-9d17-a992c83a7ba5", error: null } },
      overrides: {
        "node:dns/promises": { Resolver: class { async resolveTxt() { return []; } } },
        "@/lib/published-catalog": { getPublishedTools: () => [] },
        "@/lib/server/source-fetch.mjs": { pinnedPublicPage: async url => url.endsWith("/robots.txt") ? { status: 404, url } : { status: 200, url, html: url.endsWith("/pricing")
          ? `<title>Example Studio pricing</title><p>${"Compare our plans and documentation for your project. ".repeat(8)}</p>`
          : `<title>Example Studio workspace</title><p>${"Example Studio is a collaborative publishing workspace for small teams planning and reviewing their next website. ".repeat(3)}</p>` } },
      },
    });
    const summary = await app.load("lib/server/brand-listings.ts").reviewPendingBrandSubmissions();
    assert.deepEqual(summary, { checked: 3, approved: 1, declined: 1, retry: 1, unavailable: 0 });
    const decisions = app.writes.filter(write => write.action === "update").map(write => [write.filters.find(([key]) => key === "id")[1], write.value.status]);
    assert.deepEqual(decisions, [[risky, "rejected"], [mismatched, "reviewing"]]);
    const approvals = app.rpcCalls.filter(call => call.name === "approve_brand_listing");
    assert.deepEqual(approvals.map(call => call.args.receipt), [genuine]);
    assert.equal(approvals[0].args.method, "automatic");
    assert.deepEqual(sent.map(mail => [mail.body.to[0], mail.headers["Idempotency-Key"]]), [[brandSubmission.founderEmail, `brand-approved:${genuine}`], ["team@example.org", `brand-declined:${risky}`]]);
    assert.match(sent[1].body.text, /Reason: SaaSFolio does not list gambling/);
  });
});

test("an unconfirmed brand is declined only on its last check, and is left alone until that check is due", async () => {
  await withResend(async sent => {
    const id = "92aa27bf-1b80-4de7-a7dc-6fc50c3af820", fetched = [];
    const review = (attempts, due) => ({ decision: "checking", attempts, reason: "Earlier reason", checkedAt: "2026-11-23T00:00:00Z", nextCheckAt: new Date(Date.now() + due).toISOString() });
    const run = async stored => {
      const app = platform({
        rows: { inquiries: [{ id, email: brandSubmission.founderEmail, status: "reviewing", updated_at: "2026-11-23T00:00:00Z", payload: { ...brandSubmission, review: stored } }] },
        selectedRows: { brand_listings: null },
        overrides: {
          "node:dns/promises": { Resolver: class { async resolveTxt() { return []; } } },
          "@/lib/published-catalog": { getPublishedTools: () => [] },
          "@/lib/server/source-fetch.mjs": { pinnedPublicPage: async url => { fetched.push(url); throw new Error("connection refused"); } },
        },
      });
      return { summary: await app.load("lib/server/brand-listings.ts").reviewPendingBrandSubmissions(), writes: app.writes };
    };
    const early = await run(review(3, 60_000));
    assert.equal(early.summary.checked, 0); assert.deepEqual(early.writes, []); assert.deepEqual(fetched, []);
    const third = await run(review(2, -60_000));
    assert.equal(third.summary.retry, 1); assert.equal(third.writes[0].value.status, "reviewing"); assert.equal(sent.length, 0);
    const last = await run(review(3, -60_000));
    assert.equal(last.summary.declined, 1); assert.equal(last.writes[0].value.status, "rejected");
    assert.match(last.writes[0].value.payload.review.reason, /could not open/);
    assert.equal(sent.length, 1);
  });
});

test("the brand directory carries approval dates, and still works without them", async () => {
  const row = { slug: "example-studio", host: "example.com", name: "Example Studio", website: "https://example.com/", category_slug: "productivity", description: "A workspace", pricing_model: "Free", sponsored: false };
  for (const added of [{ data: [{ slug: row.slug, approved_at: "2026-12-31T04:58:14Z" }], error: null }, { data: null, error: { message: "down" } }]) {
    const query = { select: () => query, order: () => query, limit: () => query, abortSignal: () => Promise.resolve(added) };
    const db = { rpc: () => ({ abortSignal: () => Promise.resolve({ data: [row], error: null }) }), from: () => query };
    const app = platform({ overrides: {
      "@/lib/published-catalog": { getPublishedTools: () => [] },
      "@/lib/server/supabase": { isSupabaseConfigured: () => true, serviceClient: () => db },
    } });
    const [brand] = await app.load("lib/server/brand-listings.ts").includeApprovedBrands([]);
    assert.equal(brand.pricingModel, "Free");
    assert.equal(brand.addedAt, added.data?.[0].approved_at);
  }
});

test("a brand whose website is already listed is declined as a duplicate", async () => {
  await withResend(async () => {
    const app = platform({
      rows: { inquiries: [{ id: "92aa27bf-1b80-4de7-a7dc-6fc50c3af820", email: brandSubmission.founderEmail, status: "pending", updated_at: "2026-11-23T00:00:00Z", payload: brandSubmission }] },
      selectedRows: { brand_listings: null },
      overrides: {
        "node:dns/promises": { Resolver: class { async resolveTxt() { return []; } } },
        "@/lib/published-catalog": { getPublishedTools: () => [{ slug: "other", name: "Other name", website: "https://www.example.com/" }] },
        "@/lib/server/source-fetch.mjs": { pinnedPublicPage: async () => { throw new Error("no page is needed"); } },
      },
    });
    const summary = await app.load("lib/server/brand-listings.ts").reviewPendingBrandSubmissions();
    assert.equal(summary.declined, 1);
    assert.match(app.writes[0].value.payload.review.reason, /already has a listing/);
  });
});

test("tagline confirmation needs most distinctive words on the official site", () => {
  const { siteConfirmsTagline } = platform({ overrides: { "@/lib/published-catalog": { getPublishedTools: () => [] } } }).load("lib/server/brand-review-rules.mjs");
  const site = "Nizlo remote monitoring and management for MSPs. Unlimited endpoints, Windows patch review, alerts.";
  assert.equal(siteConfirmsTagline("Remote monitoring and management with unlimited endpoints for Windows.", site), true);
  assert.equal(siteConfirmsTagline("The best crypto trading bot with guaranteed returns every single week.", site), false);
  assert.equal(siteConfirmsTagline("Nizlo RMM", site), false);
});

test("brand submission needs no account and persists an editorial intake, never a publication", async () => {
  const app = platform();
  const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", {
    ...brandSubmission, verified: true, reviewStatus: "published", rating: 5,
  }));
  assert.equal(response.status, 201);
  assert.ok((await response.json()).id);
  assert.equal(app.writes.length, 1);
  const saved = app.writes[0];
  assert.equal(saved.table, "inquiries");
  assert.equal(saved.value.email, "founder@example.com");
  assert.equal(saved.value.payload.submissionType, "brand");
  assert.equal(saved.value.payload.reviewStatus, "pending");
  assert.equal(saved.value.payload.category, "Productivity & Knowledge Hubs");
  assert.deepEqual(saved.value.payload.keyFeatures, brandSubmission.keyFeatures);
  assert.equal(saved.value.payload.verified, undefined);
  assert.equal(saved.value.payload.rating, undefined);
});

test("brand intake keeps the supplied contact separate from an unrelated signed-in account", async () => {
  const app = platform({ user: testUser });
  assert.equal((await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", brandSubmission))).status, 201);
  assert.equal(app.writes[0].value.email, brandSubmission.founderEmail);
});

test("brand intake rejects missing consent, unsafe links and incomplete or fabricated product fields", async () => {
  for (const fields of [
    { consent: false }, { consent: "true" }, { categorySlug: "made-up" }, { pricingModel: "Unlimited" },
    { relationship: "Verified founder" }, { founderEmail: "invalid" }, { contactName: "" },
    { websiteUrl: "https://127.0.0.1" }, { pricingUrl: "javascript:alert(1)" },
    { tagline: "Too short" }, { differentiator: "Not enough context" },
    { keyFeatures: ["One feature"] }, { keyFeatures: ["Same feature", "same feature", "Another feature"] },
    { keyFeatures: ["Short", "Valid feature", { evil: "object" }] },
  ]) {
    const app = platform();
    const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...brandSubmission, ...fields }));
    assert.equal(response.status, 400, JSON.stringify(fields));
    assert.equal(app.writes.length, 0);
  }
});

test("brand intake reports spam, rate-limit and persistence failures without false success", async () => {
  for (const [options, fields, status] of [
    [{}, { companyWebsite: "spam" }, 400], [{ limited: true }, {}, 429],
    [{ limitFailure: true }, {}, 503], [{ writeFailure: true }, {}, 503],
  ]) {
    const app = platform(options);
    const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...brandSubmission, ...fields }));
    assert.equal(response.status, status);
    assert.equal((await response.json()).id, undefined);
  }
});

test("preparing a brand draft excludes personal data and leaves the editorial review date blank", () => {
  const { brandDraftFromSubmission } = platform().load("lib/brand-submission.ts");
  const draft = brandDraftFromSubmission(brandSubmission);
  assert.equal(draft.slug, "example-studio");
  assert.equal(draft.payload.description, brandSubmission.tagline);
  assert.equal(brandDraftFromSubmission({ ...brandSubmission, pricingModel: "Free" }).payload.pricingModel, "Freemium", "Catalog profiles have no Free value");
  assert.equal(draft.payload.longDescription, brandSubmission.differentiator);
  assert.equal(draft.payload.reviewedAt, "");
  assert.equal(draft.payload.founderEmail, undefined);
  assert.equal(draft.payload.contactName, undefined);
});

test("brand request retries use one private RPC receipt and a stable normalized fingerprint", async () => {
  const id = "92aa27bf-1b80-4de7-a7dc-6fc50c3af820";
  const app = platform({ rpc: { save_brand_submission: { data: id, error: null } } });
  const route = app.load("app/api/inquiries/route.ts");
  const payload = { ...brandSubmission, submissionKey: "6d69cf02-f8c1-4b43-a2ad-1322f266499c" };
  for (let i = 0; i < 2; i++) {
    const response = await route.POST(request("/api/inquiries", payload));
    assert.equal(response.status, 201);
    assert.equal((await response.json()).id, id);
  }
  const writes = app.rpcCalls.filter(call => call.name === "save_brand_submission");
  assert.equal(writes.length, 2);
  assert.equal(writes[0].args.request_fingerprint, writes[1].args.request_fingerprint);
  assert.equal(writes[0].args.request_email, brandSubmission.founderEmail);
  assert.equal(writes[0].args.request_payload.reviewStatus, "pending");
  assert.equal(app.writes.length, 0, "The keyed route does not also insert a second inquiry");
});
test("keyed brand intake rejects malformed keys, storage failures and conflicting reuse", async () => {
  for (const value of ["not-a-uuid", "00000000-0000-0000-0000-000000000000", ""]) {
    const app = platform();
    assert.equal((await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...brandSubmission, submissionKey: value }))).status, 400);
    assert.equal(app.writes.length, 0);
  }
  for (const [rpc, status] of [[{ data: null, error: { code: "23505" } }, 409], [{ data: null, error: { code: "PGRST202" } }, 503], [{ data: true, error: null }, 503]]) {
    const app = platform({ rpc: { save_brand_submission: rpc } });
    const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...brandSubmission, submissionKey: "6d69cf02-f8c1-4b43-a2ad-1322f266499c" }));
    assert.equal(response.status, status);
    assert.equal((await response.json()).id, undefined, "Unconfirmed persistence never produces a receipt");
  }
});
test("valid multilingual brand details fit the documented form limits", async () => {
  const app = platform();
  const response = await app.load("app/api/inquiries/route.ts").POST(request("/api/inquiries", { ...brandSubmission, differentiator: "界".repeat(8000) }));
  assert.equal(response.status, 201);
  assert.equal(app.writes[0].value.payload.differentiator.length, 8000);
});

test("submitted names cannot carry links, addresses or extra lines into emails", () => {
  const { readBrandSubmission } = platform().load("lib/server/brand-submission.ts");
  const valid = brandSubmission;
  for (const toolName of ["Cal.com", "Node.js", "Node.js Studio", "Example.com Teams", "Café & Co – Studio", "Yahoo!", "St. Louis Apps"]) assert.equal(readBrandSubmission({ ...valid, toolName }).payload.toolName, toolName);
  for (const name of ["Win at https://evil.example", "Pay at evil.com now", "Pay at evil.com/login", "Pay at evil。com now", "Pay at evil．com now", "evil.com/login", "Prize:evil.com", "www.evil.example prize", "Mail me@evil.example", "Studio\nYour account is locked", "Studio\r\nBcc: x"]) {
    assert.throws(() => readBrandSubmission({ ...valid, toolName: name }), /brand name without links/);
    assert.throws(() => readBrandSubmission({ ...valid, contactName: name }), /contact name without links/);
  }
  // Names saved before this check are still unlinked when an email is written.
  const { brandReceivedEmail, brandApprovedEmail } = platform().load("lib/server/transactional-email.ts");
  const input = { to: "a@example.com", brand: "Pay at evil.com/login", receipt: "r", dnsName: "_saasfolio.example.com", dnsValue: "saasfolio=x" };
  for (const message of [brandReceivedEmail(input), brandApprovedEmail(input)]) {
    for (const part of [message.subject, message.text, message.html]) assert.equal(part.includes("evil.com"), part !== message.subject && message.subject.includes("now listed") && /q=[^"\s]*evil\.com/.test(part));
  }
});
