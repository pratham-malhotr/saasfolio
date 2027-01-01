import Link from "next/link";
import { OfferIcon } from "@/components/deals/OfferIcon";
import { BrandAvatar } from "@/components/brand/BrandAvatar";
import { summarize } from "@/lib/seo";
import { brandSavingsSummary, currentGuide } from "@/lib/brand-discounts";
import type { DetailedTool, SaaSDeal } from "@/lib/types";

export function BrandDiscountCard({ tool, deals }: { tool: DetailedTool; deals: SaaSDeal[] }) {
  return (
    <Link href={`/discounts/${tool.slug}`} prefetch={false} className="discount-card motion-card">
      <div className="discount-card-top">
        <BrandAvatar name={tool.name} slug={tool.slug} letters={tool.logoLetter} category={tool.categorySlug} />
        <span>{tool.category}</span>
        <OfferIcon name="arrow-up-right" size={17} />
      </div>
      <h3>{tool.name} discounts</h3>
      <p>{brandSavingsSummary(tool, deals)}</p>
      <p>{summarize(currentGuide(tool.slug)?.intro || `Compare sourced ${tool.name} offers, eligible plans, code requirements and renewal terms.`, 150)}</p>
    </Link>
  );
}
