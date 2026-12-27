import type { DetailedTool, SaaSDeal } from "@/lib/types";
import type { ArticlePreview } from "@/lib/data/articles-data";

/** Only what the search box matches and shows. Everything else stays on the pages. */
export type SearchOffer = Pick<SaaSDeal, "id" | "slug" | "detailHref" | "toolName" | "toolSlug" | "title" | "description" | "code" | "category" | "dealType" | "discountPercentage" | "discountKind" | "featured" | "checkedAt" | "sourceKind">;

export interface PublicSearchCatalog {
  tools: Pick<DetailedTool, "id" | "slug" | "name" | "category" | "tagline" | "bestFor" | "logoLetter" | "profileHref">[];
  offers: SearchOffer[];
  articles: ArticlePreview[];
}

export interface SearchIndex {
  discountBrands: import("@/lib/discount-search").DiscountSearchEntry[];
  catalog: PublicSearchCatalog;
}
