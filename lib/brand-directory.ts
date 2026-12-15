import { getPublishedTools } from "@/lib/published-catalog";
import { getAllDeals } from "@/lib/data/deals-data";
import { getIndexableDiscountBrands } from "@/lib/brand-discounts";
import { CATEGORIES } from "@/lib/catalog-categories";
import DIRECTORY_LISTINGS from "@/lib/data/directory-listings.json";

const letterOf = (name: string) => {
  const initial = name.normalize("NFKD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase();
  return /^[A-Z]$/.test(initial) ? initial : "#";
};

export function getBrandDirectory() {
  const offers = getAllDeals().filter(offer => offer.dealType !== "pricing");
  const guides = new Set(getIndexableDiscountBrands().map(tool => tool.slug));
  const profiles = getPublishedTools().map(tool => {
    const current = offers.filter(offer => offer.toolSlug === tool.slug);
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
  return [...profiles, ...listings].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}
export type BrandDirectoryEntry = ReturnType<typeof getBrandDirectory>[number] & { sponsored?: boolean; submitted?: boolean };
