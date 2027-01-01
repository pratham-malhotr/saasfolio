// Open every page and call every API address the code brain knows, so nothing is left out
// when a page or API is added. Run against a local production build or the live site:
//
//   node scripts/audit-every-address.mjs http://127.0.0.1:3245
//   node scripts/audit-every-address.mjs https://saasfolio.tech --read-only
//
// Write addresses are only sent an empty request, which each of them must refuse. With
// --read-only they are skipped.
import assert from "node:assert/strict";
import { loadGraph, routeMatches } from "./brain/graph.mjs";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

const origin = new URL(process.argv[2] || "http://127.0.0.1:3245").origin, readOnly = process.argv.includes("--read-only");
const local = ["127.0.0.1", "localhost"].includes(new URL(origin).hostname);
assert.ok(readOnly || local, "Use --read-only for a site that is not on this computer");

const { getIndexableDiscountBrands } = loadCatalogModule("lib/brand-discounts.ts"), { getPublishedOffers } = loadCatalogModule("lib/published-catalog.ts");
const { DETAILED_ARTICLES } = loadCatalogModule("lib/data/articles-data.ts"), { COMPARISON_SLUGS } = loadCatalogModule("lib/data/comparisons-data.ts"), { CATEGORIES } = loadCatalogModule("lib/catalog-categories.ts"), { TOOLS_DATA } = loadCatalogModule("lib/data/tools-data.ts"), { AFFILIATE_PROGRAMS } = loadCatalogModule("lib/data/affiliate-links.ts");
const sample = (list, count = 3) => list.filter((_, index) => index % Math.max(1, Math.floor(list.length / count)) === 0).slice(0, count);
// Real values for the changing part of an address. A new pattern without one fails below.
const examples = {
  "/articles/[slug]": sample(DETAILED_ARTICLES.map(item => item.slug)), "/compare/[slug]": sample(COMPARISON_SLUGS), "/discounts/[slug]": sample(getIndexableDiscountBrands().map(item => item.slug)),
  "/deals/[slug]": sample(getPublishedOffers().map(item => item.slug)), "/deals/category/[slug]": CATEGORIES.map(item => item.slug), "/tools/[slug]": sample(TOOLS_DATA.map(item => item.slug)),
  "/go/[id]": Object.keys(AFFILIATE_PROGRAMS), "/community/[slug]": ["not-a-discussion"], "/u/[username]": ["not-a-member"], "/api/auth/[action]": ["session"],
  // Brands with a guide are sent to it; only brands approved in the database have their own short page.
  "/brands/[slug]": ["beehiiv"],
};
// Answers other than success that are right for a visitor who is not signed in.
const expected = { // With accounts switched off these send visitors on; otherwise the browser fills them in.
  "/community/[slug]": [200, 307, 404], "/u/[username]": [200, 307, 404],
  // Answers "accepted: false" rather than an error, so a page is never disturbed by it.
  "/api/telemetry": [202], "/api/count": [204], "/api/ready": [200, 503], "/api/health": [200] };
// These draw their form, heading included, in the browser.
const DRAWN_IN_BROWSER = ["/login", "/signup", "/reset-password"];
const CLOSED = [401, 403, 404, 503];

const nodes = loadGraph().nodes.filter(node => ["page", "endpoint"].includes(node.type)), jobs = [], problems = [], slow = [];
for (const node of nodes) {
  const [, method = "GET", pattern] = node.name.match(/^(?:([A-Z]+) )?(\/.*)$/);
  if (method !== "GET" && readOnly) continue;
  const values = pattern.includes("[") ? examples[pattern] : [undefined];
  if (!values?.length) { problems.push(`${node.name}: add an example for this address in scripts/audit-every-address.mjs`); continue; }
  for (const value of values) { const address = pattern.replace(/\[[^\]]+\]/, value ?? ""); assert.ok(routeMatches(pattern, address)); jobs.push({ node, method, pattern, address }); }
}

const site = new URL(origin).hostname.replace(/^www\./, "");
async function check({ node, method, pattern, address }) {
  const started = Date.now();
  let response, body;
  try {
    response = await fetch(origin + address, { method, redirect: "manual", signal: AbortSignal.timeout(20000), ...(method === "GET" ? {} : { headers: { "Content-Type": "application/json", Origin: origin.replace("127.0.0.1", "localhost") }, body: "{}" }) });
    body = await response.text();
  } catch (error) { problems.push(`${method} ${address}: no answer (${error.message})`); return; }
  const { status } = response, fail = message => problems.push(`${method} ${address}: ${message}`), time = Date.now() - started;
  if (time > 3000) slow.push(`${address} ${time} ms`);
  if (/Application error: a (?:client|server)-side exception|Internal Server Error/.test(body)) return fail("shows an application error");
  if (expected[pattern]) { if (!expected[pattern].includes(status)) fail(`answered ${status}`); return; }
  if (method !== "GET") { if (status < 400 || status >= 500 && status !== 503) fail(`an empty request was answered ${status} instead of being refused`); return; }
  if (pattern === "/go/[id]") {
    // Affiliate links must leave for the partner, or the click earns nothing.
    const target = response.headers.get("location");
    if (status !== 302 || !target?.startsWith("https://") || new URL(target).hostname.replace(/^www\./, "") === site) fail(`answered ${status} ${target || "without a destination"}`);
    return;
  }
  if (status >= 300 && status < 400) { const target = response.headers.get("location"); if (!target) return fail("redirects without a destination"); const next = new URL(target, origin); if (next.hostname.replace(/^www\./, "") === site || next.origin === origin) { const followed = await fetch(origin + next.pathname + next.search, { redirect: "follow", signal: AbortSignal.timeout(20000) }).catch(() => undefined); if (!followed?.ok) fail(`redirects to ${next.pathname}, which answered ${followed?.status ?? "nothing"}`); } return; }
  if (address.startsWith("/api/") || pattern === "/auth/callback" || pattern === "/newsletter/confirm") { if (status !== 200 && status !== 400 && !CLOSED.includes(status)) fail(`answered ${status}`); return; }
  if (status !== 200) return fail(`answered ${status}`);
  if (node.type === "page" && !address.includes(".") && !DRAWN_IN_BROWSER.includes(pattern) && !/<h1[\s>]/.test(body)) fail("has no main heading");
}
const queue = [...jobs];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await check(queue.shift()); }));
if (slow.length) console.log(`Slow answers (over 3 seconds):\n  ${slow.join("\n  ")}`);
if (problems.length) { console.error(`${problems.length} problems:\n  ${problems.join("\n  ")}`); process.exitCode = 1; }
else console.log(`Every address works: ${jobs.length} requests covering ${new Set(jobs.map(job => job.node.id)).size} of ${nodes.length} pages and API addresses${readOnly ? " (read-only)" : ""}.`);
