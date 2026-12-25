// Decision engine for visitor-submitted discount codes. Deterministic and free
// of framework or database imports, so scripts/code-review.test.mjs can run it.
//
// A code is approved only when its exact text is found, in a page fetched now,
// next to discount wording, on the provider's own site or an established
// publisher. That is a source check: nothing here attempts a checkout.
import { setTimeout as delay } from "node:timers/promises";
import { parse, serialize } from "parse5";
import { normalizePublicHttpsUrl } from "../public-url.mjs";
import { plainText, robotsAllows } from "../../scripts/lib/offer-sources.mjs";

/**
 * @typedef {"provider-page" | "publisher-page"} Evidence
 * @typedef {{ code: string, brand: string, website: string, pricingUrl?: string, sourceUrl?: string, previousUrl?: string, sharedHost?: boolean }} SourceInput
 * @typedef {{ outcome: "found", evidence: Evidence, evidenceHost: string, evidenceUrl: string, discountPercentage: number, expirationDate: string, pageText: string }} FoundResult
 * @typedef {{ outcome: "absent" | "expired" | "blocked" }} MissingResult
 * @typedef {{ status: number, html?: string, url?: string }} FetchedPage
 */

export const HOUR = 3_600_000;
export const DAY = 24 * HOUR;
/** Waits after the first, second and third inconclusive check. The fourth is final. */
export const RETRY_HOURS = [6, 24, 72];
export const MAX_ATTEMPTS = RETRY_HOURS.length + 1;
/** Same freshness rule as the static offers in lib/data/deals-data.ts. */
export const MAX_AGE_MS = 14 * DAY;
export const MAX_MISSES = 2;
export const MAX_PAGES = 8;
/** Partner-brand codes that no page confirms: how long one stays listed, and how many per brand. */
export const UNCONFIRMED_AGE_MS = 30 * DAY;
export const MAX_UNCONFIRMED = 10;
export const MAX_UNCONFIRMED_PER_PERSON = 2;
const REVIEW_BUDGET_MS = 60_000;
const PAGE_TIMEOUT_MS = 12_000;

const CODE_FORMAT = /^[A-Za-z0-9][A-Za-z0-9_-]{2,39}$/;
// Words that appear in ordinary pricing copy: finding one proves nothing.
const ORDINARY_WORDS = new Set(("save saving savings free discount discounts coupon coupons code codes promo promos promotion sale deal deals offer offers off annual annually year yearly month monthly pro plus premium basic standard starter business enterprise team teams personal checkout cart now today here get apply use enter click new only student students education nonprofit startup startups trial price prices pricing plan plans upgrade subscribe signup sign-up login account credit credits usd eur gbp inr vat tax " +
  "html5 css3 http2 oauth2 sha256 soc2 iso27001 windows10 windows11 ipv4 ipv6 base64 log4j").split(" "));

export function validCodeFormat(code) { return typeof code === "string" && CODE_FORMAT.test(code); }
export function ordinaryWord(code) { return ORDINARY_WORDS.has(code.toLowerCase()); }
const OFFENSIVE = /fuck|shit|cunt|nigg|faggot|bitch|porn/i;
const LOOKALIKES = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t" };
/** Letters behind separators and look-alike digits, for the word check only. */
const plainLetters = code => code.toLowerCase().replace(/[_-]/g, "").replace(/[013457]/g, digit => LOOKALIKES[digit]);
/** Without a source page, only text shaped like a code is listed: short, and not a phrase. */
export function codeShaped(code) { return code.length <= 20 && (code.match(/[_-]/g) || []).length <= 1; }
export function sameCode(left, right) { return typeof left === "string" && typeof right === "string" && left.toLowerCase() === right.toLowerCase(); }

/** Links, addresses and markup never belong in text that may be published. */
export function hasDisallowedText(value) {
  return /https?:|\/\/|www\.|[^\s@]+@[^\s@]+|[<>]|&#?\w+;|\b[a-z0-9-]+\.(?:com|net|org|io|co|ai|app|dev|me|so|link|ly|xyz|shop|site|online|info|biz|tech)\b/i.test(value);
}

// ---------------------------------------------------------------- sources

// Established publications whose own staff write their coupon and deal pages.
// Open-submission coupon sites and personal blogs must never be added here.
export const PUBLISHER_HOSTS = new Set([
  "techradar.com", "tomsguide.com", "tomshardware.com", "pcworld.com", "macworld.com", "wired.com", "cnn.com",
  "pcmag.com", "zdnet.com", "cnet.com", "creativebloq.com", "itpro.com", "windowscentral.com", "androidcentral.com",
  "theverge.com", "engadget.com",
]);

// Subdomains that companies run themselves. Any other label may belong to a
// customer (name.beehiiv.com), so it is never treated as the provider.
const OWN_SUBDOMAINS = new Set(["www", "help", "support", "docs", "blog", "learn"]);

// Paths where visitors, customers or partners write the page, or where a page
// repeats its own address or query back to the reader.
const OPEN_PATHS = /\/(?:community|communities|forums?|discuss(?:ions?)?|threads?|topics?|questions?|answers|ask|issues|pulls?|comments?|reviews?|users?|members?|people|profiles?|authors?|creators?|experts?|u|t|c|p|s|@[^/]*|~[^/]*|share[ds]?|public|embed|view|preview|design|file|board|templates?|marketplace|gallery|showcase|explore|discover|ideas|feedback|suggestions|wiki|search|tags?|made-in[^/]*|perks|partners?|integrations?|apps?|extensions?|plugins|sponsored|brandpost|partner-content|press-releases?|script|chart|playground|snippets?|groups?|events?|jobs|status|redirect|go|out)(?:\/|$)/i;

// Products that publish customer pages straight from their own domain
// (cal.com/<name>, notion.so/<page>). Any path there could be a visitor's, so
// only the addresses recorded in the catalog, and /pricing, count.
const CUSTOMER_PAGE_HOSTS = new Set(("github.com gitlab.com about.gitlab.com gumroad.com payhip.com carrd.co cal.com calendly.com savvycal.com tidycal.com youcanbook.me simplybook.me setmore.com oncehub.com acuityscheduling.com " +
  "figma.com canva.com notion.com notion.so airtable.com coda.io typeform.com tally.so fillout.com jotform.com paperform.co reform.app loom.com tella.tv vimeo.com wistia.com vidyard.com veed.io miro.com mural.co whimsical.com milanote.com trello.com taskade.com craft.do " +
  "stan.store skool.com circle.so heartbeat.chat bettermode.com discourse.org polar.sh lemonsqueezy.com sellfy.com fourthwall.com beehiiv.com buttondown.com substack.com medium.com buzzsprout.com transistor.fm castos.com podcastle.ai " +
  "replit.com codesandbox.io stackblitz.com v0.dev bolt.new lovable.dev huggingface.co replicate.com apify.com pipedream.com raycast.com roboflow.com dify.ai poe.com chatgpt.com claude.com gemini.google grok.com perplexity.ai you.com suno.com udio.com ideogram.ai leonardo.ai midjourney.com krea.ai " +
  "tradingview.com gamma.app tome.app pitch.com prezi.com beautiful.ai visme.co venngage.com piktochart.com kittl.com freepik.com iconfinder.com wix.com squarespace.com shopify.com webflow.com framer.com super.so potion.so feather.so bullet.so typedream.com dorik.com " +
  "dropbox.com box.com papermark.io gitbook.com readme.com scribe.com tango.us guidde.com supademo.com arcade.software storylane.io canny.io featurebase.app frill.co upvoty.com senja.io testimonial.to famewall.io trustmary.com dub.co mymind.com napkin.ai eraser.io " +
  "rive.app lottielab.com spline.design penpot.app medusajs.com stripe.com paddle.com").split(" "));

const COMMON_PATHS = ["/coupon", "/coupons", "/promo", "/discount", "/deals", "/pricing", "/offers"];

const hostOf = value => new URL(value).hostname.toLowerCase().replace(/^www\./, "");
/** Same page without query or fragment: a page may echo either one back. */
function cleanUrl(value) {
  const safe = normalizePublicHttpsUrl(value);
  if (!safe) return undefined;
  const url = new URL(safe);
  url.search = ""; url.hash = "";
  return url.href;
}
const samePage = (left, right) => hostOf(left) === hostOf(right) && new URL(left).pathname.replace(/\/$/, "") === new URL(right).pathname.replace(/\/$/, "");
/** Decoded path, or undefined when it cannot be read one way only (bad or double encoding, ";" parameters). */
function pathOf(value) {
  try {
    const path = decodeURIComponent(new URL(value).pathname);
    return /%[0-9a-f]{2}|[;\\]/i.test(path) ? undefined : path;
  } catch { return undefined; }
}

function providerHosts(website, pricingUrl) {
  const host = hostOf(website), hosts = new Set([host]);
  if (pricingUrl) {
    const pricing = hostOf(pricingUrl);
    if (pricing.endsWith(`.${host}`) || host.endsWith(`.${pricing}`)) hosts.add(pricing);
  }
  return hosts;
}

// A page that repeats its address ("No results for /coupon/SAVE20") would
// confirm whatever the submitter typed. An address that spells out the offer is
// therefore not proof; one that merely contains the word (/taplio-vs-aware) is.
function echoesCode(path, code) {
  const words = value => ` ${value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  if (!words(path).includes(words(code))) return false;
  return path.split("/").some(segment => words(segment) === words(code)) || /\b(?:codes?|coupons?|vouchers?|promos?|discounts?|off|sale|deals?|offers?|percent|save|\d+)\b/i.test(words(path).replace(words(code), " "));
}

/**
 * Decide what a page address can prove. Returns undefined for every page that
 * is not the provider's own or a listed publisher's editorial page.
 * @param {string} value
 * @param {{ website: string, pricingUrl?: string, code?: string }} brand
 * @returns {Evidence | undefined}
 */
export function classifySource(value, { website, pricingUrl, code = "" }) {
  const url = cleanUrl(value), site = cleanUrl(website), pricing = pricingUrl ? cleanUrl(pricingUrl) : undefined;
  if (!url || !site) return undefined;
  const host = hostOf(url), path = pathOf(url);
  if (path === undefined) return undefined;
  const hosts = providerHosts(site, pricing);
  const catalogPage = [site, pricing].some(page => page && hosts.has(hostOf(page)) && samePage(page, url));
  if (catalogPage) return "provider-page";
  if (OPEN_PATHS.test(path)) return undefined;
  const parent = [...hosts].find(own => host.endsWith(`.${own}`) && OWN_SUBDOMAINS.has(host.slice(0, -own.length - 1)));
  if (hosts.has(host) || parent) {
    if (hosts.has(host) && CUSTOMER_PAGE_HOSTS.has(host) && !/^\/pricing\/?$/.test(path)) return undefined;
    if (code && echoesCode(path, code)) return undefined;
    return "provider-page";
  }
  return PUBLISHER_HOSTS.has(host) ? "publisher-page" : undefined;
}

/** Pages to try, most specific first. @param {SourceInput} input */
export function candidatePages(input) {
  const { website, pricingUrl, sourceUrl, previousUrl } = input;
  const site = cleanUrl(website);
  if (!site) return [];
  const origin = new URL(site).origin;
  const common = CUSTOMER_PAGE_HOSTS.has(hostOf(site)) ? ["/pricing"] : COMMON_PATHS;
  const pages = [previousUrl, sourceUrl, pricingUrl, site, ...common.map(path => origin + path)]
    .flatMap(page => page && classifySource(page, input) ? [/** @type {string} */ (cleanUrl(page))] : []);
  return pages.filter((page, index) => pages.findIndex(other => samePage(other, page)) === index).slice(0, MAX_PAGES);
}

// ------------------------------------------------------------ page reading

const VISITOR_BLOCK = /(?:^|[-_])(?:comments?|commentlist|disqus|respond|replies|testimonials?|reviews?)(?:$|[-_])/i;
const NOT_VISITOR_BLOCK = /comments?-(?:open|closed|off|disabled)|no-comments/i;

/** Title and readable text, without comment threads and customer quotes. */
export function readPage(html) {
  const root = parse(html);
  let title = "";
  const prune = node => {
    if (node.nodeName === "title" && !title) title = (node.childNodes || []).map(child => child.value || "").join(" ").replace(/\s+/g, " ").trim();
    if (!node.childNodes) return;
    node.childNodes = node.childNodes.filter(child => {
      if (!child.tagName || ["html", "head", "body", "main"].includes(child.tagName)) return true;
      const attrs = Object.fromEntries((child.attrs || []).map(attr => [attr.name, attr.value]));
      if (/comment|review/i.test(`${attrs.itemprop || ""} ${attrs.itemtype || ""}`)) return false;
      return !`${attrs.class || ""} ${attrs.id || ""}`.split(/\s+/).some(token => VISITOR_BLOCK.test(token) && !NOT_VISITOR_BLOCK.test(token));
    });
    node.childNodes.forEach(prune);
  };
  prune(root);
  return { title, text: plainText(serialize(root)) };
}

function challenged(html, title, text) {
  return /cf-chl-|cf-turnstile-response|captcha challenge/i.test(html) && text.length < 1500 || /just a moment|verify you are human|attention required|access denied|checking your browser/i.test(`${title} ${text.length < 600 ? text : ""}`);
}

// ---------------------------------------------------------------- matching

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Whole-token match: SAVE5 never matches SAVE50, SAVE5-NOW, x/SAVE5 or save5.com. */
function tokenPattern(code, flags = "iu") {
  return new RegExp(`(?<![\\p{L}\\p{N}_\\-/@.])${escapeRegex(code)}(?![\\p{L}\\p{N}_\\-@/])(?!\\.\\p{L})`, flags);
}

const CODE_BEFORE = /\b(?:code|coupon|voucher|promo|promocode)\b(?:\s+(?:code|is|called|named))*\s*[:=–—-]?\s*["'“”‘’«([]*\s*$/i;
const CODE_AFTER = /^["'“”‘’»)\]]*\s+(?:(?:at|during|in)\s+(?:the\s+|your\s+)?(?:checkout|cart)|(?:promo|coupon|discount|voucher)?\s*(?:code|coupon|voucher)\b)/i;
const CODE_WORD = /\b(?:codes?|coupons?|vouchers?|promos?|promocodes?)\b/i;
const SAVING_WORD = /\d\s?%|\b(?:off|discount|discounts|save|savings)\b/i;
const DEAD_WORDING = /\bexpired\b|\bhas ended\b|\bhave ended\b|\bended (?:on|in)\b|\b(?:sale|offer|promo|promotion|deal|campaign) is over\b|\bno longer\b|\binvalid\b|\b(?:not|isn['’]t|never) valid\b(?! (?:with|for|on|in|if|when|at|toward))|\bdiscontinued\b|\bretired\b|\b(?:does(?: not|n['’]t)|did(?: not|n['’]t)) work\b|\bnot working\b|\bfake\b|\bscam\b|\bdo not use\b/i;

const MONTHS = "january february march april may june july august september october november december".split(" ");
const MONTH = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?";
const DATE = `(?:${MONTH}\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(20\\d{2})|(\\d{1,2})(?:st|nd|rd|th)?\\s+${MONTH},?\\s+(20\\d{2})|(20\\d{2})-(\\d{2})-(\\d{2}))`;
const END_DATE = new RegExp(`\\b(?:(?:expir\\w+|ends?|ending|until|through|till)\\b[^.!?]{0,20}?|(?:by|before)\\s+)${DATE}`, "gi");

/** Latest end date stated in the text as YYYY-MM-DD, or "". */
function statedEndDate(text) {
  const dates = [...text.matchAll(END_DATE)].flatMap(([, month, day, year, day2, month2, year2, isoYear, isoMonth, isoDay]) => {
    const name = (month || month2 || "").slice(0, 3).toLowerCase();
    const index = MONTHS.findIndex(item => item.startsWith(name));
    const value = isoYear ? `${isoYear}-${isoMonth}-${isoDay}` : `${year || year2}-${String(index + 1).padStart(2, "0")}-${String(day || day2).padStart(2, "0")}`;
    return validDate(value) ? [value] : [];
  });
  return dates.sort().at(-1) || "";
}

export function validDate(value) {
  const time = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}
/** An offer runs through the end of its last day. */
export function pastDate(value, now = Date.now()) { return Boolean(value) && Date.parse(`${value}T23:59:59.999Z`) < now; }

function lastSeason(text, now) {
  const year = new Date(now).getUTCFullYear();
  return [...text.matchAll(/\b(?:black friday|cyber monday|cyber week|christmas|holiday|new year|easter|halloween|spring|summer|autumn|fall|winter)(?:\s+\w+)?\s+(20\d{2})\b/gi)].some(match => Number(match[1]) < year);
}

// Another code or a price between a percentage and this code means the figure
// describes something else, such as a plan's own sale.
const UNRELATED = /[$€£₹]\s?\d|\b(?=[A-Z0-9]*[A-Z])(?=[A-Z0-9]*\d)[A-Z0-9]{4,}\b|\b(?:[Cc]ode|[Cc]oupon|CODE|COUPON)\W+[A-Z]{3,}\b/;

function statedPercentages(before, after) {
  const values = new Set();
  let flat = true;
  for (const [text, leading] of /** @type {[string, boolean][]} */ ([[before, true], [after, false]])) {
    for (const match of text.matchAll(/(\d{1,3}(?:\.\d+)?)\s?(?:%|percent\b)/gi)) {
      const end = match.index + match[0].length;
      const lead = text.slice(Math.max(0, match.index - 22), match.index), tail = text.slice(end, end + 26);
      if (!/^\W*(?:\w+\W+)?(?:off|discount|savings?|cheaper|reduction)\b/i.test(tail) && !/\b(?:save|discount of|extra)\W+(?:up to\W+|an? \W*)?$/i.test(lead)) continue;
      if (UNRELATED.test(leading ? text.slice(end) : text.slice(0, match.index))) continue;
      if (/\bup to\W*$/i.test(lead)) flat = false;
      values.add(Number(match[1]));
    }
  }
  return { values: [...values], flat };
}

function namesBrand(text, brand) {
  // Short names are often ordinary words ("Make", "Close"), so case matters there.
  const loose = brand.length >= 7 || /[\d.\s]/.test(brand);
  const spellings = loose ? [brand] : [brand, brand.toUpperCase()];
  return spellings.some(name => new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(name)}(?![\\p{L}\\p{N}])`, loose ? "iu" : "u").test(text));
}

/**
 * Look for the code in one page's readable text.
 * @param {{ text: string, title?: string, url?: string, code: string, brand: string, evidence: Evidence, sharedHost?: boolean, now?: number }} input
 * @returns {{ found: false, reason: "absent" | "expired" } | { found: true, discountPercentage: number, expirationDate: string }}
 */
export function findCode({ text, title = "", url = "", code, brand, evidence, sharedHost = false, now = Date.now() }) {
  const absent = /** @type {const} */ ({ found: false, reason: "absent" });
  if (!validCodeFormat(code) || ordinaryWord(code)) return absent;
  if (evidence === "publisher-page") {
    let slug = "";
    try { slug = (pathOf(url) || "").replace(/[/_-]+/g, " "); } catch { /* no address to read */ }
    if (!namesBrand(title, brand) && !new RegExp(`(?:^| )${escapeRegex(brand.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())}(?: |$)`).test(slug.toLowerCase())) return absent;
  }
  let mentioned = false, flatOnly = true, expirationDate = "";
  const figures = new Set();
  for (const match of text.matchAll(tokenPattern(code, "giu"))) {
    const token = match[0], start = match.index, end = start + token.length;
    const before = text.slice(Math.max(0, start - 120), start), after = text.slice(end, end + 120);
    const introduced = CODE_BEFORE.test(before) || CODE_AFTER.test(after);
    const upper = token === token.toUpperCase();
    // SAVE50 is recognisable alone; WELCOME, spring-sale or 2026 need "code" beside them.
    const distinctive = upper && /^(?=.*[A-Z])(?=.*\d)[A-Z0-9]{5,}$/.test(token);
    const near = CODE_WORD.test(before + " " + after) || SAVING_WORD.test(before.slice(-45)) || SAVING_WORD.test(after.slice(0, 45));
    if (!(introduced ? upper || /\d/.test(token) : distinctive && near)) continue;
    const around = text.slice(Math.max(0, start - 250), end + 250);
    if ((evidence === "publisher-page" || sharedHost) && !namesBrand(around, brand)) continue;

    const nearby = before.slice(-90) + " " + after.slice(0, 100);
    const endDate = statedEndDate(after) || statedEndDate(before);
    // Any mention that says the code is finished outweighs the others.
    if (DEAD_WORDING.test(nearby) || pastDate(endDate, now) || lastSeason(nearby, now)) return { found: false, reason: "expired" };
    const { values, flat } = statedPercentages(before.slice(-90), after);
    mentioned = true;
    if (!flat) flatOnly = false;
    values.forEach(value => figures.add(value));
    // The earliest stated end date is the safe one to publish.
    if (endDate && (!expirationDate || endDate < expirationDate)) expirationDate = endDate;
  }
  if (!mentioned) return absent;
  // Publish a percentage only when every mention that gives one gives the same.
  const [figure] = figures;
  const clear = figures.size === 1 && flatOnly && Number.isInteger(figure) && figure > 0 && figure <= 100;
  return { found: true, discountPercentage: clear ? figure : 0, expirationDate };
}

const phrase = value => ` ${(value.toLowerCase().match(/[\p{L}\p{N}%$€£₹]+/gu) || []).join(" ")} `;
/** Terms are published only if the page that confirmed the code contains them as one unbroken phrase. */
export function confirmedTerms(terms, pageText) {
  const value = String(terms || "").replace(/\s+/g, " ").trim();
  // Nothing that could read as an address: no "name.tld" or "a/b", whatever the ending.
  if (!value || value.length > 300 || hasDisallowedText(value) || /[\p{L}\p{N}-]\.\p{L}{2,}|[\p{L}\p{N}]\s?\/\s?[\p{L}\p{N}]/u.test(value)) return "";
  const wanted = phrase(value);
  return wanted.trim().includes(" ") && phrase(pageText).includes(wanted) ? value : "";
}

// ---------------------------------------------------------------- fetching

/**
 * Check candidate pages in order and stop at the first that confirms the code.
 * @param {SourceInput} input
 * @param {{ getPage: (url: string, options: { signal: AbortSignal }) => Promise<FetchedPage>, wait?: (ms: number) => Promise<unknown>, now?: () => number }} deps
 * @returns {Promise<FoundResult | MissingResult>}
 */
export async function reviewSources(input, { getPage, wait = ms => delay(ms), now = Date.now }) {
  const pages = candidatePages(input), started = now(), budget = AbortSignal.timeout(REVIEW_BUDGET_MS);
  const lastRequest = new Map(), policies = new Map(), refusals = new Map();
  let readable = 0, expired = false, primaryBlocked = false;

  const request = async url => {
    const host = hostOf(url), previous = lastRequest.get(host);
    if (previous !== undefined) await wait(Math.max(0, previous + 1000 - now()));
    lastRequest.set(host, now());
    return getPage(url, { signal: AbortSignal.any([budget, AbortSignal.timeout(PAGE_TIMEOUT_MS)]) });
  };
  const policyFor = async origin => {
    if (!policies.has(origin)) {
      let policy;
      try {
        const response = await request(`${origin}/robots.txt`);
        policy = [404, 410].includes(response.status) ? "" : response.status === 200 ? response.html || "" : undefined;
      } catch { policy = undefined; }
      policies.set(origin, policy);
    }
    return policies.get(origin);
  };

  for (const [index, page] of pages.entries()) {
    if (budget.aborted || now() - started > REVIEW_BUDGET_MS) { if (index === 0) primaryBlocked = true; break; }
    const host = hostOf(page);
    if ((refusals.get(host) || 0) >= 2) continue;
    const refuse = () => { refusals.set(host, (refusals.get(host) || 0) + 1); if (index === 0) primaryBlocked = true; };
    const { origin, pathname } = new URL(page);
    const policy = await policyFor(origin);
    if (policy === undefined || !robotsAllows(policy, pathname)) { refuse(); continue; }
    let response;
    try { response = await request(page); } catch { refuse(); continue; }
    if ([404, 410].includes(response.status)) continue;
    if (response.status !== 200 || !response.html) { refuse(); continue; }
    // A redirect may have landed on a different kind of page. Judge that one.
    const finalUrl = cleanUrl(response.url || page);
    const evidence = finalUrl && classifySource(finalUrl, input);
    if (!finalUrl || !evidence || !robotsAllows(policy, new URL(finalUrl).pathname)) continue;
    const { title, text } = readPage(response.html);
    if (challenged(response.html, title, text) || text.length < 100) { refuse(); continue; }
    if (/\b404\b|not found|page (?:doesn['’]t|does not) exist/i.test(title)) continue;
    readable += 1;
    const match = findCode({ ...input, text, title, url: finalUrl, evidence, now: now() });
    if (match.found && !expired) return { outcome: "found", evidence, evidenceHost: hostOf(finalUrl), evidenceUrl: finalUrl, discountPercentage: match.discountPercentage, expirationDate: match.expirationDate, pageText: text };
    if (!match.found && match.reason === "expired") expired = true;
  }
  return { outcome: expired ? "expired" : primaryBlocked || !readable ? "blocked" : "absent" };
}

// --------------------------------------------------------------- decisions

const iso = time => new Date(time).toISOString();

/**
 * Failures that no page check could change.
 * @param {{ code: string, brand: string, listedCodes: string[], expirationDate?: string, text?: string, now?: number }} input
 * @returns {string | undefined} the reason to decline
 */
export function definiteFailure({ code, brand, listedCodes, expirationDate = "", text = "", now = Date.now() }) {
  if (!validCodeFormat(code)) return "The code is not in a format we can check.";
  if (hasDisallowedText(text)) return "The details contain a link, an address or markup, which we do not publish.";
  if (OFFENSIVE.test(plainLetters(code))) return "This text cannot be published as a code.";
  if (listedCodes.some(listed => sameCode(listed, code))) return `This code is already listed for ${brand}.`;
  if (pastDate(expirationDate, now)) return "The expiry date given for this code has passed.";
  if (ordinaryWord(code)) return "This is an ordinary word on pricing pages, so an automatic check cannot confirm that it is a code.";
  return undefined;
}

const FAILURE_REASON = {
  absent: brand => `We could not find this exact code on the ${brand} pages we checked.`,
  expired: brand => `A page we checked for ${brand} describes this code as expired or no longer available.`,
  blocked: brand => `We could not read enough of the source pages for ${brand}, so the code could not be verified.`,
};

/**
 * Next state of a code that is still being checked. `attempts` already counts this check.
 * @param {{ attempts: number }} review
 * @param {FoundResult | MissingResult} result
 * With `listUnconfirmed` (partner brands) a code that no page confirms is listed
 * with an "unconfirmed" label instead of being retried and declined.
 * @param {{ brand: string, terms?: string, expirationDate?: string, listUnconfirmed?: boolean, now?: number }} context
 */
export function decidePending(review, result, { brand, terms = "", expirationDate = "", listUnconfirmed = false, now = Date.now() }) {
  if (result.outcome === "found") return approvedReview(review, result, { terms, expirationDate, now, approvedAt: iso(now) });
  if (result.outcome === "expired") review = { ...review, expiredSeen: true };
  if (listUnconfirmed && !review.expiredSeen) return {
    ...review, decision: "approved", evidence: "unconfirmed", evidenceHost: "", evidenceUrl: undefined, discountPercentage: 0, terms: "", expirationDate,
    reason: `Your code is listed for ${brand} as not confirmed, because we did not find it on a published page. We keep checking automatically.`,
    approvedAt: iso(now), lastCheckedAt: iso(now), nextCheckAt: iso(now + DAY), misses: 0, lastOutcome: result.outcome,
  };
  const reason = FAILURE_REASON[result.outcome](brand);
  if (review.attempts >= MAX_ATTEMPTS) return { ...review, decision: "declined", reason: `${reason} We checked ${MAX_ATTEMPTS} times over several days.`, lastOutcome: result.outcome, decidedAt: iso(now), nextCheckAt: undefined };
  return { ...review, decision: "checking", reason: `${reason} We will check again automatically.`, lastOutcome: result.outcome, nextCheckAt: iso(now + RETRY_HOURS[Math.max(0, review.attempts - 1)] * HOUR) };
}

function approvedReview(review, result, { terms, expirationDate, now, approvedAt }) {
  const dates = [expirationDate, result.expirationDate].filter(Boolean).sort();
  return {
    ...review, decision: "approved", evidence: result.evidence, evidenceHost: result.evidenceHost, evidenceUrl: result.evidenceUrl,
    reason: `We found this code on ${result.evidenceHost}. It has not been tested at checkout.`,
    discountPercentage: result.discountPercentage, expirationDate: dates[0] || "", terms: confirmedTerms(terms, result.pageText),
    approvedAt, lastCheckedAt: iso(now), nextCheckAt: iso(now + DAY), misses: 0, lastOutcome: "found",
  };
}

/** Next state of a published code after its daily check. */
export function decideApproved(review, result, { brand, terms = "", expirationDate = "", now = Date.now() }) {
  if (result.outcome === "found") return approvedReview(review, result, { terms, expirationDate, now, approvedAt: review.approvedAt || iso(now) });
  const withdraw = reason => ({ ...review, decision: "withdrawn", reason, lastOutcome: result.outcome, decidedAt: iso(now), nextCheckAt: undefined });
  if (review.evidence === "unconfirmed") {
    if (result.outcome === "expired") return withdraw(`A page we checked now describes this ${brand} code as expired or no longer available.`);
    const listed = Date.parse(review.approvedAt || "");
    if (!Number.isFinite(listed) || now - listed > UNCONFIRMED_AGE_MS) return withdraw(`We could not confirm this ${brand} code within 30 days, so its listing ended. You can submit it again if it still works.`);
    return { ...review, lastOutcome: result.outcome, lastCheckedAt: iso(now), nextCheckAt: iso(now + DAY) };
  }
  const lastChecked = Date.parse(review.lastCheckedAt || "");
  if (!Number.isFinite(lastChecked) || now - lastChecked > MAX_AGE_MS) return withdraw(`We could not confirm this code for ${brand} in the last 14 days, so it was removed.`);
  if (result.outcome === "blocked") return { ...review, lastOutcome: "blocked", nextCheckAt: iso(now + DAY) };
  const misses = (review.misses || 0) + 1;
  if (misses >= MAX_MISSES) return withdraw(result.outcome === "expired" ? `The source now describes this ${brand} code as expired or no longer available.` : `This code no longer appears on the ${brand} pages we checked.`);
  return { ...review, misses, lastOutcome: result.outcome, nextCheckAt: iso(now + DAY) };
}
