import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { BrandDirectory } from "@/components/brands/BrandDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBrandDirectory, initialDirectory } from "@/lib/brand-directory";
import { NEWEST_BRANDS, includeApprovedBrands } from "@/lib/server/brand-listings";
import { pageMetadata } from "@/lib/seo";
import { collectionSchema } from "@/lib/structured-data";
import "./brands.css";

const title = "Software Brands A–Z & SaaS Companies";
const description = "Find software brands by name or category, from AI tools to web hosting. Open product profiles and check coupon availability, free plans and trials.";
type BrandSearch = { q?: string | string[]; category?: string | string[] };

function getBrandFilters(params: BrandSearch) {
  const query = (Array.isArray(params.q) ? params.q[0] : params.q)?.slice(0, 100).trim() || "";
  const category = (Array.isArray(params.category) ? params.category[0] : params.category)?.trim() || "all";
  return { query, category };
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<BrandSearch> }) {
  const { query, category } = getBrandFilters(await searchParams);
  return pageMetadata({ title, description, path: "/brands", noIndex: Boolean(query || category !== "all") });
}
export const revalidate = 3600;

export default async function BrandsPage({ searchParams }: { searchParams: Promise<BrandSearch> }) {
  const { query, category } = getBrandFilters(await searchParams);
  const catalog = getBrandDirectory();
  const brands = await includeApprovedBrands(catalog);
  const newest = query || category !== "all" ? [] : brands.filter(brand => brand.addedAt)
    .sort((left, right) => right.addedAt!.localeCompare(left.addedAt!)).slice(0, NEWEST_BRANDS);
  return <article className="market-page brand-page">
    <JsonLd data={collectionSchema(title, description, "/brands", catalog.filter(brand => !brand.listed).map(brand => ({ name: brand.name, path: brand.hasGuide ? `/discounts/${brand.slug}` : `/tools/${brand.slug}` })))} />
    <header className="market-intro">
      <div className="market-shell market-intro-inner">
        <div>
          <p className="market-eyebrow"><Layers size={15} aria-hidden="true" /> Brand directory</p>
          <h1>Software brands <span>A–Z</span></h1>
          <p>Search {brands.length} software brands by name or category. Explore SaaS product profiles, free plans, trials, and recorded coupons.</p>
        </div>
        <Link href="/discounts" className="market-button market-button-secondary">Discounts by brand <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </header>
    <div className="market-shell brand-results">
      {newest.length >= 3 && <section aria-labelledby="new-brands" className="brand-newest">
        <h2 id="new-brands">Recently added</h2>
        <ul>{newest.map(brand => <li key={brand.slug}>
          <a href={brand.website} rel="ugc nofollow">{brand.name} <ArrowUpRight size={14} aria-hidden="true" /></a>
          <p>{brand.category} · {brand.pricingModel}</p>
        </li>)}</ul>
      </section>}
      <BrandDirectory key={`${query}:${category}`} brands={initialDirectory(brands, { query, category, letter: "all", kind: "all" })} total={brands.length} listingCount={brands.filter(brand => brand.listed).length} initialQuery={query} initialCategory={category} />
      <details className="mt-8 rounded-xl border border-[var(--market-line)] bg-[var(--market-surface)] p-4">
        <summary className="cursor-pointer font-semibold text-white">Every brand with a SaaSFolio page, A–Z</summary>
        <ul className="columns-2 gap-6 pt-4 text-sm md:columns-4">{catalog.filter(brand => !brand.listed).map(brand => <li key={brand.slug}><a href={brand.hasGuide ? `/discounts/${brand.slug}` : `/tools/${brand.slug}`}>{brand.name}</a></li>)}</ul>
      </details>
      <nav aria-label="More directory options" className="mt-8 flex flex-wrap gap-3">
        <Link href="/tools" className="market-button market-button-secondary">Browse product profiles <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <Link href="/submit" className="market-button market-button-secondary">Add your brand <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <Link href="/brands/promote" className="market-button market-button-secondary">Promote your brand <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </nav>
    </div>
  </article>;
}
