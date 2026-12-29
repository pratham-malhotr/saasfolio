import { isPartnerBrand } from "@/lib/data/affiliate-links";
import type { SaaSDeal } from "@/lib/types";

// Shared by the server (first offers in the HTML) and the browser (all offers).
export const DEALS_PER_PAGE = 36;
export type DealSort = "trending" | "newest" | "discount" | "expiring";
export interface DealFilters { query: string; category: string; type: string; minDiscount: number; maxPrice: number; sortBy: DealSort }
export interface DealSummary { total: number; matching: number; categories: Record<string, number>; types: Record<string, number> }

export function filterDeals(deals: SaaSDeal[], { query, category, type, minDiscount, maxPrice, sortBy }: DealFilters): SaaSDeal[] {
  return deals
    .filter((deal) => {
      // Search filter
      if (query) {
        const q = query.toLowerCase().trim();
        const tokens = q.split(/\s+/).filter(Boolean);
        const intentWords = ["reveal", "coupon", "code", "voucher", "promo", "discount", "deal"];
        const hasIntent = tokens.some((t) => intentWords.includes(t));
        const coreTokens = tokens.filter((t) => !intentWords.includes(t));

        const searchTarget = `${deal.toolName} ${deal.toolSlug} ${deal.title} ${deal.description} ${deal.code || ""} ${deal.category}`.toLowerCase();

        if (coreTokens.length > 0) {
          const matchesCore = coreTokens.every((t) => searchTarget.includes(t));
          if (!matchesCore) return false;
        } else if (hasIntent) {
          if (deal.dealType !== "coupon" && !deal.code) return false;
        }
      }

      // Category filter
      if (category !== "all") {
        if (deal.categorySlug !== category && deal.category.toLowerCase() !== category.toLowerCase()) {
          return false;
        }
      }

      // Deal type filter
      if (type !== "all") {
        if (deal.dealType !== type) return false;
      }

      // Discount % filter
      if (deal.discountPercentage < minDiscount) return false;

      // Max price filter
      if (deal.dealPrice !== undefined && deal.dealPrice > maxPrice) return false;

      return true;
    })
    .sort((a, b) => {
      if (query) {
        const q = query.toLowerCase();
        if (q.includes("coupon") || q.includes("reveal") || q.includes("code")) {
          const aIsCoupon = a.dealType === "coupon" || Boolean(a.code);
          const bIsCoupon = b.dealType === "coupon" || Boolean(b.code);
          if (aIsCoupon && !bIsCoupon) return -1;
          if (!aIsCoupon && bIsCoupon) return 1;
        }
      }
      // "Recommended" features SaaSFolio partners first; each partner card is labelled.
      if (sortBy === "trending") return Number(isPartnerBrand(b.toolSlug)) - Number(isPartnerBrand(a.toolSlug)) || (b.revealsCount || 0) - (a.revealsCount || 0);
      if (sortBy === "discount") return b.discountPercentage - a.discountPercentage;
      if (sortBy === "expiring") {
        return (Date.parse(a.expiryDate) || Infinity) - (Date.parse(b.expiryDate) || Infinity) || 0;
      }
      return (Date.parse(b.checkedAt || "") || 0) - (Date.parse(a.checkedAt || "") || 0);
    });
}

// The fields the offer list and its code window use; evidence text stays on the brand's own page.
export function listDeal(deal: SaaSDeal): SaaSDeal {
  const omitted = { sourceKey: undefined };
  return { ...deal, ...omitted, evidence: undefined, updatedAt: undefined, destinationUrl: undefined };
}

export function summarizeDeals(deals: SaaSDeal[], matching: number): DealSummary {
  const count = (key: "categorySlug" | "dealType") => deals.reduce<Record<string, number>>((counts, deal) => ({ ...counts, [deal[key]]: (counts[deal[key]] || 0) + 1 }), {});
  return { total: deals.length, matching, categories: count("categorySlug"), types: count("dealType") };
}
