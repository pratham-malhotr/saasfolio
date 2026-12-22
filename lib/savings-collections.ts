import { getAllDeals } from "@/lib/data/deals-data";
import { getToolBySlug } from "@/lib/data/tools-data";
import { hasPublishedToolProfile, getPublishedOffers } from "@/lib/published-catalog";
import { getBrandDiscountData, getIndexableDiscountBrands } from "@/lib/brand-discounts";
import { summarize } from "@/lib/seo";
import type { BrandSavingsOption } from "@/lib/data/brand-discount-guides";
import { publicHttpsUrl } from "@/lib/offer-links";
import { SAVINGS_COLLECTIONS, type SavingsCollectionSlug } from "@/lib/data/savings-collections";
import type { SaaSDeal } from "@/lib/types";

const REVIEW_WINDOW = 14 * 24 * 60 * 60 * 1000;

// Explicit membership prevents a generic free trial or annual plan from being
// relabelled as a student, startup or nonprofit benefit for the same vendor.
export const COLLECTION_OFFER_SLUGS: Record<Exclude<SavingsCollectionSlug, "coupon-codes">, readonly string[]> = {
  "startup-deals": ["notion-startup-program", "hubspot-startup-program", "digitalocean-hatch-startup-program", "fibery-startup-pro-access", "linear-partner-startup-business", "sentry-startup-credits", "rootly-startup-program", "intercom-early-stage-year-one"],
  "student-discounts": ["github-student-developer-pack", "adobe-creative-cloud-education-offer"],
  "nonprofit-discounts": ["asana-nonprofit-program", "airtable-nonprofit-team", "monday-nonprofit-additional-seats", "jira-community-cloud", "confluence-community-cloud", "trello-nonprofit-program", "smartsuite-organization-program", "baserow-organization-program", "dropbox-organization-program", "nifty-nonprofit-education", "microsoft-365-nonprofit-program", "wpforms-nonprofit-application", "gravity-forms-nonprofit-license"],
};

export function getPublishedSavingsOffers(deals: SaaSDeal[] = getAllDeals(), now = Date.now()) {
  return deals.filter(deal => {
    const checkedAt = Date.parse(deal.checkedAt || "");
    const expiry = deal.expiryDate ? Date.parse(deal.expiryDate) : undefined;
    return deal.dealType !== "pricing" && ["vendor", "coupon-site"].includes(deal.sourceKind || "") && publicHttpsUrl(deal.sourceUrl) &&
      publicHttpsUrl(deal.destinationUrl || deal.affiliateUrl) &&
      Number.isFinite(checkedAt) && checkedAt <= now && now - checkedAt <= REVIEW_WINDOW &&
      (expiry === undefined || Number.isFinite(expiry) && expiry > now);
  });
}

export function getCollectionOffers(slug: SavingsCollectionSlug, deals: SaaSDeal[] = getPublishedOffers(), now = Date.now()) {
  const current = getPublishedSavingsOffers(deals, now);
  if (slug === "coupon-codes") return current.filter(deal => Boolean(deal.code?.trim()));
  const included = new Set(COLLECTION_OFFER_SLUGS[slug]);
  return current.filter(deal => included.has(deal.slug));
}

// Which reviewed guide savings belong in each program collection. Only a saving
// whose own type or wording names the audience qualifies, so an annual-billing
// discount is never relabelled as a student, startup or nonprofit benefit.
const GUIDE_PROGRAM_MATCH: Record<Exclude<SavingsCollectionSlug, "coupon-codes">, (option: BrandSavingsOption) => boolean> = {
  "startup-deals": option => option.type === "Organization offer" && /\b(start-?ups?|founders?|early[- ]stage|accelerators?|y combinator|venture)\b/i.test(`${option.saving} ${option.terms}`),
  "student-discounts": option => option.type === "Education offer" || (option.type === "Organization offer" && /\b(students?|educators?|teachers?|universit(?:y|ies)|schools?)\b/i.test(option.saving)),
  "nonprofit-discounts": option => option.type === "Nonprofit discount" || (option.type === "Organization offer" && /\b(non-?profits?|charit(?:y|ies)|ngos?)\b/i.test(option.saving)),
};
const GUIDE_PROGRAM_AUDIENCE: Record<Exclude<SavingsCollectionSlug, "coupon-codes">, (brand: string) => string> = {
  "startup-deals": brand => `Startups that meet ${brand}'s published funding, age and account limits`,
  "student-discounts": brand => `Students and educators who can pass ${brand}'s verification`,
  "nonprofit-discounts": brand => `Registered nonprofits that meet ${brand}'s eligibility rules`,
};

// Curated program routes first, then every brand guide whose current reviewed
// savings include a matching program. Guide savings whose review has lapsed are
// already withheld by getBrandDiscountData, so stale figures never appear here.
export function getCollectionPrograms(slug: SavingsCollectionSlug) {
  const guideBrands = getIndexableDiscountBrands();
  const guideSlugs = new Set(guideBrands.map(tool => tool.slug));
  const curated = (SAVINGS_COLLECTIONS.find(collection => collection.slug === slug)?.programs || []).flatMap(program => {
    const tool = getToolBySlug(program.brandSlug);
    if (!tool || tool.providerStatus === "unavailable") return [];
    const hasGuide = guideSlugs.has(tool.slug), hasProfile = hasPublishedToolProfile(tool.slug);
    return [{ ...program, brandName: tool.name, path: hasGuide ? `/discounts/${tool.slug}` : hasProfile ? `/tools/${tool.slug}` : program.sourceUrl, hasGuide, hasProfile }];
  });
  if (slug === "coupon-codes") return curated;
  const listed = new Set(curated.map(program => program.brandSlug));
  const deals = getAllDeals();
  const fromGuides = guideBrands.flatMap(tool => {
    if (listed.has(tool.slug) || tool.providerStatus === "unavailable") return [];
    const option = getBrandDiscountData(tool, deals).savingsOptions.find(GUIDE_PROGRAM_MATCH[slug]);
    if (!option) return [];
    return [{
      brandSlug: tool.slug, brandName: tool.name, name: `${tool.name}: ${option.saving}`, sourceUrl: option.sourceUrl,
      audience: GUIDE_PROGRAM_AUDIENCE[slug](tool.name), check: summarize(option.terms, 240),
      path: `/discounts/${tool.slug}`, hasGuide: true, hasProfile: hasPublishedToolProfile(tool.slug),
    }];
  });
  return [...curated, ...fromGuides];
}

// Program lists are derived from the whole guide catalog; build each once per process.
const programCache = new Map<SavingsCollectionSlug, ReturnType<typeof getCollectionPrograms>>();
function cachedCollectionPrograms(slug: SavingsCollectionSlug) {
  if (!programCache.has(slug)) programCache.set(slug, getCollectionPrograms(slug));
  return programCache.get(slug)!;
}

export function getBrandCollectionLinks(brandSlug: string) {
  return SAVINGS_COLLECTIONS.filter(collection => cachedCollectionPrograms(collection.slug).some(program => program.brandSlug === brandSlug))
    .map(collection => ({ label: collection.navLabel, href: `/${collection.slug}` }));
}
