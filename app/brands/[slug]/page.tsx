import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BrandAvatar } from "@/components/brand/BrandAvatar";
import { getBrandDirectory } from "@/lib/brand-directory";
import { includeApprovedBrands } from "@/lib/server/brand-listings";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

async function findBrand(params: Props["params"]) {
  const { slug } = await params;
  const brand = (await includeApprovedBrands(getBrandDirectory())).find(item => item.slug === slug);
  // Most directory entries link straight to the official website and have no page here.
  if (!brand || brand.listed) notFound();
  if (!brand.submitted) permanentRedirect(brand.hasGuide ? `/discounts/${brand.slug}` : `/tools/${brand.slug}`);
  return brand;
}

// A short page a listed brand can link to. It stays out of search until it holds reviewed content.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brand = await findBrand(params);
  return pageMetadata({ title: `${brand.name} on SaaSFolio`, description: brand.description, path: `/brands/${brand.slug}`, noIndex: true });
}

export default async function BrandPage({ params }: Props) {
  const brand = await findBrand(params);
  return <article className="market-page">
    <header className="market-intro"><div className="market-shell market-intro-inner"><div>
      <p className="market-eyebrow"><Link href="/brands">Brand directory</Link> · <Link href={`/brands?category=${brand.categorySlug}`}>{brand.category}</Link></p>
      <div className="flex items-center gap-4"><BrandAvatar name={brand.name} slug={brand.slug} category={brand.categorySlug} /><h1>{brand.name}</h1></div>
      <p>{brand.description}</p>
    </div>
      <a href={brand.website} target="_blank" rel="ugc nofollow noopener" className="market-button market-button-primary">Visit {brand.name} <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div></header>
    <div className="market-shell max-w-3xl space-y-6 pb-20 pt-6 text-sm leading-relaxed text-zinc-400">
      <dl className="grid gap-3 sm:grid-cols-3">{[["Category", brand.category], ["Pricing", brand.pricingModel], ["Listed since", brand.addedAt?.slice(0, 10) || "—"]].map(([label, value]) => <div key={label} className="rounded-xl border border-[var(--market-line)] bg-[var(--market-surface)] p-4">
        <dt className="text-xs text-zinc-500">{label}</dt><dd className="font-semibold text-white">{value}</dd>
      </div>)}</dl>
      <p>The description was written by the brand. We confirmed that its website and its pricing or documentation page are online. We have not reviewed the product.</p>
      <p>Know a {brand.name} discount code? <Link href="/submit/offer" className="text-[#C6FF3D] underline">Share it</Link>. Is this your brand? <Link href="/brands/promote#badge" className="text-[#C6FF3D] underline">Add the SaaSFolio badge to your site</Link>.</p>
    </div>
  </article>;
}
