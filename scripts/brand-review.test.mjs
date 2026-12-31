import test from "node:test";
import assert from "node:assert/strict";
import { robotsAllows } from "./lib/offer-sources.mjs";
import { MAX_HTML, checkBrandSite, checkSubmission, ownSourcePage } from "../lib/server/brand-review-rules.mjs";

const brand = { name: "Example Studio", tagline: "A collaborative publishing workspace for small teams reviewing their website.", website: "https://example.com/", source: "https://example.com/pricing", domainProven: false };
const intro = "Example Studio is a collaborative publishing workspace for small teams reviewing their website. ";
const home = (body = "", title = "Example Studio") => `<title>${title}</title><p>${intro.repeat(8)}${body}</p>`;
const pricing = `<title>Plans</title><p>${"Compare our pricing plans and features for your project. ".repeat(8)}</p>`;
const site = (homeHtml, { detailHtml = pricing, robots = { status: 404 } } = {}) => ({ getPage: async url =>
  url.endsWith("/robots.txt") ? { ...robots, url } : { status: 200, url, html: url.endsWith("/pricing") ? detailHtml : homeHtml } });

test("a confirmed product passes, including one that announces a coming feature", async () => {
  assert.equal((await checkBrandSite(brand, site(home()))).outcome, "pass");
  assert.equal((await checkBrandSite(brand, site(home("Mobile app: coming soon. ")))).outcome, "pass");
});

test("a placeholder, parked or bot-protected site is retried, never approved", async () => {
  for (const html of ["<title>Example Studio</title><p>Coming soon</p>", home("", "Example Studio - Coming soon"), "<title>Just a moment...</title>", "<title>Example Studio</title>This domain is for sale"]) {
    assert.equal((await checkBrandSite(brand, site(html))).outcome, "retry");
  }
});

test("outages and robots rules are retried, because they may be temporary", async () => {
  assert.equal((await checkBrandSite(brand, { getPage: async () => { throw new Error("timeout"); } })).outcome, "retry");
  assert.equal((await checkBrandSite(brand, { getPage: async url => ({ status: 503, url }) })).outcome, "retry");
  assert.equal((await checkBrandSite(brand, site(home(), { robots: { status: 200, html: "User-agent: *\nDisallow: /" } }))).outcome, "retry");
});

test("another product's site and an unsupported description are not approved", async () => {
  assert.equal((await checkBrandSite({ ...brand, name: "Different Name" }, site(home()))).outcome, "retry");
  const unsupported = { ...brand, tagline: "An inventory scanner that tracks warehouse pallets and barcode labels." };
  assert.equal((await checkBrandSite(unsupported, site(home()))).outcome, "retry");
  assert.equal((await checkBrandSite({ ...unsupported, domainProven: true }, site(home()))).outcome, "pass");
});

test("high-risk products are declined, but a passing mention is not", async () => {
  assert.equal((await checkBrandSite(brand, site(home("", "Example Studio crypto casino")))).outcome, "decline");
  assert.equal((await checkBrandSite({ ...brand, domainProven: true }, site(home("Trade bitcoin. ".repeat(6))))).outcome, "decline");
  assert.equal((await checkBrandSite(brand, site(home("Export forex rates to your ledger. ")))).outcome, "pass");
});

test("submission rules decline risky, prohibited and off-domain entries without a page read", () => {
  assert.equal(checkSubmission(brand), undefined);
  for (const change of [{ tagline: "Non-custodial crypto exchange for traders" }, { tagline: "A workspace to rent LinkedIn profiles, with account rentals for agencies" }, { features: ["Buy Instagram followers"] },
    { tagline: "Visit https://spam.example for a workspace" }, { source: "https://other.example/pricing" }, { source: "https://example.com/" }]) {
    assert.equal(checkSubmission({ ...brand, ...change })?.outcome, "decline", JSON.stringify(change));
  }
  assert.equal(checkSubmission({ ...brand, tagline: "Accounting software to sell products and manage customer accounts" }), undefined);
  assert.equal(ownSourcePage("https://www.example.com/", "https://docs.example.com/"), true);
  assert.equal(ownSourcePage("https://example.com/", "https://notexample.com/docs"), false);
});

test("hostile markup is analysed quickly and ends as a failed check", async () => {
  const started = Date.now();
  for (const html of ["<h1>".repeat(250_000), "<meta ".repeat(200_000), "<title>x".repeat(150_000), "<div>".repeat(250_000), "<p>x".repeat(300_000),
    `<p>${Array.from({ length: 60_000 }, (_, id) => `<b id=${id}>`).join("")}${"<p>x".repeat(100_000)}`,
    `<p ${Array.from({ length: 150_000 }, (_, id) => `a${id}`).join(" ")}>`]) {
    assert.ok(html.length <= MAX_HTML, "The page must reach the reader, not the size limit");
    assert.equal((await checkBrandSite(brand, site(html))).outcome, "retry");
  }
  assert.ok(Date.now() - started < 20_000, `took ${Date.now() - started}ms`);
});

test("only visible text counts, including after elements without an end tag", async () => {
  const unseen = `<title>Example Studio</title><script>if (a < b) "<p>"</script><div hidden><div>${intro.repeat(8)}</div></div>`;
  assert.equal((await checkBrandSite(brand, site(unseen))).outcome, "retry");
  assert.equal((await checkBrandSite(brand, site(`${unseen}<svg><title>Icon</title><path/></svg><ul><li hidden>Menu<li>${intro.repeat(8)}</ul>`))).outcome, "pass");
});

test("robots wildcards match as documented and cannot stall the check", () => {
  const allows = (rule, path) => robotsAllows(`User-agent: *\nDisallow: ${rule}`, path);
  for (const [rule, path] of [["/", "/x"], ["/a", "/abc"], ["/*.pdf$", "/files/a.pdf"], ["/a*c", "/abbbcd"], ["*/private", "/x/private/y"], ["/exact$", "/exact"], ["/a.b", "/a.b"]]) assert.equal(allows(rule, path), false, `${rule} ${path}`);
  for (const [rule, path] of [["/a", "/b"], ["/*.pdf$", "/a.pdf?x"], ["/exact$", "/exact/more"], ["/a.b", "/axb"], ["/ab*b$", "/ab"]]) assert.equal(allows(rule, path), true, `${rule} ${path}`);
  const started = Date.now();
  allows(`/${"*a".repeat(200)}*b`, `/${"a".repeat(2000)}`);
  assert.ok(Date.now() - started < 1000);
});

test("hidden or oddly nested text still counts against a banned product", async () => {
  const risky = "Play casino games. ".repeat(6), proven = { ...brand, domainProven: true };
  for (const extra of [`<p hidden><div>${risky}</div>`, `<ul><li hidden></ul><p>${risky}</p>`, `<svg><p>${risky}</p>`, `<div hidden><script>"</div>"</script>${risky}</div>`]) {
    assert.equal((await checkBrandSite(proven, site(home() + extra))).outcome, "decline", extra.slice(0, 30));
  }
  assert.equal((await checkBrandSite(proven, site(`${home()}<script>${"casino ".repeat(9)}</script><style>${"casino ".repeat(9)}</style>`))).outcome, "pass");
});
