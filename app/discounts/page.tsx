import Link from "next/link";
import { ArrowUpRight, Tag } from "lucide-react";
import "./discounts.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { BrandDiscountCard } from "@/components/seo/BrandDiscountCard";
import { brandHeadlineSaving, getIndexableDiscountBrands } from "@/lib/brand-discounts";
import { isPartnerBrand } from "@/lib/data/affiliate-links";
import { BrandAvatar } from "@/components/brand/BrandAvatar";
import { getAllDeals } from "@/lib/data/deals-data";
import { collectionSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";
import { SavingsCollectionLinks } from "@/components/seo/SavingsCollectionLinks";

const title = "Software Discounts by Brand: SaaS Savings Guides";
const description = "Find SaaS discounts by brand. Compare sourced coupon availability, annual savings and education or nonprofit offers, with eligibility and renewal checks.";
export const metadata = pageMetadata({ title, description, path: "/discounts" });
export const revalidate = 3600;
const CARDS_PER_CATEGORY = 9;

export default function BrandDiscountsPage() {
  const brands = getIndexableDiscountBrands();
  const deals = getAllDeals();
  const partners = brands.filter(tool => isPartnerBrand(tool.slug));
  // Cards for the brands with a partner offer, a code or a saving; the A–Z list above links to every guide.
  const rank = new Map(brands.map(tool => [tool.slug, (isPartnerBrand(tool.slug) ? 4 : 0) + (deals.some(deal => deal.toolSlug === tool.slug && deal.cartTest) ? 2 : 0) + (brandHeadlineSaving(tool, deals) ? 1 : 0)]));
  const strongestFirst = (list: typeof brands) => [...list].sort((a, b) => rank.get(b.slug)! - rank.get(a.slug)! || a.name.localeCompare(b.name));
  const categories = [...new Set(brands.map(tool => tool.categorySlug))].map(slug => ({
    slug,
    name: brands.find(tool => tool.categorySlug === slug)!.category,
    brands: brands.filter(tool => tool.categorySlug === slug),
  })).map(category => ({ ...category, featured: strongestFirst(category.brands).slice(0, CARDS_PER_CATEGORY) }));
  return <div className="market-page discount-directory">
    <JsonLd data={collectionSchema(title, description, "/discounts", brands.map(tool => ({ name: `${tool.name} discounts`, path: `/discounts/${tool.slug}` })))} />
    <header className="market-intro">
      <div className="market-shell market-intro-inner">
        <div>
          <p className="market-eyebrow"><Tag size={15} aria-hidden="true" /> Brand savings guides</p>
          <h1>Software discounts by brand</h1>
          <p>Explore {brands.length} guides to software discounts. Compare coupon availability, program eligibility, and renewal costs before subscribing.</p>
        </div>
        <Link href="/brands" className="market-button market-button-secondary">Search brands A–Z <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </header>
    <div className="market-shell discount-workspace">
      {partners.length > 0 && <section aria-labelledby="partner-discounts-heading" className="discount-partners">
        <div className="discount-partners-head">
          <h2 id="partner-discounts-heading">Featured partner discounts</h2>
          <p>SaaSFolio partners. We may earn a commission when you subscribe through these links; offer terms are reported the same way as every other brand. <Link href="/affiliate-disclosure" className="underline underline-offset-4">Disclosure</Link></p>
        </div>
        <ul className="discount-partner-grid">{partners.map(tool => (
          <li key={tool.slug}><Link prefetch={false} href={`/discounts/${tool.slug}`} className="discount-partner-card">
            <BrandAvatar name={tool.name} slug={tool.slug} letters={tool.logoLetter} category={tool.categorySlug} />
            <span><strong>{tool.name} discount</strong><small>{brandHeadlineSaving(tool, deals) || "Partner link and current offers"}</small></span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link></li>
        ))}</ul>
      </section>}
      <nav aria-label="Discount categories" className="discount-category-nav">
        {categories.map(category => <a key={category.slug} href={`#${category.slug}`}>{category.name}</a>)}
      </nav>
      <nav aria-label="Find a brand discount" className="discount-index">
        <h2>Find your brand, A–Z</h2>
        <ul tabIndex={0} aria-label="Browse brand guides">{brands.map(tool => (
          <li key={tool.slug}><Link prefetch={false} href={`/discounts/${tool.slug}`}>{tool.name} discounts</Link></li>
        ))}</ul>
      </nav>
      {categories.map(category => <section key={category.slug} id={category.slug} className="discount-group">
        <h2>{category.name} discounts</h2>
        <div className="discount-grid">{category.featured.map(tool => <BrandDiscountCard key={tool.slug} tool={tool} deals={deals} />)}</div>
        {category.brands.length > category.featured.length && <Link prefetch={false} href={`/deals/category/${category.slug}`} className="discount-more">All {category.brands.length} {category.name} brands</Link>}
      </section>)}
      <SavingsCollectionLinks heading="Coupon codes and eligibility programs" />
    <section className="space-y-5 border-t border-white/10 pt-8 max-w-3xl">
      <h2 className="font-display text-2xl font-bold text-white">How to find a SaaS discount that fits your business</h2>
      <ol className="list-decimal space-y-4 pl-5 text-zinc-400 leading-relaxed">
        <li><strong className="text-zinc-200">Choose the brand and plan.</strong> Match your subscriber count, team seats or usage to the plan you need. Compare the same features and billing period across offers.</li>
        <li><strong className="text-zinc-200">Compare the kind of saving.</strong> A coupon can reduce an eligible checkout price. Annual billing changes your payment commitment. A free trial gives temporary access, and a free plan has its own limits.</li>
        <li><strong className="text-zinc-200">Check the full cost.</strong> Read the source, offer duration, customer eligibility and renewal price. Follow the guide’s redemption steps and confirm the provider’s payable total.</li>
      </ol>
      <p className="text-sm text-zinc-400">Our <Link href="/about" className="text-[#C6FF3D] underline">offer sourcing standards</Link> explain check dates and how expired listings are handled. Some provider links may earn us a commission; read the <Link href="/affiliate-disclosure" className="text-[#C6FF3D] underline">affiliate disclosure</Link>.</p>
    </section>
    <section className="space-y-4 max-w-3xl">
      <h2 className="font-display text-2xl font-bold text-white">SaaS discount questions</h2>
      {[
        { question: "Can I save on SaaS without a promo code?", answer: "Some providers offer annual billing savings, team pricing or eligible bundles without a coupon. Compare these with the plan and commitment you need. The brand guide lists sourced options and links to the provider’s terms." },
        { question: "Are the coupon codes checkout tested?", answer: "Current listings identify their sources and check dates. Some codes were applied in a guest cart, and those listings show the plan, totals and date. The others have not been checkout tested. The provider decides whether your account, plan and billing period qualify. Confirm the total before paying." },
        { question: "How do I find the best discount for a software brand?", answer: "Open the matching brand guide and compare eligible options for the same plan, usage and billing period. Include add-ons, any access fee and the renewal cost. The biggest advertised percentage may not produce the lowest total for your account." },
      ].map(faq => <details key={faq.question} className="rounded-2xl border border-white/10 bg-[#09090C] p-5">
        <summary className="cursor-pointer font-semibold text-white">{faq.question}</summary>
        <p className="pt-4 text-sm leading-relaxed text-zinc-400">{faq.answer}</p>
      </details>)}
    </section>
    <p className="text-sm text-zinc-400">More software savings <Link href="/deals" className="text-[#C6FF3D] underline">Browse all offers</Link> · <Link href="/tools" className="text-[#C6FF3D] underline">Explore the software directory</Link></p>
    </div>
  </div>;
}
