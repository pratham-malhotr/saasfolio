import assert from "node:assert/strict";
import test from "node:test";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

const chat = loadCatalogModule("lib/chat/assistant.ts");
const { getPublishedOffers } = loadCatalogModule("lib/published-catalog.ts");
const slugs = message => { const answer = chat.lookUp(message); return (answer.compare?.brands || answer.brands).map(brand => brand.slug); };

test("greetings and thanks get a friendly answer without a language model", () => {
  for (const hello of ["hi", "Hii", "hello!", "hey there", "good morning", "namaste", "how are you?", "hlo bro"]) {
    const answer = chat.lookUp(hello);
    assert.equal(answer.brands.length, 0, hello); assert.equal(answer.rephrase, false, hello);
    assert.match(answer.reply, /SaaSFolio/, hello); assert.ok(answer.suggestions.length >= 3, hello);
  }
  assert.match(chat.lookUp("thanks!").reply, /welcome/i);
  assert.match(chat.lookUp("who are you").reply, /AI helper/);
});

test("a brand is found however it is typed", () => {
  for (const [typed, slug] of [["notion", "notion"], ["Notion", "notion"], ["hostinger code", "hostinger"], ["do you have a coupon for WPForms?", "wpforms"], ["hi, any discount on ClickUp", "clickup"], ["click up", "clickup"], ["monday.com", "monday"], ["zapier promo code please", "zapier"]])
    assert.equal(slugs(typed)[0], slug, typed);
  assert.deepEqual(slugs("zapier vs clickup").sort(), ["clickup", "zapier"]);
  const typo = chat.lookUp("hostingar");
  assert.equal(typo.brands[0].slug, "hostinger"); assert.match(typo.reply, /Did you mean Hostinger/);
});

test("everyday words are not mistaken for brands", () => {
  assert.deepEqual(slugs("can you make it cheaper"), []);
  assert.deepEqual(slugs("how do I close my account later"), []);
  assert.equal(slugs("make")[0], "make"); assert.equal(slugs("make coupon")[0], "make");
});

test("topics, audiences and follow-up questions work", () => {
  assert.ok(slugs("best hosting deals").length >= 3);
  assert.ok(slugs("student discounts").length >= 3); assert.ok(slugs("nonprofit offers").length >= 3);
  assert.ok(chat.lookUp("best tested coupon codes").brands.every(brand => brand.codes.some(code => code.tested)));
  const others = slugs("Alternatives to WPForms");
  assert.ok(others.length >= 2 && !others.includes("wpforms") && others.some(slug => /form/.test(slug)), others.join());
  assert.deepEqual(slugs("which is cheaper, zapier or make?").sort(), ["make", "zapier"]);
  assert.match(chat.lookUp("what is the capital of France").reply, /outside what I know/);
  assert.deepEqual(chat.lookUp("does it renew at the same price?", ["wpforms"]).brands.map(brand => brand.slug), ["wpforms"]);
  assert.deepEqual(chat.lookUp("does it renew at the same price?", ["not-a-brand"]).brands, []);
});

test("an unknown brand gets an honest answer and no code", () => {
  const answer = chat.lookUp("zzqwxplorr coupon");
  assert.equal(answer.brands.length, 0); assert.match(answer.reply, /couldn't find/); assert.ok(answer.links.some(link => link.href === "/submit"));
});

test("every code in an answer is published in the catalog", () => {
  const published = new Set(getPublishedOffers().filter(offer => offer.code).map(offer => `${offer.toolSlug}:${offer.code}`));
  for (const message of ["wpforms", "hostinger", "best coupon codes", "wordpress", "hosting"]) for (const brand of chat.lookUp(message).brands)
    for (const item of brand.codes) assert.ok(published.has(`${brand.slug}:${item.code}`), `${brand.slug}: ${item.code}`);
});

test("a model reply with an invented code, price or link is refused", () => {
  const facts = "Code: SAVE50. Saving: 50% off. Tested: Pro: $399.00 to $199.50 in our cart test on 2026-12-26.";
  for (const good of ["Use SAVE50 for 50% off. In our test Pro fell from $399 to $199.50.", "Yes, SAVE50 works on the SaaS plan."]) assert.ok(chat.staysOnFacts(good, facts), good);
  for (const bad of ["Use SAVE70 for a better price.", "You get 60% off.", "It costs $299.", "See https://example.com", "Open [this](x)", "Try MEGADEAL today."]) assert.ok(!chat.staysOnFacts(bad, facts), bad);
});

test("personal details are removed before a message leaves the site", () => {
  const cleaned = chat.withoutPersonalDetails("I am a@b.com, card 4242 4242 4242 4242, key gsk_abcdefghijklmnop");
  assert.ok(!/a@b\.com|4242|gsk_abc/.test(cleaned)); assert.match(chat.withoutPersonalDetails("50% off in 2026"), /50% off in 2026/);
});

test("a VPN question lists VPN services only", () => {
  const { lookUp: ask } = loadCatalogModule("lib/chat/assistant.ts");
  const vpns = ask("best vpn discount").brands.map(brand => brand.name);
  assert.ok(vpns.length >= 3 && vpns.every(name => /vpn|surfshark|private internet access/i.test(name)), vpns.join(", "));
  assert.ok(ask("password manager deals").brands.every(brand => !/vpn/i.test(brand.name)));
});

test("two brands are compared side by side from catalog facts", () => {
  const { compare, reply } = chat.lookUp("Compare Zapier and Make");
  assert.deepEqual(compare.brands.map(brand => brand.slug), ["zapier", "make"]);
  assert.ok(compare.rows.length >= 2 && compare.rows.every(row => row.values.length === 2 && row.values.every(Boolean)));
  assert.match(reply, /compares savings, not features/);
  assert.equal(chat.lookUp("zapier code").compare, undefined);
});

test("the yearly answer does the sum and uses the months someone plans to stay", () => {
  const short = chat.lookUp("should I pay yearly or monthly for Notion if I stay 6 months").reply;
  assert.match(short, /20% off/); assert.match(short, /9\.6 months/); assert.match(short, /monthly costs less/);
  assert.match(chat.lookUp("Is Notion yearly worth it if I stay 2 years").reply, /yearly is cheaper/);
});

test("the brand on the page or in the last answer is understood", () => {
  for (const question of ["Is there a code?", "Is yearly worth it?", "What are the alternatives?", "Is there a student discount?"])
    assert.ok(chat.lookUp(question, ["notion"]).brands.length, question);
  assert.ok(!chat.lookUp("Best tested coupon codes", ["notion"]).brands.some(brand => brand.slug === "notion"), "a question about the whole site leaves the page");
  assert.match(chat.lookUp("WPForms nonprofit discount").reply, /not found an offer for nonprofits/);
});

test("several needs give a shortlist for each, and a minimum saving is respected", () => {
  const whys = new Set(chat.lookUp("I need newsletters and a booking tool").brands.map(brand => brand.why));
  assert.deepEqual([...whys].sort(), ["booking and scheduling", "email marketing"]);
  for (const brand of chat.lookUp("Savings of 50% or more").brands) assert.ok(Number(brand.headline.match(/(\d+(?:\.\d+)?)%/)[1]) >= 50, brand.name);
});

test("the model's reading can only choose from our topics and brands", () => {
  assert.ok(chat.lookUp("I run a small bakery and want people to order cakes online").unclear);
  assert.ok(chat.answerNeeds({ topics: ["online stores"], brands: [] }).brands.length);
  assert.equal(chat.answerNeeds({ topics: ["free money"], brands: ["Nope Software"] }), undefined);
});

test("every card opens the seller through our own link", () => {
  for (const question of ["hostinger", "julius ai", "notion", "best tested coupon codes"]) for (const brand of chat.lookUp(question).brands) assert.match(brand.buy, /^\/go\/[a-z0-9-]+$/, brand.name);
  assert.equal(chat.lookUp("julius ai code").brands[0].codes[0].code, "PRATHAM50OFFYJ");
});
