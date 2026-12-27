import test from "node:test";
import assert from "node:assert/strict";
import { codesOnPage, discoveredSlug, eligibleDefinitions, guessedPages, introducedCodes, nextCheck, offerLinks, publishedOffer, rejectedToken, sellingPage, serializeDiscovered } from "./lib/discovered-codes.mjs";

const now = Date.parse("2026-12-26T12:00:00Z");
const brand = { slug: "acme-mail", name: "Acme Mail", website: "https://acmemail.com", pricingUrl: "https://acmemail.com/pricing", sharedHost: false };
const page = (body, title = "Acme Mail coupon") => `<html><head><title>${title}</title></head><body><p>${body}</p><p>${"Plans for every team size. ".repeat(6)}</p></body></html>`;
const scan = (body, { url = "https://acmemail.com/coupon", title, otherBrands = [] } = {}) => codesOnPage({ html: page(body, title), url, brand, otherBrands, now });

test("a code offered on the brand's own page is found with its stated percentage", () => {
  for (const body of [
    "Use code ACME20 for 20% off any plan.", "Use the following Acme Mail coupon code at checkout to get 20% off any of our plans: ACME20 Click here",
    "Get 20% off. Coupon code: ACME20", "Get a flat 20% off! Copied Coupon Code ACME20 Redeem now", "Save 20% off: enter ACME20 at checkout.",
  ]) {
    const { codes } = scan(body);
    assert.deepEqual(codes.map(item => [item.code, item.discountPercentage]), [["ACME20", 20]], body);
    assert.match(codes[0].evidence, /ACME20/);
  }
});

test("an unclear figure is published without a percentage", () => {
  assert.equal(scan("Use code ACMEDEAL to get up to 40% off annual plans.").codes[0].discountPercentage, 0);
  assert.equal(scan("Use code ACMEDEAL for $30 off your first invoice.").codes[0].discountPercentage, 0);
});

test("ordinary words, headings and placeholders are not codes", () => {
  assert.deepEqual(introducedCodes("Enter your promo code at checkout. Have a coupon code? Apply it."), []);
  for (const word of ["CHECKOUT", "APPLY", "YEARLY", "YOURCODE", "EXAMPLE20", "COUPON10", "XXXX", "TEST20", "SAMPLECODE"]) assert.ok(rejectedToken(word, now), word);
  assert.equal(rejectedToken("ACME20", now), undefined);
  assert.equal(scan("ACMEMAIL COUPON CODE: ACMEMAIL 20% off today").codes.length, 0);
  assert.equal(scan("Use code ACMEMAIL for an extra 10% off!").codes.length, 1);
});

test("pages about the product's own coupon feature are rejected", () => {
  assert.equal(scan("For example, use code SAVE20 for 20% off.").codes.length, 0);
  assert.equal(scan("Let your customers use code SAVE20 for 20% off.").codes.length, 0);
  assert.equal(scan("Create a coupon in minutes. Use code SAVE20 for 20% off.").codes.length, 0);
  assert.equal(scan("Use code SAVE20 for 20% off.", { title: "How to create coupon codes" }).codes.length, 0);
  for (const path of ["/docs/coupons", "/blog/coupon-codes", "/features/coupons", "/help/discounts", "/knowledgebase/coupons", "/integrations/promo"]) {
    assert.equal(scan("Use code SAVE20 for 20% off.", { url: `https://acmemail.com${path}` }).codes.length, 0, path);
  }
  assert.equal(sellingPage("https://docs.acmemail.com/coupon", brand), false);
  assert.equal(sellingPage("https://coupons.example.com/acme-mail", brand), false);
});

test("codes for other products, seasonal and finished codes are rejected", () => {
  assert.equal(scan("Use code PARTNER20 for 20% off Bluehost hosting.", { otherBrands: ["Bluehost"] }).codes.length, 0);
  // A partner's deal on the brand's own page, from a company outside our catalog.
  assert.equal(scan('Hosting by RoseHosting.com with free migration. Use coupon code "ACMEMAIL10" to get a recurring 10% discount on all VPS plans.').codes.length, 0);
  assert.equal(scan("Use code ACME20 for 20% off any plan at www.acmemail.com or app.acmemail.com. Built with Node.js.").codes.length, 1);
  for (const body of ["Christmas sale: use code ACME30 for 30% off.", "Use code BFCM30 for 30% off.", "Use code EOY26 for 30% off.", "Use code ACME2025 for 30% off.",
    "Use code ACME30 for 30% off. This offer has expired.", "Use code ACME30 for 30% off. Ends December 1, 2026.", "Use code ACME30 for 30% off. Ends Dec 1."]) assert.equal(scan(body).codes.length, 0, body);
  assert.equal(scan("Use code ACME30 for 30% off. Ends Jan 5.").codes[0].expiryDate, "2027-01-05");
  assert.equal(scan("Use code ACME30 for 30% off. Ends January 9, 2027.").codes[0].expiryDate, "2027-01-09");
});

test("a code without a stated saving, or on a missing page, is not an offer", () => {
  assert.equal(scan("Use code ACMEVIP when you talk to sales.").codes.length, 0);
  assert.equal(scan("Use code ACME20 for 20% off.", { title: "404 Not Found" }).codes.length, 0);
});

test("only official offer pages are followed", () => {
  const html = `<a href="/promo/launch">Launch</a><a href="/deal-page">Student discount</a><a href="/blog/coupon">Coupon tips</a><a href="https://other.com/coupon">Coupon</a><a href="/about">About</a><a href="/pricing?coupon=1">Discount</a>`;
  assert.deepEqual(offerLinks(html, "https://acmemail.com/", brand), ["https://acmemail.com/promo/launch", "https://acmemail.com/deal-page"]);
  assert.deepEqual(guessedPages(brand).map(url => new URL(url).pathname), ["/coupon", "/coupons", "/acme-mail-coupon", "/acme-mail-coupon-code"]);
});

test("editorial, excluded and partner records always win", () => {
  const item = { slug: "acme-mail-code-acme20", toolSlug: "acme-mail", code: "ACME20" };
  const rules = { reviewed: [], managedOffers: [], excluded: [], partners: new Set(), available: new Set(["acme-mail"]) };
  const same = { slug: "x", toolSlug: "acme-mail", code: "acme20" };
  assert.equal(eligibleDefinitions([item], rules).length, 1);
  assert.equal(eligibleDefinitions([item], { ...rules, reviewed: [same] }).length, 0);
  assert.equal(eligibleDefinitions([item], { ...rules, excluded: [{ toolSlug: "acme-mail", code: "ACME20" }] }).length, 0);
  assert.equal(eligibleDefinitions([item], { ...rules, managedOffers: [{ slug: "x", retired: true, payload: { toolSlug: "acme-mail", code: "ACME20" } }] }).length, 0);
  assert.equal(eligibleDefinitions([item], { ...rules, partners: new Set(["acme-mail"]) }).length, 0);
  assert.equal(eligibleDefinitions([item], { ...rules, available: new Set() }).length, 0);
});

test("the published offer is honest and the state file stays compact", () => {
  assert.equal(discoveredSlug("acme-mail", "ACME_20"), "acme-mail-code-acme-20");
  const definition = { slug: "acme-mail-code-acme20", toolSlug: "acme-mail", code: "ACME20", discountPercentage: 20, expiryDate: "2027-01-05", sourceUrl: "https://acmemail.com/coupon", evidence: "Use code ACME20 for 20% off." };
  const offer = publishedOffer(definition, { name: "Acme Mail", checkedAt: "2026-12-26T12:00:00.000Z", updatedAt: "2026-12-26T12:00:00.000Z" });
  assert.match(offer.terms, /not been tested at checkout/);
  assert.equal(offer.sourceKey, "discovered:acme-mail-code-acme20");
  assert.equal(offer.expiryDate, "2027-01-05T23:59:59.000Z");
  const state = { offers: [definition], scans: { b: { next: "x", result: "ok" }, a: { next: "y", result: "ok" } } };
  const text = serializeDiscovered(state);
  assert.deepEqual(JSON.parse(text), { version: 1, ...state });
  assert.equal(text.split("\n").length, 11);
  assert.doesNotThrow(() => JSON.parse(serializeDiscovered({ offers: [], scans: {} })));
  const wait = (Date.parse(nextCheck("acme-mail", "ok", now)) - now) / 86_400_000;
  assert.ok(wait >= 6 && wait <= 8);
});
