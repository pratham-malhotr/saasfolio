import { directoryListingRows } from "@/lib/brand-directory";

// The brand directory loads this the first time a visitor searches, filters or
// asks for more brands, instead of /brands carrying all ~4,000 official-website
// listings (~1.6 MB) in its HTML.
export const revalidate = 3600;

export function GET() {
  return Response.json({ listings: directoryListingRows() }, { headers: { "X-Robots-Tag": "noindex" } });
}
