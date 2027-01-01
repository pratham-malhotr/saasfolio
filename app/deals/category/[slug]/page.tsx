import { offerHref } from "@/lib/canonical-pages";
import { DEALS_PER_PAGE, filterDeals, listDeal, summarizeDeals } from "@/lib/deal-filter";
import { notFound } from "next/navigation";
import { DealsExplorer } from "@/components/deals/DealsExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCatalogCategories } from "@/lib/categories";
import { getPublishedOffers } from "@/lib/published-catalog";
import { pageMetadata } from "@/lib/seo";
import { collectionSchema } from "@/lib/structured-data";
import { brandHeadlineSaving, getBrandDiscountData, getIndexableDiscountBrands } from "@/lib/brand-discounts";
import { RelatedDiscountGuides } from "@/components/seo/RelatedDiscountGuides";
import { CATEGORY_SEARCH_CONTENT } from "@/lib/data/category-search-content";
import { CategoryBuyingGuide } from "@/components/seo/CategoryBuyingGuide";
import { getPublishedSavingsOffers } from "@/lib/savings-collections";

export function generateStaticParams() {
  return getCatalogCategories().map(category => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCatalogCategories().find(item => item.slug === slug);
  if (!category) notFound();
  const content = CATEGORY_SEARCH_CONTENT[slug];
  return pageMetadata({ title: content?.title || `${category.name} Software Deals & Free Trials`,
    description: content?.description || category.description,
    path: `/deals/category/${slug}` });
}

export const revalidate = 3600;

export default async function CategoryDealsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCatalogCategories().find(item => item.slug === slug);
  if (!category) notFound();
  const deals = getPublishedSavingsOffers(getPublishedOffers());
  const categoryDeals = filterDeals(deals, { query: "", category: slug, type: "all", minDiscount: 0, maxPrice: 500, sortBy: "trending" });
  const content = CATEGORY_SEARCH_CONTENT[slug];
  const discountBrands = getIndexableDiscountBrands().filter(tool => tool.categorySlug === slug);
  const withSaving = discountBrands.filter(tool => brandHeadlineSaving(tool) || getBrandDiscountData(tool).savingsOptions.length).length;
  return <div className="market-page">
    <JsonLd data={collectionSchema(content?.heading || `${category.name} Software Offers`, content?.description || category.description, `/deals/category/${slug}`,
      categoryDeals.slice(0, DEALS_PER_PAGE).map(deal => ({ name: deal.title, path: offerHref(deal) })))} />
    <DealsExplorer key={slug} initialDeals={categoryDeals.slice(0, DEALS_PER_PAGE).map(listDeal)} summary={summarizeDeals(deals, categoryDeals.length)} initialCategory={slug} heading={content?.heading || `${category.name} Offers`} description={`${withSaving} brands here publish a saving, such as yearly billing, a program or a code. ${content?.answer || category.description}`}
      discountGuides={<RelatedDiscountGuides brands={discountBrands} deals={deals} heading={`${category.name}: ${withSaving} brands with a published saving`} />}
      afterResults={<CategoryBuyingGuide slug={slug} />} />
  </div>;
}
