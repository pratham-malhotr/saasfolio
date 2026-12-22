import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Fifteenth December batch: refreshed guides for brands whose automated source
// checks had lapsed (figures no longer found, or the official page refused the
// checker). Every brand was re-researched on its own pricing, program, help and
// knowledge-base pages on 2026-12-22. Figures in savings and notes were re-checked
// against the server-rendered text the source verifier sees; where a provider's
// pages block automated fetches (Alitu, SiteGround, most of Namecheap and the
// BrowserStack pricing page), the figures read in a browser are stated in the
// guide's prose instead. Seasonal and year-end promotions are excluded, and
// anything a page does not state is described as such rather than estimated.
const REVIEWED_AT = "2026-12-22";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "coderabbit", name: "CodeRabbit", url: "https://www.coderabbit.ai/pricing", billingModel: "usage",
    searchTitle: "CodeRabbit Discount: Startup Offer & Free OSS Reviews",
    meta: "CodeRabbit discounts checked on official pages: a Startup Program for funded teams under $25M, free open-source reviews and a 14-day trial.",
    intro: "CodeRabbit now charges per review in Carrots, where one Carrot is $1. Its standing savings are a Startup Program for VC- or accelerator-backed companies with less than $25 million in funding, free reviews on public repositories for open-source projects, and lower annual rates for teams still on the older seat-based plans.",
    summary: "Work out which route applies before paying anything: an open-source project should install on its public repositories for free, a funded startup should apply to the Startup Program first, and everyone else should run the 14-day trial and estimate review volume before choosing a commitment.",
    best: "The strongest published CodeRabbit saving depends on who you are. Open-source maintainers get pull request reviews on public repositories without a paid plan. VC- or accelerator-backed startups with under $25 million raised can apply for the Startup Program, although the page does not state the discount size. Teams paying for private repositories should compare per-review usage costs against a monthly or annual Carrot commitment before buying.",
    related: ["sourcery", "sentry", "browserstack", "github"],
    profile: { isNew: true, categorySlug: "dev-tools", pricingModel: "Freemium", description: "CodeRabbit provides AI-assisted code review across pull requests and developer workflows, with commercial plans and public-repository access.", features: ["Pull request code review", "Review summaries", "Review rules and feedback", "GitHub and GitLab workflows", "Developer review surfaces"], longDescription: "CodeRabbit reviews pull requests, IDE changes and CLI diffs, leaving inline comments, summaries and one-click fixes, and adds a prioritised PR queue (Triage), change explanations (Explain) and, on higher plans, security review (Secure). New self-serve organisations pay per review in Carrots, with Essentials, Advanced and Enterprise tiers; earlier customers can keep seat-based subscriptions. A Free plan covers limited local reviews, open-source projects get free reviews on public repositories, and VC- or accelerator-backed startups under $25 million in funding can apply for a Startup Program." },
    sources: [
      { label: "CodeRabbit plans and pricing documentation", url: "https://docs.coderabbit.ai/management/plans" },
    ],
    savings: [
      { type: "Organization offer", saving: "Startup Program for VC- or accelerator-backed startups with less than $25 million in funding", terms: "CodeRabbit's Startup Program page asks you to sign up with your organisation's GitHub or GitLab account and then submit a form with your company website, funding details and org name. Eligibility is limited to VC-backed or accelerator-backed startups with funding of less than $25 million, and CodeRabbit applies the offer if the organisation qualifies. The size and length of the offer are not published on the page.", sourceUrl: "https://www.coderabbit.ai/startup-program" },
      { type: "Organization offer", saving: "Free AI code reviews for open-source projects on public repositories", terms: "CodeRabbit's open-source page describes reviews as free for OSS with a 2-click install. The plans documentation says open-source projects get the former Team plan's features on unlimited public repositories without a paid subscription or credit card, with review rate limits that vary by the project's community and popularity. Private repositories are not covered.", sourceUrl: "https://www.coderabbit.ai/oss" },
      { type: "Annual billing", saving: "Seat-based Essentials at $24 per developer a month billed annually instead of $30 monthly (existing subscriptions)", terms: "CodeRabbit's V1 plans documentation lists seat-based rates of $30 or $24 annually for Essentials, $60 or $48 for Team and $90 or $72 for Advanced, per developer per month. These apply to seat-based subscriptions that keep their plan and billing cycle; new self-serve organisations on GitHub Cloud start on usage-based pricing instead.", sourceUrl: "https://docs.coderabbit.ai/management/v1-plans" },
    ],
    options: [
      ["Open-source access", "Maintainers of public repositories", "Review rate limits vary by project; private code is not included"],
      ["Startup Program", "VC- or accelerator-backed startups under $25 million raised", "Submit the form after signing up; the offer amount is decided by CodeRabbit"],
      ["Usage-based Essentials or Advanced", "Teams reviewing private repositories", "Estimate reviews per month and compare pay-as-you-go with a commitment"],
    ],
    sections: [
      ["How CodeRabbit pricing works now", "CodeRabbit moved new self-serve customers to usage-based pricing: you pay for each review in Carrots, and one Carrot is $1. Reviews are counted in blocks of files, so an Essentials review costs 1 Carrot per 25 files and Advanced costs 3 Carrots per 50 files, with the base charge capped at 5 Carrots on Essentials and 10 on Advanced. That means the real discount question is no longer a seat price but how many reviews, re-reviews and large pull requests your team produces each month."],
      ["The Startup Program", "The Startup Program is the closest thing CodeRabbit has to a published discount for private code. It is open to VC-backed or accelerator-backed startups whose total funding is under $25 million. You first sign up with the organisation's GitHub or GitLab account, then submit a short form listing the company website, funding details and org name. The page does not say how large the offer is or how long it lasts, so ask CodeRabbit to confirm both before you plan a budget around it."],
      ["Free reviews for open source", "Open-source maintainers do not need a coupon at all. Installing CodeRabbit on a public repository is enough to receive free pull request reviews, and the documentation says open-source projects get the former Team feature set on unlimited public repositories. Rate limits depend on the project's popularity, and repositories with very few stars may need a manual trigger. Keep private forks and internal repositories out of the calculation, because they fall under paid usage."],
      ["Commitments and expiring credits", "Essentials and Advanced can be bought pay-as-you-go or with monthly or annual Carrot commitments, and the pricing page advertises volume discounts with commitments without publishing the rates. The documentation is clear about one catch: monthly commitment credits expire at the end of each billing period and annual commitment credits expire at the end of the term, so unused Carrots do not roll over. Usage beyond your balance is billed at $1 per Carrot if overages are allowed. Size a commitment from trial data rather than optimism, and review it before each renewal."],
      ["Older seat-based subscriptions", "Teams that signed up before the change can keep their seat-based plan, price and billing cycle. On those plans annual billing is the saving: Essentials is $24 per developer a month on annual billing against $30 monthly, and Team and Advanced follow the same pattern. Switching to usage-based pricing is optional, so compare a month of real review activity at Carrot rates with your current seat invoice before moving, especially if only a few developers open most of the pull requests."],
    ],
    redeem: [
      "Open-source projects: sign in with GitHub or GitLab and install CodeRabbit on the public repository; no payment details are needed.",
      "Startups: sign up with the organisation's GitHub or GitLab account, then submit the Startup Program form with your funding details.",
      "Private teams: start the 14-day trial, track review volume and file counts, and compare pay-as-you-go with a monthly or annual commitment.",
      "Before each renewal of a commitment, check unused Carrots, since commitment credits expire at the end of their period.",
    ],
    eligibility: [
      ["Startup Program", "VC-backed or accelerator-backed startups with less than $25 million in funding; CodeRabbit reviews the form."],
      ["Open-source reviews", "Public repositories only; rate limits vary with the project's community and popularity."],
      ["Seat-based annual rates", "Existing seat-based subscriptions; new self-serve organisations start on usage-based pricing."],
    ],
    troubleshooting: [
      ["The startup offer has not appeared", "Confirm you signed up with the organisation account named in the form, then contact CodeRabbit; the offer is applied only after it confirms eligibility."],
      ["A public repository is not being reviewed automatically", "Low-star open-source repositories can require a manual trigger; comment @coderabbitai review on the pull request."],
    ],
    notes: [
      "CodeRabbit pricing page (reviewed 2026-12-22): reviews are paid in Carrots where 1 Carrot = $1, each paid tier offers a 14-day trial, and the maximum base charge per review is 5 Carrots ($5) on Essentials and 10 Carrots ($10) on Advanced.",
      "CodeRabbit Startup Program page: eligibility is limited to VC-backed or accelerator-backed startups with funding of less than $25 million; the offer amount is not stated.",
      "CodeRabbit V1 plans documentation: seat-based Essentials is $30 per developer monthly or $24 billed annually, Team $60 or $48, and Advanced $90 or $72.",
    ],
    faqs: [
      ["Does CodeRabbit have a startup discount?", "Yes. CodeRabbit runs a Startup Program for VC- or accelerator-backed startups with less than $25 million in funding. You apply through a form after signing up, and the discount size is not published."],
      ["Is CodeRabbit free for open source?", "Yes. Installing CodeRabbit on a public repository gives free pull request reviews for open-source projects, subject to rate limits that depend on the project's popularity."],
      ["Is there a CodeRabbit annual discount?", "For older seat-based plans, yes: Essentials is $24 per developer a month billed annually versus $30 monthly. New usage-based customers instead choose pay-as-you-go or a monthly or annual Carrot commitment."],
    ],
  },
  {
    slug: "browserstack", name: "BrowserStack", url: "https://www.browserstack.com/pricing",
    searchTitle: "BrowserStack Discount: Annual Plans & Free Open-Source Use",
    meta: "BrowserStack savings from its own pages: cheaper annual billing, volume pricing for larger teams and free lifetime access for open-source projects.",
    intro: "BrowserStack's published savings come from three places: annual billing, which its pricing page labels as saving up to 25% on Live, volume pricing for larger teams, and an open-source program that gives eligible projects free access to Live, Automate and Percy.",
    summary: "Pick the product first (Live for manual testing, Automate for test runs, Percy for visual checks), then decide between monthly and annual billing, because BrowserStack allows only one billing cycle per account and annual plans can only be changed shortly after renewal.",
    best: "For most paying teams the best BrowserStack saving is annual billing: the pricing page shows Live Desktop at $29 a month billed annually and the Freelancer plan at $12.50 a month billed annually against $19 month-to-month. Open-source projects should apply for free lifetime access instead, and teams with many users should ask about volume pricing before committing to a renewal.",
    related: ["checkly", "coderabbit", "sentry"],
    profile: { isNew: true, categorySlug: "dev-tools", pricingModel: "Free Trial", description: "BrowserStack offers cloud-based browser and device testing products for manual, automated, visual and accessibility testing workflows.", features: ["Browser and device testing", "Automated test execution", "Manual testing sessions", "Visual testing products", "Accessibility testing products"], longDescription: "BrowserStack runs manual and automated tests on real desktop browsers and real iOS and Android devices in the cloud. Live covers interactive cross-browser testing, Automate runs Selenium, Playwright and similar suites in parallel, Percy handles visual review, and further products cover app testing, accessibility and test management. Plans are sold per product, for individuals or teams, on monthly or annual billing, with volume pricing through sales. Open-source projects can apply for free access to Live, Automate and Percy." },
    sources: [
      { label: "BrowserStack FAQ: downgrading a subscription", url: "https://www.browserstack.com/support/faq/plans-pricing/plans/how-can-i-downgrade-my-browserstack-subscription" },
      { label: "BrowserStack FAQ: purchasing a plan", url: "https://www.browserstack.com/support/faq/plans-pricing/payment/how-do-i-purchase-a-plan" },
      { label: "BrowserStack FAQ: one billing cycle per account", url: "https://www.browserstack.com/support/faq/plans-pricing/billing/can-i-have-monthly-and-annual-billing-cycles-on-the-same-account" },
    ],
    savings: [
      { type: "Organization offer", saving: "Free lifetime access to Live, Automate and Percy for open-source projects", terms: "BrowserStack's open-source page offers unlimited testing on desktop and mobile with Live, Automate and Percy for open-source projects, with membership lasting for the duration of the project and access for 5 users and 5 parallels. You apply by creating an account and submitting the project URL; BrowserStack decides eligibility.", sourceUrl: "https://www.browserstack.com/open-source" },
      { type: "Annual billing", saving: "Lower prices on annual billing than month-to-month", terms: "BrowserStack's billing FAQ says a monthly subscription can be upgraded to annual at any time from the Pricing page, charged pro rata, with the annual billing date anchored to the original purchase date. The live pricing page labels annual billing on Live as saving up to 25% and lists most plans at their billed-annually monthly rate; check the monthly toggle for the same plan before deciding.", sourceUrl: "https://www.browserstack.com/support/faq/plans-pricing/billing/how-do-i-upgrade-the-monthly-subscription-to-annual-how-will-i-be-charged" },
      { type: "Team discount", saving: "Volume pricing for larger teams through sales", terms: "The pricing page offers a Volume option on Live for whole teams, described as costing up to 80% less per user, and volume discounts on Automate with a lower price per parallel at higher volume. Quotes come from the sales team; no self-serve volume price is listed.", sourceUrl: "https://www.browserstack.com/pricing" },
    ],
    options: [
      ["Open-source program", "Maintainers of genuine open-source projects", "Submit the project URL; BrowserStack approves access"],
      ["Annual individual or team plan", "Teams testing every sprint", "Only one billing cycle per account, and annual changes are limited after renewal"],
      ["Volume quote", "Organisations with many testers or parallels", "Ask sales for a written per-user or per-parallel price"],
    ],
    sections: [
      ["What the pricing page shows", "BrowserStack prices each product separately. On the pricing page in a browser, Live Desktop is $29 a month and Desktop & Mobile $39 a month for a single user, both billed annually, while Team and Team Pro are $150 and $249 a month billed annually. Automate starts at $99 a month billed annually for desktop testing, rising to $175 for desktop and mobile and $225 for the Pro tier. The Live toggle reads Annually (Save upto 25%), so the percentage depends on which plan you compare."],
      ["The Freelancer plan", "Solo testers who only need occasional sessions can use the Freelancer plan, listed at $12.50 a month billed annually or $19 month-to-month. It includes 100 minutes of Live testing for one user, and screenshots are not included. If you test daily, those minutes run out quickly and a full single-user Live plan is the better value; if you check a site once a week, the Freelancer plan is the cheapest published entry point."],
      ["One billing cycle per account", "BrowserStack's billing FAQ says an account can have only one billing cycle. If you already pay monthly for one product and want another on annual billing, you must upgrade the existing plan to annual or buy the new plan on a separate account. Upgrading from monthly to annual is charged pro rata, and the annual renewal date stays anchored to your original purchase date, which matters when you forecast the next invoice."],
      ["Downgrades and renewals", "Plan changes are stricter than at many vendors. The downgrade FAQ says self-serve customers must contact support to downgrade, downgrades are not refunded, and the lower price only applies from the next billing cycle. An annual plan can be changed only within 30 days of its last renewal, and BrowserStack recommends downgrading at least a week before the renewal date. Sales-led agreements follow their own contract terms instead."],
      ["Open source and volume deals", "Open-source maintainers should not pay at all if their project qualifies: the open-source program gives lifetime access to Live, Automate and Percy with 5 users and 5 parallels. At the other end, large teams can ask for volume pricing, which the pricing page says can cost up to 80% less per user on Live. Neither route uses a coupon code, and BrowserStack does not publish a student or nonprofit discount on the pages reviewed."],
    ],
    redeem: [
      "Choose the product you need (Live, Automate, Percy or an app-testing product) and the number of users or parallels.",
      "Open-source projects: apply on the open-source page with the project URL before buying anything.",
      "Paying teams: switch the pricing toggle to annual, compare it with the monthly price for the same plan, and buy from the Pricing page or the Subscriptions section.",
      "Diary the renewal date, because annual plans can only be changed within 30 days after a renewal.",
    ],
    eligibility: [
      ["Open-source program", "Open-source projects approved by BrowserStack; access lasts for the duration of the project."],
      ["Annual billing", "Any self-serve customer; one billing cycle per account applies to all products on it."],
      ["Volume pricing", "Teams buying through sales; terms are set in the quote or agreement."],
    ],
    troubleshooting: [
      ["You cannot add an annual plan to a monthly account", "Upgrade the existing monthly plan to annual first, or buy the annual plan on a separate account."],
      ["You want to downgrade an annual plan", "Contact support within 30 days after the last renewal; downgrades are not refunded and take effect from the next billing cycle."],
    ],
    notes: [
      "BrowserStack billing FAQ (reviewed 2026-12-22): a monthly subscription can be upgraded to annual at any time from the Pricing page, charged pro rata, and the annual billing date stays on the original purchase date. Product prices from the main pricing page are quoted in this guide's text.",
      "BrowserStack downgrade FAQ: an annual plan can be changed only within 30 days of its last renewal, downgrades are not refunded, and the lower price applies from the next billing cycle.",
      "BrowserStack open-source page: the program covers Live, Automate and Percy with access for 5 users and 5 parallels for the duration of the project.",
    ],
    faqs: [
      ["Does BrowserStack have an annual discount?", "Yes. Annual billing costs less than month-to-month; the pricing page labels annual Live billing as saving up to 25%, for example the Freelancer plan at $12.50 a month billed annually versus $19 monthly."],
      ["Is BrowserStack free for open source?", "Yes. BrowserStack's open-source program gives approved projects lifetime access to Live, Automate and Percy, with 5 users and 5 parallels, after you submit the project URL."],
      ["Can I downgrade a BrowserStack annual plan?", "Only within 30 days of its last renewal, by contacting support. Downgrades are not refunded and the lower price starts from the next billing cycle."],
    ],
  },
  {
    slug: "unity", name: "Unity", url: "https://unity.com/pricing",
    searchTitle: "Unity Discount: Free Student Plan & Pro at $2,310 a Year",
    meta: "Unity pricing checked on official pages: free Student and Educator plans, free Personal under $200K, and Pro prepaid at $2,310 a year or $210 a month.",
    intro: "Unity's biggest savings are free plans: Unity Personal for individuals and small organisations under $200K in revenue and funding, the Unity Student plan for eligible students, and the Unity Educator plan for teachers. Paying teams save by prepaying Unity Pro yearly from $2,310 a seat instead of $210 a month.",
    summary: "Check your eligibility in order: students and teachers should verify for a free education plan, small studios under the $200K threshold can stay on Personal, and only businesses above it need to choose between prepaying Pro yearly and paying monthly.",
    best: "The best Unity saving for learners is the free Unity Student plan, which includes the Unity Pro Editor and extras such as an Odin Inspector licence. For businesses over $200K in revenue and funding, the cheapest way to buy a Pro seat is the prepaid yearly plan from $2,310, rather than the annual plan paid at $210 a month. Compare seats and renewal terms before you commit.",
    related: ["github", "jetbrains", "adobe-creative-cloud", "figma"],
    profile: { isNew: true, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Unity is a real-time 3D development platform for games and interactive experiences, with a free Personal plan, a Student plan and paid Pro and Enterprise plans.", features: ["Real-time 3D engine", "Multi-platform publishing", "Unity Cloud version control", "Asset Store", "Unity AI tools"], longDescription: "Unity is a game engine and real-time 3D platform used to build games, simulations and interactive experiences for mobile, desktop, web, console and XR. Unity Personal is free for individuals and small organisations below a revenue and funding threshold, students and educators can verify for free education plans, and businesses above the threshold pay per seat for Pro, Enterprise or Industry. Paid plans add console publishing, Apple Vision Pro builds, more cloud storage and larger monthly credit allowances for Unity's AI tools." },
    sources: [
      { label: "Unity Personal eligibility", url: "https://unity.com/products/unity-personal" },
    ],
    savings: [
      { type: "Education offer", saving: "Free Unity Student plan for students at accredited institutions", terms: "Unity's Student plan page offers free access to post-secondary students at accredited degree-granting institutions and to secondary school students 16 years and older at accredited institutions. It includes the latest Unity Pro Editor, a free Odin Inspector and Validator education licence, a premium Synty asset bundle and Unity Cloud access. Student status is verified through SheerID.", sourceUrl: "https://unity.com/products/unity-student" },
      { type: "Education offer", saving: "Free Unity Educator plan for K-12 and higher-education teachers", terms: "The Unity Educator plan gives free access to K-12 educators in eligible countries and to educators at accredited post-secondary degree-granting institutions worldwide. K-12 teachers outside the eligible countries are directed to the Education Grant License instead.", sourceUrl: "https://unity.com/products/unity-educator" },
      { type: "Annual billing", saving: "Unity Pro from $2,310 a year prepaid versus $210 a month on the monthly-paid annual plan", terms: "Unity's Pro page offers an annual plan prepaid yearly or an annual plan paid monthly at $210 per seat per month, and the pricing page lists Pro from $2,310 a year. Pro is required for businesses with over $200K in funding or annual revenue.", sourceUrl: "https://unity.com/products/unity-pro" },
    ],
    options: [
      ["Unity Student or Educator", "Verified students and teachers", "Eligibility is checked through SheerID; commercial use has its own rules"],
      ["Unity Personal", "Individuals and small studios under the $200K threshold", "Revenue and funds raised in the last 12 months"],
      ["Unity Pro prepaid yearly", "Businesses above the threshold", "Seat count and the annual commitment"],
    ],
    sections: [
      ["Start with the free plans", "Unity does not publish coupon codes, but it gives a lot away. Unity Personal is free for individuals and small organisations with less than $200K of revenue and funds raised in the last 12 months, and it publishes to web, desktop, AR/VR and mobile. Students and educators get separate free plans with extra tools. Before you pay for anything, check whether one of these covers your situation, because a free plan beats any percentage discount on Pro."],
      ["What the Student plan includes", "The Unity Student plan is free for post-secondary students at accredited degree-granting institutions and for secondary school students aged 16 or over at accredited schools. It includes the latest Unity Pro Editor, a free Odin Inspector and Validator education licence, a premium Synty asset bundle and access to the Unity Cloud ecosystem. Verification runs through SheerID, and the plan has to be renewed while you stay enrolled, so keep your student status current."],
      ["When Pro becomes mandatory", "Unity's pricing page says Pro is required for businesses with over $200K in funding or annual revenue, and Enterprise is required above $25M. The threshold counts funding as well as revenue, so a newly funded studio can cross it before it earns anything. Pro also unlocks building for game consoles and Apple Vision Pro, expedited support, more cloud storage and a larger monthly credit allowance for Unity's AI tools."],
      ["Prepaying versus paying monthly", "Both Pro purchase options are annual commitments: you either prepay the year or pay $210 a seat each month for twelve months. The pricing page lists Pro from $2,310 a year, so prepaying is the cheaper of the two if you can spare the cash up front. Because the monthly option is still an annual plan, check the cancellation and renewal terms in Unity's subscription terms rather than assuming you can stop after a month."],
      ["Credits, storage and add-ons", "The seat price is not the whole bill. Unity's comparison table lists metered charges for cloud storage, build minutes and egress beyond the included amounts, and the AI tools run on monthly credit allowances that differ by plan. Personal users can try Unity's AI tools free for 14 days before a paid subscription is needed. If your team builds often in the cloud, add an estimate of those usage charges to the seat cost before comparing plans."],
    ],
    redeem: [
      "Students and teachers: apply for the Unity Student or Educator plan and complete SheerID verification.",
      "Everyone else: check revenue and funds raised over the last 12 months against the $200K Personal threshold.",
      "If you need Pro, choose prepaid yearly or the annual plan paid monthly for each seat on the Pro page.",
      "Before the renewal date, review seat count and whether your revenue still requires Pro.",
    ],
    eligibility: [
      ["Unity Student", "Post-secondary students at accredited degree-granting institutions, and secondary students 16 years and older."],
      ["Unity Educator", "K-12 educators in eligible countries and educators at accredited post-secondary institutions."],
      ["Unity Personal", "Individuals and organisations with less than $200K in revenue and funds raised in the last 12 months."],
    ],
    troubleshooting: [
      ["SheerID cannot verify your student status", "Follow the SheerID verification help listed in the Unity Student plan FAQ, and check the status of your verification there before reapplying."],
      ["Your studio raised funding and crossed the threshold", "Funding counts toward the $200K limit; move to Pro for the affected seats rather than staying on Personal."],
    ],
    notes: [
      "Unity pricing page (reviewed 2026-12-22): Personal is free; Pro is listed from $2,310.00 a year or $210.00 a month and is required for businesses with over $200K in funding or annual revenue; Unity's AI tools can be tried free for 14 days.",
      "Unity Student plan page: free for post-secondary students at accredited degree-granting institutions and for secondary school students 16 years and older, with an Odin Inspector and Validator education licence and a Synty asset bundle.",
    ],
    faqs: [
      ["Does Unity have a student discount?", "Better than a discount: the Unity Student plan is free for eligible students and includes the Unity Pro Editor, an Odin Inspector licence and a Synty asset bundle, after SheerID verification."],
      ["Is Unity free to use?", "Unity Personal is free for individuals and small organisations with less than $200K of revenue and funds raised in the last 12 months. Larger businesses need Pro or Enterprise."],
      ["How much is Unity Pro per year?", "Unity lists Pro from $2,310 a year per seat when prepaid, or $210 a month per seat on the annual plan paid monthly."],
    ],
  },
  {
    slug: "convertkit", name: "Kit (ConvertKit)", url: "https://kit.com/pricing",
    searchTitle: "Kit (ConvertKit) Discount: Save 17% on Annual Plans",
    meta: "Kit (ConvertKit) pricing checked on official pages: annual plans save 17%, Creator is $390 a year at 1,000 subscribers, plus a free plan and 14-day trial.",
    intro: "Kit, formerly ConvertKit, takes 17% off when you pay annually. At 1,000 subscribers the Creator plan is $390 billed annually, which Kit says saves $78 a year, and Pro is $790 billed annually, saving $158. A free plan covers up to 10,000 subscribers, and both paid plans start with a 14-day free trial.",
    summary: "Start on the free plan or a trial, let your list settle into a subscriber tier, and only then switch to annual billing, because Kit prices every plan by subscriber count and upgrades you automatically when you outgrow a tier.",
    best: "The best published Kit (ConvertKit) saving is annual billing, marked save 17% on the pricing page: Creator is $390 billed annually at 1,000 subscribers, saving $78 a year, and Pro is $790, saving $158. Kit's billing help describes the same deal as 12 months for the price of 10. Check your subscriber tier first, because the plan price rises with list size.",
    related: ["beehiiv", "mailerlite", "systeme-io", "brevo"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Freemium", description: "Kit, formerly ConvertKit, is an email marketing platform for creators with landing pages, forms, automations, paid newsletters and digital product sales.", features: ["Landing pages and opt-in forms", "Visual automations and email sequences", "Subscriber tagging and segmentation", "Paid newsletters and digital products", "Creator recommendations network"], longDescription: "Kit, formerly ConvertKit, is built for creators who grow and monetise an email list. The Free plan covers up to 10,000 subscribers with unlimited landing pages, forms and broadcasts, plus the ability to sell digital products and subscriptions. Creator adds visual automations, sequences, integrations and removal of Kit branding, and Pro adds deliverability reporting, engagement scoring, unlimited users and a referral system. Paid plans are priced by subscriber count, billed monthly or annually, with a 14-day free trial and free migration from other platforms." },
    sources: [
      { label: "Kit billing help: annual plans and refunds", url: "https://help.kit.com/en/articles/2502679-billing-at-kit" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 17% with annual billing (Creator $390 a year, saving $78, at 1,000 subscribers)", terms: "Kit's pricing page offers a Monthly or Annual toggle marked save 17%. At 1,000 email subscribers Creator is $390 billed annually (save $78 per year) and Pro is $790 billed annually (save $158 per year). Prices rise with subscriber count. Existing monthly customers can switch from Account & Billing, and annual payments follow the same refund policy as monthly ones.", sourceUrl: "https://kit.com/pricing" },
    ],
    options: [
      ["Free plan", "New lists up to 10,000 subscribers", "No automations or sequences, and one user"],
      ["Creator, annual", "Creators who need automations and sequences", "The subscriber tier you expect to stay in for a year"],
      ["Pro, annual", "Established businesses needing analytics and team access", "Whether deliverability reporting and unlimited users justify the higher tier"],
    ],
    sections: [
      ["Where the 17% comes from", "Kit's pricing toggle labels annual billing as save 17%, and the plan cards show the yearly price with the saving spelled out. At 1,000 subscribers Creator is $390 billed annually, saving $78 a year, and Pro is $790, saving $158. The billing help article describes the same arrangement more simply: annual plans give 12 months for the price of 10. The saving scales with your tier, so a larger list saves more in absolute terms."],
      ["Use the free plan and trial first", "Kit's Free plan is not a trial: it lets you build an audience of up to 10,000 subscribers with unlimited landing pages, forms and broadcasts, and it can even sell digital products. Creator and Pro each come with a 14-day free trial that needs no credit card. That gives you time to rebuild your forms and automations, or to use Kit's free migration service on a paid plan, before you decide whether a year up front makes sense."],
      ["How subscriber tiers affect the bill", "Every paid plan is priced by subscriber count. If you go over your tier, Kit upgrades you automatically to the next one, and upgrades are pro-rated. If you clean your list and drop below a tier, a Switch to a lower tier link appears in Account & Billing, and the lower price starts on your next billing date. Downgrades are never pro-rated or refunded, so on an annual plan a downgrade waits until the end of the paid year."],
      ["Refunds on annual plans", "Kit's refund policy is the same for monthly and annual plans: a full refund within 30 days of your first payment, and no refunds after that. Because the annual plan is discounted, that 30-day window is your only safety net for a year's payment. If you are still unsure about deliverability or automations after the trial, pay monthly for a cycle or two and use the in-app Switch to Annual and Save button once you are confident."],
      ["Switching billing and cancelling", "Moving from monthly to annual is self-serve in Account & Billing. Going the other way requires a message to support, and the switch only happens at the end of the annual cycle. You can cancel at any time and keep access until the end of the period already paid for, after which the account drops to the Free plan. Plan the renewal date on an annual subscription carefully, because the next charge is the full year at your then-current tier."],
    ],
    redeem: [
      "Create a free Kit account or start the 14-day trial of Creator or Pro without a card.",
      "Import or grow your list until you know which subscriber tier you will sit in.",
      "Switch the pricing toggle to Annual, or click Switch to Annual and Save in Account & Billing if you already pay monthly.",
      "Note the renewal date and the 30-day refund window that follows your first payment.",
    ],
    eligibility: [
      ["Annual discount", "Any customer on Creator or Pro choosing annual billing."],
      ["Free plan", "Lists of up to 10,000 subscribers."],
      ["Refunds", "A full refund within 30 days of the first payment, on monthly or annual plans."],
    ],
    troubleshooting: [
      ["The annual price is higher than the headline", "Headline prices are for 1,000 subscribers; a larger list moves you to a higher tier."],
      ["You want to go back to monthly billing", "Contact Kit support; the change takes effect at the end of the current annual cycle."],
    ],
    notes: [
      "Kit pricing page (reviewed 2026-12-22): Monthly or Annual toggle marked save 17%; at 1,000 subscribers Creator is $390 billed annually (save $78 per year) and Pro $790 billed annually (save $158 per year); Creator and Pro include a 14-day free trial.",
      "Kit billing help article: switching to annual is promoted as 2 months free, annual plans offer 12 months for the price of 10, and annual payments get a full refund only within 30 days of the first payment.",
    ],
    faqs: [
      ["Does Kit (ConvertKit) have an annual discount?", "Yes. Kit's pricing page marks annual billing as save 17%; at 1,000 subscribers Creator is $390 a year, saving $78 compared with paying monthly."],
      ["Is there a Kit or ConvertKit promo code?", "No public promo code is published on Kit's pricing or billing pages. The published savings are the annual discount, the free plan and the 14-day trial."],
      ["Can I get a refund on a Kit annual plan?", "Yes, within 30 days of your first payment. Kit's billing help says annual payments follow the same refund policy as monthly, with no refunds after that window."],
    ],
  },
  {
    slug: "creatify", name: "Creatify", url: "https://creatify.ai/pricing",
    searchTitle: "Creatify Discount: Yearly Standard Plan at $10 a Month",
    meta: "Creatify pricing checked on the official page: Standard is $10 a month billed yearly instead of $15, and Business from $136 a month yearly instead of $195.",
    intro: "Creatify's regular annual saving shows on its pricing page: Standard costs $10 a month billed yearly instead of $15, and Business starts from $136 a month billed yearly instead of $195. Pro and Ultra were carrying a time-limited holiday price when this guide was reviewed, so those sale figures are left out.",
    summary: "Credits, not the plan name, decide value on Creatify. Estimate how many videos and images you will generate each month at the models and resolutions you use, then pick the smallest plan that covers it and pay yearly only once that usage is stable.",
    best: "The clearest standing Creatify saving is yearly billing on Standard, listed at $10 a month billed yearly against $15, with 55 credits a month. Teams can price Business from $136 a month billed yearly against $195. Pro and Ultra showed a holiday sale on review day, which renews at the sale price for new subscriptions but ends soon, so compare credits and the regular yearly cost first.",
    related: ["predis-ai", "photoroom", "pixelcut", "heygen"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Freemium", description: "Creatify is an AI ad creation platform that turns product links, scripts and prompts into video and image ads with AI actors, templates and an ad agent.", features: ["URL-to-video ad generation", "AI actors and custom avatars", "Image and carousel ads", "Ad Agent and ad launcher", "Model playground with third-party video models"], longDescription: "Creatify generates video and image ads from product links, scripts and prompts, using realistic AI actors, custom avatars, ad templates and a playground of video and image models. Its Ad Agent and Max assistant can research competitors, create variations and launch ads on connected ad accounts. Plans run on monthly credits: a Free plan with 10 credits a month and watermarked exports, Standard, Pro and Ultra for individuals, and Business for teams, with yearly billing priced below monthly and an API for developers." },
    sources: [
      { label: "Creatify pricing and plan FAQ", url: "https://creatify.ai/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Standard at $10 a month billed yearly instead of $15", terms: "Creatify's pricing page lists Standard at $15, or $10 a month billed yearly, with 55 credits a month, videos up to 2 minutes and watermark removal. This price carried no holiday badge on review day. Credits are consumed at different rates by different models, resolutions and clip lengths.", sourceUrl: "https://creatify.ai/pricing" },
      { type: "Annual billing", saving: "Business from $136 a month billed yearly instead of $195", terms: "The Business tab lists plans from $195, or $136 a month billed yearly, with 1,500 to 6,100 credits a month depending on the credit tier, 10 seats and 10 brand spaces. Larger needs, API volume discounts and SSO go through Creatify's enterprise sales team.", sourceUrl: "https://creatify.ai/pricing" },
    ],
    options: [
      ["Free plan", "Testing the tools", "10 credits a month and watermarked exports"],
      ["Standard, yearly", "One person making a few ads a month", "55 credits a month and one generation at a time"],
      ["Business, yearly", "Teams and agencies managing several brands", "Credit tier, seats and brand spaces"],
    ],
    sections: [
      ["The regular yearly saving", "Creatify shows the monthly list price struck through next to the yearly price on each plan card. For Standard that is $15 against $10 a month billed yearly, and for Business it is $195 against $136 a month billed yearly. Those two figures carried no sale badge when this guide was reviewed, so they are the best evidence of the standing yearly discount. Both are charged as a year up front, so the total commitment is twelve times the monthly figure."],
      ["Why the Pro and Ultra prices are excluded", "On the day of review the pricing page ran a holiday sale: Pro and Ultra were marked down for new annual subscriptions, with a countdown and an end date of December 31. Creatify says sale subscriptions renew at the same price, which may be attractive, but the offer disappears within days and is not a standing discount. After the sale ends, check the regular yearly price for Pro and Ultra rather than relying on any figure captured during it."],
      ["Credits decide the real cost", "Each plan comes with a monthly credit allowance, and Creatify warns that higher resolution and longer clips use more credits while some workflows cost less. The plan cards translate credits into examples, such as 84 short Boreal-H3 clips or 11 avatar videos a month on Standard. Work out which models you will actually use; a premium third-party video model can exhaust a small allowance after a handful of generations, which changes the plan you need."],
      ["Rollover and plan changes", "Unused credits roll over for one extra month and then expire, so buying a larger plan than you need does not bank credits for later. You can change plans at any time, which starts a new billing cycle, and unused credits from the old plan stay available through the new cycle. Credits from the Free plan cannot be carried into a paid plan, so do not stockpile free credits expecting them to transfer."],
      ["Cancelling and renewals", "Creatify lets you cancel at any time, and the subscription stays active until the end of the billing cycle you have paid for. On a yearly plan that means the whole year, so treat the annual price as a firm commitment and set a reminder before the renewal date. The refund policy sits in Creatify's terms of service rather than on the pricing page; read it before paying for a year rather than assuming a refund window."],
    ],
    redeem: [
      "Try the Free plan's 10 monthly credits on the models and ad formats you plan to use.",
      "Estimate monthly credit use at your usual resolution and clip length, and choose the smallest plan that covers it.",
      "Select yearly billing on the plan card, ignoring any time-limited sale label, and confirm the yearly total at checkout.",
      "Set a reminder before the renewal date and check how many credits you actually used.",
    ],
    eligibility: [
      ["Yearly pricing", "Any customer choosing yearly billing on Standard, Pro, Ultra or Business."],
      ["Free plan", "All accounts; 10 credits a month with watermarked exports."],
      ["Enterprise and API volume", "Custom credits, seats and API volume discounts through Creatify's sales team."],
    ],
    troubleshooting: [
      ["Your credits ran out early", "Premium models and longer clips cost more credits; switch models or move up a plan rather than buying the largest tier blindly."],
      ["Free credits did not carry over to your paid plan", "Free-plan credits are separate and cannot be transferred to a paid plan."],
    ],
    notes: [
      "Creatify pricing page (reviewed 2026-12-22): Standard is $15, or $10 a month billed yearly with 55 credits a month; Business starts from $195, or $136 a month billed yearly with 1,500 to 6,100 credits a month.",
      "Same page: the Free plan includes 10 monthly credits with watermarked exports, and unused paid-plan credits roll over for one extra month, then expire. Holiday pricing on Pro and Ultra is excluded.",
    ],
    faqs: [
      ["Does Creatify have an annual discount?", "Yes. Yearly billing costs less than monthly: Standard is $10 a month billed yearly instead of $15, and Business starts from $136 a month billed yearly instead of $195."],
      ["Is there a Creatify coupon code?", "No public coupon code is published on Creatify's pricing page. Short holiday sales appear at times, but the standing saving is yearly billing."],
      ["Do Creatify credits roll over?", "Partly. Unused paid-plan credits roll over for one extra month and then expire, and Free-plan credits cannot be moved into a paid plan."],
    ],
  },
  {
    slug: "hiver", name: "Hiver", url: "https://hiverhq.com/pricing/hiver-omni",
    searchTitle: "Hiver Discount: 95% Off Year One for Startups",
    meta: "Hiver discounts checked on official pages: startups get 95% off Pro in year one, 50% in year two and 25% in year three; annual billing saves up to 30%.",
    intro: "Hiver publishes two real savings. Its startup program takes 95% off the Pro plan in the first year, 50% in the second and 25% in the third, for startups that have raised under $10 million with 15 or fewer employees. Everyone else saves on annual billing, which lists Growth at $25 per user a month instead of $35.",
    summary: "If you are an early-stage startup, apply to the startup program before buying anything, because it beats every other Hiver price. Otherwise trial the Elite features, pick the lowest plan that covers your workflow, and pay annually for the seats you are sure of.",
    best: "The best Hiver discount is the startup program: 95% off Hiver Pro in year one, 50% in year two and 25% in year three, for 5 seats plus $50 of AI credits a month, if you have raised under $10 million and have 15 or fewer employees. Other teams save with annual billing, such as Growth at $25 per user a month versus $35 monthly, before seat and AI usage costs.",
    related: ["bigin", "guideflow", "snov-io", "zendesk"],
    profile: { isNew: false, categorySlug: "crm-sales", pricingModel: "Free Trial", description: "Hiver is a customer support platform for shared inboxes, ticketing, automation and omnichannel workflows, available as Hiver Omni or inside Gmail.", features: ["Shared inboxes and ticketing", "Omnichannel support across email, chat and voice", "Automations and SLAs", "AI agents for resolution and replies", "Analytics and customer portal"], longDescription: "Hiver gives support, finance and operations teams shared inboxes, ticket assignment, SLAs, automations and reporting, either as the standalone Hiver Omni platform or as a helpdesk inside Gmail. Plans are priced per user, with Growth, Pro and Elite tiers billed monthly or annually, and AI features such as Frontline Agent and Assist Agent billed by usage. New accounts get a trial of the Elite plan, and startups that meet Hiver's funding and headcount limits can apply for a three-year discount on the Pro plan." },
    sources: [
      { label: "Hiver help: purchasing your Hiver subscription", url: "https://help.hiverhq.com/admin-setup/manage-subscription?product=hiver-omni" },
      { label: "Hiver in Gmail pricing", url: "https://hiverhq.com/pricing/hiver-in-gmail" },
    ],
    savings: [
      { type: "Organization offer", saving: "Startups: 95% off Hiver Pro in year 1, 50% in year 2 and 25% in year 3", terms: "Hiver for Startups covers 5 seats on the Pro plan for three years, with $50 in free AI credits every month; extra seats get the same discount for the program year. Startups must have raised less than $10 million, have 15 employees or fewer and not already be Hiver customers. The discount applies to monthly or annual billing, AI usage beyond the credits is billed at standard rates, and the discount ends after year 3.", sourceUrl: "https://hiverhq.com/startup" },
      { type: "Annual billing", saving: "Growth at $25 per user a month billed annually instead of $35 monthly", terms: "Hiver's pricing page lists Growth at $25 or $35, Pro at $55 or $65 and Elite at $85 or $95 per user per month on annual or monthly billing. Hiver's subscription help says annual billing offers up to 30% discount. Seats are bought in quantities of 2 or 5, then in steps of 5.", sourceUrl: "https://hiverhq.com/pricing/hiver-omni" },
    ],
    options: [
      ["Hiver for Startups", "Startups under $10 million raised with 15 or fewer staff", "New customers only; the discount steps down each year"],
      ["Growth, annual", "Small teams that need a shared inbox and basic automation", "Seat quantities of 2, 5, then multiples of 5"],
      ["Pro or Elite, annual", "Teams needing SLAs, a customer portal, API access or SSO", "Add-on and AI usage charges on top of seats"],
    ],
    sections: [
      ["How the startup program works", "Hiver for Startups is unusually generous and clearly written. Qualifying startups get 5 seats on the Pro plan at 95% off in the first year, 50% off in the second and 25% off in the third, plus $50 of free AI credits each month. Extra seats get the same discount for whichever program year you are in. After year 3 the discount ends and you either continue at the standard price or move to another plan."],
      ["Who qualifies for the startup price", "The eligibility rules are short: your startup must have raised less than $10 million, have 15 employees or fewer, and not currently be a Hiver customer. You apply by starting a free trial and contacting support, and if you have already started a trial you can still ask for the discount during it. Past participants have to check with Hiver before rejoining. The discount covers Pro on monthly or annual billing, but AI usage beyond the monthly credits is billed at standard rates."],
      ["Annual billing for everyone else", "Teams that do not qualify still save by paying annually. The pricing page lists Growth at $25 per user a month on annual billing against $35 monthly, Pro at $55 against $65, and Elite at $85 against $95. Hiver's help article describes annual billing as offering up to 30% discount, which matches the Growth gap most closely. The same per-user prices apply to Hiver Omni and to Hiver in Gmail, so choose the product by workflow rather than price."],
      ["Seats and how they are billed", "Hiver bills by seats purchased, not active users. Seats come in quantities of 2 or 5 and then in increments of 5, and anyone with a pending invitation uses a seat. Adding seats mid-cycle triggers a prorated charge. Reducing seats lowers the cost only from the next renewal date, with no refund or credit for the current period, so on an annual plan it pays to size the seat count carefully before you buy rather than trimming later."],
      ["AI features and the trial", "Growth includes $500 in AI credits, and further AI use is billed per event: for example Frontline Agent is charged per verified resolution and Assist Agent per eligible conversation. Customer Intelligence is an add-on charged per user per month. New accounts get a 7-day free trial with full access to the Elite plan, which is useful for testing, but remember that the plan you buy afterwards may lack Elite-only features such as skill-based routing or SSO."],
    ],
    redeem: [
      "Startups: start a free trial, then contact Hiver support to apply for the startup program before paying.",
      "Other teams: use the 7-day Elite trial to confirm which plan's features you actually need.",
      "In Admin Panel, Settings, Plans & Billing, switch the toggle to annual, choose the plan and pick the seat quantity.",
      "Before each renewal, review seat count and AI usage, since seat reductions only lower the next invoice.",
    ],
    eligibility: [
      ["Startup program", "Raised less than $10 million, 15 employees or fewer, and not a current Hiver customer."],
      ["Annual billing", "Any team buying a Hiver plan through self checkout or sales."],
      ["Purchasing", "Only Hiver admins can buy or change plans and billing."],
    ],
    troubleshooting: [
      ["You already started a trial before applying", "You can still apply; contact Hiver support during the trial to have the startup discount applied."],
      ["Removing users did not reduce your bill", "Removing a user frees a seat but does not change the charge; reduce the seat count, which applies from the next renewal."],
    ],
    notes: [
      "Hiver for Startups page (reviewed 2026-12-22): 95% off Hiver Pro in the first year, 50% in the second and 25% in the third, for 5 seats, with $50 in free AI credits every month; startups must have raised less than $10 million and have 15 employees or fewer.",
      "Hiver Omni pricing page: Growth $25, Pro $55 and Elite $85 per user a month on annual billing, versus $35, $65 and $95 monthly; Growth includes $500 in AI credits, and new accounts get a 7-day free trial of the Elite plan.",
      "Hiver subscription help: annual billing offers up to 30% discount; seats are bought in quantities of 2 or 5, then in increments of 5.",
    ],
    faqs: [
      ["Does Hiver have a startup discount?", "Yes. Hiver for Startups gives 95% off Pro in year one, 50% in year two and 25% in year three, for startups that have raised under $10 million and have 15 or fewer employees."],
      ["How much does Hiver save on annual billing?", "Hiver's help center says annual billing offers up to 30% discount; on the pricing page Growth is $25 per user a month annually versus $35 monthly."],
      ["Is there a Hiver free trial?", "Yes. New accounts get a 7-day free trial with access to the Elite plan, after which you choose a paid plan and seat quantity."],
    ],
  },
  {
    slug: "morgen-calendar", name: "Morgen Calendar", url: "https://www.morgen.so/pricing",
    searchTitle: "Morgen Calendar Discount: 50% Off Yearly & 25% for Students",
    meta: "Morgen Calendar pricing checked on the official page: Pro is $15 a month billed yearly, saving 50% on $30 monthly, and students and nonprofits get 25% off.",
    intro: "Morgen's pricing page makes its savings easy to read: Morgen Pro costs $15 a month billed yearly, which it says saves 50% compared with $30 billed monthly. Teams pay $10 per seat a month billed yearly, and students, academics and nonprofits get 25% off Morgen Pro on request.",
    summary: "Use the 14-day trial without a card, then choose yearly billing if you will plan with Morgen every day. Students, academics and nonprofit staff should ask for the 25% code before subscribing, and teams of two or more should price the team plan.",
    best: "The best published Morgen Calendar saving is yearly billing, which the pricing page says saves 50%: Morgen Pro is $15 a month billed yearly instead of $30 monthly. Teams get a lower per-seat price of $10 a month billed yearly, with a 2-seat minimum, and students, academics and nonprofits can request 25% off Morgen Pro by emailing from an institutional address during the trial.",
    related: ["akiflow", "sunsama", "motion-calendar"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Free Trial", description: "Morgen combines calendars, task time blocking, scheduling links and an AI planner, with individual or team subscriptions and request-based education and nonprofit discounts.", features: ["Multiple calendar management", "Task time blocking", "AI Planner", "Scheduling links", "Team workflows"], longDescription: "Morgen brings Google, Outlook, iCloud and Fastmail calendars together with tasks from tools such as Todoist, Notion, ClickUp and Linear, so you can time-block your day in one view. Its planner fits tasks around meetings and re-plans when the day changes, scheduling links read real availability, and calendar sync copies personal events to a work calendar. There is one plan, Morgen Pro, on desktop, mobile and the web, plus a team plan, all starting with a 14-day free trial that needs no card." },
    sources: [
      { label: "Morgen FAQs", url: "https://www.morgen.so/faq" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 50%: Morgen Pro $15 a month billed yearly instead of $30 monthly", terms: "Morgen's pricing page lists Morgen Pro at $15 a month billed yearly and says this saves 50% compared with $30 billed monthly. Paddle bills in euros in the eurozone and US dollars elsewhere, with the same amounts and taxes included. Monthly subscribers can move to yearly later from the billing page, with the yearly price reduced pro rata.", sourceUrl: "https://www.morgen.so/pricing" },
      { type: "Team discount", saving: "Team plan at $10 per seat a month billed yearly, or $25 billed monthly", terms: "The pricing FAQ says teams pay $10 per seat a month billed yearly or $25 per seat billed monthly, with a minimum of 2 seats. One person holds the billing, and adding or removing someone is charged or refunded pro rata.", sourceUrl: "https://www.morgen.so/pricing" },
      { type: "Education offer", saving: "25% off Morgen Pro for students and academics", terms: "Morgen's pricing FAQ says students and academics get 25% off Morgen Pro. Start the trial, then email connect@morgen.so from your institution's address to receive a code.", sourceUrl: "https://www.morgen.so/pricing" },
      { type: "Nonprofit discount", saving: "25% off Morgen Pro for nonprofits", terms: "The same FAQ extends the 25% discount to nonprofits. Start the trial and email Morgen from the organisation's address to request the code; the page does not list further eligibility checks.", sourceUrl: "https://www.morgen.so/pricing" },
    ],
    options: [
      ["Morgen Pro, yearly", "Individuals who plan their day in Morgen", "That you will use it for the full year"],
      ["Team plan", "Two or more people sharing calendars and booking links", "A minimum of 2 seats and one billing owner"],
      ["Student, academic or nonprofit code", "People with an institutional email address", "Request the code during the trial, before subscribing"],
    ],
    sections: [
      ["One plan, two prices", "Morgen keeps things simple: there is one plan, Morgen Pro, with every feature and integration included, and no free tier. The only pricing decision for an individual is the billing period. Yearly billing is $15 a month, and monthly billing is $30, which the pricing page presents as a 50% saving for paying yearly. If you are going to plan every working day in Morgen, the yearly option halves the cost."],
      ["How the 14-day trial ends", "Every new account starts with a 14-day trial of the full product, and no card is needed. On day 14 Morgen asks you to pick yearly or monthly billing; if you choose neither, nothing is charged and the app locks until you subscribe. That makes it safe to test the planner, task integrations and scheduling links properly, and it also gives students and nonprofit staff time to request their discount code before paying."],
      ["The 25% education and nonprofit code", "Students, academics and nonprofits get 25% off Morgen Pro. The process is manual: start the trial, then email connect@morgen.so from your institution's or organisation's address and Morgen sends a code. The pricing page does not say whether the 25% stacks with the yearly price, so ask when you request the code, and apply it before the trial ends so that your first charge is the discounted one rather than the full price."],
      ["Team pricing", "Teams pay $10 per seat a month billed yearly or $25 per seat billed monthly, with a minimum of 2 seats. That is cheaper per person than an individual yearly plan, and one person on the team holds the billing. Adding or removing someone is charged or refunded pro rata, so you do not have to buy spare seats in advance. Check that everyone's calendar provider, such as Microsoft 365 or Exchange, is allowed by your IT policy."],
      ["Refunds, cancellation and renewal", "Morgen's refund policy is straightforward: email connect@morgen.so within your first 30 days of signing up and it refunds the full amount. You can cancel at any time from the user portal in the desktop app. If you start on monthly billing and later move to yearly, the yearly price is reduced pro rata for the part of the month already paid. Note the yearly renewal date so the next annual charge does not surprise you."],
    ],
    redeem: [
      "Start Morgen's 14-day free trial; no card is needed.",
      "Students, academics and nonprofits: email connect@morgen.so from your institutional address during the trial to get the 25% code.",
      "Before day 14, choose yearly billing for Morgen Pro or the team plan, and apply any code at checkout.",
      "Note the renewal date and the 30-day refund window after you first subscribe.",
    ],
    eligibility: [
      ["Yearly saving", "Any individual choosing yearly billing for Morgen Pro."],
      ["Team plan", "Teams of at least 2 seats with one billing owner."],
      ["25% code", "Students, academics and nonprofits emailing from an institutional address."],
    ],
    troubleshooting: [
      ["The app is locked after the trial", "Morgen locks the app until you subscribe; choose yearly or monthly billing to continue."],
      ["You subscribed before getting the 25% code", "Email connect@morgen.so; the refund policy covers the full amount within 30 days of signing up."],
    ],
    notes: [
      "Morgen pricing page (reviewed 2026-12-22): Morgen Pro is $15 a month billed yearly, save 50% compared with $30 billed monthly; teams pay $10 per seat a month billed yearly or $25 per seat billed monthly, with 2 seats minimum.",
      "Same page: students, academics and nonprofits get 25% off Morgen Pro by emailing from an institutional address during the 14-day trial, and new subscribers can get a full refund within 30 days of signing up.",
    ],
    faqs: [
      ["Does Morgen Calendar have an annual discount?", "Yes. Morgen Pro is $15 a month billed yearly, which Morgen's pricing page describes as saving 50% compared with $30 billed monthly."],
      ["Does Morgen offer a student discount?", "Yes. Students, academics and nonprofits get 25% off Morgen Pro; start the trial and email connect@morgen.so from your institution's address for a code."],
      ["Is there a free version of Morgen?", "No. Morgen has one paid plan, and every new account gets a 14-day free trial with no card required before you choose yearly or monthly billing."],
    ],
  },
  {
    slug: "alitu", name: "Alitu", url: "https://alitu.com/pricing",
    searchTitle: "Alitu Discount: 2 Months Free Yearly & 20% Off for Nonprofits",
    meta: "Alitu pricing checked on its own pages: $38 a month or $380 a year (2 months free), 20% off for certified non-profits, and a 7-day free trial.",
    intro: "Alitu sells a single all-in-one podcast plan. Its help center lists it at $38 a month or $380 a year in USD, and the pricing page says paying annually gets you 2 months free. Certified non-profits can ask for 20% off, and every account starts with a 7-day free trial.",
    summary: "Make one episode during the free week, decide whether you need Alitu's hosting beyond the free download allowance, and then choose annual payment if you publish regularly. Non-profits should ask support for the discount right after creating the trial.",
    best: "The best published Alitu saving is annual payment: the help center lists $380 a year against $38 a month in USD, which the pricing page describes as 2 months free, or $32 a month billed annually. Certified non-profits can get 20% off by contacting support after starting the trial. Check hosting costs too, because hosting is free only up to 1,000 downloads a month.",
    related: ["castmagic", "zencastr", "buttondown", "descript"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Free Trial", description: "Alitu is an all-in-one podcast maker that records, cleans up, edits, transcribes and publishes episodes, with optional built-in podcast hosting.", features: ["Automatic audio cleanup and levelling", "Text and waveform editing", "Solo and remote studio recording", "Transcription and AI show notes", "Podcast hosting and website"], longDescription: "Alitu is built for podcasters who want to skip technical audio work. It records solo or remote interviews, removes background noise and hum, levels and masters audio, adds theme music and transitions, and lets you edit by text or waveform before exporting or publishing. Subscribers get transcription, AI help with titles and descriptions, royalty-free music and an optional hosting add-on that is free up to a monthly download allowance. One plan includes every feature, billed monthly or annually after a free trial." },
    sources: [
      { label: "Alitu help: free trial and subscription plans", url: "https://help.alitu.com/en/articles/5573696-free-trial-and-subscription-plans" },
    ],
    savings: [
      { type: "Annual billing", saving: "Lower price when you pay annually instead of monthly", terms: "Alitu's pricing page says paying annually gets you two months free and shows the annual plan at its monthly equivalent, billed annually. The help center lists the annual price alongside the monthly price in GBP, USD, AUD, EUR and CAD. All plans include all features, and hosting above the free download allowance is billed separately.", sourceUrl: "https://alitu.com/pricing" },
      { type: "Nonprofit discount", saving: "Discount for certified non-profits, added by support after the trial starts", terms: "Alitu's help center says its only other discount is for certified non-profits. Create a free trial first, then contact support through the chat and Alitu adds the discount to the account. The page does not describe what proof of non-profit status is required.", sourceUrl: "https://help.alitu.com/en/articles/5573696-free-trial-and-subscription-plans" },
    ],
    options: [
      ["Free week", "Testing Alitu on a real episode", "You can record, edit and even publish during the trial"],
      ["Annual plan", "Podcasters publishing on a regular schedule", "A year paid up front, with a refund window after the first charge"],
      ["Non-profit discount", "Certified non-profits", "Ask support after creating the trial"],
    ],
    sections: [
      ["What Alitu costs", "Alitu has one plan with every feature included. Its help center lists the USD price as $38 a month or $380 a year, with matching tables in pounds, euros and Australian and Canadian dollars: £32 or £320, for example. The pricing page frames the annual plan as $32 a month billed annually and says paying annually gets you 2 months free. There are no feature tiers to compare, so the only decision is monthly or annual payment."],
      ["The non-profit discount", "Alitu's help center says it offers only one other discount: 20% off for certified non-profits. You do not apply in advance. Create a free trial, then message support through the chat box and the team adds the discount to your account. The article does not say what counts as certified or which documents are checked, so have your registration details ready, and ask whether the 20% can be combined with annual payment before you pay."],
      ["The free week and the 30-day guarantee", "Every account starts with a 7-day free trial, long enough to record, edit and publish a full episode. After the free week ends and your card is charged, Alitu's guarantee gives you a full refund if you ask within 30 days of that first charge through live support chat. That safety net matters most on the annual plan, so make sure the workflow suits you during the first month after paying."],
      ["Hosting can change the total", "Hosting is optional and billed on top of the subscription. It is free up to 1,000 downloads per month, and the pricing page says it is only $10 for up to 10,000 downloads per month. If a show goes over its download limit for 2 consecutive months, Alitu asks you to move up a hosting tier. A growing show should budget for that tier, or keep its existing host, before treating the annual subscription as the whole cost."],
      ["Pausing, cancelling and renewal", "Alitu says there are no contracts, you can cancel in two clicks without speaking to anyone, and you can pause your account for up to 3 months if your show takes a break. Pausing is often cheaper than cancelling and re-subscribing for a seasonal podcast. On an annual plan, check the renewal date in your account before it arrives, because the next charge is the full yearly price."],
    ],
    redeem: [
      "Start Alitu's 7-day free trial and produce a real episode with it.",
      "Non-profits: message Alitu support from the chat after creating the trial and ask for the non-profit discount to be added.",
      "Choose monthly or annual payment, adding hosting only if you will exceed the free download allowance.",
      "Note the renewal date, and use the 30-day guarantee after your first charge if Alitu is not right for you.",
    ],
    eligibility: [
      ["Annual payment", "Any subscriber choosing annual billing."],
      ["Non-profit discount", "Certified non-profits, added by support after a free trial is created."],
      ["Refund guarantee", "A full refund within 30 days of your first charge, requested through live support."],
    ],
    troubleshooting: [
      ["The non-profit discount is not on your account", "Alitu adds it manually; contact support through the chat and mention your non-profit certification."],
      ["Hosting costs more than expected", "Free hosting covers 1,000 downloads a month; larger shows move to a paid hosting tier or can keep an external host."],
    ],
    notes: [
      "Alitu pricing page (reviewed in a browser on 2026-12-22): a single plan covering recording, cleanup, editing, transcription and publishing, sold monthly or annually after a free trial, with free hosting up to a monthly download allowance.",
      "Alitu help center: subscriptions are sold in GBP, USD, AUD, EUR and CAD, all plans include all features, and certified non-profits can ask support to add their discount after creating a free trial. Exact prices and the discount rate are quoted in the guide text.",
    ],
    faqs: [
      ["Does Alitu have an annual discount?", "Yes. Alitu's help center lists $380 a year against $38 a month in USD, and the pricing page describes annual payment as getting 2 months free."],
      ["Does Alitu offer a non-profit discount?", "Yes. Certified non-profits get 20% off; create a free trial and contact Alitu support through the chat to have it added."],
      ["Is there an Alitu free trial?", "Yes. Alitu offers a 7-day free trial, and after your first charge you can request a full refund within 30 days if it is not right for you."],
    ],
  },
  {
    slug: "namecheap", name: "Namecheap", url: "https://www.namecheap.com/promos/coupons/",
    searchTitle: "Namecheap Discount: Monthly Coupons & Cheaper Yearly Hosting",
    meta: "Namecheap savings from its own pages: monthly coupon codes for domains, and Stellar hosting that renews at $55.88 a year instead of $5.88 a month.",
    intro: "Namecheap publishes fresh coupon codes every month on its promos page, mainly for domain registrations and transfers, and its shared hosting renews for less on longer terms: Stellar renews at $5.88 a month, $55.88 for a year or $102.88 for two years, according to its knowledge base.",
    summary: "Separate the purchase into its parts: use the current month's coupon for a first-year domain registration or transfer, choose a yearly or two-year hosting term if you will keep the site, and check the renewal price because coupons apply to the first year only.",
    best: "For hosting, the best published Namecheap saving is a longer billing term: Stellar renews at $55.88 a year or $102.88 for two years, against $5.88 a month, with Stellar Plus and Stellar Business following the same pattern. For domains, Namecheap posts new coupon codes each month on its promos page, valid only for that month and for first-year registrations or transfers, not renewals.",
    related: ["hostinger", "siteground", "framer", "systeme-io"],
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Paid", description: "Namecheap is an ICANN-accredited domain registrar that also sells shared, WordPress, reseller and VPS hosting, business email and SSL certificates.", features: ["Domain registration and transfers", "Stellar shared hosting plans", "Private Email and business email", "SSL certificates", "Domain privacy and PremiumDNS"], longDescription: "Namecheap registers and transfers domains and sells the services that usually go with them: Stellar shared hosting, WordPress and VPS hosting, Private Email, SSL certificates, PremiumDNS and CDN. Shared hosting is billed monthly, yearly or every two years, with lower effective rates on longer terms, and a money-back period on new hosting orders. Each month Namecheap posts new coupon codes on its promos page, typically for first-year domain registrations and transfers plus selected products." },
    sources: [
      { label: "Namecheap knowledge base: discount coupons", url: "https://www.namecheap.com/support/knowledgebase/article.aspx/235/7/do-you-have-any-discount-coupons/" },
      { label: "Namecheap knowledge base: changing a hosting billing cycle", url: "https://www.namecheap.com/support/knowledgebase/article.aspx/83/21/how-do-i-change-my-billing-cycle/" },
    ],
    savings: [
      { type: "Annual billing", saving: "Stellar hosting renews at $55.88 a year or $102.88 for 2 years, versus $5.88 a month", terms: "Namecheap's knowledge base lists shared hosting renewal prices effective from May 19, 2026: Stellar $5.88 a month, $55.88 for 1 year or $102.88 for 2 years; Stellar Plus $7.88, $85.44 or $146.44; Stellar Business $11.88, $128.88 or $251.88. Billing cycle changes are made by Namecheap's billing team at the regular renewal price.", sourceUrl: "https://www.namecheap.com/support/knowledgebase/article.aspx/10780/22/shared-hosting-pricing-changes-may-2026/" },
    ],
    options: [
      ["Monthly coupon code", "New domain registrations and transfers", "Valid only in the stated month and for the first year"],
      ["Yearly or two-year Stellar hosting", "Sites you plan to keep running", "Renewal price for the chosen plan and term"],
      ["Monthly Stellar hosting", "Short-term or uncertain projects", "Highest effective rate; changing cycle later goes through billing support"],
    ],
    sections: [
      ["How the monthly coupons work", "Namecheap's coupons page says it posts fresh codes every month, valid only during the stated dates or while supplies last. In December 2026 the page carried codes for domain registrations and transfers, Professional Business Email and High Assurance SSL, all valid until December 31. Because those codes expire within days of this review, they are not listed here; check the page in the month you buy. Its disclaimer says promotional domain prices apply to first-year registrations and transfers only, not premium or aftermarket names."],
      ["Applying a code", "The knowledge base explains the mechanics: add the service to your cart, make sure you are signed in, open the shopping cart, enter the code in the promo field and click Apply. If the code is valid, the price adjusts before checkout. A code that fails usually belongs to a different month, a different extension or a different product, so compare it against the current coupons page rather than an old screenshot or a third-party list."],
      ["Hosting: longer terms cost less", "For shared hosting, the saving comes from the billing term. Namecheap's May 2026 pricing notice lists Stellar renewals at $5.88 a month, $55.88 for one year and $102.88 for two years. Stellar Plus renews at $7.88, $85.44 or $146.44, and Stellar Business at $11.88, $128.88 or $251.88. The hosting sales page also advertised savings of up to 71% on yearly and bi-yearly billing and a limited-time free trial, which this guide does not count as a standing discount."],
      ["Changing billing cycle later", "You cannot switch a hosting billing cycle yourself. The knowledge base says you must ask Namecheap's billing or sales team through live chat or email, the new cycle starts from the date your package was last prepaid, and the change is made at the plan's regular renewal price. On a yearly trial package, the first yearly payment after the 30-day trial is charged at the After Trial price, and later renewals follow the renewal table. Changes to trial packages are only possible after renewal."],
      ["Renewals and money back", "Coupons and promotional prices cover the first term, so the renewal price is what you pay in later years. Read the renewal table before choosing a plan, and set a reminder before each renewal invoice. Namecheap's plan comparison article says the shared hosting money-back period is 30 days, which gives you a short window to cancel a new hosting order that does not suit you. Domain registrations follow their own refund rules."],
    ],
    redeem: [
      "Open Namecheap's coupons page in the month you buy and copy the code for your product and extension.",
      "Add the domain, hosting plan or other product to your cart while signed in to your Namecheap account.",
      "Enter the code in the cart's promo field, click Apply and check the adjusted price and the hosting term before checkout.",
      "Note the renewal price for your plan and term, since coupons apply to the first year only.",
    ],
    eligibility: [
      ["Monthly coupons", "First-year registrations and transfers of the listed extensions, and selected products, during the stated month."],
      ["Longer hosting terms", "Any Stellar, Stellar Plus or Stellar Business customer choosing a yearly or two-year cycle."],
      ["Hosting money back", "New shared hosting orders, within the 30-day money-back period."],
    ],
    troubleshooting: [
      ["The coupon code is rejected", "Check that it is this month's code, that it covers your extension or product, and that you are signed in; premium and aftermarket domains are excluded."],
      ["You want to move hosting from monthly to yearly", "Contact Namecheap billing through live chat or email; the change is made at the regular renewal price."],
    ],
    notes: [
      "Namecheap knowledge base, Shared Hosting pricing changes (reviewed 2026-12-22): renewal prices from May 19, 2026 are Stellar $5.88 monthly, $55.88 for 1 year or $102.88 for 2 years; Stellar Plus $7.88, $85.44 or $146.44; Stellar Business $11.88, $128.88 or $251.88.",
      "Namecheap knowledge base, Shared Hosting plans comparison: the shared hosting money-back period is 30 days.",
      "Namecheap knowledge base, discount coupons: Namecheap publishes monthly coupons for domain registrations and transfers on its promos page, applied in the shopping cart while signed in.",
    ],
    faqs: [
      ["Does Namecheap have coupon codes?", "Yes. Namecheap posts new coupon codes on its promos page every month, mostly for first-year domain registrations and transfers. Each code is valid only for the stated month."],
      ["Is Namecheap hosting cheaper yearly?", "Yes. Namecheap's knowledge base lists Stellar renewals at $55.88 a year or $102.88 for two years, compared with $5.88 a month on monthly billing."],
      ["Do Namecheap coupons work on renewals?", "No. The coupons page says promotional domain prices apply to first-year registrations and transfers only, so renewals are charged at the regular price."],
    ],
  },
  {
    slug: "siteground", name: "SiteGround", url: "https://www.siteground.com/web-hosting.htm",
    searchTitle: "SiteGround Discount: Up to 77% Off Your First Hosting Term",
    meta: "SiteGround pricing checked on its own pages: StartUp from $3.99 a month for the first 12 months, renewing at $17.99, plus a 30-day money-back guarantee.",
    intro: "SiteGround's sales page shows introductory prices for a prepaid first term, marked up to 77% off: StartUp is $3.99 a month, GrowBig $6.69 and GoGeek $10.69, each prepaid for 12 months and renewing at $17.99, $29.99 and $44.99 a month. Its knowledge base lists the regular rates, which fall the longer you prepay.",
    summary: "Treat the introductory price as a first-term discount and budget for the renewal rate. Choose the plan by site count and features, prepay as long as you are confident, and remember the 30-day money-back guarantee covers new shared hosting orders.",
    best: "The best published SiteGround saving is the introductory price on a new shared hosting plan: StartUp at $3.99 a month, GrowBig at $6.69 and GoGeek at $10.69 for a prepaid 12-month first term, renewing at $17.99, $29.99 and $44.99. At renewal, a longer prepaid period lowers the regular monthly rate, so compare 12- and 24-month terms before the first term ends.",
    related: ["hostinger", "kinsta", "cloudways", "namecheap"],
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Paid", description: "SiteGround provides shared WordPress and web hosting, plus cloud hosting, with daily backups, staging and its own caching tools.", features: ["Shared WordPress and web hosting", "Free daily backups", "Staging on GrowBig and GoGeek", "Built-in caching and free CDN", "Free SSL and email"], longDescription: "SiteGround sells shared web, WordPress and WooCommerce hosting on Google Cloud infrastructure in three plans, StartUp, GrowBig and GoGeek, plus cloud and reseller hosting. Every plan includes free daily backups, SSL, CDN, email and multilevel caching, with on-demand backups and staging from GrowBig up and Git staging and white-label access on GoGeek. New customers see discounted introductory prices for a prepaid first term, after which plans renew at regular rates that depend on the length of the prepaid period." },
    sources: [
      { label: "SiteGround current regular rates by term", url: "https://www.siteground.com/kb/current-rates-shared-hosting-plans" },
      { label: "SiteGround refund policy", url: "https://www.siteground.com/kb/do_i_get_a_refund" },
    ],
    savings: [
      { type: "Annual billing", saving: "Introductory price for the first prepaid term, then the regular renewal rate", terms: "SiteGround's web hosting page shows each shared plan at a discounted introductory monthly price for a prepaid first term, next to the regular price it renews at. The discount applies to new signups only; renewals are charged at the regular rate for the plan and prepaid period.", sourceUrl: "https://www.siteground.com/web-hosting.htm" },
      { type: "Annual billing", saving: "Lower regular monthly rate on longer prepaid terms", terms: "SiteGround's knowledge base lists regular rates by plan and prepaid period, and says a 24-month period has a lower monthly rate than a 1-month or 12-month period. Prices exclude VAT, GST and other sales tax.", sourceUrl: "https://www.siteground.com/kb/current-rates-shared-hosting-plans" },
    ],
    options: [
      ["StartUp, first term", "One website with modest traffic", "Renews at the regular StartUp rate after the first term"],
      ["GrowBig, first term", "Several sites, or one that needs staging and on-demand backups", "Regular renewal rate and storage needs"],
      ["GoGeek, first term", "Larger sites and agencies needing Git staging and white-label access", "The higher renewal rate and priority support"],
    ],
    sections: [
      ["Introductory price versus renewal", "SiteGround's headline discount is an introductory price for new customers. In a browser on review day the web hosting page showed StartUp at $3.99 a month, GrowBig at $6.69 and GoGeek at $10.69, each prepaid for 12 months, with savings labels of 76 to 77 percent. The same cards state the renewal rates: $17.99, $29.99 and $44.99 a month. The first-term price is real, but the renewal rate is what the site costs from year two."],
      ["Regular rates by prepaid term", "SiteGround's knowledge base lists the regular prices by plan and term. StartUp is $24.99 a month on monthly billing, $17.99 a month on a 12-month term and $14.99 on 24 months. GrowBig runs $34.99, $29.99 and $24.99, and GoGeek $49.99, $44.99 and $39.99, with a 3-month GoGeek option at the monthly rate. Prices exclude VAT and sales tax. When the introductory term ends, a 24-month renewal is the cheapest regular option."],
      ["Choosing the right plan", "StartUp hosts one website with 10 GB of storage, which suits a personal site or a small business brochure. GrowBig allows unlimited websites with 50 GB and adds on-demand backups, faster PHP and staging. GoGeek raises storage to 100 GB and adds Git staging, private DNS, white-label access and priority support. Because renewal prices scale with the plan, buy the tier you need for the next two years rather than the most powerful one available at the intro price."],
      ["Refunds and the money-back guarantee", "SiteGround's refund policy gives a full refund within 30 days of activation for shared hosting and within 14 days for cloud hosting. Renewals can be refunded in full if you cancel within 30 days of the renewal payment before the renewal term starts, or partially, less the first month, if it has already started. Domain name fees, paid support and third-party services are not refundable, and a domain waived as part of a promotion may still be charged on cancellation."],
      ["Planning for renewal", "Put the end of the first term in your calendar as soon as you buy. Before it arrives, decide whether to keep the same plan, move to a smaller one, or prepay a longer regular term to lower the monthly rate. If the site has outgrown shared hosting, compare SiteGround's cloud plans with alternatives before the renewal invoice is issued, since refunds on renewals are time-limited and cancellations are made through the Client Area."],
    ],
    redeem: [
      "Pick StartUp, GrowBig or GoGeek on SiteGround's web hosting page based on site count, storage and staging needs.",
      "Choose the prepaid period at checkout and confirm the introductory price and the stated renewal rate.",
      "Use the 30-day money-back window on new shared hosting to confirm the plan suits your site.",
      "Before the first term ends, compare regular 12- and 24-month renewal rates in the knowledge base and renew or change plan.",
    ],
    eligibility: [
      ["Introductory price", "New SiteGround shared hosting signups, for the first prepaid term."],
      ["Longer-term regular rates", "Any shared hosting customer choosing a longer prepaid period at renewal."],
      ["Money-back guarantee", "New shared hosting orders within 30 days of activation; cloud hosting within 14 days."],
    ],
    troubleshooting: [
      ["Your renewal invoice is much higher than the first payment", "The first term used an introductory price; renewals use the regular rate, which is lower on longer prepaid terms."],
      ["Your refund was less than expected", "Domain fees, paid support and third-party services are not refundable, and a renewal refund after the term starts deducts the first month."],
    ],
    notes: [
      "SiteGround web hosting page (reviewed in a browser on 2026-12-22): StartUp, GrowBig and GoGeek are each shown with a discounted introductory monthly price for a prepaid first term and the regular price they renew at; exact prices are quoted in this guide's text.",
      "SiteGround knowledge base: regular shared hosting rates depend on plan and prepaid period and exclude VAT or GST; new shared hosting orders have a money-back guarantee, and domain fees are not refundable. Refund periods are set out in the guide text.",
    ],
    faqs: [
      ["Does SiteGround have a discount?", "Yes. New customers get an introductory price for the first prepaid term, such as StartUp at $3.99 a month for 12 months, after which it renews at $17.99 a month."],
      ["How much does SiteGround cost after the first year?", "SiteGround's knowledge base lists regular StartUp rates of $17.99 a month on a 12-month term and $14.99 on 24 months, with GrowBig and GoGeek priced higher."],
      ["Does SiteGround offer a refund?", "Yes. New shared hosting orders have a 30-day money-back guarantee and cloud hosting 14 days; domain fees and paid support are not refunded."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_15: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
