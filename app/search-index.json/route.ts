import { getDiscountSearchEntries } from "@/lib/brand-discounts";
import { getPublicSearchCatalog } from "@/lib/published-catalog";
import type { SearchIndex } from "@/lib/search-catalog-types";

// The header search loads this the first time a visitor opens it, instead of
// every page carrying the whole directory (~285 KB) in its HTML.
export const revalidate = 3600;

export function GET() {
  const index: SearchIndex = { discountBrands: getDiscountSearchEntries(), catalog: getPublicSearchCatalog() };
  return Response.json(index, { headers: { "X-Robots-Tag": "noindex" } });
}
