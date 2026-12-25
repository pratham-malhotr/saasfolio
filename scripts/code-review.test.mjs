import test from "node:test";
import assert from "node:assert/strict";
import { candidatePages, classifySource, codeShaped, confirmedTerms, decideApproved, decidePending, definiteFailure, findCode, hasDisallowedText, readPage, reviewSources, validCodeFormat, DAY, HOUR, MAX_PAGES } from "../lib/server/code-review.mjs";

const now = Date.parse("2026-12-26T12:00:00Z");
const brand = { brand: "Example Studio", website: "https://www.example.com/", pricingUrl: "https://www.example.com/pricing" };
const find = (text, extra = {}) => findCode({ text, code: "SAVE50", brand: brand.brand, evidence: "provider-page", now, ...extra });
const page = body => `<html><head><title>Example Studio</title></head><body><p>${body}</p><p>${"Plan your work with the Example Studio workspace. ".repeat(4)}</p></body></html>`;

test("a code is matched as a whole token, in any letter case", () => {
  assert.equal(find("Use code SAVE50 for 50% off annual plans.").found, true);
  assert.equal(find("Use code SAVE50 for 50% off annual plans.", { code: "save50" }).found, true);
  for (const text of ["Use code SAVE500 for 50% off", "Use code XSAVE50 for 50% off", "Use code SAVE50-VIP for 50% off", "Use code SAVE50_B for 50% off", "50% off at save50.com", "50% off, ask promo@save50", "Coupon link /SAVE50"]) assert.equal(find(text).found, false, text);
  assert.equal(find("Use code SAVE50 for 50% off", { code: "SAVE5" }).found, false);
});

test("a match needs discount wording, and plain words need an explicit code label", () => {
  assert.equal(find(`${"Unrelated words here. ".repeat(10)}SAVE50${" Unrelated words here.".repeat(10)}`).found, false);
  assert.equal(find("Enter coupon code WELCOME at checkout.", { code: "WELCOME" }).found, true);
  assert.equal(find("You are WELCOME to get 20% off today.", { code: "WELCOME" }).found, false);
  assert.equal(find("A warm welcome: 20% off with a coupon.", { code: "WELCOME" }).found, false);
  assert.equal(find("SAVE 50% with our promo code", { code: "SAVE" }).found, false);
  assert.equal(find("Our 30-day trial is 20% off", { code: "30-day" }).found, false);
});

test("expired, ended and past-dated offers are not evidence", () => {
  for (const text of ["Code SAVE50 (expired) gave 50% off", "The promo code SAVE50 is no longer available", "Use code SAVE50 for 50% off until March 31, 2025.", "Code SAVE50: 50% off, valid through 2026-12-25", "Black Friday 2024: 50% off with code SAVE50", "Use code SAVE50 for 50% off. Later we wrote that code SAVE50 has expired."]) {
    assert.deepEqual(find(text), { found: false, reason: "expired" }, text);
  }
  assert.deepEqual(find("Use code SAVE50 for 50% off until January 31, 2027. Not valid with other offers."), { found: true, discountPercentage: 50, expirationDate: "2027-01-31" });
  assert.equal(find("Use code SAVE50 for 50% off. Updated by Ann on March 3, 2025.").found, true);
  assert.equal(find("Use code SAVE50 for 50% off if your cart is over $50.").found, true);
});

test("the page's percentage is used, and an unclear one is omitted", () => {
  const percentage = text => find(text).discountPercentage;
  assert.equal(percentage("Use code SAVE50 for 20% off annual plans."), 20);
  assert.equal(percentage("Use coupon code SAVE50 at checkout."), 0);
  assert.equal(percentage("Use code SAVE50 for up to 50% off."), 0);
  assert.equal(percentage("Use code SAVE50 for 50% off monthly or 20% off annual plans."), 0);
  assert.equal(percentage("Get 40% off with code NEWUSER40. Existing users: code SAVE50 saves $10."), 0);
  assert.equal(percentage("73% off Pro plan $27.99 $7.59 /mo 'SAVE50' coupon applied"), 0, "a plan's own sale is not the code's saving");
  assert.equal(percentage(`Use code SAVE50 for 50% off.${" More words here.".repeat(12)} Use code SAVE50 for 20% off.`), 0);
  assert.equal(percentage("Use code SAVE50 and keep the 99.9% uptime."), 0);
});

test("only the provider's own pages and listed publishers can be evidence", () => {
  const kind = (url, extra = {}) => classifySource(url, { ...brand, code: "SAVE50", ...extra });
  for (const url of ["https://example.com/coupon", "https://www.example.com/pricing?ref=me", "https://blog.example.com/holiday", "https://help.example.com/hc/discounts"]) assert.equal(kind(url), "provider-page", url);
  for (const url of [
    "https://example.com.evil.com/coupon", "https://evil-example.com/coupon", "https://notexample.com/", "https://evil.com/example.com", "http://example.com/coupon", "https://user@example.com/coupon", "https://127.0.0.1/coupon",
    "https://anyone.example.com/coupon", "https://community.example.com/coupon", "https://forum.example.com/t/1", "https://deals.example.com/",
    "https://example.com/community/post", "https://example.com/forum/thread", "https://example.com/@someone", "https://example.com/users/someone", "https://support.example.com/hc/en-us/community/posts/1", "https://example.com/search/coupon", "https://example.com/perks/other",
    "https://example.com/coupon/SAVE50", "https://simplycodes.com/store/example.com", "https://my-blog.com/example-coupon",
  ]) assert.equal(kind(url), undefined, url);
  assert.equal(kind("https://example.com/use-code-save50-for-90-off"), undefined);
  assert.equal(kind("https://example.com/example-vs-aware", { code: "AWARE" }), "provider-page");
  assert.equal(kind("https://www.techradar.com/coupons/example-studio"), "publisher-page");
  assert.equal(kind("https://forums.techradar.com/coupons/example-studio"), undefined);
  assert.equal(kind("https://techradar.com.evil.com/coupons/example-studio"), undefined);
});

test("products that host customer pages on their own domain accept only catalog pages", () => {
  const cal = { website: "https://cal.com", pricingUrl: "https://cal.com/pricing", code: "SAVE50" };
  assert.equal(classifySource("https://cal.com/coupon", cal), undefined);
  assert.equal(classifySource("https://cal.com/pricing", cal), "provider-page");
  assert.deepEqual(candidatePages({ ...cal, brand: "Cal.com", sourceUrl: "https://cal.com/offers" }), ["https://cal.com/pricing", "https://cal.com/"]);
  const vaultwarden = { website: "https://github.com/dani-garcia/vaultwarden" };
  assert.equal(classifySource("https://github.com/someone/coupon", vaultwarden), undefined);
  assert.equal(classifySource("https://github.com/dani-garcia/vaultwarden", vaultwarden), "provider-page");
});

test("publisher pages must name the brand in the title or address and beside the code", () => {
  const input = { evidence: "publisher-page", url: "https://www.techradar.com/coupons/example-studio", title: "Example Studio promo codes" };
  assert.equal(find("Example Studio: use code SAVE50 for 50% off.", input).found, true);
  assert.equal(find("Other Product: use code SAVE50 for 50% off.", input).found, false);
  assert.equal(find("Example Studio: use code SAVE50 for 50% off.", { ...input, title: "Best deals", url: "https://www.techradar.com/deals/today" }).found, false);
  assert.equal(find("You can make a saving: code SAVE50 for 50% off.", { ...input, brand: "Make", title: "Make deals" }).found, false);
  assert.equal(find("Use code SAVE50 for 50% off Other Product.", { sharedHost: true }).found, false);
});

test("comment threads, reviews and hidden text never count", () => {
  for (const body of ['<ol class="comment-list"><li>Use code SAVE50 for 50% off</li></ol>', '<div id="disqus_thread" class="post-comments">code SAVE50 50% off</div>', '<div itemprop="review">code SAVE50 50% off</div>', '<p hidden>code SAVE50 50% off</p>', "<!-- code SAVE50 50% off -->", "<script>const code = 'SAVE50 50% off'</script>"]) {
    assert.equal(find(readPage(page(body)).text).found, false, body);
  }
  assert.equal(find(readPage('<body class="comments-open"><p>Use code SAVE50 for 50% off</p></body>').text).found, true);
});

test("public terms are kept only when the source page confirms them", () => {
  const text = "Use code SAVE50 for 50% off. New customers only, annual billing for 12 months.";
  assert.equal(confirmedTerms("New customers only, annual billing", text), "New customers only, annual billing");
  assert.equal(confirmedTerms("New customers only, 24 months", text), "");
  assert.equal(confirmedTerms("This company is terrible", text), "");
  assert.equal(confirmedTerms("New customers visit evil.com", text), "");
});

test("definite failures are declined without fetching anything", () => {
  const input = { code: "SAVE50", brand: "Example Studio", listedCodes: [], now };
  assert.equal(definiteFailure(input), undefined);
  assert.equal(definiteFailure({ ...input, text: "Use my referral code please" }), undefined, "personal referral codes are not a reason to decline");
  assert.match(definiteFailure({ ...input, listedCodes: ["save50"] }), /already listed/);
  assert.match(definiteFailure({ ...input, expirationDate: "2026-12-25" }), /expiry date/);
  assert.equal(definiteFailure({ ...input, expirationDate: "2026-12-26" }), undefined);
  assert.match(definiteFailure({ ...input, text: "see https://evil.example" }), /link/);
  assert.match(definiteFailure({ ...input, code: "DISCOUNT" }), /ordinary word/);
  for (const code of ["ab", "has space", "a".repeat(41), "<b>", "-SAVE"]) assert.equal(validCodeFormat(code), false, code);
  for (const text of ["<b>x</b>", "mail me@x.com", "www.x.com", "go to x.io", "https://x"]) assert.equal(hasDisallowedText(text), true, text);
  assert.equal(hasDisallowedText("20% off the first year, new & existing customers. Annual plans"), false);
});

function site(pages, { robots = "" } = {}) {
  const fetched = [], waits = [];
  const getPage = async url => {
    fetched.push(url);
    const value = url.endsWith("/robots.txt") ? robots : pages[url] ?? 404;
    if (value instanceof Error) throw value;
    return typeof value === "number" ? { status: value, url } : typeof value === "string" ? { status: 200, html: value, url } : { status: 200, ...value };
  };
  return { fetched, waits, deps: { getPage, now: () => now, wait: async ms => { waits.push(ms); } } };
}
const input = { ...brand, code: "SAVE50" };

test("reviewing stops at the first confirming page and spaces its requests", async () => {
  const web = site({ "https://www.example.com/coupon": page("Use code SAVE50 for 50% off") , "https://www.example.com/pricing": page("Plans"), "https://www.example.com/": page("Home") });
  const result = await reviewSources(input, web.deps);
  assert.equal(result.outcome, "found");
  assert.equal(result.evidence, "provider-page"); assert.equal(result.evidenceHost, "example.com"); assert.equal(result.discountPercentage, 50);
  assert.deepEqual(web.fetched, ["https://www.example.com/robots.txt", "https://www.example.com/pricing", "https://www.example.com/", "https://www.example.com/coupon"]);
  assert.deepEqual(web.waits, [1000, 1000, 1000]);
  assert.ok(candidatePages({ ...input, sourceUrl: "https://example.com/holiday" }).length <= MAX_PAGES);
  assert.equal(candidatePages({ ...input, sourceUrl: "https://example.com/holiday?x=SAVE50#y" })[0], "https://example.com/holiday");
});

test("submitted pages outside the accepted hosts are never requested", async () => {
  const web = site({ "https://www.example.com/": page("Home") });
  assert.equal((await reviewSources({ ...input, sourceUrl: "https://example.com.evil.com/coupon" }, web.deps)).outcome, "absent");
  assert.ok(web.fetched.every(url => new URL(url).hostname === "www.example.com"));
});

test("a redirect to a visitor-written page is not evidence", async () => {
  const web = site({ "https://www.example.com/": page("Home"), "https://www.example.com/coupon": { url: "https://www.example.com/community/coupon", html: page("Use code SAVE50 for 50% off") } });
  assert.equal((await reviewSources(input, web.deps)).outcome, "absent");
});

test("blocked, disallowed, challenged and unreadable pages are never approval or absence", async () => {
  const good = page("Use code SAVE50 for 50% off");
  for (const [pages, options] of [
    [{ "https://www.example.com/pricing": 403, "https://www.example.com/": 429 }],
    [{ "https://www.example.com/pricing": good }, { robots: "User-agent: *\nDisallow: /" }],
    [{ "https://www.example.com/pricing": good }, { robots: 503 }],
    [{ "https://www.example.com/pricing": good }, { robots: new Error("offline") }],
    [{ "https://www.example.com/pricing": new Error("timeout") }],
    [{ "https://www.example.com/pricing": "<title>Just a moment...</title><p>code SAVE50 50% off</p>" }],
    [{ "https://www.example.com/pricing": "<div id=root></div>" }],
  ]) assert.equal((await reviewSources(input, site(pages, options).deps)).outcome, "blocked");
  const refused = site({ "https://www.example.com/pricing": 403, "https://www.example.com/": 403, "https://www.example.com/coupon": 403 });
  await reviewSources(input, refused.deps);
  assert.equal(refused.fetched.length, 3, "two refusals end the visit");
});

test("one page calling the code expired outweighs another that still shows it", async () => {
  const web = site({ "https://www.example.com/pricing": page("Code SAVE50 has expired"), "https://www.example.com/coupon": page("Use code SAVE50 for 50% off") });
  assert.equal((await reviewSources(input, web.deps)).outcome, "expired");
});

test("undecided codes are retried after 6, 24 and 72 hours, then declined", () => {
  for (const outcome of ["absent", "blocked", "expired"]) {
    for (const [attempts, hours] of [[1, 6], [2, 24], [3, 72]]) {
      const next = decidePending({ attempts }, { outcome }, { brand: "Example Studio", now });
      assert.equal(next.decision, "checking");
      assert.equal(Date.parse(next.nextCheckAt) - now, hours * HOUR);
    }
    const last = decidePending({ attempts: 4 }, { outcome }, { brand: "Example Studio", now });
    assert.equal(last.decision, "declined"); assert.equal(last.nextCheckAt, undefined);
    if (outcome === "blocked") assert.match(last.reason, /could not be verified/);
  }
});

test("published codes survive one miss or an outage, but not two misses or 14 unread days", () => {
  const found = { outcome: "found", evidence: "provider-page", evidenceHost: "example.com", evidenceUrl: "https://example.com/coupon", discountPercentage: 20, expirationDate: "2027-02-01", pageText: "Use code SAVE50. New customers only" };
  const approved = decidePending({ attempts: 1, misses: 0 }, found, { brand: "Example Studio", terms: "New customers only", expirationDate: "2027-01-01", now });
  assert.equal(approved.decision, "approved"); assert.equal(approved.discountPercentage, 20); assert.equal(approved.expirationDate, "2027-01-01"); assert.equal(approved.terms, "New customers only");
  assert.match(approved.reason, /not been tested at checkout/);
  const context = { brand: "Example Studio", now: now + DAY };
  const missed = decideApproved(approved, { outcome: "absent" }, context);
  assert.equal(missed.decision, "approved"); assert.equal(missed.misses, 1); assert.equal(missed.lastCheckedAt, approved.lastCheckedAt);
  assert.equal(decideApproved(missed, { outcome: "blocked" }, context).misses, 1);
  assert.equal(decideApproved(missed, { outcome: "absent" }, context).decision, "withdrawn");
  const again = decideApproved(missed, found, context);
  assert.equal(again.misses, 0); assert.equal(again.approvedAt, approved.approvedAt); assert.equal(Date.parse(again.lastCheckedAt), now + DAY);
  assert.equal(decideApproved(approved, { outcome: "blocked" }, { ...context, now: now + 14 * DAY }).decision, "approved");
  assert.equal(decideApproved(approved, { outcome: "blocked" }, { ...context, now: now + 15 * DAY }).decision, "withdrawn");
});

test("an address that cannot be decoded one way only is never evidence", () => {
  for (const path of ["/%63ommunity/x/%ff", "/%53AVE50/%ff", "/%2563ommunity/post", "/blog;x/community", "/blog%5Ccommunity%5Cpost"]) {
    assert.equal(classifySource(`https://www.example.com${path}`, { ...brand, code: "SAVE50" }), undefined, path);
  }
  assert.equal(classifySource("https://www.example.com/%63ommunity/post", { ...brand, code: "SAVE50" }), undefined);
  assert.equal(classifySource("https://www.example.com/summer%20offer", { ...brand, code: "SAVE50" }), "provider-page");
});

test("terms cannot be assembled from scattered words or carry an address", () => {
  const text = "The company offers new plans. Never pay twice. Valid on annual billing for new customers.";
  assert.equal(confirmedTerms("never pay the company", text), "");
  assert.equal(confirmedTerms("Valid on annual billing", text), "Valid on annual billing");
  assert.equal(confirmedTerms("new customers to go", text), "");
  for (const value of ["visit evil.zone", "evil.zone/new plans"]) assert.equal(confirmedTerms(value, `${text} visit evil zone new plans`), "");
});

test("a partner-brand code nobody confirms is listed as unconfirmed, then confirmed, expired or aged out", () => {
  const partner = { brand: "Example Studio", listUnconfirmed: true, now };
  for (const outcome of ["absent", "blocked"]) {
    const listed = decidePending({ attempts: 1 }, { outcome }, partner);
    assert.equal(listed.decision, "approved"); assert.equal(listed.evidence, "unconfirmed"); assert.equal(listed.discountPercentage, 0); assert.match(listed.reason, /not confirmed/);
  }
  assert.equal(decidePending({ attempts: 1 }, { outcome: "expired" }, partner).decision, "checking");
  assert.equal(decidePending({ attempts: 1 }, { outcome: "absent" }, { brand: "Example Studio", now }).decision, "checking");
  const live = decidePending({ attempts: 1 }, { outcome: "absent" }, partner);
  assert.equal(decideApproved(live, { outcome: "absent" }, { brand: "Example Studio", now: now + 20 * DAY }).decision, "approved");
  assert.equal(decideApproved(live, { outcome: "blocked" }, { brand: "Example Studio", now: now + 31 * DAY }).decision, "withdrawn");
  assert.equal(decideApproved(live, { outcome: "expired" }, { brand: "Example Studio", now: now + DAY }).decision, "withdrawn");
  const found = { outcome: "found", evidence: "provider-page", evidenceHost: "example.com", evidenceUrl: "https://example.com/", discountPercentage: 20, expirationDate: "", pageText: "" };
  assert.equal(decideApproved(live, found, { brand: "Example Studio", now: now + DAY }).evidence, "provider-page");
});

test("unconfirmed listing stays closed to phrases, disguised words and codes once seen expired", () => {
  assert.ok(codeShaped("FRIEND-20")); assert.ok(!codeShaped("this-site-is-bad")); assert.ok(!codeShaped("X".repeat(21)));
  const input = { brand: "Example Studio", listedCodes: [], now };
  assert.match(definiteFailure({ ...input, code: "5h1t-20" }), /cannot be published/); assert.equal(definiteFailure({ ...input, code: "SCRAPE20" }), undefined);
  const partner = { brand: "Example Studio", listUnconfirmed: true, now };
  const seen = decidePending({ attempts: 1 }, { outcome: "expired" }, partner);
  assert.equal(decidePending({ ...seen, attempts: 2 }, { outcome: "blocked" }, partner).decision, "checking");
});
