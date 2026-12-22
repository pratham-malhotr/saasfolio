import assert from "node:assert/strict";
import test from "node:test";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

const discounts = loadCatalogModule("lib/brand-discounts.ts");
const { getPublishedTool } = loadCatalogModule("lib/published-catalog.ts");

test("every guide compares its savings with brands that have current guides", () => {
  const brands = discounts.getIndexableDiscountBrands();
  const indexable = new Set(brands.map(tool => tool.slug));
  for (const tool of brands) {
    const alternatives = (getPublishedTool(tool.slug)?.alternatives || []).map(alternative => alternative.slug);
    const rows = discounts.getSavingsComparison(tool, alternatives, { brands });
    assert.ok(rows.length > 0 && rows.length <= 6, `${tool.slug}: 1–6 comparison rows`);
    assert.equal(new Set(rows.map(row => row.slug)).size, rows.length, `${tool.slug}: no repeated brand`);
    for (const row of rows) {
      assert.notEqual(row.slug, tool.slug, `${tool.slug}: does not compare with itself`);
      assert.ok(indexable.has(row.slug), `${tool.slug}: ${row.slug} links to an indexable guide`);
      // Brands added for being in the same category or related must show a current saving.
      if (row.reason !== "alternative") assert.ok(row.saving, `${tool.slug}: ${row.slug} shows a current saving`);
    }
  }
});

test("named alternatives come first and same-category brands before off-category ones", () => {
  const brands = discounts.getIndexableDiscountBrands();
  const tool = brands.find(other => brands.filter(candidate => candidate.categorySlug === other.categorySlug).length > 8);
  const other = brands.find(candidate => candidate.categorySlug !== tool.categorySlug);
  const rows = discounts.getSavingsComparison(tool, [other.slug], { brands });
  assert.equal(rows[0].slug, other.slug);
  assert.equal(rows[0].reason, "alternative");
  const categoryOf = new Map(brands.map(brand => [brand.slug, brand.categorySlug]));
  assert.ok(rows.slice(1).every(row => categoryOf.get(row.slug) === tool.categorySlug), "category is filled before other categories");
});
