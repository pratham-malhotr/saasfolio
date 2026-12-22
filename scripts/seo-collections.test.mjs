import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

const { getCollectionOffers, getCollectionPrograms, getPublishedSavingsOffers } = loadCatalogModule("lib/savings-collections.ts");
const { SAVINGS_COLLECTIONS } = loadCatalogModule("lib/data/savings-collections.ts");
const { CATEGORY_SEARCH_CONTENT } = loadCatalogModule("lib/data/category-search-content.ts");
const { SEARCH_LANDING_TARGETS } = loadCatalogModule("lib/data/search-intent-map.ts");
const { getAllDeals } = loadCatalogModule("lib/data/deals-data.ts");
const { getToolBySlug } = loadCatalogModule("lib/data/tools-data.ts");
const { getCustomAffiliateUrl } = loadCatalogModule("lib/data/affiliate-links.ts");
const { publicHttpsUrl } = loadCatalogModule("lib/offer-links.ts");
const { getIndexableDiscountBrands } = loadCatalogModule("lib/brand-discounts.ts");
const { getCatalogCategories } = loadCatalogModule("lib/categories.ts");
const { DETAILED_ARTICLES } = loadCatalogModule("lib/data/articles-data.ts");
const { getPublishedTools } = loadCatalogModule("lib/published-catalog.ts");
const { RESEARCH_COMPARISONS } = loadCatalogModule("lib/data/comparison-research.ts");
const { SOFTWARE_REVIEWS } = loadCatalogModule("lib/data/software-reviews.ts");
const { COMPARISON_SLUGS, comparisonCanonicalSlug, getToolComparisons, isCuratedComparison } = loadCatalogModule("lib/data/comparisons-data.ts");
const now = Date.parse("2026-10-28T12:00:00Z");
const day = 86400000;
const offer = overrides => ({ slug: "notion-startup-program", toolSlug: "notion", dealType: "free_trial", sourceKind: "vendor", checkedAt: new Date(now - day).toISOString(), sourceUrl: "https://www.notion.com/startups", destinationUrl: "https://www.notion.com/startups", expiryDate: "", ...overrides });

test("savings listings exclude plain pricing, old/future evidence and invalid expiry or source URLs", () => {
  const valid = offer({ slug: "valid" });
  const records = [valid, offer({ slug: "pricing", dealType: "pricing" }), offer({ slug: "old", checkedAt: new Date(now - 14 * day - 1).toISOString() }), offer({ slug: "future", checkedAt: new Date(now + 1).toISOString() }), offer({ slug: "expired", expiryDate: new Date(now).toISOString() }), offer({ slug: "bad-expiry", expiryDate: "not-a-date" }), offer({ slug: "missing-check", checkedAt: undefined }), offer({ slug: "unknown-source", sourceKind: undefined }), offer({ slug: "private-source", sourceUrl: "https://127.0.0.1/source" }), offer({ slug: "unsafe-destination", destinationUrl: "javascript:alert(1)" })];
  assert.deepEqual(getPublishedSavingsOffers(records, now).map(record => record.slug), ["valid"]);
  assert.equal(getPublishedSavingsOffers([offer({ checkedAt: new Date(now - 14 * day).toISOString() })], now).length, 1);
});

test("collections do not relabel a provider's ordinary annual offer or trial as an eligibility benefit", () => {
  const records = [offer({}), offer({ slug: "notion-normal-trial" }), offer({ slug: "notion-annual-price", dealType: "offer" }), offer({ slug: "github-student-developer-pack", toolSlug: "github", dealType: "offer" })];
  assert.deepEqual(getCollectionOffers("startup-deals", records, now).map(record => record.slug), ["notion-startup-program"]);
  assert.deepEqual(getCollectionOffers("student-discounts", records, now).map(record => record.slug), ["github-student-developer-pack"]);
  assert.deepEqual(getCollectionOffers("nonprofit-discounts", records, now), []);
});

test("coupon inventory needs an actual recorded code and expires with the underlying evidence", () => {
  const records = [offer({ slug: "current-code", dealType: "coupon", code: "SOURCE-REPORTED" }), offer({ slug: "blank-code", code: "  " }), offer({ slug: "no-code" }), offer({ slug: "stale-code", code: "OLD", checkedAt: new Date(now - 15 * day).toISOString() })];
  assert.deepEqual(getCollectionOffers("coupon-codes", records, now).map(record => record.slug), ["current-code"]);
  assert.deepEqual(getCollectionOffers("coupon-codes", [], now), []);
});

test("program directory entries resolve to available brand guidance without requiring a current offer", () => {
  for (const collection of SAVINGS_COLLECTIONS) {
    const programs = getCollectionPrograms(collection.slug);
    // Curated routes come first and none may go missing; guide-derived routes follow.
    assert.deepEqual(programs.slice(0, collection.programs.length).map(program => program.brandSlug), collection.programs.map(program => program.brandSlug), `${collection.slug}: no missing or unavailable brand`);
    assert.equal(new Set(programs.map(program => program.brandSlug)).size, programs.length, `${collection.slug}: one program route per brand`);
    for (const program of programs.slice(collection.programs.length)) assert.ok(program.hasGuide && program.path === `/discounts/${program.brandSlug}`, `${program.brandSlug}: guide-derived routes link to the reviewed guide`);
    if (collection.slug !== "coupon-codes") assert.ok(programs.length > collection.programs.length, `${collection.slug}: reviewed guide programs are listed`);
    for (const program of programs) {
      if (program.hasGuide || program.hasProfile) assert.match(program.path, /^\/(discounts|tools)\/[a-z0-9-]+$/);
      else assert.equal(program.path, program.sourceUrl, "Unreviewed profiles link to the official program rather than a thin directory entry");
      assert.equal(new URL(program.sourceUrl).protocol, "https:");
    }
    assert.ok(existsSync(`app/${collection.slug}/page.tsx`));
  }
});

test("category and article links form complete, distinct buying paths", () => {
  const articleSlugs = new Set(DETAILED_ARTICLES.map(article => article.slug));
  const knownPaths = new Set(["/", "/deals",
    ...COMPARISON_SLUGS.map(slug => `/compare/${slug}`),
    ...getPublishedTools().map(tool => `/tools/${tool.slug}`), "/discounts", "/contact", "/savings-calculator", "/hosting", "/hosting-cost-calculator", ...SAVINGS_COLLECTIONS.map(collection => `/${collection.slug}`), ...getCatalogCategories().map(category => `/deals/category/${category.slug}`), ...DETAILED_ARTICLES.map(article => `/articles/${article.slug}`), ...getIndexableDiscountBrands().map(tool => `/discounts/${tool.slug}`)]);
  assert.deepEqual(Object.keys(CATEGORY_SEARCH_CONTENT).sort(), getCatalogCategories().map(category => category.slug).sort());
  for (const content of [...Object.values(CATEGORY_SEARCH_CONTENT), ...SAVINGS_COLLECTIONS]) for (const slug of content.articleSlugs) assert.ok(articleSlugs.has(slug), `Missing article: ${slug}`);
  for (const article of DETAILED_ARTICLES) for (const section of article.sections) for (const link of section.links || []) {
    if (link.affiliate) {
      assert.match(link.href, /^\/go\/[a-z0-9-]+$/);
      const slug = link.href.slice(4);
      assert.ok(getToolBySlug(slug) && publicHttpsUrl(getCustomAffiliateUrl(slug)), `Missing affiliate destination: ${link.href}`);
      continue;
    }
    if (!link.href.startsWith("/")) {
      assert.ok(publicHttpsUrl(link.href) && article.sources?.some(source => source.url === link.href), `Unreferenced source link: ${link.href}`);
      continue;
    }
    const [pathname, fragment] = link.href.split("#");
    assert.ok(knownPaths.has(pathname), `Broken editorial route: ${link.href}`);
    if (pathname === "/hosting" && fragment) assert.ok(["finder", "cost-calculator", "shortlist", "guides", "offers"].includes(fragment), `Unknown hosting anchor: ${fragment}`);
  }
  assert.equal(new Set(SEARCH_LANDING_TARGETS.map(target => target.path)).size, SEARCH_LANDING_TARGETS.length);
  assert.equal(new Set(SEARCH_LANDING_TARGETS.map(target => target.primaryQuery.toLowerCase())).size, SEARCH_LANDING_TARGETS.length);
  const sitemap = new Set(loadCatalogModule("app/sitemap.ts").default().map(entry => new URL(entry.url).pathname));
  for (const target of SEARCH_LANDING_TARGETS) assert.ok(sitemap.has(target.path), `Search target missing from sitemap: ${target.path}`);
});

test("current savings views retain every eligible sourced offer while rejecting pricing fallbacks", () => {
  const all = getAllDeals();
  const published = getPublishedSavingsOffers(all);
  assert.ok(published.every(deal => deal.dealType !== "pricing"));
  assert.equal(published.length, all.filter(deal => deal.dealType !== "pricing").length);
});

test("curated comparison indexing includes reverse aliases and excludes arbitrary selector pairs", () => {
  assert.equal(isCuratedComparison("coolify-vs-vercel"), true);
  assert.equal(isCuratedComparison("vercel-vs-coolify"), true);
  assert.equal(isCuratedComparison("notion-vs-linear"), false);
  assert.equal(isCuratedComparison("notion-vs-notion"), false);
});


test("new research has canonical comparison URLs, published products and reciprocal discovery", () => {
  const tools = new Set(getPublishedTools().map(tool => tool.slug));
  const articles = new Map(DETAILED_ARTICLES.map(article => [article.slug, article]));

  for (const [slug, guide] of Object.entries(RESEARCH_COMPARISONS)) {
    const pair = slug.split("-vs-");
    assert.ok(isCuratedComparison(slug), slug);
    assert.equal(comparisonCanonicalSlug(pair.toReversed().join("-vs-")), slug);
    assert.ok(guide.questions.length >= 2);
    for (const tool of pair) {
      assert.ok(tools.has(tool), tool);
      assert.ok(getToolComparisons(tool).some(comparison => comparison.slug === slug));
    }
    for (const related of guide.relatedArticles) assert.ok(articles.has(related), related);
  }

  for (const review of SOFTWARE_REVIEWS) {
    assert.ok(tools.has(review.toolSlug), review.slug);
    assert.ok(articles.has(review.slug));
    assert.ok(existsSync(`public${review.coverImage.src}`));
    assert.ok(review.relatedArticlesSlugs.length >= 2 && review.relatedArticlesSlugs.every(slug => articles.has(slug)));
    const comparison = review.sections.flatMap(section => section.links || []).find(link => link.href.startsWith("/compare/"));
    assert.ok(comparison && getToolComparisons(review.toolSlug).some(pair => `/compare/${pair.slug}` === comparison.href));
  }
});
