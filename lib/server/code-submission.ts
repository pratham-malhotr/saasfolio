import "server-only";
import type { User } from "@supabase/supabase-js";
import type { CodeReviewStatus } from "@/lib/community-codes";
import { getAffiliateProgram, isPartnerBrand } from "@/lib/data/affiliate-links";
import { getDealsByTool } from "@/lib/data/deals-data";
import { getToolBySlug } from "@/lib/data/tools-data";
import { normalizePublicHttpsUrl } from "@/lib/public-url.mjs";
import { classifySource, definiteFailure, hasDisallowedText, pastDate, validCodeFormat, validDate } from "@/lib/server/code-review.mjs";
import { getHostingAffiliateUrl } from "@/lib/server/hosting-affiliates";
import { email, HttpError, text, website } from "@/lib/server/http";
import { publicUser } from "@/lib/server/supabase";

export const CODE_TYPES = ["coupon", "referral", "discount"] as const;

/** Private review record kept in inquiries.payload.review. */
export interface StoredReview extends CodeReviewStatus {
  attempts: number;
  misses: number;
  evidence?: string;
  evidenceHost?: string;
  /** Private: the page that confirmed the code, re-read first on daily checks. */
  evidenceUrl?: string;
  discountPercentage?: number;
  expirationDate?: string;
  terms?: string;
  approvedAt?: string;
  lastCheckedAt?: string;
  decidedAt?: string;
  lastOutcome?: string;
  /** A page once described the code as finished, so it is never listed unconfirmed. */
  expiredSeen?: boolean;
}

/** The brand as recorded in the catalog. Submitted names and websites are never used. */
export function codeBrand(slug: string) {
  const tool = getToolBySlug(slug);
  const site = normalizePublicHttpsUrl(tool?.website);
  if (!tool || tool.providerStatus === "unavailable" || !site) return undefined;
  return { slug: tool.slug, name: tool.name, website: site, pricingUrl: normalizePublicHttpsUrl(tool.pricingUrl) };
}

/** Brands SaaSFolio partners with. Their codes are listed even when no page confirms them, always behind SaaSFolio's link. */
export function isCodePartner(slug: string) {
  return isPartnerBrand(slug) || Boolean(getHostingAffiliateUrl(slug, undefined, true));
}

/** Codes SaaSFolio already lists for a brand, including its own partner code. */
export function listedCodes(slug: string): string[] {
  return [getAffiliateProgram(slug)?.code, ...getDealsByTool(slug).map(deal => deal.code)].filter((code): code is string => Boolean(code));
}

export function readCodeSubmission(data: Record<string, unknown>, user: User | null, now = Date.now()) {
  const slug = text(data, "toolSlug", 1, 120);
  const brand = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? codeBrand(slug) : undefined;
  if (!brand) throw new HttpError(400, "Choose a brand from the SaaSFolio directory.");
  const address = user?.email?.toLowerCase() || email(data, "founderEmail");

  const code = typeof data.code === "string" ? data.code.trim() : "";
  if (!validCodeFormat(code)) throw new HttpError(400, "Enter the code exactly as published: 3 to 40 letters, numbers, hyphens or underscores.");
  const codeType = CODE_TYPES.find(type => type === (data.codeType ?? "coupon"));
  if (!codeType) throw new HttpError(400, "Choose a valid code type.");
  const discountPercentage = Number(data.discountPercentage ?? 0);
  if (!Number.isFinite(discountPercentage) || discountPercentage < 0 || discountPercentage > 100) throw new HttpError(400, "Enter a discount between 0 and 100.");

  const discountDescription = text(data, "discountDescription", 0, 300);
  const terms = text(data, "terms", 0, 1000);
  // "Cal.com" and "Snov.io" are names here, not links.
  const words = `${discountDescription}\n${terms}`.split(brand.name).join(" ");
  if (hasDisallowedText(words)) throw new HttpError(400, "Remove links, email addresses and markup from the description and terms. Use the source page field for a link.");

  const expirationDate = text(data, "expirationDate", 0, 10);
  if (expirationDate && (!validDate(expirationDate) || pastDate(expirationDate, now))) throw new HttpError(400, "Choose a future expiry date or leave it blank.");

  // Older forms sent the source page as verificationProof.
  const sourceKey = data.sourceUrl ? "sourceUrl" : "verificationProof";
  let sourceUrl = "";
  if (data[sourceKey]) {
    const source = new URL(website(data, sourceKey));
    // Drop referral tags and anything a page could echo back.
    source.search = ""; source.hash = "";
    sourceUrl = source.href;
  }
  if (data.consent !== true) throw new HttpError(400, "Confirm that you agree to the submission terms.");

  const failure = definiteFailure({ code, brand: brand.name, listedCodes: listedCodes(brand.slug), expirationDate, text: words, now });
  const at = new Date(now).toISOString();
  const usableSource = sourceUrl && classifySource(sourceUrl, { ...brand, code });
  const review: StoredReview = failure
    ? { decision: "declined", reason: failure, attempts: 0, misses: 0, decidedAt: at }
    : { decision: "checking", attempts: 0, misses: 0, nextCheckAt: at, reason: sourceUrl && !usableSource
      ? `The page you gave cannot be used as proof, so we are checking ${brand.name}'s own pages for this code.`
      : `We are checking published pages for this ${brand.name} code.` };

  return {
    address, brand, review,
    payload: {
      submissionType: "code", toolSlug: brand.slug, toolName: brand.name, websiteUrl: brand.website,
      code, codeType, discountPercentage, discountDescription, terms, expirationDate, sourceUrl,
      consent: true, checkoutTested: false, submittedBy: user ? publicUser(user) : null, submittedAt: at, review,
    } as Record<string, unknown>,
  };
}

export function publicReview(review: StoredReview): CodeReviewStatus {
  return { decision: review.decision, reason: review.reason, ...(review.decision === "checking" && review.nextCheckAt ? { nextCheckAt: review.nextCheckAt } : {}) };
}
