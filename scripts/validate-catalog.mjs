import fs from "node:fs";
import assert from "node:assert/strict";
import { safePublicUrl } from "./lib/offer-sources.mjs";
import { loadCatalogModule } from "./lib/load-catalog.mjs";
import { managedPublicIndex } from "../lib/managed-catalog.mjs";
import { checkedManagedRelease } from "./lib/managed-release.mjs";
import { DISCOVERED_KEY, discoveredSlug, eligibleDefinitions, officialBrand, rejectedToken, sellingPage } from "./lib/discovered-codes.mjs";

const read = name => JSON.parse(fs.readFileSync(new URL(`../lib/data/${name}`, import.meta.url), "utf8"));
const seeds = read("catalog-seeds.json");
const tools = read("expanded-tools.json");
const snapshot = read("offer-snapshot.json");
const reviewed = read("reviewed-offers.json");
const managed = checkedManagedRelease(read("managed-catalog.json"));
const { HOSTING_BRAND_TOOLS } = loadCatalogModule("lib/data/hosting-providers.ts");
assert.deepEqual(read("managed-public-index.json"), managedPublicIndex(managed), "Generate both managed release files with catalog:export");
const managedBrands = managed.entries.filter(entry => entry.kind === "brand");
assert.equal(new Set([...seeds, ...tools].map(tool => tool.slug)).size, seeds.length + tools.length, "Repository brand slugs must be unique");
const all = [...new Map([...seeds, ...tools, ...HOSTING_BRAND_TOOLS, ...managedBrands.map(entry => ({ ...entry.payload, slug: entry.slug }))].map(tool => [tool.slug, tool])).values()];
const slugs = new Set(all.map(t => t.slug));
assert.equal(slugs.size, all.length, "New brand slugs must not duplicate existing ones");
for (const tool of tools) {
  assert.match(tool.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(safePublicUrl(tool.website) && safePublicUrl(tool.pricingUrl), `${tool.name}: public provider URL`);
  assert.ok(tool.description.length > 40 && tool.keyFeatures.length >= 3, `${tool.name}: useful brand-specific content`);
  assert.equal(tool.reviewCount, 0, "No invented reviews");
  assert.equal(tool.rating, 0, "No invented ratings");
}
// Evidence must be specific enough to identify the offer on its source page.
// Checked on the reviewed definitions too, so a thin phrase fails in an ordinary PR
// rather than first appearing when a scheduled refresh publishes the offer.
for (const offer of read("reviewed-offers.json")) {
  assert.ok(offer.evidence.join("; ").length >= 8 && offer.terms.length > 40, `${offer.slug}: reviewed evidence and eligibility`);
}
// Codes found automatically: official page, no partner brand, no editorial duplicate.
const discovered = read("discovered-codes.json");
const { TOOLS_DATA } = loadCatalogModule("lib/data/tools-data.ts");
const { hasPublishedToolProfile } = loadCatalogModule("lib/published-catalog.ts");
const availableTools = new Map(TOOLS_DATA.filter(tool => tool.providerStatus !== "unavailable").map(tool => [tool.slug, tool]));
const partners = new Set(Object.keys(loadCatalogModule("lib/data/affiliate-links.ts").AFFILIATE_PROGRAMS));
const excluded = read("excluded-codes.json");
for (const item of excluded) assert.ok(slugs.has(item.toolSlug) && item.code && item.reason?.length > 20, `${item.toolSlug} ${item.code}: excluded code needs a brand and a reason`);
assert.equal(discovered.version, 1, "Discovered codes: known file version");
assert.equal(new Set(discovered.offers.map(offer => offer.slug)).size, discovered.offers.length, "Discovered offer slugs are unique");
for (const offer of discovered.offers) {
  const tool = availableTools.get(offer.toolSlug);
  assert.ok(hasPublishedToolProfile(offer.toolSlug), `${offer.slug}: brand has a public page`);
  assert.ok(tool && !partners.has(offer.toolSlug), `${offer.slug}: available brand without a referral program`);
  assert.equal(offer.slug, discoveredSlug(offer.toolSlug, offer.code), `${offer.slug}: stable slug`);
  assert.equal(rejectedToken(offer.code), undefined, `${offer.slug}: a real code, not a word or placeholder`);
  assert.ok(sellingPage(offer.sourceUrl, officialBrand(tool, [...availableTools.values()])), `${offer.slug}: official selling page`);
  assert.ok(offer.evidence.toLowerCase().includes(offer.code.toLowerCase()), `${offer.slug}: quote contains the code`);
  assert.ok(Number.isInteger(offer.discountPercentage) && offer.discountPercentage >= 0 && offer.discountPercentage <= 100, `${offer.slug}: percentage`);
}
assert.equal(eligibleDefinitions(discovered.offers, { reviewed, managedOffers: managed.entries.filter(entry => entry.kind === "offer"), excluded, partners, available: new Set(availableTools.keys()) }).length,
  discovered.offers.length, "Discovered codes must not repeat a reviewed, managed or excluded code; run catalog:refresh and catalog:discover-codes");
for (const [slug, scan] of Object.entries(discovered.scans)) assert.ok(slugs.has(slug) && Number.isFinite(Date.parse(scan.next)), `${slug}: discovery scan state`);
assert.equal(new Set(snapshot.offers.map(o => o.slug)).size, snapshot.offers.length, "Offer slugs are unique");
for (const offer of snapshot.offers) {
  assert.ok(slugs.has(offer.toolSlug), `Unknown brand: ${offer.toolSlug}`);
  assert.ok(safePublicUrl(offer.sourceUrl) && safePublicUrl(offer.destinationUrl), `${offer.slug}: source and destination`);
  assert.ok(offer.evidence.length >= 8 && offer.terms.length > 40, `${offer.slug}: evidence and eligibility`);
  assert.ok(Date.parse(offer.checkedAt) <= Date.now(), `${offer.slug}: actual source check date`);
  assert.ok(snapshot.sources[offer.sourceKey]?.contentHash, `${offer.slug}: source evidence fingerprint`);
  assert.ok(offer.discountPercentage >= 0 && offer.discountPercentage <= 100);
  const found = offer.sourceKey.startsWith(DISCOVERED_KEY);
  if (found) assert.ok(discovered.offers.some(o => o.slug === offer.slug && o.code === offer.code) && offer.sourceKind === "vendor" && offer.terms.includes("not been tested at checkout"), `${offer.slug}: published from a current discovery record`);
  if (!found && (offer.code || offer.discountPercentage > 0)) assert.ok(reviewed.some(o => o.slug === offer.slug) || managed.entries.some(entry => entry.kind === "offer" && entry.slug === offer.slug), `${offer.slug}: monetary claims require an explicit reviewed source`);
  if (offer.expiryDate) assert.ok(Number.isFinite(Date.parse(offer.expiryDate)));
}
for (const [key, source] of Object.entries(snapshot.sources)) {
  if (source.status === "error" && source.checkedAt && source.lastAttemptAt) assert.ok(source.checkedAt <= source.lastAttemptAt, `${key}: failed fetch cannot advance verification`);
}
const canonicalBrands = new Set(all.map(tool => tool.name.toLowerCase().replace(/[^a-z0-9]/g, ""))).size;
// New reviewed additions must ship their profile and complete brand search page.
const { EXPANSION_BRAND_SLUGS } = loadCatalogModule("lib/data/expansion-discount-guides.ts");
const { NEW_DISCOUNT_BRAND_SLUGS, DISCOUNT_EXPANSION_ENTRIES } = loadCatalogModule("lib/data/discount-brand-expansion.ts");
const { getToolBySlug } = loadCatalogModule("lib/data/tools-data.ts");
const { BRAND_DISCOUNT_GUIDES } = loadCatalogModule("lib/data/brand-discount-guides.ts");
const { BRAND_PURCHASE_CHECKS } = loadCatalogModule("lib/data/brand-purchase-checks.ts");
for (const tool of tools.filter(tool => tool.updatedAt.slice(0, 10) >= "2026-10-23")) assert.ok(BRAND_DISCOUNT_GUIDES[tool.slug], `${tool.slug}: newly reviewed brands need an original discount guide`);
assert.equal(new Set(DISCOUNT_EXPANSION_ENTRIES.map(entry => entry.slug)).size, DISCOUNT_EXPANSION_ENTRIES.length, "New discount guides must have distinct brand identities");
for (const entry of DISCOUNT_EXPANSION_ENTRIES) {
  const tool = getToolBySlug(entry.slug);
  assert.ok(tool, `${entry.slug}: reviewed brand resolves to a canonical profile`);
  assert.equal(tool.slug, entry.slug, `${entry.slug}: no duplicate alias profile`);
  assert.equal(tool.pricingUrl, entry.url, `${entry.slug}: current official pricing destination`);
  assert.equal(tool.pricingModel, entry.profile.pricingModel, `${entry.slug}: reviewed access model`);
  assert.equal(tool.updatedAt.slice(0, 10), entry.reviewedAt, `${entry.slug}: actual profile review date`);
  assert.ok(entry.sections.map(([, text]) => text).join(" ").split(/\s+/).length >= 280, `${entry.slug}: substantive original buying guidance`);
  assert.ok(entry.meta.length >= 70 && entry.meta.length <= 155, `${entry.slug}: useful search description`);
  assert.ok(safePublicUrl(entry.url) && (entry.sources || []).every(source => safePublicUrl(source.url)) && entry.faqs.length >= 3, `${entry.slug}: provider sources and specific questions`);
}
for (const slug of [...EXPANSION_BRAND_SLUGS, ...NEW_DISCOUNT_BRAND_SLUGS]) {
  const tool = getToolBySlug(slug), guide = BRAND_DISCOUNT_GUIDES[slug], checks = BRAND_PURCHASE_CHECKS[slug];
  assert.ok(tool && guide && checks, `${slug}: a new brand needs a profile, discount guide and purchase checks`);
  assert.equal(tool.updatedAt.slice(0, 10), guide.reviewedAt, `${slug}: profile and guide preserve their actual review date`);
  assert.ok(guide.bestDiscountAnswer?.length >= 150 && guide.sections.length >= 4, `${slug}: original brand-level search guidance`);
  assert.ok(guide.decisionRows.length >= 3 && guide.redemptionSteps.length === 4 && guide.faqs.length >= 2, `${slug}: actionable buying and claim instructions`);
  assert.ok(checks.eligibility.length >= 3 && checks.troubleshooting.length >= 2, `${slug}: eligibility and coupon troubleshooting`);
  for (const related of guide.relatedSlugs) assert.ok(getToolBySlug(related) && BRAND_DISCOUNT_GUIDES[related], `${slug}: related guide exists: ${related}`);
}
console.log(`Catalog validated: ${canonicalBrands} canonical brands (${tools.length} additions), ${snapshot.offers.length} sourced offers, ${Object.keys(snapshot.sources).length} source records.`);
