import { getPublishedTools } from "@/lib/published-catalog";
import { getAllDeals } from "@/lib/data/deals-data";
import { getIndexableDiscountBrands } from "@/lib/brand-discounts";
import { CATEGORIES } from "@/lib/catalog-categories";
import DIRECTORY_LISTINGS from "@/lib/data/directory-listings.json";
import { LISTING_BATCH, byBrandName, letterOf, matchesBrand, type DirectoryFilters, type ListingRow } from "@/lib/brand-directory-filter";

// The directory only changes with a deploy or when a guide's 30-day review
// window passes, so build it at most once per hour (the pages' revalidate
// period) instead of on every /brands request. Callers get their own array.
let directoryCache: { hour: number; brands: ReturnType<typeof buildBrandDirectory> } | undefined;
export function getBrandDirectory() {
  const hour = Math.floor(Date.now() / 3_600_000);
  if (directoryCache?.hour !== hour) directoryCache = { hour, brands: buildBrandDirectory() };
  return [...directoryCache.brands];
}

function buildBrandDirectory() {
  const offersByTool = new Map<string, ReturnType<typeof getAllDeals>>();
  for (const offer of getAllDeals()) if (offer.dealType !== "pricing") offersByTool.set(offer.toolSlug, [...(offersByTool.get(offer.toolSlug) || []), offer]);
  const guides = new Set(getIndexableDiscountBrands().map(tool => tool.slug));
  const profiles = getPublishedTools().map(tool => {
    const current = offersByTool.get(tool.slug) || [];
    return { slug: tool.slug, name: tool.name, website: tool.website, category: tool.category, categorySlug: tool.categorySlug, description: tool.description, pricingModel: tool.pricingModel as string, letter: letterOf(tool.name), codeCount: current.filter(offer => offer.code).length, hasFreeOption: current.some(offer => offer.dealType === "free_plan" || offer.dealType === "free_trial"), hasOffer: current.length > 0, hasGuide: guides.has(tool.slug), listed: false };
  });
  // Brands without a SaaSFolio profile page. The card links to the official
  // website and shows the brand's own description, as checked by
  // scripts/verify-directory-listings.mjs; no page is generated for them.
  const taken = new Set(profiles.map(brand => brand.slug));
  const listings = DIRECTORY_LISTINGS.listings.flatMap(listing => {
    const category = CATEGORIES.find(item => item.slug === listing.categorySlug);
    if (!category || taken.has(listing.slug)) return [];
    return [{ slug: listing.slug, name: listing.name, website: listing.website, category: category.name, categorySlug: category.slug, description: listing.description, pricingModel: "", letter: letterOf(listing.name), codeCount: 0, hasFreeOption: false, hasOffer: false, hasGuide: false, listed: true }];
  });
  return [...profiles, ...listings].sort((a, b) => byBrandName.compare(a.name, b.name));
}
export type BrandDirectoryEntry = ReturnType<typeof getBrandDirectory>[number] & { sponsored?: boolean; submitted?: boolean; addedAt?: string };

// The page HTML carries every brand with a SaaSFolio page and the first batch of
// official-website listings matching the URL's filters; the client loads the
// rest from /brand-directory.json when a visitor searches, filters or asks for more.

export function initialDirectory(brands: BrandDirectoryEntry[], filters: DirectoryFilters) {
  let listed = 0;
  return brands.filter(brand => !brand.listed || brand.sponsored || matchesBrand(brand, filters) && listed++ < LISTING_BATCH);
}

export function directoryListingRows(): ListingRow[] {
  return getBrandDirectory().filter(brand => brand.listed).map(brand => [brand.slug, brand.name, brand.website, brand.categorySlug, brand.description]);
}
