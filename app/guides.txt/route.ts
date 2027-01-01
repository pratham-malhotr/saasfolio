import { getIndexableDiscountBrands } from "@/lib/brand-discounts";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

/** Every brand guide, one address per line. Read by scripts/submit-indexnow.mjs (Bing and others). */
export function GET() {
  const urls = getIndexableDiscountBrands().map(tool => absoluteUrl(`/discounts/${tool.slug}`));
  return new Response(`${urls.join("\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
