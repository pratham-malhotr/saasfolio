# Discount code submissions

Visitors submit a code for any brand in the catalog without an account. Codes are approved, declined and later withdrawn automatically. Approval means the exact code was found on a published page. It is **not** a checkout test, and no copy may say otherwise.

Clicks on a published code always use `communityCodeHref` (`/go/<brand>`), which applies SaaSFolio's partner link where one exists. A submitted link is never shown or followed by visitors.

## Where things live

| File | Role |
| --- | --- |
| `lib/community-codes.ts` | Shared types and the outbound link |
| `lib/server/code-review.mjs` | Decision engine: accepted pages, matching, retry and withdrawal rules |
| `lib/server/code-submission.ts` | Validates a submission and declines definite failures |
| `lib/server/code-pipeline.ts` | Claims rows, runs checks, saves decisions, sends emails |
| `lib/server/code-review-scheduler.ts` | Hourly run, started from `instrumentation.ts` |
| `lib/server/community-codes.ts` | `getCommunityCodes(slug)` for pages |
| `app/api/codes/status/route.ts` | Status by receipt and email |

No migration is needed. Rows are private `inquiries` with `kind = submission`, `payload.submissionType = code` and the decision in `payload.review`. `status` is `pending`/`reviewing` while checking, `resolved` when approved and `rejected` when declined or withdrawn. Every write is a compare-and-set on `updated_at`.

## Decisions

| Situation | Result |
| --- | --- |
| Already listed, including SaaSFolio's own partner code | Declined at once |
| Expiry passed, or the "code" is an ordinary word such as `DISCOUNT` | Declined at once |
| Exact code beside discount wording on the provider's site or a listed publisher | Approved |
| Pages readable, code absent; or a page calls it expired | Checked again after 6, 24 and 72 hours, then declined |
| Pages blocked or unreadable | Same schedule, then declined as "could not be verified" |
| Partner brand (affiliate program or hosting partner): code not found or pages unreadable, personal referral codes included | Listed at once with a "Not confirmed" label, no percentage or terms, behind SaaSFolio's own link. Checked daily: confirmed if found, removed if a page calls it expired or after 30 days. At most 10 per brand and 2 per address; the code must be 20 characters or fewer with at most one separator, and must not have been closed by an owner or described as expired before. Otherwise the normal retries apply |
| Published code found in its daily check | Stays, with a new check date |
| Published code absent from two readable daily checks, or expired | Withdrawn |
| Published code unreadable for more than 14 days | Withdrawn |

### What counts as evidence

- **Provider page:** the catalog website's host, or its `www`, `help`, `support`, `docs`, `blog` or `learn` subdomain. Other subdomains may belong to customers. Community, forum, profile, search, marketplace and similar paths are refused. Products that host customer pages on their own domain (`CUSTOMER_PAGE_HOSTS`) accept only their catalog pages and `/pricing`.
- **Publisher page:** a host in `PUBLISHER_HOSTS`. The brand must be named in the title or address and beside the code. Never add open-submission coupon sites.
- Comment threads, reviews, hidden text and scripts are removed before matching. Query strings are dropped, because a page may echo them.
- A percentage is published only when the page states one consistent figure for the code. The submitted percentage is never published.
- Terms are published only when they appear as one unbroken phrase on the source page. The submitted description stays private.

Each review reads at most eight pages, plus robots.txt, one second apart per host, within 60 seconds. Requests go through `pinnedPublicPage`, which blocks private addresses.

## Operation

- The first check runs after the response through Next's `after`. If it is interrupted, the hourly run continues it. Each claim counts as an attempt, so an interrupted review still ends.
- `CODE_AUTO_REVIEW=false` pauses all automatic decisions. Submissions are still saved and wait.
- The hourly run logs one line of counts: `[code-review] checked=… approved=…`. It contains no codes or addresses.
- To remove a published code by hand, reject its inquiry in `/admin`, or set its `status` to `rejected` in Supabase. Pages drop it within about an hour.
- Emails need the same Resend settings as brand emails. Without them the flow works silently.
- Rate limits: 10 submissions and 60 status requests per 10 minutes per client; 10 codes per address per day; 3 waiting codes per address and brand; 25 not-yet-checked codes per brand; 1,000 undecided codes overall. Without `TRUSTED_CLIENT_IP_HEADER`, all visitors share one client bucket.

When Supabase is unavailable, submissions return 503, `getCommunityCodes` returns the last good list or an empty one, and pages render normally.

## "Did this code work?" reports

Every displayed code has "Worked" and "Didn't work" buttons (`components/deals/CodeFeedback.tsx`, inside `CouponCode`). `POST /api/codes/feedback` accepts a vote only for a code currently listed for that brand; anything else gets one 404. Server code: `lib/server/code-feedback.ts`.

- **Storage:** private `inquiries` rows with `payload.submissionType = code-feedback`, `status = resolved` and a fixed placeholder email. There is one row per brand, code and UTC day, holding two totals, written by compare-and-set. The row id is derived from brand, code and day, so simultaneous first votes cannot create two rows. No visitor detail is stored.
- **Inbox:** these rows have a fixed `created_at` in 2000, so they sort after every real inquiry, and `/api/admin/inquiries` leaves them out.
- **Display:** totals for the last 30 UTC days, from 3 reports. From 5 reports with more failures than successes, a caution line is added. Votes never remove, reorder or approve a code and never enter structured data, because they are anonymous and can be abused. Do not add success rates.
- **Where totals show:** `/discounts/<brand>` and `/tools/<brand>`, updated at the hourly revalidation. Other places that show a code (offer pages, collections, search, articles) offer the buttons only.
- **Limits:** 30 votes per 10 minutes per client. One vote per code per browser is a local storage courtesy, not a security control. Without `TRUSTED_CLIENT_IP_HEADER`, all visitors share one bucket.
- **Discarding abuse:** set that day's row to `rejected` in Supabase; it is then ignored, including later votes that day.
- **Outage:** voting returns 503 and the buttons say so. Pages show no totals and render normally.
- **Retention:** rows older than 30 days are unused. The optional inquiry retention in `platform_maintenance` removes them.

## Limits

- Pages that render codes only with JavaScript, or only in a copy button's attribute, cannot confirm a code.
- A brand can publish another party's vanity code on its own site. If the page shows it as a discount code, it passes.
- The lists of publisher and customer-page hosts need review when brands are added.
- The scheduler cannot refresh a page on demand, so changes it makes appear at the page's hourly revalidation.

Tests: `node --test scripts/code-review.test.mjs scripts/community-codes.test.mjs scripts/code-feedback.test.mjs`.

## Search

Confirmed visitor codes also appear on `/coupon-codes`. When one is published or withdrawn, the server tells IndexNow engines about the brand guide and that page (`lib/server/indexnow.ts`; `INDEXNOW_AUTO=false` stops it). `.github/workflows/indexnow.yml` sends every page changed in the last two days once a day. Google does not use IndexNow; it reads the sitemap.
