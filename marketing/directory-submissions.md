# Where to list SaaSFolio (and the copy to paste)

Search engines are already covered: Google Search Console (sitemap + indexing requests),
Bing Webmaster Tools (imported from GSC, sitemap, 100 URLs submitted 2026-12-01) and
IndexNow (Bing, Yandex, Seznam, Naver). DuckDuckGo, Yahoo and Ecosia use Bing's index;
ChatGPT search and Copilot also draw on Bing.

What the site lacks now is **mentions and links from elsewhere**. Google and AI answer
engines trust a site more when real, independent places refer to it. Each listing below
needs an account in the owner's name. Do them yourself, one or two a day, and adapt the
copy so the posts aren't identical.

## Priority order

| # | Where | Why it matters | What to list |
|---|-------|----------------|--------------|
| 1 | **LinkedIn company page** + your personal profile | Entity signal: lets Google/AI connect "SaaSFolio" and "Pratham Malhotra" | Company page linking to saasfolio.tech; add the site to your profile |
| 2 | **Crunchbase** (company profile) | Widely used as a source by knowledge graphs and AI models | SaaSFolio, founder Pratham Malhotra, website, short description |
| 3 | **X (Twitter) account** | Entity signal plus a place to share guides | @handle with the site in bio |
| 4 | **Product Hunt** | Real launch traffic and a strong link | Launch the **Firecrawl pricing calculator** or the **hosting cost calculator** as the product (tools launch better than directories) |
| 5 | **AlternativeTo** | Ranks for "X alternatives" searches | List SaaSFolio as an alternative to Joinsecret, SaaSOffers, NachoNacho |
| 6 | **SaaSHub** | SaaS-specific directory, indexed well | Category: SaaS deals / software discounts |
| 7 | **Indie Hackers** | Product page plus a build-in-public post | Product page; post about what you learned from the Oct 30 traffic drop |
| 8 | **Hacker News – Show HN** | One good day brings links for years | Only for a calculator: "Show HN: Calculator for what Firecrawl actually costs at your volume" |
| 9 | **Reddit** (r/SaaS, r/startups, r/selfhosted, r/webhosting) | Real readers, and AI engines cite Reddit heavily | Answer real questions with a guide link only where it is the answer. Never drop links unprompted |
| 10 | **Brands you cover** | The most relevant links you can get | Ask approved brands (the /submit flow) and partner brands to link to their SaaSFolio guide |

After creating #1–#3, send the profile URLs so they can be added to the Organization and
Person `sameAs` in `lib/data/authors.ts` / `lib/structured-data.ts`.

Avoid paid "submit to 500 directories" services, link farms and guest-post marketplaces.
They don't help a new site, and in the coupon niche they can get it flagged as spam.

## Copy to paste

**Name:** SaaSFolio

**Website:** https://saasfolio.tech

**Founder:** Pratham Malhotra (https://saasfolio.tech/authors/pratham-malhotra)

**Tagline (≤60 chars):** Software discounts with sources you can check

**Short description (≤160 chars):**
Sourced SaaS discounts, coupon codes and pricing comparisons. Every offer names its source and check date, so you know what's real before you pay.

**Long description:**
SaaSFolio helps founders, creators and small teams pay less for software without guessing.
It has 130+ brand discount guides (Notion, Ahrefs, beehiiv, Hostinger and more) covering
annual-billing savings, student, startup and nonprofit programs, and source-reported coupon
codes. Every offer links to its source and shows when it was last checked; expired offers
drop out automatically. It also publishes pricing comparisons (beehiiv vs Kit vs Substack,
Zapier vs Make vs n8n) and free calculators for hosting and Firecrawl costs. Edited by
founder Pratham Malhotra.

**Categories / tags:** SaaS deals, software discounts, coupon codes, startup perks,
web hosting comparison, pricing calculator

**Show HN / Product Hunt angle (calculator):**
Firecrawl bills in credits, and what you pay depends on how many pages you scrape, how
often, and the output you need. I built a calculator: enter pages per run, runs per month
and scrape or crawl output, and it estimates the credits and the plan you'd need, using
Firecrawl's published pricing. No signup.
