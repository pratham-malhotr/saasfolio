import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { COMPARISON_SLUGS } from "@/lib/data/comparisons-data";

// The comparison selector renders a page for any pair of catalog brands, so
// /compare/a-vs-b is an effectively unbounded URL space. Search Console
// (2026-12-15) listed ~270 such unreviewed pairs as crawled, plus
// /contact?brand= variants. Only curated comparisons are search pages.
// /go/ and utility pages such as /login stay crawlable so bots can read their
// noindex directives (scripts/audit-seo.mjs asserts this).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // A longer Allow wins over the shorter /compare/ Disallow, so only the
      // curated comparisons (the ones in the sitemap) remain crawlable. Visitors
      // can still open any pair with the interactive comparison selector.
      allow: ["/", ...COMPARISON_SLUGS.map(slug => `/compare/${slug}$`)],
      disallow: ["/api/", "/compare/", "/contact?"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
