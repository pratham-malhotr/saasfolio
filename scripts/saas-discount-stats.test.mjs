import assert from "node:assert/strict";
import test from "node:test";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

const stats = loadCatalogModule("lib/saas-discount-stats.ts");
const brandDiscounts = loadCatalogModule("lib/brand-discounts.ts");

test("annual discounts are read from the provider's own wording", () => {
  assert.equal(stats.annualDiscountPercent("Save 20% with annual billing"), 20);
  assert.equal(stats.annualDiscountPercent("Up to 44% off with annual plans"), 44);
  assert.equal(stats.annualDiscountPercent("2 months free with yearly billing"), 16.7);
  assert.equal(stats.annualDiscountPercent("Two months free on annual payment (twelve months for the price of ten)"), 16.7);
  assert.equal(stats.annualDiscountPercent("10% off billed yearly, 20% off billed every 2 years"), 20);
  assert.equal(stats.annualDiscountPercent("Lower per-member price on yearly billing"), undefined);
  assert.equal(stats.annualDiscountPercent("Annual billing discount on every plan (Audio $15 a month billed annually)"), undefined);
});

test("startup credits are counted only when stated in US dollars", () => {
  assert.equal(stats.dollarCredits("Up to $200,000 in AWS Activate Credits for startups"), 200000);
  assert.equal(stats.dollarCredits("Up to $30k in free compute credits for startups"), 30000);
  assert.equal(stats.dollarCredits("Up to €100,000 in free cloud credits (Scale level)"), undefined);
  assert.equal(stats.dollarCredits("$10/mo in compute credits included"), undefined);
  assert.equal(stats.dollarCredits("Up to $200,000 in credits, or $350,000 for AI startups"), 350000);
  assert.equal(stats.dollarCredits("$13 a month in credits for 24 months"), undefined);
  assert.equal(stats.median([10, 30, 20]), 20);
  assert.equal(stats.median([10, 20, 30, 40]), 25);
});

test("published statistics are consistent with the brand guides they summarise", () => {
  const result = stats.getSaasDiscountStats();
  const current = brandDiscounts.getIndexableDiscountBrands().filter(tool => brandDiscounts.getBrandDiscountData(tool).savingsOptions.length);
  // Only guides whose savings are currently shown on their own page are counted.
  assert.deepEqual(result.brands.map(brand => brand.slug).sort(), current.map(tool => tool.slug).sort());
  // Every guide is either counted, awaiting re-review, or current without a counted saving.
  const outdated = brandDiscounts.getIndexableDiscountBrands().filter(tool => !brandDiscounts.getBrandDiscountData(tool).sourceNotesCurrent);
  assert.equal(result.awaitingReview, outdated.length);
  assert.equal(result.brands.length + result.awaitingReview + result.withoutSaving, result.guides);
  assert.ok(result.brands.length >= 50, "enough brands for meaningful statistics");
  for (const entry of result.programs) {
    assert.equal(entry.count, result.brands.filter(brand => brand.options.some(option => option.type === entry.type)).length, entry.type);
    assert.ok(entry.share >= 0 && entry.share <= 100);
  }
  assert.equal(result.annual.bands.reduce((sum, band) => sum + band.count, 0), result.annual.count, "every numeric annual discount falls in one band");
  assert.ok(result.annual.lowest <= result.annual.median && result.annual.median <= result.annual.highest);
  assert.ok(result.credits.every((entry, index, all) => index === 0 || all[index - 1].amount >= entry.amount), "credits are ranked");
  assert.equal(new Set(result.credits.map(entry => entry.brand.slug)).size, result.credits.length, "one credit row per brand");
  for (const entry of result.credits) assert.match(entry.sourceUrl, /^https:\/\//, `${entry.brand.slug}: official source`);
});

test("the downloadable dataset has one sourced row per saving", () => {
  const result = stats.getSaasDiscountStats();
  const lines = stats.saasDiscountCsv(result).trim().split("\n");
  assert.equal(lines[0], "brand,category,saving_type,saving,annual_discount_percent,official_source,reviewed,saasfolio_guide");
  assert.equal(lines.length - 1, result.brands.reduce((sum, brand) => sum + brand.options.length, 0));
  assert.ok(lines.slice(1).every(line => /https:\/\/[^,]+.*https:\/\/saasfolio\.tech\/discounts\//.test(line)), "every row cites its source and guide");
});
