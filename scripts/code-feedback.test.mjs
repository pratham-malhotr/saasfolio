import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

// Real routes, catalog and storage logic; only Supabase and visitor codes are replaced.
const catalog = Object.fromEntries(["lib/data/tools-data", "lib/data/deals-data"].map(path => [`@/${path}`, loadCatalogModule(`${path}.ts`)]));
const listedDeal = catalog["@/lib/data/deals-data"].DEALS_DATA.find(deal => deal.code);
const partner = { toolSlug: "julius-ai", code: "PRATHAM50OFFYJ" };
const visitor = { toolSlug: "beehiiv", code: "Friend10" };
const DAY = 86_400_000, day = ago => new Date(Date.now() - ago * DAY).toISOString().slice(0, 10);
const read = (row, path) => row?.[path];
const contains = (value, part) => Object.entries(part).every(([name, item]) => value?.[name] === item);

function harness({ databaseError, limited, visitorCodes = [visitor], inbox } = {}) {
  const state = { rows: [], selects: 0, limits: [], databaseError, beforeWrite: undefined };
  const from = () => {
    const filters = []; let action = "select", value, slice = [0, 999];
    const run = async () => {
      if (action === "select") state.selects += 1;
      if (state.databaseError) return { data: null, error: state.databaseError };
      if (action !== "select") await state.beforeWrite?.(action);
      if (action === "insert") {
        if (state.rows.some(row => row.id === value.id)) return { data: null, error: { code: "23505" } };
        state.rows.push(structuredClone(value)); return { data: null, error: null };
      }
      const rows = state.rows.filter(row => filters.every(filter => filter(row)));
      if (action === "update") rows.forEach(row => Object.assign(row, structuredClone(value)));
      return { data: structuredClone(action === "select" ? rows.slice(slice[0], slice[1] + 1) : rows), error: null };
    };
    const query = {
      select: () => query, order: () => query, abortSignal: () => query, range: (start, end) => { slice = [start, end]; return query; },
      insert: next => { action = "insert"; value = next; return query; }, update: next => { action = "update"; value = next; return query; },
      eq: (name, wanted) => { filters.push(row => read(row, name) === wanted); return query; },
      gte: (name, wanted) => { filters.push(row => read(row, name) >= wanted); return query; },
      contains: (name, wanted) => { filters.push(row => contains(read(row, name), wanted)); return query; },
      maybeSingle: async () => { const { data, error } = await run(); return { data: data?.[0] ?? null, error }; },
      then: (done, fail) => run().then(done, fail),
    };
    return query;
  };
  delete globalThis[Symbol.for("saasfolio.codeFeedback")];
  const shared = {
    "server-only": {}, ...catalog, "next/server": { NextResponse: Response },
    "@/lib/server/supabase": {
      isSupabaseConfigured: () => true, serviceClient: () => ({ from }), publicUser: user => user,
      canTellVisitorsApart: request => Boolean(request.headers.get("x-real-ip")),
      enforceLimit: async (_request, action, max) => { state.limits.push([action, max]); if (limited) throw new shared["@/lib/server/http"].HttpError(429, "Too many attempts."); },
    },
    "@/lib/server/community-codes": { getCommunityCodes: async slug => visitorCodes.filter(item => item.toolSlug === slug) },
    "@/lib/server/staff": { requireStaff: async () => ({ client: { rpc: async () => inbox } }), rpcValue: value => value },
  };
  shared["@/lib/server/http"] = loadCatalogModule("lib/server/http.ts", shared);
  shared["@/lib/server/code-feedback"] = loadCatalogModule("lib/server/code-feedback.ts", shared);
  const route = loadCatalogModule("app/api/codes/feedback/route.ts", shared);
  return Object.assign(state, shared["@/lib/server/code-feedback"], {
    vote: (body, origin = "https://saasfolio.tech", address = "") => route.POST(new Request("https://saasfolio.tech/api/codes/feedback", { method: "POST", headers: { "Content-Type": "application/json", Origin: origin, ...(address ? { "X-Real-IP": address } : {}) }, body: JSON.stringify(body) })),
    inbox: () => loadCatalogModule("app/api/admin/inquiries/route.ts", shared).GET(new Request("https://saasfolio.tech/api/admin/inquiries")),
  });
}

test("votes on sourced, partner and visitor codes share one private row per code and day", async () => {
  const app = harness();
  for (const listed of [{ toolSlug: listedDeal.toolSlug, code: listedDeal.code }, partner, visitor]) {
    assert.equal((await app.vote({ ...listed, worked: true })).status, 200, listed.code);
    assert.equal((await app.vote({ ...listed, code: listed.code.toLowerCase(), worked: false, email: "me@example.org" })).status, 200);
  }
  assert.equal(app.rows.length, 3);
  const row = app.rows[2];
  assert.deepEqual(row.payload, { submissionType: "code-feedback", ...visitor, day: day(0), worked: 1, failed: 1 });
  assert.deepEqual(Object.keys(row).sort(), ["created_at", "email", "id", "kind", "payload", "status", "updated_at"]);
  assert.match(row.id, /^[a-f0-9]{8}-[a-f0-9]{4}-8[a-f0-9]{3}-8[a-f0-9]{3}-[a-f0-9]{12}$/);
  assert.equal(row.kind, "submission"); assert.equal(row.status, "resolved"); assert.equal(row.email, "code-feedback@invalid");
  assert.doesNotMatch(JSON.stringify(app.rows), /example\.org/);
  assert.deepEqual(app.limits[0], ["code-feedback", 30]);
  assert.deepEqual(app.codeReports(await app.getCodeFeedback(visitor.toolSlug), "FRIEND10"), { worked: 1, failed: 1 });
});

test("unknown brands and unlisted codes get one 404, and bad requests save nothing", async () => {
  const app = harness(), errors = new Set();
  for (const body of [{ toolSlug: "not-a-brand", code: "SAVE50" }, { toolSlug: "__proto__", code: "SAVE50" }, { toolSlug: "beehiiv", code: "NOPE" }, { toolSlug: "hostinger", code: visitor.code }, { toolSlug: "beehiiv", code: "<b>" }]) {
    const response = await app.vote({ ...body, worked: true });
    assert.equal(response.status, 404, JSON.stringify(body)); errors.add((await response.json()).error);
  }
  assert.equal(errors.size, 1);
  for (const body of [{ ...visitor }, { ...visitor, worked: "true" }, { code: visitor.code, worked: true }, { toolSlug: visitor.toolSlug, worked: true }]) assert.equal((await app.vote(body)).status, 400, JSON.stringify(body));
  assert.equal((await app.vote({ ...visitor, worked: true }, "https://attacker.example")).status, 403);
  assert.equal((await harness({ limited: true }).vote({ ...visitor, worked: true })).status, 429);
  assert.equal(app.rows.length, 0);
});

test("simultaneous votes are all counted in one row", async () => {
  const app = harness();
  const responses = await Promise.all([true, true, false].map(worked => app.vote({ ...visitor, worked })));
  assert.deepEqual(responses.map(response => response.status), [200, 200, 200]);
  assert.equal(app.rows.length, 1); assert.equal(app.rows[0].payload.worked, 2); assert.equal(app.rows[0].payload.failed, 1);
});

test("a vote that keeps losing the compare-and-set reports failure and overwrites nothing", async () => {
  const app = harness(); await app.vote({ ...visitor, worked: true });
  let version = 0;
  app.beforeWrite = () => { app.rows[0].updated_at = `2030-01-01T00:00:00.${String(++version).padStart(3, "0")}Z`; };
  assert.equal((await app.vote({ ...visitor, worked: false })).status, 503);
  assert.equal(app.rows[0].payload.failed, 0);
});

test("totals cover 30 days, add up across days and pages, and ignore rejected or malformed rows", async () => {
  const app = harness();
  const row = (ago, payload = {}, fields = {}) => ({ id: String(app.rows.length), kind: "submission", status: "resolved", updated_at: new Date(Date.now() - ago * DAY).toISOString(), payload: { submissionType: "code-feedback", toolSlug: "beehiiv", code: "Friend10", day: day(ago), worked: 1, failed: 2, ...payload }, ...fields });
  app.rows.push(row(0), row(29), row(30), row(45), row(0, {}, { status: "rejected" }), row(0, { submissionType: "code" }), row(0, { worked: -5, failed: "9" }), row(0, { day: day(-2) }), row(0, { toolSlug: 4 }), row(0, { redacted: true, toolSlug: undefined }));
  assert.deepEqual(await app.getCodeFeedback("beehiiv"), { friend10: { worked: 2, failed: 4 } });
  assert.deepEqual(await app.getCodeFeedback("hostinger"), {});
  assert.equal(app.selects, 1, "brands share one cached query");
  assert.equal(app.codeReports({}, "constructor"), undefined);

  const large = harness();
  for (let index = 0; index < 1500; index++) large.rows.push({ ...row(0), id: String(index) });
  assert.deepEqual(await large.getCodeFeedback("beehiiv"), { friend10: { worked: 1500, failed: 3000 } });
});

test("a storage outage gives pages no totals, without repeated queries, and voters a 503", async () => {
  const app = harness({ databaseError: { message: "exceed_egress_quota", code: "402" } });
  assert.deepEqual(await app.getCodeFeedback("beehiiv"), {}); assert.deepEqual(await app.getCodeFeedback("hostinger"), {});
  assert.equal(app.selects, 1);
  const response = await app.vote({ ...visitor, worked: true });
  assert.equal(response.status, 503); assert.match((await response.json()).error, /could not be saved/);
});

test("the staff inbox leaves vote totals out and stops where they begin", async () => {
  const inquiry = index => ({ id: `i${index}`, created_at: "2026-12-01T00:00:00Z", payload: { submissionType: "code" } });
  const votes = { id: "v", created_at: "2000-01-01T00:00:00Z", payload: { submissionType: "code-feedback" } };
  const full = await (await harness({ inbox: Array.from({ length: 50 }, (_, index) => inquiry(index)) }).inbox()).json();
  assert.equal(full.inquiries.length, 50); assert.equal(full.nextCursor, "2026-12-01T00:00:00Z|i49");
  const tail = await (await harness({ inbox: [inquiry(0), ...Array(49).fill(votes)] }).inbox()).json();
  assert.deepEqual(tail.inquiries.map(item => item.id), ["i0"]); assert.equal(tail.nextCursor, null);
});

test("counts appear from three reports and the caution from five, without percentages", () => {
  const loaded = { exports: {} };
  const source = ts.transpileModule(readFileSync(new URL("../components/deals/CodeFeedback.tsx", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } }).outputText;
  new Function("require", "module", "exports", source)(createRequire(import.meta.url), loaded, loaded.exports);
  const html = reports => renderToStaticMarkup(createElement(loaded.exports.CodeFeedback, { ...visitor, reports }));
  for (const reports of [undefined, { worked: 1, failed: 1 }]) assert.doesNotMatch(html(reports), /Visitor reports|Most recent/);
  assert.match(html({ worked: 1, failed: 2 }), /Visitor reports, last 30 days: 1 worked, 2 didn’t/);
  assert.doesNotMatch(html({ worked: 0, failed: 4 }), /Most recent/); assert.doesNotMatch(html({ worked: 3, failed: 3 }), /Most recent/);
  assert.match(html({ worked: 2, failed: 3 }), /Most recent visitor reports say this code didn’t work/);
  assert.doesNotMatch(html({ worked: 9, failed: 90 }), /%/);
  assert.match(html(), /role="group" aria-label="Did code Friend10 work\?"/); assert.match(html(), /role="status" aria-live="polite"/);
  assert.equal(html().match(/<button type="button"/g).length, 2);
});

test("a visitor the server can recognise gets one report per code and day; a shared bucket does not", async () => {
  const app = harness();
  await app.vote({ ...visitor, worked: true }, undefined, "203.0.113.9");
  assert.deepEqual(app.limits.map(([action, max]) => [action, max]), [["code-feedback", 30], [`code-feedback:${visitor.toolSlug}:${visitor.code.toLowerCase()}`, 1]]);
  const shared = harness(); await shared.vote({ ...visitor, worked: true });
  assert.equal(shared.limits.length, 1);
});
