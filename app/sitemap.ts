import type { MetadataRoute } from "next";
import { FIRECRAWL_CALCULATOR_PATH } from "@/lib/firecrawl-cost.mjs";
import { getAllDeals } from "@/lib/data/deals-data";
import { getPublishedTools, getPublishedOffers } from "@/lib/published-catalog";
import { DETAILED_ARTICLES } from "@/lib/data/articles-data";
import { COMPARISON_GUIDES } from "@/lib/data/comparison-guides";
import { COMPARISON_SLUGS } from "@/lib/data/comparisons-data";
import { getCatalogCategories } from "@/lib/categories";
import { absoluteUrl, isoDate } from "@/lib/seo";
import { getIndexableDiscountBrands, getBrandDiscountData } from "@/lib/brand-discounts";
import { SAVINGS_COLLECTIONS } from "@/lib/data/savings-collections";
import { CATEGORY_SEARCH_CONTENT } from "@/lib/data/category-search-content";
import { brandGuideHref } from "@/lib/canonical-pages";
import { EDITOR_PATH } from "@/lib/data/authors";
import logoSlugs from "@/lib/data/brand-logo-slugs.json";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  // Use stable ISO timestamps so Google Search Console identifies accurate modification milestones.

  const catalogDeals = getAllDeals();
  const discountBrands = getIndexableDiscountBrands();
  const brandLogos = new Set<string>(logoSlugs);
  // Hubs change when the content they list changes, not every time a source is re-checked.
  const latest = (dates: (string | undefined)[]) => dates.filter((date): date is string => Boolean(date && Number.isFinite(Date.parse(date)) && Date.parse(date) <= Date.now()))
    .sort((a, b) => Date.parse(b) - Date.parse(a))[0];
  const offersChangedAt = latest(getPublishedOffers(catalogDeals).map(deal => deal.updatedAt || deal.checkedAt));
  const discountsChangedAt = latest(discountBrands.map(tool => getBrandDiscountData(tool, catalogDeals).modifiedAt));
  const articlesChangedAt = latest(DETAILED_ARTICLES.map(article => isoDate(article.updatedAt || article.publishedAt)));

  // Core navigation pages
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/hosting"), lastModified: isoDate("2026-11-22"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/brands"), changeFrequency: "daily", priority: 0.8 },
    { url: absoluteUrl("/editorial-policy"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl(EDITOR_PATH), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/hosting-cost-calculator"), lastModified: isoDate("2026-11-22") },
    { url: absoluteUrl(FIRECRAWL_CALCULATOR_PATH), lastModified: isoDate("2026-11-25") },
    { url: absoluteUrl("/savings-calculator"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/saas-discount-statistics"), lastModified: discountsChangedAt, changeFrequency: "weekly", priority: 0.8 },
    {
      url: absoluteUrl("/"),
      lastModified: latest([offersChangedAt, discountsChangedAt, articlesChangedAt]),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/deals"),
      lastModified: offersChangedAt,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/discounts"),
      lastModified: discountsChangedAt,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/tools"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/compare"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/articles"),
      lastModified: articlesChangedAt,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/contact"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/affiliate-disclosure"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/privacy"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/terms"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Sourced offers; ordinary pricing links are excluded.
  // Offers and profiles of brands with a published guide redirect to it; list only standalone pages.
  const dealsRoutes: MetadataRoute.Sitemap = getPublishedOffers(catalogDeals).filter(deal => !brandGuideHref(deal.toolSlug)).map((deal) => ({
    url: absoluteUrl(`/deals/${deal.slug}`),
    lastModified: deal.updatedAt || deal.checkedAt,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  // Software Catalog Tools
  const toolsRoutes: MetadataRoute.Sitemap = getPublishedTools().filter(tool => !brandGuideHref(tool.slug)).map((tool) => ({
    url: absoluteUrl(`/tools/${tool.slug}`),
    lastModified: tool.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Comparison Matrix Pages
  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISON_SLUGS.map((slug) => ({
    url: absoluteUrl(`/compare/${slug}`),
    lastModified: isoDate(COMPARISON_GUIDES[slug]?.reviewedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // Editorial Articles & Reviews with verified publication timestamps
  const articlesRoutes: MetadataRoute.Sitemap = DETAILED_ARTICLES.map((article) => ({
    url: absoluteUrl(`/articles/${article.slug}`),
    lastModified: isoDate(article.updatedAt || article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Browser-local community previews stay out of the sitemap.

  // Deduplicate and return complete canonical index
  const seen = new Set<string>();
  const combined = [
    ...coreRoutes,
    ...SAVINGS_COLLECTIONS.map(collection => ({ url: absoluteUrl(`/${collection.slug}`), lastModified: isoDate(collection.updatedAt), changeFrequency: "weekly" as const, priority: 0.8 })),
    // Google reads this file, so it lists only the guides that are open to Google.
    // /guides.txt lists every guide for the search engines that accept them all.
    ...discountBrands.filter(tool => getBrandDiscountData(tool, catalogDeals).openToGoogle).map(tool => ({
      url: absoluteUrl(`/discounts/${tool.slug}`),
      lastModified: getBrandDiscountData(tool, catalogDeals).modifiedAt,
      changeFrequency: "daily" as const,
      priority: 0.9,
      // Image sitemap: the guide's own share card (brand name + headline saving) and the brand's
      // icon, so both can surface in image results for "<brand> discount" searches.
      images: [
        absoluteUrl(`/discounts/${tool.slug}/opengraph-image`),
        ...(brandLogos.has(tool.slug) ? [absoluteUrl(`/brand-logos/${tool.slug}.webp`)] : []),
      ],
    })),
    ...getCatalogCategories().map(category => ({ url: absoluteUrl(`/deals/category/${category.slug}`), lastModified: isoDate(CATEGORY_SEARCH_CONTENT[category.slug]?.updatedAt), changeFrequency: "daily" as const, priority: 0.8 })),
    ...dealsRoutes,
    ...toolsRoutes,
    ...comparisonRoutes,
    ...articlesRoutes,
  ];

  return combined.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
