import { DISCOUNT_BRAND_ALIASES } from "./lib/data/brand-discount-aliases.mjs";
import { ARTICLE_ALIASES } from "./lib/data/article-aliases.mjs";
import { CURATED_COMPARISON_SLUGS } from "./lib/data/curated-comparison-slugs.mjs";

const canonicalSite = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://saasfolio.tech");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Keep complete metadata in the head for HTML-only crawlers and link previews.
  htmlLimitedBots: /.*/,
  async redirects() {
    const discountRedirects = Object.entries(DISCOUNT_BRAND_ALIASES).map(([alias, canonical]) => ({
      source: `/discounts/${alias}/:path*`,
      destination: `/discounts/${canonical}/:path*`,
      permanent: true,
    }));
    return [
      // Keep the declared primary host consistent for crawlers and auth cookies.
      ...(!canonicalSite.hostname.startsWith("www.") && !["localhost", "127.0.0.1", "[::1]"].includes(canonicalSite.hostname) ? [{
        source: "/:path*",
        has: [{ type: "host", value: `www\\.${canonicalSite.hostname.replace(/\./g, "\\.")}` }],
        destination: `${canonicalSite.origin}/:path*`,
        permanent: true,
      }] : []),
      ...discountRedirects,
      ...Object.entries(ARTICLE_ALIASES).map(([alias, canonical]) => ({ source: `/articles/${alias}/:path*`, destination: `/articles/${canonical}/:path*`, permanent: true })),
      ...CURATED_COMPARISON_SLUGS.map(slug => ({
        source: `/compare/${slug.split("-vs-").reverse().join("-vs-")}`,
        destination: `/compare/${slug}`,
        permanent: true,
      })),
      { source: "/tools/kit-convertkit/:path*", destination: "/tools/convertkit/:path*", permanent: true },
      { source: "/deals/kit-convertkit-pricing", destination: "/deals/convertkit-pricing", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path(admin|profile|login|signup|submit|u|go|auth|newsletter|reset-password)/:rest*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/brands/promote",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Public pages are identical for every visitor, so Hostinger's CDN may
        // serve them for 5 minutes (s-maxage) and refresh in the background for
        // 10 more; without s-maxage it fetches every page from the Node server.
        // Keep this short: after a deploy, cached HTML still names the previous
        // build's chunks (a one-year TTL once kept stale pages for days).
        // Browsers always revalidate (max-age=0). Hashed build assets keep
        // Next.js's one-year immutable caching (a catch-all would override it),
        // and private routes below override this with no-store.
        source: "/:path((?!_next/static/|_next/image).*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=300, stale-while-revalidate=600" }],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'",
          },
        ],
      },
      {
        source: "/go/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
      {
        source: "/:path(auth|admin|profile|login|signup|reset-password|newsletter)/:rest*",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
      {
        source: "/api/health",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
