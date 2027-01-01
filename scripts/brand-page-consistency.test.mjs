import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadCatalogModule } from "./lib/load-catalog.mjs";
import { hasLinks, linkCarriesCode } from "./lib/offer-sources.mjs";
import { withoutWithdrawnCodes } from "../lib/withdrawn-codes.mjs";

const brands = loadCatalogModule("lib/brand-discounts.ts");
const reviewed = JSON.parse(readFileSync(new URL("../lib/data/reviewed-offers.json", import.meta.url)));

test("a guide never names a code that its own offer list does not show", () => {
  let checked = 0;
  for (const tool of brands.getIndexableDiscountBrands()) {
    const { guide, coupons, purchaseChecks } = brands.getBrandDiscountData(tool);
    const live = new Set(coupons.map(offer => offer.code));
    const gone = reviewed.filter(offer => offer.toolSlug === tool.slug && offer.code && !live.has(offer.code)).map(offer => offer.code);
    const words = new Set(JSON.stringify([guide, purchaseChecks, brands.brandSearchTitle(tool), brands.brandDiscountTitle(tool), brands.getBrandDiscountFaqs(tool, coupons)]).split(/[^A-Za-z0-9_-]+/));
    for (const code of gone) { checked++; assert.ok(!words.has(code), `${tool.slug} still mentions ${code}`); }
  }
  assert.ok(checked < reviewed.length / 4, "most recorded codes should be live; check the daily refresh");
});

test("the top box and the listed offers agree on every brand page", () => {
  for (const tool of brands.getIndexableDiscountBrands()) {
    const { coupons } = brands.getBrandDiscountData(tool), top = brands.getTopOffer(tool);
    if (coupons.length) assert.ok(top.code, `${tool.slug} has a code but the top box shows none`);
    if (top.kind === "code") assert.ok(coupons.some(offer => offer.code === top.code), tool.slug);
    if (top.before) assert.ok(top.after && /^\d{4}-/.test(top.checkedAt), `${tool.slug} price needs a test date`);
    assert.ok(top.headline && top.detail, tool.slug);
  }
});

test("no page shows raw text scraped from a provider", () => {
  for (const deal of loadCatalogModule("lib/data/deals-data.ts").getAllDeals()) assert.doesNotMatch(deal.terms, /Provider wording|\.\.\.|…/, deal.slug);
});

test("withdrawn codes are matched as whole words and leave other text alone", () => {
  const guide = { searchTitle: "Demo Code SAVE5", metaDescription: "m", intro: "Use SAVE5.", summary: "s", redemptionSteps: ["Enter SAVE5"], decisionRows: [{ option: "A", check: "SAVE50 works" }], sections: [{ heading: "h", text: "SAVE5" }], sourceNotes: [], faqs: [] };
  const clean = withoutWithdrawnCodes(guide, ["SAVE5"]);
  assert.equal(clean.searchTitle, undefined);
  assert.equal(clean.intro, "");
  assert.equal(clean.redemptionSteps, undefined);
  assert.equal(clean.decisionRows.length, 1, "SAVE50 is a different code");
  assert.equal(clean.sections.length, 0);
  assert.equal(withoutWithdrawnCodes(guide, []), guide);
});

test("a text summary without links is not proof that a buy-link code is gone", () => {
  assert.equal(hasLinks("# Astra\n\n> The most popular theme"), false);
  const page = '<a class="buy" href="https://shop.example.com/?discount=GO1">Buy</a>';
  assert.equal(hasLinks(page), true);
  assert.equal(linkCarriesCode(page, "https://example.com/pricing", "discount=GO1"), true);
});

test("the assistant answers an email marketing question with email marketing tools", () => {
  const { lookUp } = loadCatalogModule("lib/chat/assistant.ts");
  const names = lookUp("I need a cheap email marketing tool for 2,000 subscribers").brands.map(brand => brand.name);
  assert.ok(names.length >= 3, names.join(", "));
  for (const wrong of ["Convert Pro", "OptinMonster", "WPForms", "WP Mail SMTP"]) assert.ok(!names.includes(wrong), wrong);
});
