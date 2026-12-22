import { CATEGORIES } from "@/lib/catalog-categories";

// Shared by the server page, the /brand-directory.json route and the client
// directory. It must stay free of catalog data imports so the client bundle
// carries no brand records.

export type DirectoryFilterable = { name: string; slug: string; category: string; categorySlug: string; description: string; letter: string; codeCount: number; hasFreeOption: boolean; hasGuide: boolean };
export type DirectoryFilters = { query: string; category: string; letter: string; kind: string };
/** An official-website listing as /brand-directory.json sends it: slug, name, website, category slug, description. */
export type ListingRow = [string, string, string, string, string];

// Official-website listings render in batches so the page stays light while the full list remains searchable.
export const LISTING_BATCH = 120;

// One collator for ~4,000 names: String#localeCompare with options builds one per comparison.
export const byBrandName = new Intl.Collator("en", { sensitivity: "base" });

export const letterOf = (name: string) => {
  const initial = name.normalize("NFKD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase();
  return /^[A-Z]$/.test(initial) ? initial : "#";
};

export function matchesBrand(brand: DirectoryFilterable, { query, category, letter, kind }: DirectoryFilters) {
  const term = query.toLowerCase().trim();
  return (category === "all" || brand.categorySlug === category) &&
    (letter === "all" || brand.letter === letter) &&
    (!term || `${brand.name} ${brand.slug} ${brand.category} ${brand.description}`.toLowerCase().includes(term)) &&
    (kind === "all" || kind === "codes" && brand.codeCount > 0 || kind === "free" && brand.hasFreeOption || kind === "guides" && brand.hasGuide);
}

export function listingFromRow([slug, name, website, categorySlug, description]: ListingRow) {
  const category = CATEGORIES.find(item => item.slug === categorySlug)?.name ?? "";
  return { slug, name, website, category, categorySlug, description, pricingModel: "", letter: letterOf(name), codeCount: 0, hasFreeOption: false, hasOffer: false, hasGuide: false, listed: true };
}
