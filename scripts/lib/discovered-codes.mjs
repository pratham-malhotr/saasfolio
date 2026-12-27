// Rules for discount codes found automatically on a brand's own pages. Pure
// functions, shared by the weekly scan (discover-codes.mjs), the twice-daily
// recheck (refresh-offers.mjs) and validate-catalog.mjs.
//
// Extraction here only proposes a code. The strict engine in
// lib/server/code-review.mjs must then confirm it on the same page.
import { createHash } from "node:crypto";
import { parse, serialize } from "parse5";
import { plainText } from "./offer-sources.mjs";
import { classifySource, findCode, ordinaryWord, pastDate, readPage, sameCode, validCodeFormat } from "../../lib/server/code-review.mjs";

export const DISCOVERED_KEY = "discovered:";
export const MAX_PAGES_PER_BRAND = 7;

const bareHost = value => new URL(value).hostname.toLowerCase().replace(/^www\./, "");
export const hostKey = bareHost;

/** The brand as the engine needs it. Products on one host must be named beside the code. */
export function officialBrand({ slug, name, website, pricingUrl }, tools) {
  return { slug, name, website, pricingUrl, sharedHost: tools.some(other => other.slug !== slug && hostKey(other.website) === hostKey(website)) };
}

// ------------------------------------------------------------------- pages

const OFFER_LINK = /\b(?:coupons?|promos?(?![- ]?(?:videos?|clips?|images?))|promo-?codes?|promotions?|discounts?|vouchers?)\b/i;
// Pages that explain a coupon feature, teach, or list other companies' deals.
const TEACHING_HOST = /^(?:docs?|help|support|learn|blog|developers?|dev|api|kb|academy|community|forum|status|app|dashboard|store-docs)\./i;
const TEACHING_PATH = /\/(?:docs?|documentation|help|help-cent(?:er|re)|support|kb|knowledge(?:-?base)?|learn|academy|tutorials?|guides?|how-to[^/]*|blog|articles?|news|resources|library|glossary|developers?|api|reference|features?|products?|solutions?|use-cases?|tools?|generators?|examples?|ideas|case-studies|customers|stories|integrations?|addons?|add-ons?|extensions?|plugins?|apps?|templates?|webinars?|podcasts?|changelog|releases?|legal|terms[^/]*|privacy[^/]*|wp-login[^/]*|log-?in|sign-?in|affiliates?|careers|compare|alternatives?|category|tag|author)(?:\/|$)/i;
const TEACHING_TITLE = /\bhow (?:to|do|does|can)\b|\btutorial\b|\bguide\b|\bexamples?\b|\bideas\b|\btips\b|\bstrateg|\bdocumentation\b|\bhelp cent(?:er|re)\b|\bknowledge base\b|\bgenerator\b|\bwhat (?:is|are)\b|\bterms (?:of|and|&)\b|\b(?:create|manage|add|set up|offer) (?:\w+ )?(?:coupon|discount|promo)/i;
const MISSING_TITLE = /\b404\b|not found|page (?:doesn['’]t|does not) exist|page (?:is )?unavailable/i;

/** The page belongs to the brand and is a place where it sells, not teaches. */
export function sellingPage(url, brand) {
  if (classifySource(url, brand) !== "provider-page") return false;
  const { hostname, pathname } = new URL(url);
  if (TEACHING_HOST.test(hostname) && bareHost(brand.website) !== bareHost(url) && (!brand.pricingUrl || bareHost(brand.pricingUrl) !== bareHost(url))) return false;
  return isCatalogPage(url, brand) || !TEACHING_PATH.test(pathname);
}
function isCatalogPage(url, { website, pricingUrl }) {
  const key = value => `${bareHost(value)}${new URL(value).pathname.replace(/\/$/, "")}`;
  return [website, pricingUrl].some(page => page && key(page) === key(url));
}

function links(html, baseUrl) {
  const found = [];
  const text = node => node.nodeName === "#text" ? node.value : (node.childNodes || []).map(text).join(" ");
  const visit = node => {
    const href = node.tagName === "a" && node.attrs.find(attr => attr.name === "href")?.value;
    if (href && URL.canParse(href, baseUrl)) found.push({ url: new URL(href, baseUrl), text: text(node).replace(/\s+/g, " ").trim() });
    (node.childNodes || []).forEach(visit);
  };
  visit(parse(html));
  return found;
}

/** Offer pages this page links to, on the brand's own host. */
export function offerLinks(html, baseUrl, brand) {
  const pages = links(html, baseUrl).flatMap(({ url, text }) => {
    if (!OFFER_LINK.test(url.pathname.replace(/[_/]/g, " ")) && !(text.length <= 80 && OFFER_LINK.test(text))) return [];
    url.search = ""; url.hash = "";
    return url.protocol === "https:" && sellingPage(url.href, brand) && !isCatalogPage(url.href, brand) ? [url.href] : [];
  });
  return [...new Set(pages)];
}

/** Usual addresses of an official coupon page. */
export function guessedPages(brand) {
  const { origin } = new URL(brand.website);
  return ["/coupon", "/coupons", `/${brand.slug}-coupon`, `/${brand.slug}-coupon-code`].map(path => origin + path).filter(url => sellingPage(url, brand));
}

// -------------------------------------------------------------- extraction

const TOKEN = "([A-Za-z0-9][A-Za-z0-9_-]{2,24})(?![\\p{L}\\p{N}_\\-@/])(?!\\.\\p{L})";
const QUOTE = "[\"'“”‘’«([]*";
const KIND = "(?:promo(?:tion(?:al)?)?|coupon|discount|voucher|offer)";
const INTRODUCED = [
  // "use code X", "with the coupon code X", "enter promo code: X"
  new RegExp(`\\b(?:use|using|with|enter|apply|add|redeem)\\s+(?:the\\s+|our\\s+|this\\s+)?(?:${KIND}\\s+)?(?:code|coupon|voucher)\\s*:?\\s*${QUOTE}\\s*${TOKEN}`, "giu"),
  // "coupon code: X", "promo code is X", "code: X"
  new RegExp(`\\b(?:${KIND}\\s+)?(?:code|coupon|voucher)\\s*(?::|=|\\bis\\b)\\s*${QUOTE}\\s*${TOKEN}`, "giu"),
  // "Coupon Code X": no punctuation, so the token itself must look like a code
  new RegExp(`\\b${KIND}\\s+code\\s+(?=[A-Za-z_-]*\\d)(?=\\d*[A-Za-z])${TOKEN}`, "giu"),
  // "use X at checkout"
  new RegExp(`\\b(?:use|enter|apply)\\s+${QUOTE}\\s*${TOKEN}["'“”‘’»)\\]]*\\s+(?:at|during|in)\\s+(?:the\\s+|your\\s+)?(?:checkout|cart)\\b`, "giu"),
  // "code X for 20% off", "use X to save 20%"
  new RegExp(`\\b(?:code|coupon|voucher|use|enter|apply)\\s+${QUOTE}\\s*${TOKEN}["'“”‘’»)\\]]*\\s+(?:for|to (?:get|save|receive|claim|unlock|redeem)|and (?:get|save))\\s+(?:[\\p{L}]+\\s+){0,3}[$€£₹]?\\d`, "giu"),
  // "Use the following coupon code at checkout to get 50% off any plan: X"
  new RegExp(`\\b(?:code|coupon|voucher)\\b[^.!?:]{0,40}(?:\\b\\d{1,3}\\s?%|[$€£]\\s?\\d+)\\s+off\\b[^.!?:]{0,50}:\\s*${QUOTE}\\s*${TOKEN}`, "giu"),
];

// Capitalised words that follow "code" in headings, buttons and form labels.
const HEADING_WORDS = new Set(("and are any apply applied applies at auto automatically available below box button by can cannot changes checkout click copied copy copyright does enter expired expires expiry faq field for free from has here how if in into invalid is it limit limited must name no not now of on one only or order our per please policy required reveal save see show status subject submit terms that the then this to today type unlock until updated use used valid value via was we what when where will with you your " +
  "github gitlab google apple stripe paypal visa html css json api sdk url sku upc isbn iso php sql http https npm qr zip").split(" "));
const PLACEHOLDER = /^(?:x{3,}|abc\w*|.*(?:your|my|insert|enter|the).?(?:code|coupon|name).*|(?:coupon|promo|discount|voucher|code|example|sample|test|demo|dummy|placeholder)[_-]?(?:code|coupon|example)?[_-]?\d*|\d+|.*(?:example|placeholder|foobar|lorem).*)$/i;
const SEASON = /black\s?-?friday|cyber\s?-?(?:monday|week)|bfcm|christmas|xmas|holidays?\b|festive|new\s?year|halloween|thanksgiving|valentine|easter|boxing day|end[- ]of[- ](?:the[- ])?year|(?:spring|summer|autumn|fall|winter)\s+(?:sale|deal|offer|promo|special)|back[- ]to[- ]school|anniversary|birthday/i;
const SEASONAL_CODE = /^(?:bf|cm|ny|eoy|eofy)(?:cm)?\d*$|blackfri|cyber|bfcm|bf20?\d\d|xmas|christmas|holiday|newyear|ny20?\d\d|hallow|thanks|valentine|easter|spring|summer|autumn|winter|festiv|jan(?:uary)?\d|feb(?:ruary)?\d|march\d|april\d|june\d|july\d|aug(?:ust)?\d|sept?(?:ember)?\d|oct(?:ober)?\d|nov(?:ember)?\d|dec(?:ember)?\d/i;
// The page is showing how the reader could run discounts, not giving one.
const TEACHING_TEXT = /\bfor example\b|\be\.g\.|\b(?:codes?|coupons?),? (?:such as|like)\b|\bexample\b|\b(?:your|their) (?:own )?(?:customers?|shoppers?|clients?|buyers?|store|shop|audience|subscribers|students|members|visitors|guests|users|fans|followers|donors)\b|\b(?:create|creating|generate|generating|set up|setting up|configure|issue|distribute) (?:\w+ ){0,3}(?:coupons?|codes?|discounts?|promos?|vouchers?|promotions?)\b/i;
const REAL_SAVING = /\d\s?(?:%|percent\b)|[$€£₹]\s?\d[\d,.]*\s*(?:off|discount|credits?|in credits?)|\b(?:save|get|extra|off|discount of)\s+(?:up to\s+|an? )?[$€£₹]\s?\d|\b\d+\s+(?:free )?(?:months?|days|weeks) (?:free|off)\b|\bfree months?\b/i;

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const YEARLESS_END = /\b(?:expires?|ends?|ending|until|through|till|by|before)\s+(?:on\s+)?(?:(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?|(\d{1,2})(?:st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*)\b(?!,?\s*20\d\d)/i;
/** "Ends Dec 31" means the closest such date; the engine reads only dates with a year. */
function yearlessEnd(text, now) {
  const match = text.match(YEARLESS_END);
  if (!match) return "";
  const month = MONTHS.indexOf((match[1] || match[4]).toLowerCase()), day = Number(match[2] || match[3]), year = new Date(now).getUTCFullYear();
  const closest = [year - 1, year, year + 1].map(value => Date.UTC(value, month, day)).sort((a, b) => Math.abs(a - now) - Math.abs(b - now))[0];
  return new Date(closest).toISOString().slice(0, 10);
}

/** Tokens the text explicitly introduces as a code, in reading order. */
export function introducedCodes(text) {
  const codes = [];
  for (const pattern of INTRODUCED) for (const match of text.matchAll(pattern)) {
    const code = match[1];
    // Without a digit only capitals mark a code; with one, "save50" is as clear.
    if (!(code === code.toUpperCase() ? /[A-Z].*[A-Z]/.test(code) : /\d/.test(code) && /[a-z]{2}/i.test(code))) continue;
    if (!codes.some(other => sameCode(other, code))) codes.push(code);
  }
  return codes;
}

/** Why text can never be published as a discovered code, or undefined. */
export function rejectedToken(code, now = Date.now()) {
  if (!validCodeFormat(code) || ordinaryWord(code) || HEADING_WORDS.has(code.toLowerCase())) return "ordinary word";
  if (PLACEHOLDER.test(code)) return "placeholder";
  if (SEASONAL_CODE.test(code)) return "seasonal";
  const year = code.match(/20\d{2}/)?.[0];
  if (year && Number(year) < new Date(now).getUTCFullYear()) return "past year";
  return undefined;
}

/** "WPFORMS COUPON CODE: WPFORMS" is a heading; "Use code PERFMATTERS" is an offer. */
function brandNameOnly(text, code, brandName) {
  return code.toLowerCase() === brandName.toLowerCase().replace(/[^a-z0-9]/g, "") &&
    !new RegExp(`\\b(?:[Uu]se|[Ee]nter|[Aa]pply|[Ww]ith)\\s(?:the\\s)?(?:[a-z]+\\s)?code:?\\s${QUOTE}${escapeRegex(code)}\\b`, "u").test(text);
}

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Wording around every appearance of the code. */
function mentions(text, code, reach) {
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_-])${escapeRegex(code)}(?![\\p{L}\\p{N}_-])`, "gu");
  return [...text.matchAll(pattern)].map(match => ({
    around: text.slice(Math.max(0, match.index - reach), match.index + code.length + reach),
    index: match.index,
  }));
}
const SITE_ADDRESS = /(?<![\p{L}\p{N}@._-])((?:[a-z0-9-]+\.)+(?:com|net|org|io|co|ai|app|dev))(?![\p{L}\p{N}_-])/giu;
/** Another company's web address beside a code: "by OtherHost.com ... use coupon code X" is that company's deal. */
function otherSite(text, brand) {
  const own = [brand.website, brand.pricingUrl].filter(Boolean).map(bareHost);
  return [...text.matchAll(SITE_ADDRESS)].map(match => match[1].toLowerCase().replace(/^www\./, ""))
    .find(host => !own.some(known => known === host || known.endsWith(`.${host}`) || host.endsWith(`.${known}`)));
}
/** Text of the smallest page element that holds both the code and its saving. */
function quoteElement(html, code) {
  let best = "";
  const visit = node => {
    if (!node.childNodes) return;
    const text = node.tagName ? plainText(serialize(node)) : "";
    if (node.tagName) {
      if (!mentions(text, code, 0).length || !REAL_SAVING.test(text)) return;
      if (text.length <= 240) best = text;
    }
    node.childNodes.forEach(visit);
  };
  visit(parse(html));
  return best;
}
/** The sentence with the code and the one before it, which often states the saving. */
function quoteAround(text, index, length) {
  let from = Math.max(0, index - 120), to = Math.min(text.length, index + length + 90);
  if (from > 0) from = text.indexOf(" ", from) + 1;
  if (to < text.length) to = text.lastIndexOf(" ", to);
  const breaks = [...text.slice(from, to).matchAll(/[.!?]["”’)]?\s+/g)].map(match => from + match.index + match[0].length);
  return text.slice(breaks.filter(at => at <= index).at(-2) ?? from, breaks.find(at => at >= index + length) ?? to).trim();
}

/**
 * Judge one code on one page.
 * @param {{ html: string, page?: { title: string, text: string }, url: string, code: string, brand: { slug: string, name: string, website: string, pricingUrl?: string, sharedHost?: boolean }, otherBrands?: string[], now?: number }} input
 * @returns {{ ok: true, code: string, discountPercentage: number, expiryDate: string, evidence: string } | { ok: false, reason: string }}
 */
export function judgeCode({ html, page = readPage(html), url, code, brand, otherBrands = [], now = Date.now() }) {
  const no = reason => ({ ok: false, reason });
  if (!sellingPage(url, brand) || classifySource(url, { ...brand, code }) !== "provider-page") return no("not an official selling page");
  if (MISSING_TITLE.test(page.title)) return no("missing page");
  if (!isCatalogPage(url, brand) && TEACHING_TITLE.test(page.title)) return no("teaching page");
  const token = rejectedToken(code, now);
  if (token) return no(token);
  if (brandNameOnly(page.text, code, brand.name)) return no("brand name");
  if (!introducedCodes(page.text).some(other => sameCode(other, code))) return no("not introduced as a code");
  const near = mentions(page.text, code, 160);
  if (near.some(({ around }) => SEASON.test(around))) return no("seasonal");
  if (near.some(({ around }) => TEACHING_TEXT.test(around))) return no("example of a coupon feature");
  const saving = near.find(({ around }) => REAL_SAVING.test(around));
  if (!saving) return no("no stated saving");
  const other = otherBrands.find(name => near.some(({ around }) => new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(name)}(?![\\p{L}\\p{N}])`, "u").test(around)));
  if (other) return no(`names another product (${other})`);
  const site = near.map(({ around }) => otherSite(around, brand)).find(Boolean);
  if (site) return no(`names another site (${site})`);
  const match = findCode({ ...page, url, code, brand: brand.name, evidence: "provider-page", sharedHost: brand.sharedHost, now });
  if (!match.found) return no(match.reason);
  const expiryDate = match.expirationDate || near.map(({ around }) => yearlessEnd(around, now)).filter(Boolean).sort()[0] || "";
  if (pastDate(expiryDate, now)) return no("expired");
  return { ok: true, code, discountPercentage: match.discountPercentage, expiryDate, evidence: quoteElement(html, code) || quoteAround(page.text, saving.index, code.length) };
}

/** Every publishable code on a page, plus the reasons for the rest. */
export function codesOnPage({ html, url, brand, otherBrands, now }) {
  const page = readPage(html), codes = [], rejected = [];
  for (const code of introducedCodes(page.text)) {
    const verdict = judgeCode({ html, page, url, code, brand, otherBrands, now });
    if (verdict.ok) codes.push(verdict); else rejected.push({ code, reason: verdict.reason });
  }
  return { codes, rejected };
}

/** Names distinctive enough that seeing one beside a code means another product. */
export function otherBrandNames(tools, brand) {
  const own = brand.name.toLowerCase();
  return tools.map(tool => tool.name).filter(name => name.length >= 5 && !own.includes(name.toLowerCase()) && !name.toLowerCase().includes(own));
}

// ------------------------------------------------------------- publication

export function discoveredSlug(toolSlug, code) {
  return `${toolSlug}-code-${code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

/** The public offer for a code confirmed on its page at `checkedAt`. */
export function publishedOffer(definition, { name, checkedAt, updatedAt }) {
  const { slug, toolSlug, code, discountPercentage, expiryDate, evidence } = definition;
  // One spelling of the address, as browsers and the offer cards write it.
  const sourceUrl = new URL(definition.sourceUrl).href;
  return {
    slug, toolSlug, code, dealType: "coupon", discountPercentage,
    title: discountPercentage ? `${name}: ${discountPercentage}% off code from its official site` : `${name}: discount code from its official site`,
    sourceKind: "vendor", sourceUrl, destinationUrl: sourceUrl, sourceKey: `${DISCOVERED_KEY}${slug}`, evidence, checkedAt, updatedAt,
    ...(expiryDate ? { expiryDate: `${expiryDate}T23:59:59.000Z` } : {}),
    terms: `${name} publishes this code on its own site: “${evidence}” Eligible plans, billing periods, new-customer limits and renewal prices are set by ${name}. The page was checked automatically; the code has not been tested at checkout.`,
  };
}

/**
 * Definitions that may still be published. Reviewed and managed records always
 * win, including retired ones, referral-partner brands are never imported, and
 * codes in excluded-codes.json (rejected by a person, with a reason) stay out.
 */
export function eligibleDefinitions(definitions, { reviewed, managedOffers, excluded, partners, available }) {
  const editorial = [...reviewed, ...managedOffers.map(entry => ({ ...entry.payload, slug: entry.slug })), ...excluded];
  return definitions.filter(item => available.has(item.toolSlug) && !partners.has(item.toolSlug) &&
    !editorial.some(offer => offer.slug === item.slug || offer.toolSlug === item.toolSlug && sameCode(offer.code, item.code)));
}

const DAY = 86_400_000;
const WAIT_DAYS = { ok: 7, blocked: 14, error: 2 };
/** Spread by brand so a full scan does not make every brand due on one day. */
export function nextCheck(slug, result, now = Date.now()) {
  const spread = result === "ok" ? parseInt(createHash("sha256").update(slug).digest("hex").slice(0, 6), 16) % 49 / 24 - 1 : 0;
  return new Date(now + (WAIT_DAYS[result] + spread) * DAY).toISOString();
}

/** One line per record keeps scheduled diffs readable. */
export function serializeDiscovered({ offers, scans }) {
  const byKey = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const offerLines = [...offers].sort((a, b) => byKey(a.slug, b.slug)).map(offer => `    ${JSON.stringify(offer)}`);
  const scanLines = Object.entries(scans).sort(([a], [b]) => byKey(a, b)).map(([slug, scan]) => `    ${JSON.stringify(slug)}: ${JSON.stringify(scan)}`);
  const block = (lines, open, close) => lines.length ? `${open}\n${lines.join(",\n")}\n  ${close}` : `${open}${close}`;
  return `{\n  "version": 1,\n  "offers": ${block(offerLines, "[", "]")},\n  "scans": ${block(scanLines, "{", "}")}\n}\n`;
}
