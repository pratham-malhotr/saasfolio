import { getAllTools } from "@/lib/data/tools-data";
import { getAllDeals } from "@/lib/data/deals-data";
import snapshot from "@/lib/data/offer-snapshot.json";
import { BRAND_DISCOUNT_GUIDES } from "@/lib/data/brand-discount-guides";
import { BRAND_PURCHASE_CHECKS } from "@/lib/data/brand-purchase-checks";
import { summarize } from "@/lib/seo";
import type { DetailedTool, SaaSDeal } from "@/lib/types";
import type { DiscountSearchEntry } from "@/lib/discount-search";
import { DISCOUNT_BRAND_ALIASES } from "@/lib/data/brand-discount-aliases.mjs";
import { editorialGuideIssues } from "@/lib/editorial-quality.mjs";
import { evergreenPurchaseChecks } from "@/lib/brand-purchase-guidance";
import guideSourceChecks from "@/lib/data/guide-source-checks.json";
import { getAffiliateProgram } from "@/lib/data/affiliate-links";
import { codeTestingSummary, currentCartTest } from "@/lib/offer-links";
import { GUIDE_FRESHNESS_DAYS, guideEvidenceDate } from "@/lib/guide-claims.mjs";
import reviewedOffers from "@/lib/data/reviewed-offers.json";
import provenBrands from "@/lib/data/search-proven-brands.json";
import { withoutWithdrawnCodes } from "@/lib/withdrawn-codes.mjs";

type GuideSourceCheck = { status: string; verifiedAt?: string; method?: string };
const sourceChecks = guideSourceChecks as Record<string, GuideSourceCheck>;

// The latest date a guide's observations were established: its editorial review,
// or a later automated check that found its stated figures on the official sources.
export function guideEvidenceAt(slug: string): string | undefined {
  const guide = BRAND_DISCOUNT_GUIDES[slug];
  const date = guideEvidenceDate(guide, sourceChecks[slug], Date.now());
  return Number.isFinite(date) ? new Date(date).toISOString() : undefined;
}

export function guideSourceVerifiedAt(slug: string): string | undefined {
  const check = sourceChecks[slug];
  const guide = BRAND_DISCOUNT_GUIDES[slug];
  if (check?.status !== "verified" || !check.verifiedAt || !guide) return undefined;
  return Date.parse(check.verifiedAt) > Date.parse(`${guide.reviewedAt}T00:00:00Z`) && Date.parse(check.verifiedAt) <= Date.now() ? check.verifiedAt : undefined;
}

const establishedBrands = new Set(snapshot.offers.filter(offer =>
  (offer.discountPercentage > 0 || ("code" in offer && offer.code)) && offer.sourceUrl && offer.evidence
).map(offer => offer.toolSlug));

export function hasBrandDiscountPage(slug: string): boolean {
  return Boolean(BRAND_DISCOUNT_GUIDES[slug]) || establishedBrands.has(slug);
}

const reviewedCodes = new Map<string, string[]>();
for (const offer of reviewedOffers as { toolSlug: string; code?: string }[]) {
  if (offer.code) reviewedCodes.set(offer.toolSlug, [...(reviewedCodes.get(offer.toolSlug) || []), offer.code]);
}

/** Codes a guide may still name although the daily check no longer finds them on the seller's page. */
function withdrawnCodes(slug: string, catalogDeals?: SaaSDeal[]): string[] {
  const recorded = reviewedCodes.get(slug);
  if (!recorded) return [];
  const live = new Set((catalogDeals || getAllDeals()).filter(deal => deal.toolSlug === slug && deal.code).map(deal => deal.code));
  return recorded.filter(code => !live.has(code));
}

/** The brand's guide without any statement about a code that is not listed right now. */
export function currentGuide(slug: string, catalogDeals?: SaaSDeal[]) {
  const guide = BRAND_DISCOUNT_GUIDES[slug];
  const withdrawn = guide ? withdrawnCodes(slug, catalogDeals) : [];
  if (!guide || !withdrawn.length) return guide;
  const current = withoutWithdrawnCodes(guide, withdrawn);
  // "Discount Codes, Tested" must not stay in the title once the last code is gone.
  const anyLive = withdrawn.length < reviewedCodes.get(slug)!.length || Boolean(getAffiliateProgram(slug)?.code);
  return anyLive ? current : { ...current, searchTitle: undefined };
}

const provenSlugs = new Set(provenBrands.slugs.split(" "));

export function getBrandDiscountData(tool: DetailedTool, catalogDeals = getAllDeals()) {
  const offers = catalogDeals.filter(deal => deal.toolSlug === tool.slug && deal.dealType !== "pricing");
  const coupons = offers.filter(offer => offer.code);
  const savings = offers.filter(offer => offer.discountPercentage > 0);
  const guide = currentGuide(tool.slug, catalogDeals);
  // A fetched code does not create a new editorial landing page by itself.
  const indexable = Boolean(guide && editorialGuideIssues(BRAND_DISCOUNT_GUIDES[tool.slug]).length === 0);
  // Google indexes only the pages that hold something other sites do not: a cart-tested code,
  // our own partner offer, or a page people already found in Google. Other search engines
  // may index every guide. A page opens by itself once its brand has a current cart test.
  const openToGoogle = indexable && (provenSlugs.has(tool.slug) || Boolean(getAffiliateProgram(tool.slug)) || coupons.some(offer => currentCartTest(offer)));
  const evidenceAt = guide ? guideEvidenceAt(tool.slug) : undefined;
  const dates = [evidenceAt, ...offers.map(offer => offer.updatedAt || offer.checkedAt)].filter((date): date is string =>
    Boolean(date && Number.isFinite(Date.parse(date)) && Date.parse(date) <= Date.now()));
  const modifiedAt = dates.sort((a, b) => Date.parse(b) - Date.parse(a))[0];
  const reviewAge = evidenceAt ? Date.now() - Date.parse(evidenceAt) : NaN;
  const sourceNotesCurrent = reviewAge >= 0 && reviewAge <= GUIDE_FRESHNESS_DAYS * 86400000;
  const savingsOptions = sourceNotesCurrent ? guide?.savingsOptions || [] : [];
  const ownChecks = sourceNotesCurrent ? BRAND_PURCHASE_CHECKS[tool.slug] : undefined;
  const evergreen = guide ? evergreenPurchaseChecks(tool, guide) : undefined;
  const gone = ownChecks ? withdrawnCodes(tool.slug, catalogDeals) : [];
  // Checks that name a withdrawn code are replaced by general ones.
  const without = <T,>(own: T[], general: T[] = []) => {
    const kept = own.filter(item => !gone.some(code => JSON.stringify(item).includes(code)));
    return kept.length === own.length ? own : [...kept, ...general].slice(0, Math.max(own.length, 3));
  };
  const purchaseChecks = ownChecks ? { ...ownChecks, eligibility: without(ownChecks.eligibility, evergreen?.eligibility), troubleshooting: without(ownChecks.troubleshooting, evergreen?.troubleshooting) } : evergreen;
  return { openToGoogle, offers, coupons, savings, savingsOptions, purchaseChecks, guide, indexable, modifiedAt, sourceNotesCurrent, evidenceAt, sourceVerifiedAt: guideSourceVerifiedAt(tool.slug) };
}

export function getIndexableDiscountBrands() {
  const deals = getAllDeals();
  return getAllTools().filter(tool => hasBrandDiscountPage(tool.slug) && getBrandDiscountData(tool, deals).indexable)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getFeaturedDiscountBrands(limit = 12) {
  const brands = getIndexableDiscountBrands();
  // Keep the established editorial priorities discoverable from the homepage.
  // Fill the remaining places across categories.
  // Partner brands lead the list (labelled on their pages), then editorial priorities.
  const partners = brands.filter(tool => getAffiliateProgram(tool.slug)).map(tool => tool.slug);
  const priority = ["beehiiv", "predis-ai", "taplio", "baremetrics"];
  const featured = [...priority, ...partners.filter(slug => !priority.includes(slug)), ...["notion", "canva", "slack", "hostinger"]]
    .flatMap(slug => brands.filter(tool => tool.slug === slug));
  const remaining = brands.filter(tool => !featured.includes(tool));
  const seen = new Set(featured.map(tool => tool.categorySlug));
  const varied = remaining.filter(tool => {
    if (seen.has(tool.categorySlug)) return false;
    seen.add(tool.categorySlug);
    return true;
  });
  return [...featured, ...varied, ...remaining.filter(tool => !varied.includes(tool))].slice(0, limit);
}

// Send only a compact directory to interactive search, never the guide corpus.
export function getDiscountSearchEntries(): DiscountSearchEntry[] {
  const all = getIndexableDiscountBrands();
  const featured = getFeaturedDiscountBrands();
  const deals = getAllDeals();
  return [...featured, ...all.filter(tool => !featured.some(item => item.slug === tool.slug))].map(tool => {
    const data = getBrandDiscountData(tool, deals);
    const deadlines = data.offers.flatMap(offer => [
      offer.checkedAt ? Date.parse(offer.checkedAt) + 14 * 86400000 : NaN,
      offer.expiryDate ? Date.parse(offer.expiryDate) : NaN,
    ]).filter(Number.isFinite);
    if (data.sourceNotesCurrent && data.evidenceAt) deadlines.push(Date.parse(data.evidenceAt) + GUIDE_FRESHNESS_DAYS * 86400000);
    return {
      slug: tool.slug, name: tool.name, category: tool.category,
      aliases: Object.entries(DISCOUNT_BRAND_ALIASES).filter(([, slug]) => slug === tool.slug).map(([alias]) => alias),
      summary: brandSavingsSummary(tool, deals), couponCount: data.coupons.length,
      freshUntil: deadlines.length ? Math.min(...deadlines) : undefined,
    };
  });
}

export function brandSavingsSummary(tool: DetailedTool, catalogDeals = getAllDeals()): string {
  const { coupons, savings, savingsOptions, offers } = getBrandDiscountData(tool, catalogDeals);
  if (coupons.length) return `${coupons.length} sourced coupon ${coupons.length === 1 ? "code" : "codes"}; check eligibility`;
  if (getAffiliateProgram(tool.slug)?.code) return "SaaSFolio partner code available";
  if (savings.length) return "Sourced discounts available; compare offer terms";
  if (savingsOptions.length) return savingsOptions[0].saving;
  if (offers.some(offer => offer.dealType === "free_trial")) return "Free trial listed; compare paid billing options";
  if (offers.some(offer => offer.dealType === "free_plan")) return "Free plan listed; compare upgrade costs";
  return "Compare billing options and coupon availability";
}

export function brandDiscountTitle(tool: DetailedTool): string {
  return currentGuide(tool.slug)?.searchTitle || `${tool.name} Discounts & Coupon Codes`;
}

const SAVING_AUDIENCE: Record<string, string> = {
  "Annual billing": "Annual Plans", "Education offer": "for Students", "Nonprofit discount": "for Nonprofits",
  "Team discount": "for Teams", "Bundle discount": "Bundles", "Organization offer": "",
};

// Who a sourced offer is for, so a restricted saving is never shown as general.
function offerAudience(offer: SaaSDeal): string {
  // Read the offer's own words only: a brand called "Charitable" is not a charity offer.
  const name = offer.toolName.toLowerCase();
  const text = `${offer.slug.replace(offer.toolSlug, "")} ${offer.title.toLowerCase().split(name).join(" ")}`.toLowerCase();
  if (/non-?profit|charit|community cloud/.test(text)) return "for Nonprofits";
  if (/student|education|academic/.test(text)) return "for Students";
  if (/startup|early[- ]stage/.test(text)) return "for Startups";
  if (/\bfor business\b/.test(text)) return "for Business";
  const months = text.match(/\bfirst (?:(\d+) months|month)/);
  if (months) return months[1] ? `First ${months[1]} Months` : "First Month";
  if (/annual|yearly|prepaid/.test(text)) return "Annual Plans";
  if (/introductory|intro|first[- ](?:term|year|month)|new[- ]license/.test(text)) return "First Term";
  return "";
}

// Who a reviewed provider saving is for. Program offers name their audience in
// their own wording; annual and team savings map from their type.
function savingAudience(option: { type: string; saving: string; terms: string }): string {
  // An education saving for staff only ("for educators") must not read as a student discount.
  if (option.type === "Education offer" && !/\bstudents?\b/i.test(option.saving) && /\b(educators?|teachers?|faculty)\b/i.test(option.saving)) return "for Educators";
  if (option.type !== "Organization offer") return SAVING_AUDIENCE[option.type] ?? "";
  const text = option.saving.toLowerCase();
  if (/open[- ]source/.test(text)) return "for Open Source";
  if (/start-?ups?|founders?|early[- ]stage|y combinator/.test(text)) return "for Startups";
  if (/non-?profits?|charit/.test(text)) return "for Nonprofits";
  if (/students?|educat|teachers?|universit|schools?/.test(text)) return "for Students";
  return "";
}

const WORD_COUNTS: Record<string, string> = { one: "1", two: "2", three: "3", six: "6", twelve: "12", a: "1" };
const titleCase = (text: string) => text.replace(/\b([a-z])/g, letter => letter.toUpperCase());

// The headline figure of one reviewed saving, or undefined when it states none.
function savingHeadline(option: { type: string; saving: string; terms: string }): string | undefined {
  const audience = savingAudience(option);
  // "Free domain for the first year with a 12-month plan" is a free domain, not a free year.
  if (/\bfree domain\b/i.test(option.saving)) return "Free Domain for the First Year";
  const percent = option.saving.match(/(up to\s+)?(\d+(?:\.\d+)?)\s?%/i);
  if (percent) return `${percent[1] ? "Up to " : ""}${percent[2]}% Off ${audience}`.trim();
  const credits = option.saving.match(/(up to\s+)?([$€£][\d,.]+\s?[kKmM]?)\b([^.;]*?)\bcredits?\b/i);
  if (credits) {
    const perMonth = /\b(a|per) month\b|\/mo\b/i.test(credits[3]) ? "/Month" : "";
    return `${credits[1] ? "Up to " : ""}${credits[2].replace(/\s/g, "").replace(/[km]$/, unit => unit.toUpperCase())}${perMonth} in Credits ${audience}`.trim();
  }
  const months = option.saving.match(/\b(\w+) months? free\b/i);
  if (months) return `${titleCase(months[1])} Months Free ${option.type === "Annual billing" ? "on Annual Plans" : audience}`.trim();
  // A free period or free access is only a headline when the saving names its
  // audience and is not a limited allowance such as "10 free seats".
  const free = /\bfree\b/i.test(option.saving) && audience && option.type !== "Annual billing"
    && !/\b\d+\s+free\b|\bfree or\b|\b(seats?|licen[cs]es?)\b/i.test(option.saving);
  if (!free) return undefined;
  // "Up to 1 year of Convex Professional free", "12 months of the Scale plan free", "two free years", "first year free".
  // "Verified every 12 months" is a renewal rule, not a free period.
  const period = !/\bevery\s+\d+\s+(years?|months?)\b/i.test(option.saving) && option.saving.match(/(up to\s+)?\b(\d+|one|two|three|six|twelve|a|first)\s+(?:free\s+)?(years?|months?)\b/i);
  if (period) {
    const count = WORD_COUNTS[period[2].toLowerCase()] || (period[2].toLowerCase() === "first" ? "1" : period[2]);
    const unit = Number(count) === 1 ? period[3].replace(/s$/i, "") : period[3].replace(/s?$/i, "s");
    return `${period[1] ? "Up to " : ""}${count} ${titleCase(unit.toLowerCase())} Free ${audience}`.trim();
  }
  return `Free ${audience}`;
}

// The strongest sourced saving, phrased the way people search for it.
export function brandHeadlineSaving(tool: DetailedTool, catalogDeals = getAllDeals()): string | undefined {
  const { offers, savingsOptions } = getBrandDiscountData(tool, catalogDeals);
  const best = offers.filter(offer => offer.discountPercentage > 0).sort((a, b) => b.discountPercentage - a.discountPercentage)[0];
  if (best) return `${best.discountKind === "up-to" ? "Up to " : ""}${best.discountPercentage}% Off ${offerAudience(best)}`.trim();
  const partnerSaving = getAffiliateProgram(tool.slug)?.codeSaving;
  if (partnerSaving) return partnerSaving;
  for (const option of savingsOptions) {
    const headline = savingHeadline(option);
    if (headline) return headline;
  }
  return undefined;
}

export type SavingsComparisonRow = {
  slug: string; name: string; category: string;
  /** The current, officially sourced saving shown on the brand's own guide, if any. */
  saving?: string;
  kinds: string[];
  /** Why the brand is listed: named as an alternative, a related guide, or same category. */
  reason: "alternative" | "category" | "related";
};

function savingsRow(tool: DetailedTool, reason: SavingsComparisonRow["reason"], catalogDeals: SaaSDeal[]): SavingsComparisonRow {
  const { savingsOptions } = getBrandDiscountData(tool, catalogDeals);
  return {
    slug: tool.slug, name: tool.name, category: tool.category, reason,
    saving: brandHeadlineSaving(tool, catalogDeals) || savingsOptions[0]?.saving,
    kinds: [...new Set(savingsOptions.map(option => option.type))],
  };
}

// Brands to price against this one: named alternatives first, then same-category
// guides that currently show a verified saving (the guide's own related picks
// ahead of the rest), then related guides from other categories.
// Only brands with their own indexable guide are listed, so every row links to
// a page whose figures are inside their freshness window.
export function getSavingsComparison(tool: DetailedTool, alternativeSlugs: string[], options: { brands?: DetailedTool[]; catalogDeals?: SaaSDeal[]; limit?: number } = {}): SavingsComparisonRow[] {
  const catalogDeals = options.catalogDeals || getAllDeals();
  const brands = (options.brands || getIndexableDiscountBrands()).filter(other => other.slug !== tool.slug);
  const bySlug = new Map(brands.map(other => [other.slug, other]));
  const limit = options.limit ?? 6;
  const rows: SavingsComparisonRow[] = [];
  const add = (other: DetailedTool | undefined, reason: SavingsComparisonRow["reason"], requireSaving: boolean) => {
    if (!other || rows.length >= limit || rows.some(row => row.slug === other.slug)) return;
    const row = savingsRow(other, reason, catalogDeals);
    if (requireSaving && !row.saving) return;
    rows.push(row);
  };
  for (const slug of alternativeSlugs) add(bySlug.get(slug), "alternative", false);
  const relatedBrands = (BRAND_DISCOUNT_GUIDES[tool.slug]?.relatedSlugs || []).flatMap(slug => bySlug.get(slug) || []);
  for (const other of relatedBrands) if (other.categorySlug === tool.categorySlug) add(other, "related", true);
  // Start after this brand's alphabetical position so each guide in a category
  // lists different neighbours instead of the same first few brands.
  const sameCategory = brands.filter(other => other.categorySlug === tool.categorySlug);
  const start = sameCategory.findIndex(other => other.name.localeCompare(tool.name, "en") > 0);
  const rotated = start > 0 ? [...sameCategory.slice(start), ...sameCategory.slice(0, start)] : sameCategory;
  for (const other of rotated) add(other, "category", true);
  // Related guides from other categories only fill a short category.
  for (const other of relatedBrands) add(other, "related", true);
  return rows;
}

// Search title: the sourced value first, then the month the evidence was last
// confirmed. The date is shown only while that evidence is inside its window.
export function brandSearchTitle(tool: DetailedTool, catalogDeals = getAllDeals(), now = Date.now()): string {
  const { modifiedAt, coupons, sourceNotesCurrent, offers } = getBrandDiscountData(tool, catalogDeals);
  const freshOffer = offers.some(offer => offer.checkedAt && now - Date.parse(offer.checkedAt) <= 14 * 86400000);
  const dated = modifiedAt && (sourceNotesCurrent || freshOffer) && now - Date.parse(modifiedAt) <= 30 * 86400000
    ? ` (${new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(Date.parse(modifiedAt))})` : "";
  const saving = brandHeadlineSaving(tool, catalogDeals);
  const kind = coupons.length || getAffiliateProgram(tool.slug)?.code ? "Discount Code" : "Discount";
  const candidates = [
    saving && `${tool.name} ${kind}: ${saving}${dated}`,
    saving && `${tool.name} ${kind}: ${saving}`,
    `${brandDiscountTitle(tool)}${dated}`,
    brandDiscountTitle(tool),
    `${tool.name} Discounts & Coupon Codes${dated}`,
    `${tool.name} Discounts & Coupon Codes`,
  ].filter((title): title is string => Boolean(title));
  // Leave room for " | SaaSFolio" inside a typical result-title width.
  return candidates.find(title => title.length <= 62) || candidates.at(-1)!;
}

/** The year of the last real check, so headings and the month in the title always agree. Older evidence claims no year. */
export function discountYear(modifiedAt?: string, now = Date.now()): number | undefined {
  const checked = modifiedAt ? Date.parse(modifiedAt) : NaN;
  if (!Number.isFinite(checked) || checked > now + 86400000 || now - checked > 30 * 86400000) return undefined;
  return new Date(checked).getUTCFullYear();
}

export type TopOffer = {
  kind: "partner" | "code" | "saving" | "free" | "none";
  headline: string; detail: string; code?: string; offer?: SaaSDeal;
  before?: string; after?: string; checkedAt?: string;
};

/** The one offer shown at the top of a brand page. Cart-tested codes come first. */
export function getTopOffer(tool: DetailedTool, catalogDeals = getAllDeals()): TopOffer {
  const { offers, coupons, savingsOptions, evidenceAt } = getBrandDiscountData(tool, catalogDeals);
  // What our own cart showed beats the advertised percentage.
  const cartSaving = (offer: SaaSDeal) => {
    const test = currentCartTest(offer), amount = (text = "") => Number(text.replace(/[^\d.]/g, ""));
    const before = amount(test?.before), after = amount(test?.after);
    return before > 0 && after < before ? Math.round((1 - after / before) * 100) : 0;
  };
  const value = (offer: SaaSDeal) => cartSaving(offer) ? `${cartSaving(offer)}% off ${currentCartTest(offer)!.plan}`
    : offer.discountPercentage > 0 ? `${offer.discountKind === "up-to" ? "Up to " : ""}${offer.discountPercentage}% off` : offer.title;
  // The code our guide leads with is the one most buyers need.
  const lead = BRAND_DISCOUNT_GUIDES[tool.slug]?.searchTitle || "";
  const score = (offer: SaaSDeal) => (currentCartTest(offer) ? 1000 : 0) + (offer.code && lead.split(/[^\w-]+/).includes(offer.code) ? 500 : 0) + (cartSaving(offer) || offer.discountPercentage) + (offer.sourceKind === "vendor" ? 0.5 : 0);
  const best = [...coupons].sort((a, b) => score(b) - score(a))[0];
  const program = getAffiliateProgram(tool.slug);
  if (program?.code && !(best && currentCartTest(best))) return {
    kind: "partner", headline: program.codeSaving || "Partner code", code: program.code,
    detail: `From ${tool.name}'s partner program. We have not tested it at checkout, so check the total before you pay.`,
  };
  if (best) {
    const test = currentCartTest(best);
    return {
      kind: "code", headline: value(best), code: best.code, offer: best, before: test?.before, after: test?.after, checkedAt: test?.date || best.checkedAt,
      detail: test ? `${cartSaving(best) ? "" : `${test.plan}. `}${test.note ? `${test.note} ` : ""}Tested in a guest cart; we did not pay.`
        : `${best.sourceKind === "vendor" ? `Published by ${tool.name}` : "Reported by another website"}. Not tested at checkout yet.`,
    };
  }
  const sale = offers.filter(offer => offer.discountPercentage > 0).sort((a, b) => b.discountPercentage - a.discountPercentage)[0];
  if (sale) return { kind: "saving", headline: sale.title, detail: "No code needed.", offer: sale, checkedAt: sale.checkedAt };
  if (savingsOptions[0]) return { kind: "saving", headline: savingsOptions[0].saving, detail: `${savingsOptions[0].type}. No code needed.`, checkedAt: evidenceAt };
  const free = offers.find(offer => offer.dealType === "free_plan") || offers.find(offer => offer.dealType === "free_trial");
  if (free) return { kind: "free", headline: free.title, detail: free.terms, offer: free, checkedAt: free.checkedAt };
  return { kind: "none", headline: `No ${tool.name} discount right now`, detail: "Check the official price, or ask us to email you when a code appears." };
}

/** "SAVE50 (50% off, cart-tested), INTROPRO (up to 40% off)": codes by name, so an answer can be read or quoted alone. */
export function codeList(coupons: SaaSDeal[], limit = 6, now = Date.now()): string {
  const named = coupons.slice(0, limit).map(offer => {
    const facts = [offer.discountPercentage > 0 && `${offer.discountKind === "up-to" ? "up to " : ""}${offer.discountPercentage}% off`, currentCartTest(offer, now) && "cart-tested"].filter(Boolean);
    return facts.length ? `${offer.code} (${facts.join(", ")})` : offer.code;
  });
  const more = coupons.length - named.length;
  return `${named.join(", ")}${more > 0 ? ` and ${more} more` : ""}`;
}

export function brandBestDiscountAnswer(tool: DetailedTool, catalogDeals = getAllDeals()): string {
  const { guide, sourceNotesCurrent, coupons, savingsOptions } = getBrandDiscountData(tool, catalogDeals);
  // A current guide that names a listed code already gives a specific answer.
  if (sourceNotesCurrent && guide?.bestDiscountAnswer && coupons.some(offer => offer.code && guide.bestDiscountAnswer!.includes(offer.code))) return guide.bestDiscountAnswer;
  if (coupons.length) return `Compare ${coupons.length === 1 ? "the sourced code" : "the sourced codes"} below with ${tool.name}'s direct billing options for the same package. ${coupons.map(offer => `${offer.code}: ${offer.terms}`).join(" ")} Choose by the final eligible invoice and continuing cost; the largest headline percentage is not automatically the best offer for your account.`;
  if (sourceNotesCurrent && guide?.bestDiscountAnswer) return guide.bestDiscountAnswer;
  if (guide?.summary) return `${guide.summary} Compare current plans for the same features and usage, including the cost at renewal.`;
  const options = coupons.length || savingsOptions.length ? "Compare the sourced options above" : "Check the provider's current options";
  return `${options} for the ${tool.name} package you need. Match the account, usage and billing period, include any access fee or add-ons, and compare the full payable and renewal amounts. The largest advertised percentage is not necessarily the lowest eligible total.`;
}

// States visitor codes without vouching for them. Values stay out of answers and structured data.
export function visitorCodesNote(tool: DetailedTool, count: number): string {
  return `${count} ${tool.name} ${count === 1 ? "code shared by a visitor is" : "codes shared by visitors are"} listed separately on this page. Each one says whether an automatic check found it on a published web page. None were tested at checkout.`;
}

export function brandDiscountAnswer(tool: DetailedTool, catalogDeals = getAllDeals(), visitorCodes = 0): string {
  const { coupons, savingsOptions, offers } = getBrandDiscountData(tool, catalogDeals);
  if (coupons.length) return `${coupons.length} sourced ${tool.name} ${coupons.length === 1 ? "coupon code is" : "coupon codes are"} listed below: ${codeList(coupons)}. Match each code to the eligible product, account and billing period. ${codeTestingSummary(coupons)}`;
  const partnerCode = getAffiliateProgram(tool.slug)?.code;
  if (partnerCode) return `SaaSFolio's ${tool.name} partner code is ${partnerCode}${getAffiliateProgram(tool.slug)?.codeSaving ? `, which gives ${getAffiliateProgram(tool.slug)!.codeSaving!.toLowerCase()} according to ${tool.name}'s partner program` : ""}. Open ${tool.name} through the partner link and enter the code at checkout; ${tool.name} shows the discount it applies before you pay. ${visitorCodes ? visitorCodesNote(tool, visitorCodes) : `No separate public ${tool.name} coupon is recorded in our sourced catalog.`} ${savingsOptions.length ? `Published savings options also include: ${savingsOptions.map(option => option.saving).join("; ")}.` : ""}`.trim();
  if (savingsOptions.length) return `${tool.name} savings options published by the provider include: ${savingsOptions.map(option => option.saving).join("; ")}. ${visitorCodes ? visitorCodesNote(tool, visitorCodes) : "No separate public coupon code is recorded in our current catalog."} Review eligibility and the full renewal cost before paying.`;
  return `${visitorCodes ? visitorCodesNote(tool, visitorCodes) : `No current ${tool.name} coupon code is recorded.`} ${offers.length ? "Any sourced free plans or trials below are separate from a discount on a paid subscription." : "Check official pricing for current plans and available promotions."} A referral link alone does not establish a saving.`;
}

export function brandDiscountDescription(tool: DetailedTool, offers: SaaSDeal[]): string {
  const { guide, sourceNotesCurrent } = getBrandDiscountData(tool, offers);
  const editorialDescription = sourceNotesCurrent ? guide?.metaDescription : undefined;
  if (editorialDescription) return summarize(editorialDescription, 155);
  const codes = offers.filter(offer => offer.code).length;
  const status = codes ? `${codes} sourced ${codes === 1 ? "code" : "codes"}, offer terms` : "Coupon availability, free options";
  return summarize(`${tool.name} discounts: ${status}, billing choices and how to claim. Compare sources and eligibility before you pay.`, 155);
}

export function getBrandDiscountFaqs(tool: DetailedTool, offers: SaaSDeal[], visitorCodes = 0) {
  const codes = offers.filter(offer => offer.code);
  const { guide, savingsOptions, sourceNotesCurrent } = getBrandDiscountData(tool, offers);
  // The savings table lists the terms, so repeat them only when no question of the guide's own gives a figure.
  const figures = savingsOptions.flatMap(option => option.saving.match(/\d[\d,.]*\d%?|\d%?/g) || []);
  const ownAnswers = sourceNotesCurrent ? (guide?.faqs || []).map(faq => faq.answer).join(" ") : "";
  const savingsAnswered = figures.some(figure => ownAnswers.includes(figure));
  return [
    { question: `Is there a ${tool.name} discount code available?`, answer: !codes.length && getAffiliateProgram(tool.slug)?.code
      ? `Yes. SaaSFolio's ${tool.name} partner code is ${getAffiliateProgram(tool.slug)!.code}${getAffiliateProgram(tool.slug)?.codeSaving ? ` (${getAffiliateProgram(tool.slug)!.codeSaving!.toLowerCase()})` : ""}, supplied through ${tool.name}'s affiliate program. Enter it at ${tool.name} checkout; the provider confirms the discount before payment. It has not been checkout tested by SaaSFolio.`
      : codes.length
      ? `${codes.length} sourced ${codes.length === 1 ? "code is" : "codes are"} recorded above: ${codeList(codes)}. ${codeTestingSummary(codes)}`
      : `${visitorCodes ? visitorCodesNote(tool, visitorCodes) : `No current ${tool.name} coupon code is recorded in our catalog.`} ${offers.length ? "The offers above are separately labeled, including any free plans or trials." : "Check the official provider for current pricing and promotions."} A referral link alone does not guarantee a discount.` },
    ...(savingsOptions.length && !savingsAnswered ? [{
      question: `What ${tool.name} savings options does the provider publish?`,
      answer: `The reviewed provider sources describe these options: ${savingsOptions.map(option => `${option.saving}. ${option.terms}`).join(" ")} Each option has its own billing, code or eligibility requirements. Follow the linked provider terms and any application or redemption process.`,
    }] : []),
    ...((sourceNotesCurrent ? guide?.faqs : undefined) || [
      { question: `How do I apply a ${tool.name} coupon?`, answer: "Open the offer details and review the eligible products, billing period, and customer restrictions. Follow the provider link, enter the recorded code if required, and confirm the final price and renewal cost before payment." },
      { question: `Can I combine ${tool.name} offers?`, answer: "Do not assume offers can be combined. Check the provider's rules for sale prices, coupon stacking, regional restrictions, and new-customer eligibility." },
    ]),
  ];
}
