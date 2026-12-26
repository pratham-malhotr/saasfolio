// The site's own content as parts of the brain: every brand, category and article, read
// from the same catalog the website uses. Adding a brand anywhere adds it here too.
import { loadCatalogModule } from "../lib/load-catalog.mjs";

/**
 * @param {{ node: Function, link: Function, has: (id: string) => boolean, dataFiles: [string, string][] }} graph
 */
export function addContent({ node, link, has, dataFiles }) {
  const { TOOLS_DATA } = loadCatalogModule("lib/data/tools-data.ts"), { CATEGORIES } = loadCatalogModule("lib/catalog-categories.ts");
  const { BRAND_DISCOUNT_GUIDES } = loadCatalogModule("lib/data/brand-discount-guides.ts"), { AFFILIATE_PROGRAMS } = loadCatalogModule("lib/data/affiliate-links.ts");
  const { DETAILED_ARTICLES } = loadCatalogModule("lib/data/articles-data.ts"), { getAllDeals } = loadCatalogModule("lib/data/deals-data.ts");
  const guideFiles = new Map();
  for (const [file, text] of dataFiles) if (/guides/.test(file)) for (const [, listed, keyed] of text.matchAll(/\bslug: "([a-z0-9-]+)"|^\s{2}"?([a-z0-9-]+)"?: \{/gm)) if (!guideFiles.has(listed || keyed)) guideFiles.set(listed || keyed, file);
  const names = new Map(TOOLS_DATA.map(tool => [tool.name.toLowerCase(), tool.slug])), brands = new Set(TOOLS_DATA.map(tool => tool.slug)), codes = new Map(), missing = [];
  for (const deal of getAllDeals()) if (deal.code) codes.set(deal.toolSlug, [...codes.get(deal.toolSlug) || [], deal.code]);

  for (const category of CATEGORIES) { const id = node(`category ${category.slug}`, { type: "category", name: category.name, area: "brands" }); link(id, "page /deals/category/[slug]", "shown on"); }
  for (const tool of TOOLS_DATA) {
    const id = node(`brand ${tool.slug}`, { type: "brand", name: tool.name, area: "brands", group: tool.categorySlug, ...(AFFILIATE_PROGRAMS[tool.slug] ? { partner: true } : {}), ...(codes.has(tool.slug) ? { codes: codes.get(tool.slug) } : {}) });
    if (has(`category ${tool.categorySlug}`)) link(id, `category ${tool.categorySlug}`, "belongs to");
    link(id, BRAND_DISCOUNT_GUIDES[tool.slug] ? "page /discounts/[slug]" : "page /tools/[slug]", "shown on");
    if (guideFiles.has(tool.slug)) link(id, guideFiles.get(tool.slug), "written in");
    if (AFFILIATE_PROGRAMS[tool.slug]) link(id, "lib/data/affiliate-links.ts#AFFILIATE_PROGRAMS", "earns through");
    for (const other of BRAND_DISCOUNT_GUIDES[tool.slug]?.relatedSlugs || []) if (brands.has(other)) link(id, `brand ${other}`, "compared with"); else missing.push(`the ${tool.name} guide compares it with "${other}", which is not in the catalog`);
  }
  for (const slug of Object.keys(AFFILIATE_PROGRAMS)) if (!brands.has(slug)) missing.push(`the affiliate link for "${slug}" has no brand in the catalog, so nobody can click it`);
  for (const article of DETAILED_ARTICLES) {
    const id = node(`article ${article.slug}`, { type: "article", name: article.title, area: "brands" });
    link(id, "page /articles/[slug]", "shown on");
    for (const slug of new Set([article.toolSlug, ...(article.providerSlugs || []), ...article.tags.map(tag => names.get(tag.toLowerCase()))])) if (brands.has(slug)) link(id, `brand ${slug}`, "covers");
    for (const other of article.relatedArticlesSlugs || []) link(id, `article ${other}`, "next to");
  }
  return missing;
}
