// Decision rules for submitted brands. Deterministic and free of framework or
// database imports, so scripts/brand-review.test.mjs can run them directly.
import { Tokenizer, TokenizerMode } from "parse5";
import { robotsAllows } from "../../scripts/lib/offer-sources.mjs";

/**
 * pass: list the brand. decline: final, nothing on the site can change it.
 * retry: the site could not be confirmed this time and is read again later.
 * @typedef {{ outcome: "pass" } | { outcome: "decline" | "retry", reason: string }} BrandCheck
 * @typedef {{ status: number, html?: string, url?: string }} FetchedPage
 */

export const HOUR = 3_600_000;
/** Waits after the first, second and third unconfirmed check. The fourth is final. */
export const RETRY_HOURS = [6, 24, 72];
export const MAX_ATTEMPTS = RETRY_HOURS.length + 1;

export const comparable = value => String(value).normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const hostOf = url => new URL(url).hostname.replace(/^www\./, "");

// Regulated or abuse-prone markets the directory does not list.
const HIGH_RISK = /\b(?:casinos?|gambling|betting|sportsbooks?|porn\w*|escorts?|crypto|cryptocurrenc(?:y|ies)|bitcoin|blockchain|defi|forex|binary options|perpetual futures|payday)\b/gi;
// Services whose purpose is to break another platform's rules or the law.
const PROHIBITED = /\b(?:(?:buy|rent|sell)(?:ing)? (?:\w+ ){0,2}(?:accounts?|followers|likes|reviews|backlinks)|(?:account|profile) rentals?|fake (?:ids?|reviews|followers)|essay writing service|ddos|stresser|booter|spyware|nulled|cracked software)\b/i;
const LINK_OR_ADDRESS = /https?:\/\/|www\.|[\w.+-]+@[\w-]+\.[a-z]{2,}/i;
// Unrelated products mention these words in passing ("export forex rates").
const RISK_MENTIONS = 5;

const decline = reason => ({ outcome: /** @type {const} */ ("decline"), reason });
const retry = reason => ({ outcome: /** @type {const} */ ("retry"), reason });
const RISK_REASON = "SaaSFolio does not list gambling, adult, cryptocurrency, forex trading or payday lending products.";
const PROHIBITED_REASON = "SaaSFolio does not list services that sell accounts, followers, reviews or links, or that break another platform's rules.";
const riskMentions = value => (value.match(HIGH_RISK) || []).length;

/** At least half of the tagline's distinctive words must appear on the official pages. */
export function siteConfirmsTagline(tagline, siteText) {
  const words = [...new Set(comparable(tagline).split(" ").filter(word => word.length >= 5))];
  if (words.length < 3) return false;
  const site = ` ${comparable(siteText)} `;
  return words.filter(word => site.includes(` ${word} `)).length / words.length >= 0.5;
}

/** Whether a pricing or documentation link is a separate page on the brand's own domain. */
export function ownSourcePage(website, source) {
  const host = hostOf(website), sourceHost = hostOf(source);
  if (sourceHost !== host && !sourceHost.endsWith(`.${host}`)) return false;
  return !(sourceHost === host && new URL(website).pathname === new URL(source).pathname);
}

/**
 * Checks that need no page: they give the same answer every time.
 * @param {{ name: string, tagline: string, features?: string[], website: string, source: string }} submission
 */
export function checkSubmission({ name, tagline, features = [], website, source }) {
  if (!ownSourcePage(website, source)) return decline("The pricing or documentation link must be a separate page on the brand's own website.");
  const copy = [name, tagline, ...features].join(" ");
  if (riskMentions(copy)) return decline(RISK_REASON);
  if (PROHIBITED.test(copy)) return decline(PROHIBITED_REASON);
  if (LINK_OR_ADDRESS.test(tagline)) return decline("The short description must not contain links or email addresses.");
  return undefined;
}

const HIDDEN_TAGS = new Set(["script", "style", "noscript", "svg", "template"]);
const tidy = value => value.replace(/\s+/g, " ").trim();
/** Far above a normal page; bounds the time one submitted website can use. */
export const MAX_HTML = 1_500_000;

const TEXT_MODES = { title: TokenizerMode.RCDATA, textarea: TokenizerMode.RCDATA, style: TokenizerMode.RAWTEXT, noscript: TokenizerMode.RAWTEXT, script: TokenizerMode.SCRIPT_DATA };
const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
// Elements whose end tag may be left out: the next one of the kind ends them.
const OPEN_ENDED = new Set(["p", "li", "dt", "dd", "option", "tr", "td", "th"]);

// Submitted pages are hostile input. A few kilobytes of unclosed tags can make
// a full HTML tree use gigabytes, so read tokens in one pass and build no tree.
function readPage(html) {
  const parts = { text: [], title: [], heading: [], all: [] }, meta = {};
  let inside = "", titles = 0, headings = 0, skipTag = "", skipDepth = 0, codeTag = "";
  const onText = ({ chars }) => {
    if (codeTag) return;
    // Hidden text never helps a brand pass, but it still counts against it:
    // browsers can show text that these simple nesting rules treat as hidden.
    parts.all.push(chars);
    if (skipTag) return;
    parts.text.push(chars);
    if (inside) parts[inside].push(chars);
  };
  const nothing = () => {};
  const tokenizer = new Tokenizer({ sourceCodeLocationInfo: false }, {
    onCharacter: onText, onWhitespaceCharacter: onText, onNullCharacter: nothing, onComment: nothing, onDoctype: nothing, onEof: nothing,
    onStartTag({ tagName, attrs, selfClosing }) {
      parts.all.push(" ");
      if (TEXT_MODES[tagName] !== undefined && skipTag !== "svg") {
        tokenizer.state = TEXT_MODES[tagName];
        if (tagName === "script" || tagName === "style") codeTag = tagName;
      }
      if (skipTag) {
        if (tagName !== skipTag) return;
        if (!OPEN_ENDED.has(tagName)) { if (!selfClosing) skipDepth += 1; return; }
        skipTag = "";
      }
      parts.text.push(" ");
      const attribute = name => attrs.find(item => item.name === name)?.value;
      if (tagName === "meta") {
        const key = (attribute("name") || attribute("property") || "").toLowerCase();
        if (["description", "og:site_name"].includes(key)) meta[key] ||= (attribute("content") || "").slice(0, 1000);
      }
      if (VOID_TAGS.has(tagName)) return;
      const hidden = HIDDEN_TAGS.has(tagName) || attribute("hidden") !== undefined || attribute("inert") !== undefined || attribute("aria-hidden") === "true" ||
        /display\s*:\s*none|visibility\s*:\s*hidden/i.test((attribute("style") || "").slice(0, 500));
      if (hidden) { if (!(selfClosing && tagName === "svg")) { skipTag = tagName; skipDepth = 1; } return; }
      if (tagName === "title" && !titles++) inside = "title";
      else if (tagName === "h1" && !headings++) inside = "heading";
    },
    onEndTag({ tagName }) {
      parts.all.push(" ");
      if (tagName === codeTag) codeTag = "";
      if (skipTag) { if (tagName === skipTag && --skipDepth === 0) skipTag = ""; return; }
      parts.text.push(" ");
      if (inside === "title" && tagName === "title" || inside === "heading" && tagName === "h1") inside = "";
      else if (inside) parts[inside].push(" ");
    },
  });
  tokenizer.write(html, true);
  return { title: tidy(parts.title.join("")), heading: tidy(parts.heading.join("")), text: tidy(parts.text.join("")), all: tidy(parts.all.join("")),
    description: tidy(meta.description || ""), siteName: tidy(meta["og:site_name"] || "") };
}

// A real page may say "coming soon" about one feature. Only a page that is
// mostly that message, or says so in its title or main heading, is a placeholder.
function placeholder({ title, heading, text }, pattern) {
  return pattern.test(`${title} ${heading}`) || text.length < 600 && pattern.test(text);
}

/**
 * Reads the homepage and the pricing or documentation page.
 * @param {{ name: string, tagline: string, website: string, source: string, domainProven: boolean }} brand
 * @param {{ getPage: (url: string, options: { signal: AbortSignal }) => Promise<FetchedPage> }} context
 * @returns {Promise<BrandCheck>}
 */
export async function checkBrandSite({ name, tagline, website, source, domainProven }, { getPage }) {
  const unreadable = retry("We could not open the brand's homepage and pricing or documentation page.");
  const pages = [new URL(website), new URL(source)];
  let home, details;
  try {
    const signal = AbortSignal.timeout(20_000);
    const origins = [...new Set(pages.map(page => page.origin))];
    const policies = await Promise.all(origins.map(origin => getPage(`${origin}/robots.txt`, { signal })));
    if (pages.some(page => {
      const policy = policies[origins.indexOf(page.origin)];
      return policy.status === 200 && !robotsAllows(policy.html || "", page.pathname + page.search);
    })) return retry("The website's robots.txt does not allow our check to read its pages.");
    if (policies.some(policy => policy.status !== 200 && ![404, 410].includes(policy.status))) return unreadable;
    [home, details] = await Promise.all(pages.map(page => getPage(page.href, { signal })));
  } catch { return unreadable; }
  if (home.status !== 200 || details.status !== 200 || !home.html || !details.html) return unreadable;
  if (home.url && home.url === details.url) return retry("The pricing or documentation link opens the homepage instead of a separate page.");

  if (home.html.length > MAX_HTML || details.html.length > MAX_HTML) return retry("The website's pages are too large for our check to read.");
  let front, detail;
  // A page we cannot analyse counts as a failed check, so the submission still ends.
  try { front = readPage(home.html); detail = readPage(details.html); } catch { return unreadable; }
  if ([front, detail].some(page => placeholder(page, /just a moment|verify you are human|captcha challenge|attention required/i))) return retry("The website blocks automated visits, so we could not confirm it.");
  if ([front, detail].some(page => placeholder(page, /domain (?:is |for )?(?:parked|for sale)|buy this domain|coming soon|under construction/i))) return retry("The website is not open to the public yet.");

  const headline = `${front.title} ${front.description} ${front.heading}`;
  const siteText = `${headline} ${front.text} ${detail.title} ${detail.text}`;
  if (riskMentions(headline) || riskMentions(`${front.all} ${detail.all}`) >= RISK_MENTIONS) return decline(RISK_REASON);
  if (PROHIBITED.test(headline)) return decline(PROHIBITED_REASON);

  const brand = comparable(name), has = value => ` ${comparable(value)} `.includes(` ${brand} `);
  const mentions = ` ${comparable(front.text)} `.split(` ${brand} `).length - 1;
  if (brand.length < 3 || !(has(front.title) || has(front.siteName) || brand.includes(" ") && mentions >= 2)) return retry("The official homepage does not show the submitted brand name.");
  if (front.text.length < 150 || detail.text.length < 250 || comparable(front.text) === comparable(detail.text)) return retry("The website's pages do not contain enough readable product information.");
  if (!/\b(?:software|apps?|workspace|platform|dashboard|integrations?|api|tools?|online|automat\w+)\b/i.test(siteText) ||
    !/\b(?:pricing|subscription|plans?|documentation|docs|guides?|features|usage|install|free)\b/i.test(`${detail.title} ${detail.text}`)) return retry("The website does not describe a software product with pricing or documentation.");
  if (!domainProven && !siteConfirmsTagline(tagline, siteText)) return retry("The official website does not support the submitted description.");
  return { outcome: "pass" };
}
