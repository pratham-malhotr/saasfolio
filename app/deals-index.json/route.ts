import { listDeal } from "@/lib/deal-filter";
import { getPublishedOffers } from "@/lib/published-catalog";
import { getPublishedSavingsOffers } from "@/lib/savings-collections";

// The offer list loads this after the page is ready, instead of /deals and every
// category page carrying all offers twice (markup and data) in their HTML.
export const revalidate = 3600;

export function GET() {
  return Response.json({ deals: getPublishedSavingsOffers(getPublishedOffers()).map(listDeal) }, { headers: { "X-Robots-Tag": "noindex" } });
}
