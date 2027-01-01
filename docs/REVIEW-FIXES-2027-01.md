# January 2027 review fixes

- **Which guides Google may index:** `openToGoogle` in `lib/brand-discounts.ts`. A guide is open when its brand has a current cart-tested code, is our partner, or is in `lib/data/search-proven-brands.json` (Search Console evidence). Others carry a `googlebot` noindex only, so Bing and AI search may still use them. `/sitemap.xml` lists the open ones; `/guides.txt` lists all. Cart-testing a code opens its page by itself. To undo everything, return `indexable` from `openToGoogle`.
- **Top offer:** `getTopOffer` picks one offer per brand page. Guide text that names a code we no longer list is left out (`lib/withdrawn-codes.mjs`).
- **Offer refresh:** the checker no longer asks for Markdown. A text summary without links is "could not read", not "withdrawn". A missing reviewed offer is always read in full.
- **Code alerts:** `/api/code-alerts`, table `code_alerts`, hourly sender in `lib/server/code-alerts.ts`. `CODE_ALERTS=false` stops sending. Addresses are deleted after the one email, or after 7 days if not confirmed.
- **Visit totals:** table `visit_counts`, no cookies or identifiers. Example: `select day, subject, total from saasfolio.visit_counts where event = 'offer_click' order by day desc, total desc;`
