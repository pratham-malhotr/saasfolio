import assert from "node:assert/strict";
import { parse } from "parse5";
import { DISCOUNT_BRAND_ALIASES } from "../lib/data/brand-discount-aliases.mjs";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

// Exercise production HTML, including content available before JavaScript runs.
// Usage: npm run seo:audit:brands -- http://localhost:3210
const origin = (process.argv[2] || "http://localhost:3210").replace(/\/$/, "");
const canonicalOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://saasfolio.tech").origin;
const { getIndexableDiscountBrands, getBrandDiscountData } = loadCatalogModule("lib/brand-discounts.ts");
const { COMPARISON_SLUGS } = loadCatalogModule("lib/data/comparisons-data.ts");
const brands = getIndexableDiscountBrands();

async function fetchPage(path, userAgent = "Googlebot") {
  const response = await fetch(`${origin}${path}`, { headers: { "User-Agent": userAgent }, signal: AbortSignal.timeout(30000) });
  return { response, document: parse(await response.text()) };
}
function nodes(node, predicate) {
  return [...(predicate(node) ? [node] : []), ...(node.childNodes || []).flatMap(child => nodes(child, predicate))];
}
const attr = (node, name) => node.attrs?.find(attr => attr.name === name)?.value;
const elements = (document, tag) => nodes(document, node => node.tagName === tag);
const contents = node => node.nodeName === "#text" ? node.value : ["script", "style"].includes(node.tagName) ? "" : (node.childNodes || []).map(contents).join(" ");
const metadata = (document, key) => attr(elements(document, "meta").find(node => [attr(node, "name"), attr(node, "property")].includes(key)) || {}, "content");
const canonical = document => attr(elements(document, "link").find(node => attr(node, "rel") === "canonical") || {}, "href");
const links = document => elements(document, "a").map(node => attr(node, "href"));
function assertDiscoveryLink(document, path, label, brandName) {
  const candidates = elements(document, "a").filter(node => attr(node, "href") === path);
  assert.ok(candidates.length, `${label}: crawlable HTML link to ${path}`);
  assert.ok(candidates.some(node => {
    const rel = (attr(node, "rel") || "").toLowerCase().split(/\s+/);
    const text = contents(node).replace(/\s+/g, " ").trim();
    return !rel.includes("nofollow") && text.length > 0 && (!brandName || text.toLowerCase().includes(brandName.toLowerCase()));
  }), `${label}: descriptive followed link to ${path}`);
}
function assertSectionNavigation(document, path) {
  const navigation = elements(document, "nav").find(node => attr(node, "aria-label") === "On this page");
  assert.ok(navigation, `${path}: section navigation is present in HTML`);
  const availability = nodes(document, node => attr(node, "id") === "discount-availability")[0];
  // The summary lists only what the page has, so it can never say "no code" beside a code.
  const text = contents(document);
  assert.ok(!/No current code recorded|No current listing/.test(text), `${path}: empty boxes are hidden`);
  const top = nodes(document, node => attr(node, "data-top-offer") !== undefined)[0];
  assert.ok(top && elements(top, "a").length >= 1, `${path}: one offer with one button at the top`);
  for (const href of [...links(navigation), ...(availability ? links(availability) : []), ...links(top)]) {
    if (!href?.startsWith("#")) continue;
    const id = decodeURIComponent(href.slice(1));
    assert.equal(nodes(document, node => attr(node, "id") === id).length, 1, `${path}: ${href} reaches exactly one section`);
  }
}
const { response: sitemapResponse } = await fetchPage("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
// Every published guide is checked; only the ones in the sitemap are open to Google.
const openToGoogle = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
const guidePaths = (await (await fetch(`${origin}/guides.txt`)).text()).trim().split("\n").map(url => new URL(url).pathname);
assert.equal(guidePaths.length, brands.length, "Every indexable brand guide is covered by this audit");
const { response: directoryResponse, document: directory } = await fetchPage("/discounts");
assert.equal(directoryResponse.status, 200, "Discount directory returns HTTP 200");
assert.ok(!directoryResponse.redirected, "Discount directory resolves without a redirect");
const { document: homepage } = await fetchPage("/");
// React may stream a route's HTML outside <main> before moving the boundary
// into place. Inspect the actual brand section rather than the loading shell.
const homeBrands = nodes(homepage, node => attr(node, "aria-labelledby") === "brand-discounts-heading")[0];
assert.match(contents(elements(homepage, "h1")[0]).replace(/\s+/g, " "), /Find the right\s*software/i, "Homepage heading describes the discovery experience");
const homeTitle = contents(elements(homepage, "title")[0]);
for (const intent of [/SaaS Tools/i, /Software Reviews/i, /Deals/i, /SaaSFolio/]) {
  assert.match(homeTitle, intent, "Homepage title describes its software discovery, reviews and savings content");
}
assert.ok(homeBrands && links(homeBrands).includes("/discounts"), "Brand directory is linked from homepage content");
assertDiscoveryLink(homeBrands, "/discounts", "Homepage content");
assert.ok(links(homeBrands).filter(href => /^\/discounts\/[^/]+$/.test(href)).length >= 6, "Homepage offers varied direct brand discovery");
for (const slug of ["beehiiv", "predis-ai", "taplio", "baremetrics"]) {
  assert.ok(links(directory).includes(`/discounts/${slug}`), `${slug}: brand directory links to guide`);
  assertDiscoveryLink(homeBrands, `/discounts/${slug}`, "Homepage priority brands");
}
assert.match(contents(elements(directory, "h1")[0]), /Software discounts by brand/i, "Brand directory heading describes brand-level software discounts");
const titles = new Set();
const descriptions = new Set();

for (const categorySlug of new Set(brands.map(tool => tool.categorySlug))) {
  const path = `/deals/category/${categorySlug}`;
  const { response, document } = await fetchPage(path);
  assert.equal(response.status, 200, `${path}: category returns HTTP 200`);
  const categoryGuides = brands.filter(tool => tool.categorySlug === categorySlug);
  // Exclude global navigation/footer shortcuts: this must be a contextual route
  // from the category's buying content to a relevant brand guide.
  const section = nodes(document, node => attr(node, "data-related-discount-guides") !== undefined)[0];
  assert.ok(section, `${path}: contextual discount guidance is rendered`);
  assert.deepEqual(new Set(links(section)), new Set(categoryGuides.map(tool => `/discounts/${tool.slug}`)), `${path}: all related guides match the category`);
  for (const tool of categoryGuides) assertDiscoveryLink(section, `/discounts/${tool.slug}`, path, tool.name);
}
for (const comparison of COMPARISON_SLUGS) {
  const comparedBrands = brands.filter(tool => comparison.split("-vs-").includes(tool.slug));
  if (!comparedBrands.length) continue;
  const path = `/compare/${comparison}`;
  const { response, document } = await fetchPage(path);
  assert.equal(response.status, 200, `${path}: comparison returns HTTP 200`);
  const section = nodes(document, node => attr(node, "data-related-discount-guides") !== undefined)[0];
  assert.ok(section, `${path}: contextual discount guidance is rendered`);
  assert.deepEqual(new Set(links(section)), new Set(comparedBrands.map(tool => `/discounts/${tool.slug}`)), `${path}: discount guides belong to compared brands`);
  for (const tool of comparedBrands) assertDiscoveryLink(section, `/discounts/${tool.slug}`, path, tool.name);
}

for (const tool of brands) {
  const { slug, name } = tool;
  const expected = getBrandDiscountData(tool);
  const path = `/discounts/${slug}`;
  const { response, document } = await fetchPage(path);
  assert.equal(response.status, 200, `${path}: HTTP 200`);
  assert.ok(!response.redirected, `${path}: canonical sitemap URL resolves directly`);
  const googlebot = nodes(document, node => node.tagName === "meta" && attr(node, "name") === "googlebot").map(node => attr(node, "content")).join();
  assert.equal(/noindex/.test(googlebot), !openToGoogle.has(path), `${path}: the sitemap and the Google directive agree`);
  assert.ok(links(directory).includes(path), `${path}: discoverable from brand directory`);
  assertDiscoveryLink(directory, path, "Discount directory", name);
  const h1s = elements(document, "h1");
  assert.equal(h1s.length, 1, `${path}: one primary heading`);
  assert.ok(contents(h1s[0]).includes(name) && /discount/i.test(contents(h1s[0])), `${path}: brand discount intent in heading`);
  const title = contents(elements(document, "title")[0]);
  const description = metadata(document, "description");
  assert.ok(title.includes(name) && /discount/i.test(title), `${path}: brand discount intent in title`);
  assert.ok(!titles.has(title), `${path}: unique title`);
  assert.ok(description?.toLowerCase().includes(name.toLowerCase()) && description.length >= 70 && description.length <= 160, `${path}: useful brand-specific description`);
  assert.ok(!descriptions.has(description), `${path}: unique description`);
  titles.add(title); descriptions.add(description);
  assert.equal(canonical(document), `${canonicalOrigin}${path}`, `${path}: self canonical`);
  const head = elements(document, "head")[0];
  assert.equal(elements(head, "title").length, 1, `${path}: one title in the document head`);
  assert.equal(elements(head, "link").filter(node => attr(node, "rel") === "canonical").length, 1, `${path}: one canonical in the document head`);
  assert.equal(metadata(document, "og:url"), canonical(document), `${path}: social URL matches canonical`);
  assert.ok(!metadata(document, "robots")?.includes("noindex"), `${path}: indexable`);
  assert.ok(!response.headers.get("x-robots-tag")?.includes("noindex"), `${path}: indexable response header`);
  // The guide is the brand's only page: it must not link to the profile that redirects back to it.
  assert.ok(!links(document).includes(`/tools/${slug}`), `${path}: no link to its own redirecting profile`);
  assert.ok(links(document).includes("/affiliate-disclosure"), `${path}: disclosure linked`);
  assertSectionNavigation(document, path);
  const faqs = elements(document, "details");
  assert.ok(faqs.length >= 3 && faqs.every(node => contents(node).length > 100), `${path}: answers included before interaction`);
  const text = contents(document);
  {
    const currentOffers = nodes(document, node => attr(node, "id") === "current-offers")[0];
    const answers = nodes(document, node => attr(node, "id") === "discount-answer");
    assert.equal(answers.length, 1, `${path}: one direct answer`);
    const answer = answers[0];
    assert.ok(nodes(elements(document, "header").find(header => elements(header, "h1").length === 1), node => attr(node, "id") === "discount-answer").length, `${path}: the direct answer is near the brand heading`);
    assert.ok(answer && contents(answer).includes(name) && contents(answer).length > 100, `${path}: useful direct answer about sourced discount availability`);
    const best = nodes(currentOffers, node => attr(node, "id") === "best-discount")[0];
    assert.ok(best && /best.*discount/i.test(contents(elements(best, "h3")[0])) && contents(best).includes(name) && contents(best).length > 150, `${path}: useful answer to brand best-discount intent`);
    const savingsTable = elements(currentOffers, "table")[0];
    const reviewedAt = Date.parse(attr(elements(document, "time")[0] || {}, "datetime") || "");
    const reviewAge = Date.now() - reviewedAt;
    // Editorial observations intentionally disappear when their review expires.
    if (reviewAge >= 0 && reviewAge <= 30 * 86400000) {
      assert.equal(Boolean(savingsTable), expected.savingsOptions.length > 0, `${path}: savings table appears only for recorded provider options`);
      const eligibility = nodes(document, node => attr(node, "id") === "eligibility")[0];
      assert.ok(eligibility && elements(eligibility, "dt").length >= 3, `${path}: brand-specific eligibility checks`);
      const troubleshooting = nodes(document, node => attr(node, "id") === "coupon-help")[0];
      assert.ok(troubleshooting && elements(troubleshooting, "h3").length >= 2, `${path}: actionable coupon troubleshooting`);
    }
    if (savingsTable) {
      for (const option of expected.savingsOptions) assert.ok(contents(savingsTable).includes(option.saving) && links(savingsTable).includes(option.sourceUrl), `${path}: each provider saving and its source are visible`);
      assert.ok(elements(savingsTable, "a").every(node => attr(node, "href")?.startsWith("https://")), `${path}: savings link to provider sources`);
      assert.match(contents(currentOffers), /Source reviewed/, `${path}: savings show their review date`);
    }
    assert.equal(links(document).includes("#compare-costs"), expected.guide?.billingModel !== "usage", `${path}: annual calculator navigation fits the billing model`);
  }
  {
    const table = elements(document, "table").find(node => contents(node).includes("Option to evaluate"));
    // Rows about a withdrawn code are left out, so compare with the current guide.
    const rows = Math.min(3, expected.guide.decisionRows.length);
    assert.ok(!rows || table && elements(table, "tbody").flatMap(node => elements(node, "tr")).length >= rows, `${path}: server-rendered buying considerations`);
    const redemption = nodes(document, node => attr(node, "id") === "redemption")[0];
    assert.equal(elements(redemption, "li").length, 4, `${path}: four actionable redemption steps`);
    const section = nodes(document, node => attr(node, "id") === "saving-guide")[0];
    const full = expected.guide.sections.length >= 4;
    assert.ok(elements(section, "h3").length >= (full ? 5 : 1) && contents(section).split(/\s+/).length >= (full ? 220 : 40), `${path}: substantial original savings guidance`);
    const sources = elements(section, "a").map(node => attr(node, "href"));
    assert.ok(sources.some(href => href?.startsWith("https://")), `${path}: official sources linked`);
    const related = links(document).filter(href => /^\/discounts\/[^/]+$/.test(href || "") && href !== path);
    assert.ok(new Set(related).size >= 3, `${path}: related brand guides are crawlable`);
    for (const relatedPath of new Set(related)) assertDiscoveryLink(document, relatedPath, path);
  }
  assert.match(text, /not.*checkout tested|not been tested at checkout/i, `${path}: testing status is explicit`);
  assert.ok(!/Hand-Tested Codes|Every coupon is checked in real checkouts/.test(text), `${path}: no unsupported testing claims`);

  const schemas = elements(document, "script").filter(node => attr(node, "type") === "application/ld+json")
    .flatMap(node => JSON.parse(node.childNodes.map(child => child.value || "").join(""))["@graph"] || []);
  const page = schemas.find(node => ["WebPage", "CollectionPage"].includes(node["@type"]));
  assert.equal(page?.url, canonical(document), `${path}: page entity URL`);
  assert.ok(schemas.some(node => node["@type"] === "BreadcrumbList"), `${path}: breadcrumb schema`);
  assert.ok(page.citation?.length && page.citation.every(url => links(document).includes(url)), `${path}: structured citations match visible provider links`);
  const article = schemas.find(node => node["@type"] === "Article");
  assert.ok(article && article.about?.["@id"] === `${canonicalOrigin}${path}#software`, `${path}: editorial guide identifies its software subject`);
  assert.equal(page.mainEntity["@id"], article["@id"], `${path}: the sourced guide is the page's main entity`);
  assert.ok(article.citation.every(url => links(document).includes(url)), `${path}: article citations are visible`);
  assert.equal(article.author["@id"], `${canonicalOrigin}/authors/pratham-malhotra#person`, `${path}: attributed to the named editor`);
  assert.ok(schemas.some(node => node["@type"] === "Person" && node["@id"] === article.author["@id"]), `${path}: the editor entity is described on the page`);
  // Each offer is a section of the guide; its former page permanently redirects to the top of the guide.
  const listed = schemas.find(node => node["@type"] === "ItemList" && node["@id"] === `${canonicalOrigin}${path}#current-offers`);
  for (const offer of expected.offers) {
    const id = `offer-${offer.slug}`;
    assert.equal(nodes(document, node => attr(node, "id") === id).length, 1, `${path}: offer ${offer.slug} rendered as its own section`);
    if (listed) assert.ok(listed.itemListElement.some(item => item.url === `${canonicalOrigin}${path}#${id}`), `${path}: schema describes visible offer ${offer.slug}`);
    const response = await fetch(`${origin}/deals/${offer.slug}`, { redirect: "manual", signal: AbortSignal.timeout(30000) });
    assert.equal(response.status, 308, `/deals/${offer.slug}: permanently consolidated into the guide`);
    const location = new URL(response.headers.get("location"), origin);
    assert.equal(`${location.pathname}${location.hash}`, path, `/deals/${offer.slug}: redirects to the top of its guide`);
  }
  const profileResponse = await fetch(`${origin}/tools/${slug}`, { redirect: "manual", signal: AbortSignal.timeout(30000) });
  assert.equal(profileResponse.status, 308, `${path}: duplicate software profile permanently consolidated`);
  assert.equal(new URL(profileResponse.headers.get("location"), origin).pathname, path, `${path}: profile redirects to the guide`);
  const { document: tracked } = await fetchPage(`${path}?utm_source=brand-audit`);
  assert.equal(canonical(tracked), canonical(document), `${path}: tracking does not duplicate canonical`);
  const { document: browser } = await fetchPage(path, "Mozilla/5.0");
  assert.equal(metadata(browser, "description"), description, `${path}: consistent browser and bot metadata`);

  for (const imageKey of ["og:image", "twitter:image"]) {
    const image = metadata(document, imageKey);
    assert.ok(new URL(image).pathname.includes(path), `${path}: brand-specific ${imageKey}`);
    const imageResponse = await fetch(`${origin}${new URL(image).pathname}${new URL(image).search}`, { signal: AbortSignal.timeout(30000) });
    assert.equal(imageResponse.status, 200, `${path}: ${imageKey} loads`);
    assert.match(imageResponse.headers.get("content-type"), /^image\//);
    assert.ok((await imageResponse.arrayBuffer()).byteLength > 1000, `${path}: image has content`);
  }
  console.log(`Passed ${path}: crawlable content, metadata, canonicals, schema, internal links and sharing images.`);
}
for (const [alias, destination] of Object.entries(DISCOUNT_BRAND_ALIASES)) {
  assert.ok(!sitemap.includes(`<loc>${canonicalOrigin}/discounts/${alias}</loc>`), `${alias}: alias excluded from sitemap`);
  for (const suffix of ["?utm_source=brand-audit", "/opengraph-image"]) {
    const response = await fetch(`${origin}/discounts/${alias}${suffix}`, { redirect: "manual", signal: AbortSignal.timeout(30000) });
    assert.equal(response.status, 308, `${alias}: permanent HTTP redirect before rendering`);
    const location = new URL(response.headers.get("location"), origin);
    assert.equal(location.pathname, `/discounts/${destination}${suffix.startsWith("/") ? suffix : ""}`, `${alias}: direct canonical destination`);
    if (suffix.startsWith("?")) assert.equal(location.searchParams.get("utm_source"), "brand-audit", `${alias}: query retained`);
  }
}
for (const [from, to] of [["/tools/kit-convertkit", "/tools/convertkit"], ["/deals/kit-convertkit-pricing", "/deals/convertkit-pricing"]]) {
  const response = await fetch(`${origin}${from}`, { redirect: "manual", signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 308, `${from}: duplicate Kit URL permanently consolidated`);
  assert.equal(new URL(response.headers.get("location"), origin).pathname, to, `${from}: canonical destination`);
}
for (const path of ["/discounts/seo-missing", "/discounts/not-a-real-brand"]) {
  const { response } = await fetchPage(path);
  assert.equal(response.status, 404, `${path}: missing brands return 404`);
}
console.log(`Brand SEO audit passed for ${brands.length} brands.`);
