import { brandHeadlineSaving, getBrandDiscountData, getIndexableDiscountBrands, getSavingsComparison, getTopOffer } from "@/lib/brand-discounts";
import { getAffiliateProgram } from "@/lib/data/affiliate-links";
import { getComparisonHref } from "@/lib/catalog-links";
import { currentCartTest } from "@/lib/offer-links";
import { getPublishedOffers } from "@/lib/published-catalog";
import type { ChatAnswer, ChatBrand, ChatCompare, ChatLink } from "@/lib/chat/types";
import type { DetailedTool, SaaSDeal } from "@/lib/types";

// Finds what a visitor is asking about and answers from the catalog. The language
// model (lib/chat/groq.ts) may only rephrase this answer; it never adds facts.

const MAX_BRANDS = 4, MAX_CODES = 6;
const flat = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const squash = (text: string) => flat(text).replace(/ /g, "");

const FILLER = new Set(("a an the of for to on in at is are was do does did can could would will i im me my we you your it its and or with from this that there any some have has had need want wants looking find get give show tell please pls plz about what whats which who where when how much many " +
  "best good great top cheap cheapest latest new current working active valid verified real today now available deal deals discount discounts coupon coupons code codes promo promos promotion voucher vouchers offer offers saving savings save price prices pricing cost costs plan plans off percent buy purchase subscription tool tools software saas app apps brand brands hi hello hey hii hiii thanks thank ok okay yes no " +
  "student students nonprofit nonprofits startup startups annual yearly monthly renew renewal renewals refund refunds free trial lifetime tested test tests first year month other more multiple all list compare vs versus between better").split(" "));
// Brand names that are also everyday words need a clear signal before they count.
const EVERYDAY = new Set("make render buffer kit cap close linear ghost box zoom wave later front height copy frame craft drift pitch station switch sketch unity monday neon bubble cursor railway notion loom".split(" "));

const TOPICS: { test: RegExp; words: string[]; label: string; own?: RegExp }[] = [
  { test: /\b(web ?)?hosting|\bvps\b|\bserver/, words: ["hosting", "vps", "server"], label: "hosting", own: /^(?!.*(?:plugin|ssl|dashboard|control panel)).*(?:\bhosting\b|\bhosts? websites|\bvps\b)/i },
  { test: /\bemail|newsletter/, words: ["email", "newsletter"], label: "email marketing", own: /^(?!.*(?:\bforms?\b|pop-?ups?|signature|smtp|deliverability|verif|email finder|transactional|inbox|mailbox|linkedin)).*(?:email marketing|newsletter|email campaigns?|email automation|autoresponder|marketing emails?)/i },
  { test: /\bform(s)?\b|survey/, words: ["form", "forms", "survey"], label: "forms and surveys" },
  { test: /\bseo\b|keyword|backlink/, words: ["seo", "keyword", "search engine"], label: "SEO" },
  { test: /\bcrm\b|\bsales\b|cold outreach/, words: ["crm", "sales", "outreach"], label: "CRM and sales" },
  { test: /project management|\btasks?\b|kanban/, words: ["project management", "tasks", "project"], label: "project management" },
  { test: /\bvideo|webinar|podcast|screen ?record/, words: ["video", "webinar", "podcast", "recording"], label: "video and audio" },
  { test: /\bdesign|graphics?|photo|logo/, words: ["design", "photo", "graphics"], label: "design" },
  { test: /\bai\b|artificial intelligence|chatbot|writing/, words: ["ai", "writing"], label: "AI" },
  { test: /booking|appointment|calendar|schedul/, words: ["booking", "appointment", "scheduling", "calendar"], label: "booking and scheduling" },
  { test: /popup|pop up|lead gen/, words: ["popup", "popups", "lead"], label: "popups and leads" },
  { test: /ecommerce|e commerce|online store|woocommerce|\bshop\b/, words: ["ecommerce", "woocommerce", "store"], label: "online stores" },
  { test: /analytics|tracking/, words: ["analytics", "tracking"], label: "analytics" },
  { test: /automation|workflow|integrat/, words: ["automation", "workflow"], label: "automation" },
  { test: /wordpress|plugin/, words: ["wordpress"], label: "WordPress" },
  // "own" must match the brand's name or description, so a password manager that mentions a VPN is not a VPN.
  { test: /\bvpns?\b/, words: ["vpn"], label: "VPN", own: /\bvpn/i },
  { test: /password manager/, words: ["password"], label: "password manager", own: /^(?!.*vpn).*password/i },
  { test: /security|password/, words: ["security", "password"], label: "security" },
  { test: /course|learning|\blms\b/, words: ["course", "courses", "lms"], label: "online courses" },
  { test: /developer|coding|\bapi\b|database/, words: ["developer", "api", "database", "code editor"], label: "developer tools" },
  { test: /accounting|invoice|finance|budget/, words: ["accounting", "invoice", "finance", "budget"], label: "finance" },
];

const AUDIENCES: { test: RegExp; type: string; label: string; link: ChatLink }[] = [
  { test: /\bstudents?\b|\bteachers?\b|\beducation\b|\bschools?\b|\buniversity\b/, type: "Education offer", label: "students and teachers", link: { label: "All student discounts", href: "/student-discounts" } },
  { test: /\bnon ?profits?\b|\bcharit(y|ies)\b|\bngos?\b/, type: "Nonprofit discount", label: "nonprofits", link: { label: "All nonprofit discounts", href: "/nonprofit-discounts" } },
  { test: /\bstart ?ups?\b|\bcredits?\b|\bfounders?\b/, type: "Organization offer", label: "startups", link: { label: "All startup deals", href: "/startup-deals" } },
];

type Entry = { tool: DetailedTool; name: string; joined: string; aliases: string[]; text: string };
let cached: { at: number; entries: Entry[]; offers: SaaSDeal[]; cards: Map<string, ChatBrand> } | undefined;
function catalog() {
  if (cached && Date.now() - cached.at < 600_000) return cached;
  const list = getIndexableDiscountBrands().map(tool => {
    const name = flat(tool.name), slug = tool.slug.replace(/-/g, " ");
    const short = name.replace(/ (com|io|ai|app|co|net|org|so|dev)$/, "");
    return { tool, name, joined: squash(tool.name), aliases: [...new Set([name, slug, short])].filter(alias => alias.length >= 2),
      text: ` ${flat(`${tool.name} ${tool.category} ${tool.tagline} ${tool.description}`)} ` };
  });
  return cached = { at: Date.now(), entries: list, offers: getPublishedOffers(), cards: new Map() };
}
const entries = () => catalog().entries;

function distance(a: string, b: string, limit: number) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let row = Array.from({ length: b.length + 1 }, (_, index) => index), before: number[] = [];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    before = row; row = next;
  }
  return row[b.length];
}

/** Words that are neither small talk nor deal vocabulary: usually the brand itself. */
const subject = (message: string) => flat(message).split(" ").filter(word => word && !FILLER.has(word));

export function findBrands(message: string): { tools: DetailedTool[]; guessed: boolean } {
  const text = ` ${flat(message)} `, words = subject(message), rest = words.join(" ");
  const asksForDeal = /\b(code|codes|coupon|coupons|discount|discounts|promo|deal|deals|offer|offers|pricing|price|voucher)\b/.test(text);
  const hits: { tool: DetailedTool; length: number; at: number; alias: string }[] = [];
  for (const { tool, aliases, joined } of entries()) {
    const alias = aliases.filter(value => text.includes(` ${value} `)).sort((a, b) => b.length - a.length)[0];
    if (alias) {
      if (EVERYDAY.has(alias)) {
        const named = new RegExp(`(?:^|[^.!?]\\s+)${alias.charAt(0).toUpperCase()}${alias.slice(1)}\\b`).test(message) && !message.trim().startsWith(alias.charAt(0).toUpperCase());
        const nextToDeal = asksForDeal && new RegExp(` ${alias} (?:\\w+ )?(?:code|coupon|discount|promo|deal|offer|pricing|voucher)| (?:for|on|from) ${alias} `).test(text);
        const compared = new RegExp(` ${alias} (?:vs|versus|or|and|with) | (?:vs|versus|or|and|with|than) ${alias} `).test(text) && entries().some(other => other.tool.slug !== tool.slug && other.aliases.some(value => !EVERYDAY.has(value) && value.length >= 4 && text.includes(` ${value} `)));
        if (rest !== alias && !named && !nextToDeal && !compared) continue;
      }
      hits.push({ tool, length: alias.length, at: text.indexOf(` ${alias} `), alias });
    } else if (joined.length >= 5 && rest.replace(/ /g, "") === joined) hits.push({ tool, length: joined.length, at: 0, alias: joined });
  }
  // "Zoho CRM" should not also return a brand called "CRM".
  const kept = hits.filter(hit => !hits.some(other => other !== hit && other.length > hit.length && ` ${other.alias} `.includes(` ${hit.alias} `)))
    .sort((a, b) => a.at - b.at || b.length - a.length);
  const unique = kept.filter((hit, index) => kept.findIndex(other => other.tool.slug === hit.tool.slug) === index).map(hit => hit.tool);
  if (unique.length || !words.length || words.length > 3) return { tools: unique.slice(0, MAX_BRANDS), guessed: false };
  const typed = rest.replace(/ /g, "");
  if (typed.length < 4) return { tools: [], guessed: false };
  const limit = typed.length >= 8 ? 2 : 1;
  const close = entries().map(entry => ({ tool: entry.tool, off: Math.min(...[entry.joined, ...entry.aliases.map(alias => alias.replace(/ /g, ""))].map(alias => distance(typed, alias, limit))) }))
    .filter(entry => entry.off <= limit).sort((a, b) => a.off - b.off);
  return { tools: close.slice(0, 1).map(entry => entry.tool), guessed: close.length > 0 };
}

const day = (date?: string) => date && Number.isFinite(Date.parse(date)) ? date.slice(0, 10) : undefined;
export function brandCard(tool: DetailedTool): ChatBrand {
  const { cards } = catalog();
  const known = cards.get(tool.slug);
  if (known) return known;
  const card = buildCard(tool);
  cards.set(tool.slug, card);
  return card;
}
function buildCard(tool: DetailedTool): ChatBrand {
  const { offers } = catalog();
  const { coupons, savingsOptions, evidenceAt } = getBrandDiscountData(tool, offers);
  // The same first code as the top box on the brand's page.
  const top = getTopOffer(tool, offers), program = getAffiliateProgram(tool.slug);
  const codes = [...coupons].sort((a, b) => Number(b.slug === top.offer?.slug) - Number(a.slug === top.offer?.slug) || Number(Boolean(currentCartTest(b))) - Number(Boolean(currentCartTest(a))) || b.discountPercentage - a.discountPercentage);
  const own = program?.code && !codes.some(offer => offer.code === program.code) ? [{ code: program.code, saving: `${program.codeSaving || "Partner code"}, our partner code, not tested` }] : [];
  return {
    slug: tool.slug, name: tool.name, category: tool.category, href: `/discounts/${tool.slug}`,
    headline: brandHeadlineSaving(tool, offers),
    buy: `/go/${top.offer?.slug || tool.slug}`, ...(program ? { partner: true } : {}),
    codes: [...own, ...codes.slice(0, MAX_CODES - own.length).map(offer => ({
      code: offer.code!,
      saving: offer.code === top.code ? top.headline : offer.discountPercentage ? `${offer.discountKind === "up-to" ? "Up to " : ""}${offer.discountPercentage}% off` : offer.title.replace(`${tool.name}: `, ""),
      ...(offer.cartTest && currentCartTest(offer) ? { tested: `${offer.cartTest.plan}: ${offer.cartTest.before} to ${offer.cartTest.after} in our cart test on ${offer.cartTest.date}` } : {}),
    }))],
    moreCodes: Math.max(0, codes.length + own.length - MAX_CODES),
    savings: savingsOptions.slice(0, 3).map(option => `${option.type}: ${option.saving}`), checked: day(evidenceAt),
  };
}

const list = (items: string[]) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
function brandSentence(brand: ChatBrand): string {
  if (brand.codes.length === 1) return `${brand.name} has one sourced code, ${brand.codes[0].code} (${brand.codes[0].saving}).`;
  if (brand.codes.length) return `${brand.name} has ${brand.codes.length + brand.moreCodes} sourced codes, including ${list(brand.codes.slice(0, 2).map(item => `${item.code} (${item.saving})`))}. Each code may belong to a different plan.`;
  if (brand.savings.length) return `I have no public code for ${brand.name} right now, but its own site lists other savings: ${brand.savings.slice(0, 2).join("; ")}.`;
  return `I have no current code for ${brand.name}. Its guide shows the official pricing page and what to check before you pay.`;
}

const START = ["Best tested coupon codes", "Student discounts", "Startup credits", "Hosting deals"];
const plain = (reply: string, suggestions = START, links: ChatLink[] = []): ChatAnswer => ({ reply, brands: [], links, suggestions });

function smallTalk(message: string): ChatAnswer | undefined {
  const text = flat(message);
  const greeting = /^(h+i+|he+y+|hello+|helo|hlo|hola|namaste|salaam|yo|sup|greetings|good (morning|afternoon|evening|day))\b/.test(text);
  if (/\b(how are you|how r u|hows it going|whats up|kaise ho)\b/.test(text) && !subject(message).some(word => entries().some(entry => entry.joined === word)))
    return plain("I'm doing great, thanks for asking! I'm the SaaSFolio assistant, and I'm here to help you pay less for software. Which tool are you thinking of buying?");
  if (greeting && !subject(message).filter(word => !/^(h+i+|he+y+|hello+|helo|hlo|hola|namaste|salaam|yo|sup|greetings|morning|afternoon|evening|day|there|team|everyone|bro|sir|friend|bot|saasfolio)$/.test(word)).length)
    return plain("Hi there! 👋 Welcome to SaaSFolio. Tell me the name of a software brand and I'll show you the discount codes and savings we have checked. You can also ask for a type of tool, such as hosting or email marketing.");
  if (/^(thanks?|thank you|thx|ty|great|awesome|perfect|nice|cool|ok|okay)\b/.test(text) && text.split(" ").length <= 5) return plain("You're welcome! Before you pay, check the final total and the renewal price. Is there another tool I can look up for you?");
  if (/^(bye|goodbye|see you|good night)\b/.test(text)) return plain("Goodbye, and happy saving! Come back whenever you want to check a code.");
  if (/\b(who are you|what are you|what can you do|how do(es)? (this|you|it) work|help me|are you (a )?(bot|human|real|ai))\b/.test(text) || text === "help")
    return plain("I'm SaaSFolio's assistant, an AI helper. I look up discount codes, student, nonprofit and startup offers in our own catalog. Every code comes from the provider's own site, and I'll tell you which ones we tested in a real cart. Just type a brand name.");
  if (/\b(how|do) (do )?(you|we) (test|verify|check)|are (the|these|your) codes (real|legit|valid|working)|\btrust\b/.test(text))
    return plain("We take codes only from the provider's own pages. For many of them we also open a guest cart with and without the code and record both totals. We don't complete the purchase, so always check the final price yourself.", START, [{ label: "How we check offers", href: "/editorial-policy" }]);
  if (/\b(submit|add|share) (a |my |your )?(code|coupon|brand|tool)\b/.test(text))
    return plain("Great, we'd love to see it! You can send us a code or suggest a brand. A person reviews every submission before it appears on the site.", START, [{ label: "Share a code", href: "/submit/offer" }, { label: "Add your brand", href: "/submit" }]);
  return undefined;
}

export type Lookup = ChatAnswer & {
  /** False for greetings and fixed answers, which need no language model. */
  rephrase: boolean;
  /** True when the words matched nothing, so the model may try to work out what is needed. */
  unclear?: boolean;
};

const percentIn = (value = "") => Number((value.match(/(\d+(?:\.\d+)?)\s?%/) || [])[1] || 0);
const yearlySaving = (tool: DetailedTool) => {
  const option = getBrandDiscountData(tool, catalog().offers).savingsOptions.find(item => item.type === "Annual billing");
  const months = Number((option?.saving.match(/(\d+) months? free/i) || [])[1] || (/two months free/i.test(option?.saving || "") ? 2 : 0));
  const percent = option ? percentIn(option.saving) || months / 12 * 100 : 0;
  return option && percent > 0 && percent < 90 ? { percent, upTo: /up to/i.test(option.saving), text: option.saving } : undefined;
};

/** "Is yearly worth it?": yearly billing costs the same as this many months paid monthly. */
function yearlyAnswer(tool: DetailedTool, text: string): string | undefined {
  const saving = yearlySaving(tool);
  if (!saving) return undefined;
  const even = Math.round(12 * (1 - saving.percent / 100) * 10) / 10;
  const length = text.match(/\b(\d{1,2}) (month|year)s?\b/), stay = length ? Number(length[1]) * (length[2] === "year" ? 12 : 1) : 0;
  const start = `${tool.name} lists this yearly saving: ${saving.text}. At ${saving.upTo ? "the full " : ""}${Math.round(saving.percent * 10) / 10}% off, a year paid upfront costs the same as about ${even} months paid monthly.`;
  if (!stay) return `${start} Pay yearly if you are sure you will stay longer than that. If not, pay monthly.`;
  return `${start} ${stay > even ? `You plan to stay ${stay} months, so yearly is cheaper.` : `You plan to stay ${stay} months, so paying monthly costs less.`}`;
}

/** Facts side by side. A gap is shown as a gap, never filled in. */
function compareBrands(tools: DetailedTool[]): ChatCompare {
  const cards = tools.map(brandCard), { offers } = catalog();
  const program = (tool: DetailedTool, types: string[]) => getBrandDiscountData(tool, offers).savingsOptions.find(option => types.includes(option.type))?.saving || "None found";
  const free = (tool: DetailedTool) => {
    const types = getBrandDiscountData(tool, offers).offers.map(offer => offer.dealType);
    return types.includes("free_plan") ? "Free plan" : types.includes("free_trial") ? "Free trial" : "None found";
  };
  const rows = [
    { label: "Best code", values: cards.map(card => card.codes[0] ? `${card.codes[0].code}: ${card.codes[0].saving}` : "No code now") },
    { label: "Tested price", values: tools.map(tool => { const top = getTopOffer(tool, offers); return top.before && top.after ? `${top.before} to ${top.after}` : "Not tested"; }) },
    { label: "Yearly billing", values: tools.map(tool => program(tool, ["Annual billing"])) },
    { label: "Free option", values: tools.map(free) },
    { label: "Students", values: tools.map(tool => program(tool, ["Education offer"])) },
    { label: "Nonprofits", values: tools.map(tool => program(tool, ["Nonprofit discount"])) },
  ].filter(row => row.values.some(value => !/^(None found|No code now|Not tested)$/.test(value)));
  const href = tools.length === 2 ? getComparisonHref(tools[0].slug, tools[1].slug) : undefined;
  return { brands: cards.map(({ name, slug, href: page }) => ({ name, slug, href: page })), rows,
    ...(href && href !== "/compare" ? { link: { label: "Read the full comparison", href } } : {}) };
}

/** Brands for one kind of tool: what the product is for comes before whether it has a code. */
function topicBrands(topic: (typeof TOPICS)[number], limit: number, minPercent = 0): ChatBrand[] {
  return entries().map(entry => ({ tool: entry.tool, score: topic.words.reduce((sum, word) => sum + (entry.text.includes(` ${word} `) ? 1 : 0), 0) }))
    .filter(item => item.score && (!topic.own || topic.own.test(`${item.tool.name} ${item.tool.description}`)))
    .map(item => ({ ...item, card: brandCard(item.tool), main: topic.words.reduce((sum, word, index) => sum + (` ${flat(`${item.tool.name} ${item.tool.tagline} ${item.tool.description.split(/[.;]/)[0]}`)} `.includes(` ${word} `) ? index ? 1 : 3 : 0), 0) }))
    .filter(item => !minPercent || percentIn(item.card.headline) >= minPercent)
    .sort((a, b) => b.main - a.main || Number(b.card.codes.some(code => code.tested)) - Number(a.card.codes.some(code => code.tested)) || b.card.codes.length - a.card.codes.length || b.score - a.score || Number(Boolean(b.card.headline)) - Number(Boolean(a.card.headline)))
    .slice(0, limit).map(item => item.card);
}

/** One shortlist for several needs, such as "newsletters, bookings and a form". */
function needsAnswer(topics: (typeof TOPICS)[number][]): Lookup | undefined {
  const taken = new Set<string>();
  const brands = topics.slice(0, 3).flatMap(topic => topicBrands(topic, 6).filter(brand => !taken.has(brand.slug)).slice(0, 2).map(brand => { taken.add(brand.slug); return { ...brand, why: topic.label }; }));
  if (!brands.length) return undefined;
  return { reply: `Here is a shortlist for ${list(topics.slice(0, 3).map(topic => topic.label))}. Check the features you need first, then the renewal price.`, brands,
    links: [{ label: "Browse all discounts", href: "/discounts" }], suggestions: brands.length > 1 ? [`Compare ${brands[0].name} and ${brands[1].name}`, `Is ${brands[0].name} yearly worth it?`, "Startup credits"] : START, rephrase: false };
}

export const TOPIC_LABELS = TOPICS.map(topic => topic.label);
/** Turns the model's reading of a question into a catalog answer. Unknown names and topics are ignored. */
export function answerNeeds(understood: { topics: string[]; brands: string[] }): Lookup | undefined {
  const tools = understood.brands.slice(0, 3).flatMap(name => { const found = findBrands(name); return found.guessed ? [] : found.tools.slice(0, 1); });
  if (tools.length) return lookUp(tools.map(tool => tool.name).join(" vs "));
  return needsAnswer(TOPICS.filter(topic => understood.topics.includes(topic.label)));
}

export function lookUp(message: string, previousBrands: string[] = []): Lookup {
  const text = flat(message);
  const found = findBrands(message);
  if (!found.tools.length || found.guessed) {
    const talk = smallTalk(message);
    if (talk) return { ...talk, rephrase: false };
  }
  let tools = found.tools;
  const audience = AUDIENCES.find(item => item.test.test(text));
  // "Does it renew at that price?" is about the brand from the previous answer.
  // "Best tested codes" asks about the whole site, even after a question about one brand.
  const sitewide = /\b(best|top|biggest|latest|all|popular)\b.*\b(codes|coupons|deals|discounts|offers)\b/.test(text) || audience && /^(student|nonprofit|startup)s? (discounts|credits|deals|offers)$/.test(text);
  const followUp = !tools.length && !sitewide && previousBrands.length > 0 && (subject(message).filter(word => !/^(alternatives?|similar|instead|worth|code)$/.test(word)).length === 0 || /\b(it|its|they|them|that|this|these|those)\b/.test(text)) && !TOPICS.some(topic => topic.test.test(text));
  if (followUp) tools = previousBrands.flatMap(slug => entries().find(entry => entry.tool.slug === slug)?.tool || []).slice(0, 2);
  const alternative = /\balternatives?\b|\bsimilar\b|\binstead of\b/.test(text);
  if (alternative && tools.length) {
    // The editor's own related guides come first: they are real substitutes, not only the same category.
    const related = getBrandDiscountData(tools[0], catalog().offers).guide?.relatedSlugs || [];
    const rows = getSavingsComparison(tools[0], [...related, ...(tools[0].alternatives || []).map(item => item.slug)], { catalogDeals: catalog().offers, limit: MAX_BRANDS }).map(row => row.slug);
    const brands = [...new Set([...related, ...rows])].filter(slug => slug !== tools[0].slug).flatMap(slug => entries().find(entry => entry.tool.slug === slug)?.tool || []).slice(0, MAX_BRANDS).map(brandCard);
    if (brands.length) return { reply: `If you are comparing ${tools[0].name}, these are close to it: ${list(brands.map(brand => brand.name))}. Compare the features you need first, then the renewal price.`, brands, links: [{ label: `${tools[0].name} guide`, href: `/discounts/${tools[0].slug}` }], suggestions: brands.slice(0, 3).map(brand => `${brand.name} codes`), rephrase: false };
  }
  if (tools.length && !found.guessed && /\b(yearly|annual(ly)?|monthly)\b/.test(text) && (/\bworth\b|\bor\b|\bbetter\b|\bcheaper\b|\bshould i\b|\bbreak ?even\b/.test(text) || /\b\d{1,2} (month|year)s?\b/.test(text))) {
    const reply = yearlyAnswer(tools[0], text);
    if (reply) return { reply, brands: [brandCard(tools[0])], links: [{ label: "Yearly savings calculator", href: "/savings-calculator" }], suggestions: [`${tools[0].name} code`, `Alternatives to ${tools[0].name}`, "Best tested coupon codes"], rephrase: false };
  }
  if (tools.length >= 2 && /\b(vs|versus|compare|comparison|better|cheaper|difference|or|between)\b/.test(text)) {
    const compare = compareBrands(tools);
    const coded = tools.map(brandCard).filter(card => card.codes.length);
    return { reply: `Here are ${list(tools.map(tool => tool.name))} side by side. ${coded.length ? `${list(coded.map(card => `${card.name} has ${card.codes[0].code}`))} right now.` : `${tools.length > 2 ? "None of them" : "Neither"} has a public code right now, so compare the yearly and free options.`} This compares savings, not features.`,
      brands: [], compare, links: compare.link ? [compare.link] : [], suggestions: [`${tools[0].name} code`, `${tools[1].name} code`, `Is ${tools[0].name} yearly worth it?`], rephrase: false };
  }
  if (tools.length === 1 && audience && !found.guessed) {
    const option = getBrandDiscountData(tools[0], catalog().offers).savingsOptions.find(item => item.type === audience.type);
    const card = brandCard(tools[0]);
    return { reply: option ? `Yes. ${tools[0].name} lists this for ${audience.label}: ${option.saving}. ${option.terms}` : `We have not found an offer for ${audience.label} on ${tools[0].name}'s own pages. ${brandSentence(card)}`,
      brands: [card], links: [audience.link], suggestions: [`${tools[0].name} code`, `Alternatives to ${tools[0].name}`], rephrase: true };
  }
  if (tools.length) {
    const brands = tools.map(brandCard);
    const start = found.guessed ? `Did you mean ${brands[0].name}? ` : "";
    return { reply: start + brands.map(brandSentence).join(" ") + " Check the final total and the renewal price before you pay.", brands, links: [],
      suggestions: [`${brands[0].name} renewal price`, ...(yearlySaving(tools[0]) ? [`Is ${brands[0].name} yearly worth it?`] : []), `Alternatives to ${brands[0].name}`], rephrase: !found.guessed };
  }
  if (audience) {
    const brands = entries().map(entry => ({ tool: entry.tool, option: getBrandDiscountData(entry.tool, catalog().offers).savingsOptions.find(option => option.type === audience.type) }))
      .filter(item => item.option).sort((a, b) => Number((b.option!.saving.match(/(\d+)%/) || [])[1] || 0) - Number((a.option!.saving.match(/(\d+)%/) || [])[1] || 0))
      .slice(0, MAX_BRANDS).map(item => ({ ...brandCard(item.tool), savings: [`${item.option!.type}: ${item.option!.saving}`], codes: [], moreCodes: 0 }));
    return { reply: `Here are some offers for ${audience.label} from the providers' own pages. You will usually need to show proof that you qualify.`, brands, links: [audience.link], suggestions: START, rephrase: false };
  }
  const matched = TOPICS.filter(item => item.test.test(text));
  // Several needs in one sentence get a shortlist for each of them.
  if (matched.length > 1 && /\band\b|\bplus\b|,|\+|&/.test(message.toLowerCase())) {
    const answer = needsAnswer(matched);
    if (answer) return answer;
  }
  const least = Number((message.match(/(?:over|above|more than|at least|minimum|min)\s+(\d{2})\s?%/i) || message.match(/(\d{2})\s?%\s*(?:or more|\+|off or more)/i) || [])[1] || 0);
  const topic = matched[0];
  if (topic) {
    const brands = topicBrands(topic, MAX_BRANDS, least);
    if (brands.length) return { reply: `Here are some ${topic.label} brands with savings we have checked${least ? ` of ${least}% or more` : ""}. The closest matches come first.`, brands, links: [{ label: "Browse all discounts", href: "/discounts" }], suggestions: [...(brands[1] ? [`Compare ${brands[0].name} and ${brands[1].name}`] : []), `${brands[0].name} code`, "Student discounts"], rephrase: false };
  }
  if (least) {
    const brands = entries().map(entry => brandCard(entry.tool)).filter(card => percentIn(card.headline) >= least)
      .sort((a, b) => Number(b.codes.some(code => code.tested)) - Number(a.codes.some(code => code.tested)) || percentIn(a.headline) - percentIn(b.headline)).slice(0, MAX_BRANDS);
    if (brands.length) return { reply: `These brands have a saving of ${least}% or more. Tested codes come first. The biggest savings often need a yearly plan or a new account.`, brands, links: [{ label: "All coupon codes", href: "/coupon-codes" }], suggestions: START, rephrase: false };
  }
  if (!alternative && /\b(best|top|biggest|highest|tested|working|all|latest|popular|any)\b.*\b(codes?|coupons?|deals?|discounts?|offers?)\b|^(codes?|coupons?|coupon codes?|deals?|discounts?|promo codes?)$/.test(text) && !subject(message).length) {
    const tested = catalog().offers.filter(offer => offer.code && offer.cartTest && offer.discountPercentage).sort((a, b) => b.discountPercentage - a.discountPercentage || a.toolName.localeCompare(b.toolName));
    const slugs = [...new Set(tested.map(offer => offer.toolSlug))].slice(0, MAX_BRANDS);
    const brands = slugs.flatMap(slug => entries().find(entry => entry.tool.slug === slug)?.tool || []).map(brandCard);
    return { reply: "These are some of the biggest savings we have tested in a real cart. Each code belongs to a certain plan, so open the guide before you buy.", brands, links: [{ label: "All coupon codes", href: "/coupon-codes" }], suggestions: ["Hosting deals", "WordPress codes", "Student discounts"], rephrase: false };
  }
  const words = subject(message);
  if (!/\b(codes?|coupons?|discounts?|promo|deals?|offers?|price|pricing|cheap(er|est)?)\b/.test(text) && /^(what|who|when|where|why|how|write|make|create|explain|translate|solve|calculate|tell|can you|could you|do you)\b/.test(text) && words.length)
    return { ...plain("That one is outside what I know. I'm only good at one thing: helping you pay less for software. Give me a brand name or the kind of tool you need, and I'll look up its codes."), rephrase: false, unclear: words.length > 3 };
  if (words.length && words.length <= 4) return { ...plain(`I couldn't find "${words.join(" ")}" in our checked discounts yet. Please check the spelling, or suggest the brand and we'll look into it. I'd rather say so than give you a code that may not work.`, START, [{ label: "Suggest a brand", href: "/submit" }, { label: "Browse all discounts", href: "/discounts" }]), rephrase: false, unclear: words.length > 2 };
  return { ...plain("I can help with software discounts and coupon codes. Tell me a brand name, such as Notion or Hostinger, or the kind of tool you need."), rephrase: true, unclear: true };
}

/** The only facts the language model may use. */
export function factsFor(answer: ChatAnswer): string {
  return answer.brands.map(brand => [
    `Brand: ${brand.name} (${brand.category})`,
    ...brand.codes.map(item => `Code: ${item.code}. Saving: ${item.saving}. ${item.tested ? `Tested: ${item.tested}.` : "Not tested in a cart."}`),
    ...(brand.moreCodes ? [`${brand.moreCodes} more codes are on the guide page.`] : []),
    ...(brand.codes.length ? [] : ["No public code is recorded."]),
    ...brand.savings.map(saving => `Published saving: ${saving}`),
    ...codeTerms(brand),
    ...guideNotes(brand.slug),
  ].join("\n").slice(0, answer.brands.length > 1 ? 1300 : 3000)).join("\n\n");
}
/** Renewal and eligibility terms, each different one once. */
function codeTerms(brand: ChatBrand) {
  const shown = new Set(brand.codes.map(item => item.code));
  return [...new Set(catalog().offers.filter(offer => offer.toolSlug === brand.slug && offer.code && shown.has(offer.code)).map(offer => offer.terms))].slice(0, 2).map(terms => `Terms: ${terms.slice(0, 320)}`);
}
function guideNotes(slug: string) {
  const tool = entries().find(entry => entry.tool.slug === slug)?.tool;
  const { guide, sourceNotesCurrent } = tool ? getBrandDiscountData(tool, catalog().offers) : { guide: undefined, sourceNotesCurrent: false };
  return sourceNotesCurrent && guide ? [`Advice: ${guide.bestDiscountAnswer || ""}`, ...(guide.sourceNotes || []).map(note => `Official page: ${note}`), ...(guide.faqs || []).map(faq => `Q: ${faq.question} A: ${faq.answer}`)] : [];
}

/** True when a reply contains no code, price, percentage or address that is missing from the facts. */
export function staysOnFacts(reply: string, facts: string): boolean {
  const source = facts.toLowerCase(), numbers = (text: string) => new Set((text.match(/\d[\d,]*(?:\.\d+)?/g) || []).map(value => value.replace(/,/g, "").replace(/\.00?$/, "")));
  if (/https?:|www\.|\[[^\]]*\]\(|<[a-z/]/i.test(reply)) return false;
  const known = numbers(facts);
  if ([...numbers(reply)].some(value => !known.has(value) && !["1", "2", "3", "4"].includes(value))) return false;
  const names = new Set(["SAAS", "SAASFOLIO", "FAQ", "USD", "EUR", "TIP", "NOTE", "HTTP", "HTTPS"]);
  return (reply.match(/\b[A-Z0-9][A-Z0-9_-]{3,}\b/g) || []).every(token => /^\d+$/.test(token) || names.has(token) || source.includes(token.toLowerCase()));
}

/** Personal details never need to leave the site to look up a discount. */
export const withoutPersonalDetails = (text: string) => text
  .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email removed]").replace(/\b(?:\d[ -]?){9,19}\b/g, "[number removed]").replace(/\b(?:gsk|sk|pk|rk)_[A-Za-z0-9_-]{12,}\b/g, "[key removed]");
