import type { DetailedTool } from "@/lib/types";
import { buildDiscountGuides, buildPurchaseChecks } from "@/lib/data/discount-guide-builder";
import { MEETING_DISCOUNT_ENTRIES } from "@/lib/data/meeting-discount-guides";
import { PRODUCTIVITY_DISCOUNT_ENTRIES } from "@/lib/data/productivity-discount-guides";
import { RESEARCH_MARKETING_DISCOUNT_ENTRIES } from "@/lib/data/research-marketing-discount-guides";
import { DATABASE_WORK_DISCOUNT_ENTRIES } from "@/lib/data/database-work-discount-guides";
import { ENGINEERING_DISCOUNT_ENTRIES } from "@/lib/data/engineering-discount-guides";
import { WORKPLACE_DISCOUNT_ENTRIES } from "@/lib/data/workplace-discount-guides";
import { BUSINESS_PROGRAM_DISCOUNT_ENTRIES } from "@/lib/data/business-program-discount-guides";
import { WORDPRESS_BUSINESS_DISCOUNT_ENTRIES } from "@/lib/data/wordpress-business-discount-guides";
import { WORDPRESS_WORKFLOW_DISCOUNT_ENTRIES } from "@/lib/data/wordpress-workflow-discount-guides";
import { PERFORMANCE_WRITING_DISCOUNT_ENTRIES } from "@/lib/data/performance-writing-discount-guides";
import { RESEARCH_SOCIAL_DISCOUNT_ENTRIES } from "@/lib/data/research-social-discount-guides";
import { PARTNER_DISCOUNT_ENTRIES } from "@/lib/data/partner-discount-guides";
import { PROGRAM_DISCOUNT_ENTRIES } from "@/lib/data/program-discount-guides";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES } from "@/lib/data/verified-december-discount-guides";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_2 } from "@/lib/data/verified-december-discount-guides-2";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_3 } from "@/lib/data/verified-december-discount-guides-3";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_4 } from "@/lib/data/verified-december-discount-guides-4";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_5 } from "@/lib/data/verified-december-discount-guides-5";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_6 } from "@/lib/data/verified-december-discount-guides-6";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_7 } from "@/lib/data/verified-december-discount-guides-7";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_8 } from "@/lib/data/verified-december-discount-guides-8";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_9 } from "@/lib/data/verified-december-discount-guides-9";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_10 } from "@/lib/data/verified-december-discount-guides-10";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_11 } from "@/lib/data/verified-december-discount-guides-11";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_12 } from "@/lib/data/verified-december-discount-guides-12";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_13 } from "@/lib/data/verified-december-discount-guides-13";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_14 } from "@/lib/data/verified-december-discount-guides-14";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_15 } from "@/lib/data/verified-december-discount-guides-15";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_16 } from "@/lib/data/verified-december-discount-guides-16";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_17 } from "@/lib/data/verified-december-discount-guides-17";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_18 } from "@/lib/data/verified-december-discount-guides-18";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_19 } from "@/lib/data/verified-december-discount-guides-19";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_20 } from "@/lib/data/verified-december-discount-guides-20";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_21 } from "@/lib/data/verified-december-discount-guides-21";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_22 } from "@/lib/data/verified-december-discount-guides-22";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_23 } from "@/lib/data/verified-december-discount-guides-23";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_24 } from "@/lib/data/verified-december-discount-guides-24";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_25 } from "@/lib/data/verified-december-discount-guides-25";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_26 } from "@/lib/data/verified-december-discount-guides-26";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_27 } from "@/lib/data/verified-december-discount-guides-27";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_28 } from "@/lib/data/verified-december-discount-guides-28";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_29 } from "@/lib/data/verified-december-discount-guides-29";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_30 } from "@/lib/data/verified-december-discount-guides-30";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_31 } from "@/lib/data/verified-december-discount-guides-31";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_32 } from "@/lib/data/verified-december-discount-guides-32";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_33 } from "@/lib/data/verified-december-discount-guides-33";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_34 } from "@/lib/data/verified-december-discount-guides-34";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_35 } from "@/lib/data/verified-december-discount-guides-35";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_36 } from "@/lib/data/verified-december-discount-guides-36";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_37 } from "@/lib/data/verified-december-discount-guides-37";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_38 } from "@/lib/data/verified-december-discount-guides-38";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_39 } from "@/lib/data/verified-december-discount-guides-39";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_40 } from "@/lib/data/verified-december-discount-guides-40";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_41 } from "@/lib/data/verified-december-discount-guides-41";
import { VERIFIED_DECEMBER_DISCOUNT_ENTRIES_42 } from "@/lib/data/verified-december-discount-guides-42";

export const DISCOUNT_EXPANSION_ENTRIES = [
  ...MEETING_DISCOUNT_ENTRIES,
  ...PRODUCTIVITY_DISCOUNT_ENTRIES,
  ...RESEARCH_MARKETING_DISCOUNT_ENTRIES,
  ...DATABASE_WORK_DISCOUNT_ENTRIES,
  ...ENGINEERING_DISCOUNT_ENTRIES,
  ...WORKPLACE_DISCOUNT_ENTRIES,
  ...BUSINESS_PROGRAM_DISCOUNT_ENTRIES,
  ...WORDPRESS_BUSINESS_DISCOUNT_ENTRIES,
  ...WORDPRESS_WORKFLOW_DISCOUNT_ENTRIES,
  ...PERFORMANCE_WRITING_DISCOUNT_ENTRIES,
  ...RESEARCH_SOCIAL_DISCOUNT_ENTRIES,
  ...PARTNER_DISCOUNT_ENTRIES,
  ...PROGRAM_DISCOUNT_ENTRIES,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_2,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_3,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_4,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_5,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_6,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_7,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_8,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_9,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_10,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_11,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_12,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_13,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_14,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_15,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_16,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_17,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_18,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_19,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_20,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_21,
  ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_22, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_23, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_24, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_25, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_26, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_27, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_28, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_29, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_30, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_31, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_32, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_33, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_34, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_35, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_36, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_37, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_38, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_39, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_40, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_41, ...VERIFIED_DECEMBER_DISCOUNT_ENTRIES_42,
];

export const NEW_DISCOUNT_BRAND_SLUGS = DISCOUNT_EXPANSION_ENTRIES.filter(entry => entry.profile.isNew).map(entry => entry.slug);
export const NEW_DISCOUNT_GUIDES = buildDiscountGuides(DISCOUNT_EXPANSION_ENTRIES);
export const NEW_DISCOUNT_PURCHASE_CHECKS = buildPurchaseChecks(DISCOUNT_EXPANSION_ENTRIES);

// Editorial/generator source only. Browser-facing catalog code imports the
// compact file emitted by catalog:expand instead of these complete guides.
export type DiscountReviewedProfileCopy = Pick<DetailedTool,
  "name" | "website" | "pricingUrl" | "updatedAt" | "pricingModel" | "tagline" | "description" | "longDescription" | "keyFeatures">;

export const NEW_REVIEWED_BRAND_COPY: Record<string, DiscountReviewedProfileCopy> = Object.fromEntries(DISCOUNT_EXPANSION_ENTRIES.map(entry => [entry.slug, {
  name: entry.name, website: new URL(entry.url).origin, pricingUrl: entry.url,
  updatedAt: `${entry.reviewedAt}T00:00:00.000Z`, pricingModel: entry.profile.pricingModel,
  tagline: entry.profile.description, description: entry.profile.description,
  longDescription: entry.profile.longDescription || `${entry.profile.description}\n\nCompare ${entry.profile.features.join(", ").toLowerCase()} against the work you need to complete. Evaluate the relevant plan, people and usage before committing to a subscription.\n\nThe original discount guide explains provider-published savings, code availability, eligibility and redemption. Follow the official sources for the current invoice and renewal conditions.`,
  keyFeatures: entry.profile.features,
}]));
