import { getIndexableDiscountBrands } from "@/lib/brand-discounts";

export const dynamic = "force-static";
export const revalidate = 3600;

/** Names only, for suggestions while someone types in the assistant. */
export function GET() {
  return Response.json(getIndexableDiscountBrands().map(tool => tool.name), { headers: { "X-Robots-Tag": "noindex" } });
}
