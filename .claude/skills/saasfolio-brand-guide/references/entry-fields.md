# DiscountGuideEntry fields

These fields come from `lib/data/discount-guide-builder.ts`, which is the authority if this file and the code differ. A good example to copy is the JetBrains entry in `lib/data/verified-december-discount-guides-6.ts`.

| Field | Shape | What to write | Validator minimum |
|---|---|---|---|
| `slug` | string | Lowercase and hyphenated. Matches the `brand-expansion.txt` row for new brands. | |
| `name` | string | The official brand name. | |
| `url` | https URL | The **primary official source**: the page that holds the headline saving. | valid public https |
| `searchTitle` | string, optional | `"<Brand> Discounts: <headline saving> & <second hook>"` or `"<Brand> <Program> Discount: <saving> (<program name>)"`. Only use real figures. | |
| `meta` | string | ~150–160 characters, starting "<Brand> … checked on the official page:", followed by the headline saving. | required |
| `intro` | string | 1–2 sentences stating the biggest official saving and who it's for. | required |
| `summary` | string | One sentence of practical advice: what to do first, then what to decide. | required |
| `best` | string | The answer to "what's the best <Brand> discount?": the figure, the conditions and the source program. | |
| `related` | string[] | 4 existing slugs from the same category. Check that each exists. | |
| `savings` | `{ type, saving, terms, sourceUrl }[]` | `type` is one of: `Annual billing`, `Team discount`, `Bundle discount`, `Education offer`, `Nonprofit discount`, `Organization offer`. `saving` is a short headline with the figure. `terms` are the full conditions as stated on the page. | each `sourceUrl` is valid https |
| `options` | `[option, bestFor, check][]` | Decision rows: each program or plan, who it suits, and what to check. | **≥ 2 rows**, all non-empty |
| `sections` | `[heading, text][]` | 4–5 original paragraphs specific to this brand: what you get, eligibility, choosing a plan, pitfalls and renewal, other audiences. No paragraph may repeat across brands. | **≥ 3**, all non-empty |
| `redeem` | string[] | 3–5 imperative steps. The last step covers renewal price and cancellation. | |
| `eligibility` | `[label, detail][]` | e.g. Age and enrollment, Proof, Organisation, Limits. | |
| `troubleshooting` | `[problem, action][]` | 2 realistic failure cases and what to do. | |
| `notes` | string[] | Source observations: "<Page> (reviewed YYYY-MM-DD) states …". These hold the figures `verify-guide-sources` re-checks. | **≥ 1**, non-empty |
| `faqs` | `[question, answer][]` | 3 real search questions ("Does X have a student discount?"). Each answer starts with Yes/No/Partly and gives the figure. | |
| `sources` | `{ label, url }[]` | Every official page you used. | valid https |
| `billingModel` | `"subscription"` or `"usage"`, optional | Use `"usage"` for cloud and pay-as-you-go brands (AWS, Azure, GCP). | |
| `profile` | object | `isNew`: true only if the brand isn't in the catalog yet. `categorySlug`, `pricingModel` (`Free`/`Freemium`/`Free Trial`/`Paid`), `description` (one sentence), `features` (5 short items), and `longDescription` (4–5 sentences, ending with the discount program). | |

`reviewedAt` is not set on each entry. The batch's `REVIEWED_AT` constant adds it to every entry.

## Writing style (match the existing guides)

- Plain, specific and practical. British/US spelling as in the existing guides (mixed, e.g. "licences" for JetBrains), no hype words.
- State what the page says and what it doesn't. When something can't be read, write "not readable in this review" rather than guessing.
- Every number needs a nearby attribution: "Toggl lists…", "the program page states…".
