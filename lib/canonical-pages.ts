import { BRAND_DISCOUNT_GUIDES } from "@/lib/data/brand-discount-guides";
import { editorialGuideIssues } from "@/lib/editorial-quality.mjs";

// One canonical page per brand. When a brand has a published editorial discount
// guide, that guide is the brand's page: its product profile (/tools/x) and its
// individual offer pages (/deals/x) repeated the guide's content and competed
// with it in search, so they permanently redirect here instead.
// Kept free of catalog imports so published-catalog and catalog-links can share it.
export function brandGuideHref(toolSlug: string): string | undefined {
  const guide = BRAND_DISCOUNT_GUIDES[toolSlug];
  return guide && editorialGuideIssues(guide).length === 0 ? `/discounts/${toolSlug}` : undefined;
}

export function offerAnchorId(offerSlug: string): string {
  return `offer-${offerSlug}`;
}

/** Where an offer lives: its section on the brand guide, or its own page when the brand has none. */
export function offerHref(offer: { slug: string; toolSlug: string }): string {
  const guide = brandGuideHref(offer.toolSlug);
  return guide ? `${guide}#${offerAnchorId(offer.slug)}` : `/deals/${offer.slug}`;
}
