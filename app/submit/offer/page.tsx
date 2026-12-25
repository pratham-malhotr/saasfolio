import { pageMetadata } from "@/lib/seo";
import { SubmitWizardClient } from "@/components/submit/SubmitWizardClient";
import type { BrandOption } from "@/components/submit/BrandPicker";
import { getAllTools, getToolBySlug } from "@/lib/data/tools-data";
import { DISCOUNT_BRAND_ALIASES } from "@/lib/data/brand-discount-aliases.mjs";
import { codeBrand, isCodePartner } from "@/lib/server/code-submission";

// The canonical stays /submit/offer for every ?brand= link.
export const metadata = pageMetadata({ title: "Submit a software offer or coupon", description: "Share a software discount code for an automatic source check, or suggest a sourced offer.", path: "/submit/offer", noIndex: true });

// Every brand the API accepts, names only: the full search index is far larger
// than this picker needs.
const brands: BrandOption[] = getAllTools().filter(tool => codeBrand(tool.slug)).map(tool => {
  const aliases = Object.entries(DISCOUNT_BRAND_ALIASES).filter(([, slug]) => slug === tool.slug).map(([alias]) => alias);
  return { slug: tool.slug, name: tool.name, ...(aliases.length ? { aliases } : {}) };
}).sort((a, b) => a.name.localeCompare(b.name));

export default async function OfferSubmissionPage({ searchParams }: { searchParams: Promise<{ brand?: string | string[] }> }) {
  const { brand } = await searchParams;
  const slug = typeof brand === "string" && brand.length <= 120 ? getToolBySlug(brand)?.slug : undefined;
  const initialBrand = brands.find(option => option.slug === slug);
  const partnerSlugs = brands.filter(option => isCodePartner(option.slug)).map(option => option.slug);
  return <SubmitWizardClient key={initialBrand?.slug || ""} brands={brands} partnerSlugs={partnerSlugs} initialBrand={initialBrand} />;
}
