import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { loadCatalogModule } from "./lib/load-catalog.mjs";
import { buildGraph, routeMatches, ROOT } from "./brain/graph.mjs";
import { runChecks } from "./brain/checks.mjs";
import { mapData, writeMap } from "./brain/map.mjs";
import { context, find, flow, impact, indexGraph, search, trace } from "./brain/query.mjs";

const graph = buildGraph(), brain = indexGraph(graph);
/** The real graph with one fault planted in it. */
const broken = change => { const copy = structuredClone(graph); change(copy); return runChecks(indexGraph(copy)).errors; };

test("the project has no broken connections", () => {
  assert.deepEqual(runChecks(brain).errors, []);
});

test("a journey is followed from the page to the database table", () => {
  const path = trace(brain, "page /submit/offer", "table inquiries");
  for (const step of ["SubmitWizardClient", "POST /api/inquiries", "table inquiries"]) assert.ok(path.includes(step), step);
  assert.match(flow(brain, "POST /api/inquiries"), /Database tables[\s\S]*inquiries[\s\S]*api\.resend\.com/);
});

test("impact lists the addresses, pages and tests behind a shared function", () => {
  const answer = impact(brain, "enforceLimit");
  assert.match(answer, /Risk: HIGH/); assert.match(answer, /POST \/api\/codes\/status/); assert.match(answer, /\/submit\/offer/); assert.match(answer, /community-codes\.test\.mjs/);
  assert.match(context(brain, "enforceLimit"), /Used by[\s\S]*app\/api\/newsletter\/route\.ts/);
});

test("every brand and article on the site is in the brain, and joins by itself when added", () => {
  const { TOOLS_DATA } = loadCatalogModule("lib/data/tools-data.ts"), { DETAILED_ARTICLES } = loadCatalogModule("lib/data/articles-data.ts");
  for (const tool of TOOLS_DATA) assert.ok(brain.nodes.has(`brand ${tool.slug}`), tool.slug);
  for (const article of DETAILED_ARTICLES) assert.ok(brain.nodes.has(`article ${article.slug}`), article.slug);
  assert.equal(graph.nodes.filter(node => node.type === "brand").length, TOOLS_DATA.length);
  const answer = context(brain, "brand beehiiv");
  for (const part of ["affiliate partner", "category Growth & Marketing", "page /discounts/[slug]", "AFFILIATE_PROGRAMS"]) assert.ok(answer.includes(part), part);
  assert.doesNotMatch(impact(brain, "lib/data/affiliate-links.ts"), /brand Beehiiv/, "content links never count as code that breaks");
});

test("scheduled jobs lead to the scripts they run", () => {
  assert.match(trace(brain, "job refresh-offers.yml", "scripts/discover-codes.mjs"), /npm run catalog:discover-codes/);
});

test("names are found by words, and an unclear name lists the choices", () => {
  assert.ok(search(brain, "affiliate url").some(item => item.node.name === "affiliateUrlFor"));
  assert.throws(() => find(brain, "POST"), /Use one of these[\s\S]*#POST/);
  assert.throws(() => find(brain, "zzqqxx"), /Nothing in the project matches/);
});

test("addresses match their page patterns", () => {
  assert.ok(routeMatches("/discounts/[slug]", "/discounts/notion?x=1#codes")); assert.ok(!routeMatches("/discounts/[slug]", "/discounts")); assert.ok(!routeMatches("/api/codes/status", "/api/codes/feedback"));
  assert.ok(routeMatches("/docs/[...path]", "/docs/a/b")); assert.ok(!routeMatches("/docs/[...path]", "/docs")); assert.ok(routeMatches("/docs/[[...path]]", "/docs"));
});

test("planted faults are caught", () => {
  assert.match(broken(copy => copy.raw.broken.push({ file: "app/page.tsx", line: 1, address: "/nowhere" }))[0].message, /\/nowhere/);
  assert.match(broken(copy => { copy.nodes.push({ id: "table ghosts", type: "table", name: "ghosts", missing: true }); copy.edges.push({ from: "lib/server/supabase.ts#serviceClient", to: "table ghosts", kind: "queries" }); })[0].message, /no migration creates/);
  const leak = broken(copy => copy.edges.push({ from: "components/deals/CouponCode.tsx", to: "lib/server/supabase.ts", kind: "imports" }));
  assert.ok(leak.length && leak.every(item => item.check === "browser safety")); assert.match(leak[0].message, /lib\/server\/supabase\.ts/);
});

test("the map stays consistent with the graph", () => {
  const map = mapData(brain);
  assert.equal(map.nodes.length, graph.nodes.length); assert.ok(map.nodes.every(node => node.a >= 0));
  assert.ok(map.spots.length === map.nodes.length && map.spots.flat().every(value => Math.abs(value) < 2));
  assert.ok(map.edges.every(([from, to]) => map.nodes[from] && map.nodes[to]));
});

test("nothing is written on the map until a part is pointed at", () => {
  const page = readFileSync(writeMap(brain), "utf8");
  assert.equal(page.replace(/<(script|style|title)\b[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, "").trim(), "");
  assert.match(page, /#name\{[^}]*opacity:0/); assert.match(page, /<div id="name" role="status"><\/div>/);
  assert.doesNotMatch(page, /fillText|strokeText|innerHTML/);
  const data = JSON.parse(page.match(/const D=(\{.*?\}),\{nodes/)[1]);
  assert.ok(data.nodes.length === graph.nodes.length && data.nodes.every(node => node.n && node.k));
});

test("AI tools can ask over the project connection", async () => {
  const { command, args } = JSON.parse(readFileSync(`${ROOT}/.mcp.json`, "utf8")).mcpServers["saasfolio-brain"];
  const server = spawn(command, args, { cwd: ROOT, stdio: ["pipe", "pipe", "inherit"] });
  const ask = (id, method, params) => ({ jsonrpc: "2.0", id, method, params });
  server.stdin.end([ask(1, "initialize", {}), ask(2, "tools/list"), ask(3, "tools/call", { name: "brain_find", arguments: { text: "coupon codes" } }), ask(4, "tools/call", { name: "brain_impact", arguments: {} }), ask(5, "nothing")].map(item => JSON.stringify(item)).join("\n") + "\nnot json\n");
  let output = ""; for await (const chunk of server.stdout) output += chunk;
  const replies = output.trim().split("\n").map(line => JSON.parse(line)), reply = id => replies.find(item => item.id === id);
  assert.equal(replies.length, 6); assert.equal(reply(1).result.serverInfo.name, "saasfolio-brain"); assert.ok(reply(2).result.tools.every(tool => tool.annotations.readOnlyHint));
  assert.match(reply(3).result.content[0].text, /coupon-codes/); assert.equal(reply(4).result.isError, true); assert.equal(reply(5).error.code, -32601); assert.equal(reply(null).error.code, -32700);
});
