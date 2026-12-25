import type { SaaSDeal } from "@/lib/types";
import { normalizePublicHttpsUrl } from "@/lib/public-url.mjs";

export function publicHttpsUrl(value?: string): string | undefined {
  return normalizePublicHttpsUrl(value);
}

// Offer destinations take precedence over generic affiliate homepages. A coupon
// must not lose its plan, campaign, eligibility page, or query parameters.
export function getOfferDestination(deal: Pick<SaaSDeal, "destinationUrl" | "affiliateUrl" | "toolSlug">): string {
  return publicHttpsUrl(deal.destinationUrl) || publicHttpsUrl(deal.affiliateUrl) || `/go/${deal.toolSlug}`;
}

export function getOfferHref(deal: Pick<SaaSDeal, "slug">): string {
  return `/go/${encodeURIComponent(deal.slug)}`;
}

export function offerActionLabel(deal: Pick<SaaSDeal, "dealType" | "code">): string {
  if (deal.dealType === "pricing") return "View pricing";
  if (deal.dealType === "free_plan") return "View free plan";
  if (deal.dealType === "free_trial") return "View free trial";
  return deal.code ? "Use code at provider" : "View offer";
}

export function offerLabel(deal: Pick<SaaSDeal, "discountPercentage" | "discountKind" | "dealType" | "code">): string {
  if (deal.discountPercentage > 0) return `${deal.discountKind === "up-to" ? "UP TO " : ""}${deal.discountPercentage}% OFF`;
  if (deal.code) return "PROMO CODE";
  if (deal.dealType === "free_plan") return "FREE PLAN";
  if (deal.dealType === "free_trial") return "FREE TRIAL";
  if (deal.dealType === "pricing") return "VIEW PRICING";
  return "VIEW OFFER";
}

const CART_TEST_DAYS = 60;
/** The recorded cart test while it is recent enough to mention. */
export function currentCartTest(deal: Pick<SaaSDeal, "cartTest">, now = Date.now()) {
  const age = deal.cartTest ? now - Date.parse(`${deal.cartTest.date}T00:00:00Z`) : NaN;
  return age >= 0 && age <= CART_TEST_DAYS * 86_400_000 ? deal.cartTest : undefined;
}

export function cartTestNote(deal: Pick<SaaSDeal, "cartTest">): string | undefined {
  const test = currentCartTest(deal);
  return test && `Tested in a guest cart on ${test.date}: ${test.plan} went from ${test.before} to ${test.after}. ${test.note ? `${test.note} ` : ""}We did not complete a purchase.`;
}

/** One honest sentence about testing for a group of codes. */
export function codeTestingSummary(deals: Pick<SaaSDeal, "cartTest">[]): string {
  const tested = deals.filter(deal => currentCartTest(deal)).length;
  if (!tested) return "Acceptance has not been tested at checkout.";
  if (tested === deals.length) return `${tested === 1 ? "It was" : "They were"} accepted in our guest-cart test; the purchase itself was not tested at checkout.`;
  return `${tested} of them ${tested === 1 ? "was" : "were"} accepted in our guest-cart test; the others have not been tested at checkout.`;
}

export function offerStatus(deal: Pick<SaaSDeal, "checkedAt" | "sourceKind" | "dealType" | "cartTest">): string {
  if (!deal.checkedAt || deal.dealType === "pricing") return "Check current vendor terms";
  if (currentCartTest(deal)) return `${deal.sourceKind === "coupon-site" ? "Reported by coupon source" : "Vendor source checked"}; accepted in our cart test`;
  if (deal.sourceKind === "coupon-site") return "Reported by coupon source; not checkout tested";
  return deal.sourceKind === "vendor" ? "Vendor source checked; not checkout tested" : "Recorded source check; not checkout tested";
}
