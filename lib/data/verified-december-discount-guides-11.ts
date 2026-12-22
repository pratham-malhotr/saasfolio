import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Eleventh December batch: developer platforms, cloud hosts, AI tools and security
// apps that Search Console already shows SaaSFolio for through their old directory
// stubs (noindexed on 2026-11-05 but still collecting impressions for "<brand>
// discount", "coupon", "promo code" and "pricing" searches). Every saving below was
// read on the provider's own pricing, startup, education or help pages on
// 2026-12-22. Startup credits, annual-billing savings, included credits and
// education waivers are quoted as published; anything a page does not state is
// described as such rather than estimated. Seasonal sales are excluded.
const REVIEWED_AT = "2026-12-22";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "supabase", name: "Supabase", url: "https://supabase.com/pricing",
    searchTitle: "Supabase Discount & Coupon: $10/mo Compute Credits Included",
    meta: "Supabase pricing checked on the official page: paid plans include $10/mo in compute credits covering one Micro instance, plus a free plan. No promo code.",
    intro: "Supabase does not publish coupon codes, but every paid plan includes $10/mo in compute credits, which Supabase says is enough to cover one Micro instance. The Free plan costs nothing and allows 2 active projects.",
    summary: "Build on the Free plan until a project needs to stay awake or outgrows the free limits, then move to Pro and size compute so the included credits absorb your first instance.",
    best: "The most useful published Supabase saving is the compute credit built into paid plans: Pro starts from $25 a month and includes $10/mo in compute credits, so the first Micro instance (listed at $10) is effectively covered. There is no public coupon, student or startup credit amount on Supabase's own pages.",
    related: ["convex", "neon", "turso", "vercel"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Supabase is an open source Postgres development platform with authentication, storage, edge functions, realtime and vector search in one project.", features: ["Managed Postgres database", "Built-in auth with row-level security", "S3-compatible file storage", "Edge Functions", "Realtime and pgvector support"], longDescription: "Supabase gives each project a dedicated Postgres database plus authentication, file storage, serverless Edge Functions, realtime subscriptions and vector search, all managed from one dashboard. Developers can use one module or the whole suite, and the platform is open source and portable. Pricing combines a plan fee with hourly compute, starting with a free tier for small projects. Paid plans include $10/mo in compute credits that cover one Micro instance." },
    sources: [
      { label: "Supabase pricing", url: "https://supabase.com/pricing" },
      { label: "Supabase for Startups", url: "https://supabase.com/solutions/startups" },
    ],
    savings: [
    ],
    options: [
      ["Free plan", "Side projects and prototypes", "Projects pause after 1 week of inactivity and only 2 can be active"],
      ["Pro with included compute credits", "A single production app on a Micro instance", "Whether one Micro instance is enough, or the credit only offsets a bigger size"],
      ["Team plan", "Companies that need SSO, SOC2 reports or longer backups", "The jump in base price compared with Pro"],
    ],
    sections: [
      ["How the compute credit works", "Supabase bills each project's dedicated Postgres instance by the hour on top of the plan fee. The pricing calculator shows the arithmetic: a Pro subscription plus one Micro instance, minus the compute credit, leaves only the plan fee. Choose a Small or Medium instance and the credit still applies, but only as an offset against the higher hourly price, so the bill grows from the first upgrade."],
      ["When the Free plan stops being enough", "The Free plan is generous on API requests and monthly active users, but Supabase pauses free projects after 1 week of inactivity and limits you to 2 active projects. For a demo that nobody visits for a week, that pause is the practical reason to upgrade, more than storage or bandwidth limits."],
      ["Adding projects costs more than the credit", "Pro includes the first project; each additional project starts from the price of its compute instance. Because the included credit covers roughly one Micro instance across the organization, a second production project means paying for its compute in full. Pausing development projects when they are idle is the cheapest way to keep several environments around."],
      ["Keeping usage bills predictable", "Pro has a spend cap switched on by default, which stops usage beyond the plan's quota rather than billing it. That is a sensible guard while you learn your traffic pattern. Turning the cap off lets the project scale, with egress, storage and monthly active users above the included amounts charged at the per-unit rates on the pricing page."],
      ["What the startup page offers", "Supabase has a Supabase for Startups page, but in this review it described the platform's features and support rather than listing credits, discounts or an application form. Companies with an AWS spend commitment can also buy Pro or Team through AWS Marketplace, which the pricing FAQ says lets eligible spend count against that commitment."],
    ],
    redeem: [
      "Start on the Free plan and confirm your app runs within 2 active projects.",
      "Upgrade the organization to Pro when a project must stay online or needs backups and email support.",
      "Keep the first project on a Micro instance so the included compute credits cover it, and check the usage page before resizing.",
      "Leave the spend cap on until you know your traffic, then review the monthly invoice; cancelling Pro returns credits for unused time in the billing month to the organization.",
    ],
    eligibility: [
      ["Compute credits", "Included automatically on paid plans; no application."],
      ["Free plan limits", "2 active projects; inactive free projects pause after a week."],
      ["Coupons", "No public coupon or promo code is published by Supabase."],
    ],
    troubleshooting: [
      ["The invoice is higher than the plan fee", "Check the compute size of each project; the credit covers about one Micro instance, and extra projects or larger sizes are billed hourly."],
      ["A free project went offline", "Free projects pause after 1 week of inactivity; restore it from the dashboard or move it to a paid plan."],
    ],
    notes: [
      "Supabase pricing (reviewed 2026-12-22): paid plans include $10/mo in compute credits, enough to cover one Micro instance, which is listed at $10 a month.",
      "The same page lists the Free plan at $0 / month with a limit of 2 active projects, Pro from $25 / month and Team from $599 / month.",
    ],
    faqs: [
      ["Is there a Supabase promo code?", "No. Supabase does not publish promo or coupon codes; the published saving is the $10/mo in compute credits included on paid plans."],
      ["Is Supabase free to use?", "Yes. The Free plan is $0 a month with 2 active projects, 500 MB database size and 50,000 monthly active users, but free projects pause after a week of inactivity."],
      ["Does Supabase have startup credits?", "No published amount. The Supabase for Startups page reviewed describes the platform but lists no credits or discount."],
    ],
  },
  {
    slug: "ovhcloud", name: "OVHcloud", url: "https://startup.ovhcloud.com/en/",
    searchTitle: "OVHcloud Startup Discount: Up to €100,000 in Cloud Credits",
    meta: "OVHcloud Startup Program checked on the official pages: €10,000 in free cloud credits for 12 months at Start level, up to €100,000 at Scale level.",
    intro: "The OVHcloud Startup Program gives selected pre-seed and seed startups €10,000 of free cloud credits for 12 months, and series-A and later companies up to €100,000. Both levels add free engineering time and access to OVHcloud's market and funding events.",
    summary: "Apply from the country site that matches your business address with the OVHcloud account you will use for billing, because vouchers are tied to that account and cannot be moved later.",
    best: "The best published OVHcloud saving is the Startup Program. The Start level gives pre-seed and seed startups €10,000 of free cloud credits and 6 hours with an engineer over 12 months; the Scale level gives series-A and later companies up to €100,000 of credits and up to 20 hours of engineering time.",
    related: ["digitalocean", "hostinger", "aws", "google-cloud"],
    billingModel: "usage",
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Paid", description: "OVHcloud is a European cloud provider offering public cloud, bare metal servers, hosted private cloud, VPS, web hosting and domains.", features: ["Public cloud and managed Kubernetes", "Bare metal dedicated servers", "Hosted private cloud", "VPS and web hosting", "Anti-DDoS protection included"], longDescription: "OVHcloud runs its own data centres and sells public cloud instances, managed databases, bare metal servers, hosted private cloud, VPS, web hosting and domain names. The company emphasises data sovereignty for European customers and transparent pricing with little or no egress charges. Products are billed hourly or monthly depending on the service. Startups and scaleups can apply to the OVHcloud Startup Program for up to €100,000 in free cloud credits." },
    sources: [
      { label: "OVHcloud Startup Program", url: "https://startup.ovhcloud.com/en/" },
      { label: "Start level for startups", url: "https://startup.ovhcloud.com/en/startups/" },
      { label: "Scale level for scaleups", url: "https://startup.ovhcloud.com/en/scaleups/" },
      { label: "Startup Program FAQ", url: "https://startup.ovhcloud.com/en/faq-support/" },
    ],
    savings: [
      { type: "Organization offer", saving: "€10,000 in free cloud credits for 12 months (Start level)", terms: "OVHcloud's Start level page gives selected pre-seed and seed startups 12 months of access to build on OVHcloud for free, with €10,000 of credits to spend on public cloud and hosted private cloud, 6 hours of 1-on-1 consultation with an engineer, standard support, social media visibility and mentoring.", sourceUrl: "https://startup.ovhcloud.com/en/startups/" },
      { type: "Organization offer", saving: "Up to €100,000 in free cloud credits (Scale level)", terms: "OVHcloud's Scale level page offers selected series-A (and beyond) funded startups and scaleups 12 months on OVHcloud with up to €100,000 of free credits for public cloud and hosted private cloud, up to 20 free hours with an engineer, business support and help from the sales team with personalised quotes. The amount is set after OVHcloud assesses the expected infrastructure spend.", sourceUrl: "https://startup.ovhcloud.com/en/scaleups/" },
    ],
    options: [
      ["Start level", "Pre-seed and seed startups", "That the project has launched and has a functional website"],
      ["Scale level", "Series-A and later startups and scaleups", "Your expected 12-month infrastructure spend, which sets the credit amount"],
      ["Pay-as-you-go without the program", "Companies that are not accepted", "Hourly versus monthly pricing on the products you use"],
    ],
    sections: [
      ["Two levels, one application", "OVHcloud uses a single application for both levels and decides which one fits. Pre-seed and seed companies are considered for Start, with a fixed €10,000 of credits; series-A companies and beyond can be considered for Scale, where the credit is up to €100,000 and depends on an assessment of what you will spend over the 12 months. OVHcloud says it replies within a week."],
      ["What improves an application", "The FAQ lists what makes acceptance more likely: a launched project, support from an incubator or accelerator, a working website, a detailed solution and business model in the form, a description of technical requirements and how OVHcloud fits, and at least one successful fundraising. A careful, complete form matters because the program is selective rather than automatic."],
      ["Pick the account carefully", "Vouchers attach to the OVHcloud customer account entered in the application, and OVHcloud says you cannot switch the application to another account afterwards. It specifically advises against using a personal account. Create a company account first, and select the country site matching your business address before pressing Apply. If the startup has several legal entities, decide in advance which one will hold the cloud contract."],
      ["Where the credits can be spent", "Both levels describe the credits as usable on OVHcloud public cloud and hosted private cloud. That covers most infrastructure a startup would run, but check before planning around them for other product lines such as domains or web hosting. The engineering hours are meant to help you size infrastructure so the bill stays manageable once the program ends."],
      ["Not exclusive with other cloud programs", "OVHcloud states that the program imposes no exclusivity, so a startup already in a competitor's credit program can still apply. That makes it practical to run a workload on both and compare price-to-performance before committing, which is one of the arguments OVHcloud itself makes for its euro-denominated vouchers."],
    ],
    redeem: [
      "Create a company OVHcloud account (not a personal one) and select the country site that matches your business address.",
      "Apply once through the Startup Program homepage; OVHcloud decides between Start and Scale level.",
      "Complete the form in detail, including business model, funding and technical requirements; expect an answer within 7 days.",
      "Once accepted, use the vouchers and engineering hours to size your setup, and before the 12 months end, price your workload at standard hourly or monthly rates or plan to scale it down to control ongoing costs.",
    ],
    eligibility: [
      ["Start level", "Selected pre-seed and seed startups."],
      ["Scale level", "Selected series-A (and beyond) funded startups and scaleups."],
      ["Account", "Vouchers are tied to the OVHcloud account named in the application and cannot be transferred."],
      ["Exclusivity", "None; members of other cloud startup programs can apply."],
    ],
    troubleshooting: [
      ["You applied with the wrong OVHcloud account", "The FAQ says the account cannot be switched after applying; contact the Startup Program team before using the vouchers."],
      ["You expected €100,000 but received less", "Scale credits are up to €100,000 and set from an assessment of your 12-month spend; ask for the assessment details."],
    ],
    notes: [
      "OVHcloud Start level (reviewed 2026-12-22): selected pre-seed and seed startups get 12 months with €10,000 of free cloud credits and 6 hours of 1-on-1 time with an engineer.",
      "OVHcloud Scale level: series-A and later startups and scaleups get up to €100,000 of free cloud credits for 12 months; the FAQ says applicants receive a response within 7 days.",
    ],
    faqs: [
      ["Does OVHcloud have a startup program?", "Yes. The OVHcloud Startup Program gives €10,000 in free cloud credits for 12 months at Start level and up to €100,000 at Scale level."],
      ["How long does OVHcloud take to approve a startup application?", "Partly predictable: the FAQ says you will receive a response within 7 days of submitting the application."],
      ["Is there an OVHcloud promo code for startups?", "No. Startup credits are issued as Startup Program vouchers on your OVHcloud account after acceptance; the event code field on the form is optional and carries no specific advantage."],
    ],
  },
  {
    slug: "trigger-dev", name: "Trigger.dev", url: "https://trigger.dev/pricing",
    searchTitle: "Trigger.dev Discount & Coupon: $5/Month Free Credits",
    meta: "Trigger.dev pricing checked on the official page: a Free plan with $5/month in usage credits, and paid plans whose fee is returned as included credits.",
    intro: "Trigger.dev's Free plan includes $5 of usage credits every month with no credit card, and its paid plans include credits equal to the plan fee: $10 on Hobby and $50 on Pro. There is no public coupon code.",
    summary: "Develop and test on the Free plan, since runs in the DEV environment are not charged, and upgrade only when production usage regularly exceeds the $5 monthly credit.",
    best: "The best published Trigger.dev saving is its credit structure: the Free plan gives $5 a month in usage credits, Hobby ($10 a month) includes $10 of credits and Pro ($50 a month) includes $50, so the subscription fee is spent on compute rather than lost. Enterprise customers can negotiate custom discounts, and the project is open source if you would rather self-host.",
    related: ["inngest", "vercel", "railway", "sentry"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Trigger.dev is an open source platform for long-running background tasks, scheduled jobs and AI agents written in TypeScript, with managed workers and observability.", features: ["Durable tasks with no timeouts", "Queues and concurrency controls", "Scheduled tasks (cron)", "Realtime updates to your frontend", "Run tracing and observability"], longDescription: "Trigger.dev lets developers write background jobs and AI agent workflows as TypeScript tasks in their own codebase, then runs them on managed workers with retries, checkpointing and no maximum duration. It includes queues, schedules, webhooks, realtime streaming to the frontend and detailed run traces. Billing is per second of compute plus a small per-run charge, and the code is open source under Apache 2.0 for self-hosting. Every plan includes monthly usage credits, starting with $5 a month on the Free plan." },
    sources: [
      { label: "Trigger.dev pricing", url: "https://trigger.dev/pricing" },
    ],
    savings: [
    ],
    options: [
      ["Free plan", "Development and small production workloads", "Whether $5 of monthly compute covers your runs"],
      ["Hobby", "Side projects that need more schedules and longer logs", "The $10 credit and 7 days of log retention"],
      ["Pro", "Teams running production tasks", "Seat, concurrency and branch add-on prices beyond the included amounts"],
      ["Self-hosting", "Teams that prefer to run their own workers", "The operational cost of running it yourself"],
    ],
    sections: [
      ["Why the credits matter", "Trigger.dev bills per second of compute plus $0.000025 per run. On paid plans the monthly fee is matched by included credits, so a Hobby or Pro customer whose usage sits within those credits pays only the plan price. The plan choice is really about limits such as concurrency, schedules, log retention and team size, with compute largely prepaid."],
      ["Development runs are free", "The pricing page states that runs in the DEV environment are not charged. That means local development with the CLI and hot reloading does not consume the Free plan's $5. Only deployed environments draw down credits, which makes the free tier go further for teams still building."],
      ["What happens when credits run out", "The behaviour differs by plan. On Free, tasks stop until you upgrade once the $5 is used. On Hobby and Pro, tasks keep running and usage past the included credits is billed at the compute rates. Billing alerts can be set in organization settings, with standard thresholds from 75% of your budget upwards, which is worth doing before the first big batch job."],
      ["Waiting does not cost compute", "Trigger.dev checkpoints a task when it waits on subtasks or on a delay longer than 5 seconds, and that idle time does not count as compute. For workflows that pause for hours or days, such as email sequences or human approvals, this is a larger saving than any discount would be."],
      ["The open source route", "Trigger.dev is open source under the Apache 2.0 licence and has a self-hosting guide. Self-hosting removes the plan fee but moves the cost to your own infrastructure and maintenance time, so it suits teams that already run container platforms rather than those trying to avoid ops. Teams with health data can add the HIPAA BAA option on Hobby or Pro instead, which the pricing page lists as a separate monthly add-on rather than part of the plan fee."],
    ],
    redeem: [
      "Sign up for the Free plan; no credit card is required.",
      "Develop locally with the CLI, since DEV environment runs are not charged.",
      "Set billing alerts in organization settings before deploying production tasks.",
      "Upgrade to Hobby or Pro when the $5 monthly credit is regularly exhausted, and review included credits against usage each month; downgrade, or cancel a paid plan before it renews, if usage drops.",
    ],
    eligibility: [
      ["Free credits", "Every Free plan account; no card required."],
      ["Included credits", "Hobby and Pro include credits equal to the plan fee each month."],
      ["Custom discounts", "Listed for Enterprise contracts; terms are not published."],
    ],
    troubleshooting: [
      ["Tasks stopped on the Free plan", "The $5 monthly credit is used up; upgrade to keep running or wait for the next month's credit."],
      ["The bill exceeds the plan price", "Usage past included credits is billed at compute rates; check machine sizes, since larger machines cost more per second."],
    ],
    notes: [
      "Trigger.dev pricing (reviewed 2026-12-22): the Free plan is $0 /month with $5 / month free credits, 20 concurrent runs and 5 team members.",
      "Hobby is $10 /month with $10 / month credits included, and Pro is $50 /month with $50 / month credits included; Enterprise lists custom discounts.",
    ],
    faqs: [
      ["Is there a Trigger.dev coupon code?", "No. Trigger.dev does not publish coupon codes; its pricing gives the Free plan $5 a month in usage credits and returns paid plan fees as included credits."],
      ["Is Trigger.dev free?", "Yes. The Free plan costs $0 a month and includes $5 of usage credits, 20 concurrent runs and 5 team members, with no credit card required."],
      ["Can I self-host Trigger.dev?", "Yes. Trigger.dev is open source under the Apache 2.0 licence and publishes a self-hosting guide."],
    ],
  },
  {
    slug: "koyeb", name: "Koyeb", url: "https://www.koyeb.com/pricing",
    searchTitle: "Koyeb Startup Discount: Up to $30k in Compute Credits",
    meta: "Koyeb Startup Program checked on the official pages: up to $30k in compute credits for seed-stage startups and up to 50% off with saving plans.",
    intro: "Koyeb's Startup Program offers up to $30k in free compute credits for its Standard and GPU instances, aimed at seed-stage companies. Its pricing page also lists saving plans that cut up to 50% off on-demand prices for long-term reservations.",
    summary: "Apply to the startup program before committing to a paid plan, and note that Koyeb is joining Mistral AI, so confirm the program is still accepting applications when you apply.",
    best: "The best published Koyeb saving is the Startup Program: up to $30k in free compute credits usable on Standard and GPU instances, plus onboarding and priority support, for startups in a partner accelerator or that have raised between $1M and $5M. Companies with steady workloads can also ask about saving plans, which Koyeb says reach up to 50% off on-demand pricing.",
    related: ["fly-io", "railway", "northflank", "heroku"],
    billingModel: "usage",
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Paid", description: "Koyeb is a serverless platform for deploying apps, AI inference, sandboxes and databases on CPUs and GPUs with per-second billing and autoscaling.", features: ["Serverless CPU and GPU instances", "Autoscaling and scale-to-zero", "Per-second billing", "Git push or container deploys", "Managed Postgres"], longDescription: "Koyeb deploys applications, APIs, AI inference endpoints and databases on high-performance infrastructure from a git push or a container image, with autoscaling across several regions. GPUs and CPUs are billed by the second, on top of a Pro, Scale or Enterprise plan. In 2026 Koyeb announced it is joining Mistral AI, while stating the platform will continue operating. Seed-stage startups can apply for up to $30k in compute credits through the Koyeb Startup Program." },
    sources: [
      { label: "Koyeb pricing", url: "https://www.koyeb.com/pricing" },
      { label: "Koyeb Startup Program announcement", url: "https://www.koyeb.com/blog/koyeb-for-startups-accelerate-with-credits-for-high-performance-infrastructure" },
      { label: "Koyeb is joining Mistral AI", url: "https://www.koyeb.com/blog/koyeb-is-joining-mistral-ai-to-build-the-future-of-ai-infrastructure" },
    ],
    savings: [
      { type: "Organization offer", saving: "Up to $30k in free compute credits for startups", terms: "Koyeb's startup program post says startups can receive up to $30k of free compute credits for Standard and GPU instances, plus onboarding with a solutions engineer, priority support in a dedicated Slack channel, migration help and early access to features. The program targets seed-stage companies that are part of a partner accelerator or have raised between $1M and $5M from VCs; others are reviewed case by case.", sourceUrl: "https://www.koyeb.com/blog/koyeb-for-startups-accelerate-with-credits-for-high-performance-infrastructure" },
      { type: "Team discount", saving: "Up to 50% off on-demand prices with saving plans", terms: "Koyeb's pricing page states that long-term reservations get up to 50% off the on-demand price through saving plans, arranged by contacting Koyeb. The reservation length and the discount for each term are not published.", sourceUrl: "https://www.koyeb.com/pricing" },
    ],
    options: [
      ["Koyeb Startup Program", "Seed-stage startups in a partner accelerator or with $1M to $5M raised", "That the program is still open after the Mistral AI transition"],
      ["Saving plans", "Teams with predictable, long-running workloads", "The reservation term and the actual percentage offered"],
      ["Pro plan at list price", "Small production apps", "The $10 of included compute against your usage"],
    ],
    sections: [
      ["What the startup credits cover", "Koyeb says the credits can be used on its Standard and GPU instances, which covers both ordinary web services and GPU inference. Up to $30k is a ceiling rather than a fixed grant, and the post does not state how long the credits last, so ask for the expiry date when you are accepted and plan GPU usage around it."],
      ["Who Koyeb is looking for", "The program is described as designed for seed-stage companies: either part of a partner accelerator or having raised between $1M and $5M from VCs. Koyeb also says it reviews other applications case by case and encourages bootstrapped startups to apply, so falling outside the funding band is not an automatic rejection."],
      ["The Mistral AI change", "In a 2026 post Koyeb announced it is joining Mistral AI and expects to become part of Mistral Compute. It says the platform will continue operating and that existing organizations on existing plans will see no change, but new users can only sign up for Pro and above. The startup program announcement dates from 2024, so confirm it is still accepting applications before relying on it."],
      ["Saving plans for steady workloads", "For workloads that run all month, Koyeb's saving plans offer up to 50% off on-demand prices in exchange for a long-term reservation. The pricing page does not publish the terms, so treat 50% as the best case and request a quote for your instance types before comparing it with startup credits or another provider."],
      ["Plans and included compute", "Each Koyeb plan includes some compute: the pricing page lists $10 of included compute on Pro and $100 on Scale, on top of the monthly fee, while Enterprise is custom. Startup credits come on top of this, so the practical question is which plan's user, service and support limits you need. Scale adds AWS regions, Slack cross-connect and a 99.9% uptime SLA, which matter more for production traffic than for an early prototype."],
    ],
    redeem: [
      "Check that your company fits the seed-stage criteria, or prepare a case for review if you are bootstrapped.",
      "Apply through the Koyeb Startup Program link; Koyeb says it replies within the week.",
      "Once accepted, confirm how long the credits last and which instance types they cover.",
      "Before the credits run out, price your workload on your plan at on-demand rates or ask about a saving plan, and scale down or cancel services you no longer need to keep ongoing costs in check.",
    ],
    eligibility: [
      ["Stage", "Seed-stage companies in a partner accelerator, or that raised $1M to $5M from VCs."],
      ["Other applicants", "Reviewed case by case; bootstrapped startups are encouraged to apply."],
      ["Plans for new users", "New sign-ups are limited to Pro and above during the Mistral AI transition."],
    ],
    troubleshooting: [
      ["You cannot find a free tier", "Koyeb says new users can only sign up for Pro and above while it joins Mistral AI; existing plans are unchanged."],
      ["Your startup credit is below $30k", "The program offers up to $30k; the amount is set when your application is reviewed."],
    ],
    notes: [
      "Koyeb pricing (reviewed 2026-12-22) lists the early stage startup offer as up to $30k in credits and states that long-term reservations get up to 50% off the on-demand price.",
      "The startup program post targets seed-stage companies in a partner accelerator or that raised between $1M and $5M; the pricing page lists Pro at $29 /mo with $10 included compute and Scale at $299 /mo with $100 included compute.",
    ],
    faqs: [
      ["Does Koyeb have a startup program?", "Yes. The Koyeb Startup Program offers up to $30k in free compute credits for Standard and GPU instances, aimed at seed-stage startups."],
      ["Is Koyeb still available after joining Mistral AI?", "Yes. Koyeb says the platform will continue operating and existing plans are unchanged, though new users can only sign up for Pro and above."],
      ["Is there a Koyeb promo code?", "No. Koyeb does not publish promo codes; its published savings are startup credits of up to $30k and saving plans of up to 50% off on-demand prices."],
    ],
  },
  {
    slug: "dify-ai", name: "Dify", url: "https://dify.ai/education",
    searchTitle: "Dify Student Discount: Free Professional Plan for Education",
    meta: "Dify for Education checked on the official page: Yearly Professional plan fee waived for verified students and educators, plus 17% off annual billing.",
    intro: "Dify for Education waives the subscription fee on the Yearly Professional plan for verified students, teachers and school staff. Everyone else can save 17% by billing annually.",
    summary: "Link your Dify account to a current school-issued email before applying, because verification relies on that address and benefits are tied to it.",
    best: "The best published Dify saving is Dify for Education: users who complete Education Verified get a subscription fee waiver on the Yearly Professional plan, with Professional features but the Sandbox plan's 200 AI credits and community support. Non-education buyers save 17% by billing annually, with Professional listed at $590 per workspace a year.",
    related: ["n8n", "make", "chatgpt", "claude-ai"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Dify is an open source platform for building AI agents, chatbots and agentic workflows with a visual builder, knowledge bases and support for many model providers.", features: ["Visual workflow and agent builder", "RAG knowledge pipelines", "Bring your own model API keys", "Plugin marketplace", "Cloud or self-hosted Community Edition"], longDescription: "Dify lets teams design AI applications such as chatbots, agents and multi-step workflows on a visual canvas, connect them to knowledge bases and publish them as web apps or APIs. It works with many model providers, including your own API keys, and has a marketplace of tools and plugins. Dify Cloud has a free Sandbox and paid Professional and Team plans, while the Community Edition can be self-hosted for free. Verified students and educators can get the Yearly Professional plan's fee waived through Dify for Education." },
    sources: [
      { label: "Dify for Education", url: "https://dify.ai/education" },
      { label: "Dify pricing", url: "https://dify.ai/pricing" },
    ],
    savings: [
      { type: "Education offer", saving: "Subscription fee waived on the Yearly Professional plan", terms: "Dify's education FAQ states that eligible users who complete Education Verified receive a subscription fee waiver that applies only to the Yearly Professional plan. Education workspaces include Professional features and resources except AI credits and support: they get the Sandbox allowance of 200 AI credits in total with no monthly reset, and documentation and community support only. Applicants must be at least 18, currently enrolled or employed as a teacher or administrator, and use a valid school-issued email.", sourceUrl: "https://dify.ai/education" },
      { type: "Annual billing", saving: "Save 17% with annual billing", terms: "Dify's pricing page shows Bill Annually with Save 17%, listing Professional at $590 per workspace a year and Team at $1590 per workspace a year. Prices exclude applicable taxes.", sourceUrl: "https://dify.ai/pricing" },
    ],
    options: [
      ["Dify for Education", "Current students, teachers and school administrators aged 18+", "That your account uses a current school-issued email"],
      ["Annual billing", "Developers and teams paying for Professional or Team", "That you will use the workspace for a full year"],
      ["Community Edition", "Schools and teams that can self-host", "Server and maintenance costs instead of a subscription"],
    ],
    sections: [
      ["What the education waiver includes", "The waiver applies to the Yearly Professional plan only. Education workspaces get Professional features and resources, such as more apps, knowledge storage and team members, but not Professional's monthly AI credits or ticket support. Instead they receive 200 AI credits in total that do not reset. Once those are used, you continue by adding your own model provider API key."],
      ["Verification runs through your school email", "Dify verifies primarily through a school-issued email linked to your Dify account. Personal addresses, alumni-only addresses and proof of past enrollment are not accepted for a new application. Dify may restrict a whole school domain if it sees abuse, and says it cannot make individual exceptions while such a restriction is active. If your school email does not work, the FAQ points you to Dify support."],
      ["Keeping the benefit after you leave", "Verified users can keep Education Verified status after graduating or leaving the institution, as long as the original email stays active, unchanged and linked to the same Dify account. Changing your account email can lead Dify to revoke the status, and the new address does not inherit it, so leave the verified email in place."],
      ["The annual saving for everyone else", "Dify's pricing page shows a 17% saving for annual billing on its Cloud plans. Professional is listed per workspace per year, with 5,000 AI credits a month and 3 team members; Team adds more members and apps. Because the price is per workspace, consolidate projects into one workspace where you can before paying annually. Annual plans are paid up front for the year, so set a reminder before the renewal date."],
      ["The free self-hosted alternative", "For schools and institutions, Dify points to its Community Edition, which is free and self-hosted for controlled on-campus deployment. That avoids per-workspace fees entirely but requires someone to run and update the servers, so it suits institutions with IT support more than individual students."],
    ],
    redeem: [
      "Make sure your Dify account uses your current school-issued email address.",
      "Apply for Education Verified from the Dify for Education page and provide proof of enrollment or employment if asked.",
      "Once verified, activate the Yearly Professional plan with the fee waived and add your own model API key for use beyond the 200 included AI credits.",
      "Keep the verified email unchanged on your account; if you later pay for a plan, compare annual billing at 17% off before each renewal.",
    ],
    eligibility: [
      ["Age", "At least 18 years old."],
      ["Status", "Currently enrolled, or employed as a teacher or school administrator."],
      ["Email", "A valid school-issued email linked to your Dify account; personal and alumni-only addresses are not accepted."],
      ["Scope", "The waiver applies only to the Yearly Professional plan."],
    ],
    troubleshooting: [
      ["Your school email is rejected", "Dify may restrict domains it cannot verify reliably; contact support@dify.ai as the FAQ suggests."],
      ["AI credits ran out", "Education workspaces get 200 credits in total with no reset; configure your own model provider API key to continue."],
    ],
    notes: [
      "Dify for Education (reviewed 2026-12-22): Education Verified users receive a subscription fee waiver that applies only to the Yearly Professional plan, with 200 AI credits in total and community support.",
      "Dify pricing (reviewed 2026-12-22) shows Bill Annually Save 17%, with Professional at $590 per workspace / year and Team at $1590 per workspace / year.",
    ],
    faqs: [
      ["Does Dify have a student discount?", "Yes. Dify for Education waives the subscription fee on the Yearly Professional plan for verified students and educators aged 18 or over."],
      ["Does Dify offer an annual discount?", "Yes. Dify's pricing page shows a 17% saving for annual billing, with Professional at $590 per workspace a year."],
      ["Is there a Dify coupon code?", "No. Dify does not publish coupon codes; the education waiver is applied after Education Verified approval."],
    ],
  },
  {
    slug: "directus", name: "Directus", url: "https://directus.com/pricing",
    searchTitle: "Directus Discount: Free via the Open Innovation Grant",
    meta: "Directus pricing checked on the official page: free self-hosting for organizations under $5M revenue via the Open Innovation Grant, plus yearly savings.",
    intro: "Directus gives organizations with under $5M in annual revenue and fewer than 50 employees full access at no software cost through its Open Innovation Grant. Paid plans are cheaper on yearly billing, with Core at $89 a month billed yearly against $99 monthly.",
    summary: "Check the Open Innovation Grant first, because a qualifying team can self-host every feature for free; only buy Core or Team if you exceed the revenue or headcount limits.",
    best: "The best published Directus saving is the Open Innovation Grant: organizations under $5M in annual revenue with fewer than 50 employees get a fully permissive licence with no feature limits, free when self-hosted or $99 a month for cloud hosting. Larger companies save by billing yearly, for example Team at $499 a month with an annual commitment instead of $599 monthly.",
    related: ["retool", "airtable", "netlify", "vercel"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Free Trial", description: "Directus is a backend and headless CMS that wraps any SQL database with REST and GraphQL APIs, a no-code data studio, automation flows and AI access.", features: ["Instant REST and GraphQL APIs", "No-code data studio", "Automation Flows", "Granular role-based access", "Self-hosted or Directus Cloud"], longDescription: "Directus connects to a SQL database and generates APIs and an admin app for it, so teams can manage content and data without building a custom back office. It includes automation flows, fine-grained permissions, an AI assistant and MCP access for AI models. Directus can be self-hosted on every tier or run on Directus Cloud. Organizations under $5M in revenue and 50 employees can use it free through the Open Innovation Grant." },
    sources: [
      { label: "Directus pricing", url: "https://directus.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "Open Innovation Grant: free for organizations under $5M revenue", terms: "Directus's pricing FAQ states that organizations under $5M in annual revenue and fewer than 50 employees qualify for fully permissive access to Directus at no software cost, with no feature limits. Self-hosted is completely free; cloud hosting is $99 a month for hosting only. Applications go through the grant link on the pricing page.", sourceUrl: "https://directus.com/pricing" },
      { type: "Annual billing", saving: "Core at $89/mo billed yearly instead of $99 monthly", terms: "Directus lists Core at $89 a month billed yearly or $99 monthly, and Team at $499 a month with an annual commitment ($5,988 a year) or $599 a month on a rolling monthly basis; the Team card shows $588 a month billed yearly including cloud. Directus Cloud adds $89 a month billed yearly, or $99 monthly, on Core and Team. Paid plans have a 14-day free trial.", sourceUrl: "https://directus.com/pricing" },
    ],
    options: [
      ["Open Innovation Grant", "Organizations under $5M revenue and 50 employees", "Both limits, then whether you will self-host or pay for cloud hosting"],
      ["Core, billed yearly", "Small builds within 3 seats and 25 collections", "The hard 3-seat limit and lack of SSO"],
      ["Team, billed yearly", "Production deployments needing SSO and support", "The annual commitment against the monthly premium"],
    ],
    sections: [
      ["Why the grant beats any discount", "Directus describes the Open Innovation Grant as the bridge between Core and Team. A qualifying organization gets every feature, including SSO, without the seat and collection caps on Core. Self-hosting is free, so for a small company with someone who can run a server, Directus costs nothing in licence fees."],
      ["The two limits that decide eligibility", "Directus names two conditions: under $5M in annual revenue and fewer than 50 employees. Both apply, so a 20-person company with $8M in revenue does not qualify, and nor does a 60-person nonprofit with little revenue. Once you grow past either limit, plan the move to Team or Enterprise rather than waiting for the renewal. The pricing page does not describe a separate nonprofit or education discount."],
      ["Yearly versus monthly on paid plans", "On Core the saving is $10 a month, $89 yearly against $99 monthly. On Team the gap is $100 a month, $499 with an annual commitment or $599 rolling monthly, which adds up over a year. The 14-day free trial is the time to confirm that Core's 3 seats and 25 collections are enough before signing a yearly term."],
      ["Cloud hosting is a separate line", "Directus prices the software and the cloud hosting separately. Directus Cloud adds $89 a month billed yearly or $99 monthly on Core and Team, and grant recipients pay $99 a month if they choose cloud. Self-hosting is available on every tier, so the cheapest setup is always the self-hosted one if you can manage it."],
      ["Existing customers and older pricing", "The pricing FAQ says no existing customer will be forced onto the new pricing immediately: monthly plans are grandfathered for six months, annual plans are honoured until renewal, and self-hosted licences are handled case by case at renewal. If you are on an older plan, compare your renewal quote with the grant before accepting it."],
    ],
    redeem: [
      "Check your organization's annual revenue (under $5M) and headcount (fewer than 50).",
      "If you qualify, apply for the Open Innovation Grant from the Directus pricing page and self-host for free, or add cloud hosting.",
      "If you do not qualify, start the 14-day free trial on Core or Team and test your seat and collection needs.",
      "Choose yearly billing once the plan fits, and before renewal re-check revenue and headcount in case the grant or a different tier now applies.",
    ],
    eligibility: [
      ["Revenue", "Under $5M in annual revenue for the grant."],
      ["Headcount", "Fewer than 50 employees for the grant."],
      ["Hosting", "Self-hosted free under the grant; cloud hosting is charged separately."],
      ["Trial", "Core and Team offer a 14-day free trial."],
    ],
    troubleshooting: [
      ["You need SSO but are on Core", "SSO is not available on Core or as an add-on; Team, Enterprise or the grant include it."],
      ["Your grant was not approved", "Check both conditions: under $5M revenue and fewer than 50 employees must both be true."],
    ],
    notes: [
      "Directus pricing (reviewed 2026-12-22): organizations under $5M in annual revenue and fewer than 50 employees qualify for the Open Innovation Grant; self-hosted is free and cloud hosting is $99/mo.",
      "Core is $89 / mo billed yearly or $99 monthly; Team is $499/mo with an annual commitment ($5,988/year) or $599/mo monthly; paid plans have a 14-day free trial.",
    ],
    faqs: [
      ["Is Directus free?", "Partly. Self-hosted Directus is free under the Open Innovation Grant for organizations under $5M in revenue and fewer than 50 employees; larger companies need a paid plan."],
      ["Does Directus offer a yearly discount?", "Yes. Core is $89 a month billed yearly against $99 monthly, and Team is $499 a month with an annual commitment against $599 monthly."],
      ["Is there a Directus coupon code?", "No. Directus does not publish coupon codes; its published savings are the Open Innovation Grant and yearly billing."],
    ],
  },
  {
    slug: "strapi-cloud", name: "Strapi Cloud", url: "https://strapi.io/pricing-cloud",
    searchTitle: "Strapi Cloud Discount: Save 17% Yearly & Nonprofit Codes",
    meta: "Strapi Cloud discounts checked on the official pages: save up to 17% with yearly billing, plus discount codes for open source projects and non-profits.",
    intro: "Strapi Cloud saves up to 17% when you pay yearly instead of monthly. Open source maintainers and non-profit organisations can also apply for a unique Strapi Cloud discount code.",
    summary: "If you run an OSI-licensed project or a non-profit, apply for the discount code before your first purchase; everyone else should pick a plan on monthly billing and switch to yearly once traffic is predictable.",
    best: "For most buyers the best published Strapi Cloud saving is yearly billing, which Strapi says saves up to 17%. Verified open source projects and non-profits can receive a unique discount code to apply at purchase; Strapi does not publish the size of that discount.",
    related: ["netlify", "vercel", "mintlify", "kinsta"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Paid", description: "Strapi Cloud is the managed hosting service for Strapi, the open source headless CMS, with built-in database, CDN, email and push-to-deploy.", features: ["Managed Strapi hosting", "Global CDN and custom domains", "Built-in database and email", "Push-to-deploy from Git", "Backups and multiple environments"], longDescription: "Strapi is an open source headless CMS that gives developers a customizable content API and editors a friendly admin panel. Strapi Cloud hosts Strapi projects for you, with database, asset storage, CDN, email and deployments from Git included. Plans are priced per project, with higher tiers adding environments, backups and an uptime SLA. Yearly billing saves up to 17%, and open source projects and non-profits can apply for a discount code." },
    sources: [
      { label: "Strapi Cloud pricing", url: "https://strapi.io/pricing-cloud" },
      { label: "Strapi open source and non-profit discounts", url: "https://strapi.io/discounts" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 17% with yearly billing", terms: "Strapi's Cloud pricing page shows a Yearly toggle marked save up to 17%. Monthly list prices are $35 per project for Starter, $90 for Pro and $450 for Business; extra environments cost $60 a month or $600 billed yearly on Pro, and $300 a month or $3,000 billed yearly on Business. Prices exclude local taxes.", sourceUrl: "https://strapi.io/pricing-cloud" },
      { type: "Nonprofit discount", saving: "Discount code for open source projects and non-profits", terms: "Strapi's discount application page says open source maintainers must have publicly available source code meeting the Open Source Initiative definition, and non-profits must provide proof of non-commercial status and a web presence. Applicants can choose to display a Powered by Strapi link or leave a review on G2 or SourceForge. After verification, eligible organisations receive a unique discount code to use at purchase. The discount amount is not stated.", sourceUrl: "https://strapi.io/discounts" },
    ],
    options: [
      ["Yearly billing", "Projects with steady traffic", "The plan's API request and bandwidth limits for a full year"],
      ["Open source or non-profit code", "OSI-licensed projects and registered non-profits", "Proof of licence or non-commercial status"],
      ["Self-hosted Strapi", "Teams able to run their own servers", "Hosting, backups and maintenance you take on yourself"],
    ],
    sections: [
      ["How much yearly billing saves", "Strapi's page says yearly billing saves up to 17%, roughly two months out of twelve at the best rate. The figure is a maximum, so compare the yearly total for your plan on the toggle rather than assuming the full 17%. Add-on environments show the same pattern: $60 a month on Pro, or $600 billed yearly."],
      ["Applying for the open source or non-profit code", "The program is application-based. Open source projects must meet the OSI definition, covering free distribution, source access and licensing, and link to the repository in the form. Non-profits need proof of non-commercial status and a website. Strapi asks applicants to choose a Powered by Strapi link or a G2 or SourceForge review as part of the request."],
      ["The discount size is not published", "Strapi describes the program as significant Strapi Cloud discounts but does not give a percentage. The code arrives after verification and is entered during checkout, so request it before buying a plan; asking for a discount on an existing subscription is not described on the page."],
      ["Picking the right tier", "Starter sleeps when idle and has 7 days of logs, which is fine for a small site but not for an API that must answer instantly. Pro is always on and adds weekly backups, CRON jobs and multiple environments. Business adds daily backups, a second environment and a 99.9% uptime SLA. Pay yearly only on the tier you have actually tested."],
      ["Self-hosting is the free alternative", "Strapi itself is open source under the MIT licence, so the CMS can run on your own server with no licence fee. Strapi Cloud charges for managed hosting, backups, CDN and deployments rather than for the software. For a hobby project or a team with existing infrastructure, self-hosting can cost less than any Cloud discount; for teams without ops capacity, Cloud's per-project pricing is usually simpler to budget and maintain."],
    ],
    redeem: [
      "If you maintain an open source project or run a non-profit, submit the discount application with links or proof of status.",
      "Wait for verification and the unique discount code before purchasing.",
      "On the Cloud pricing page, choose your plan and switch to Yearly to see the saving.",
      "Apply the code at checkout if you have one, and before the yearly renewal check API requests and bandwidth against your plan to avoid overage.",
    ],
    eligibility: [
      ["Open source", "Publicly available source code meeting the OSI definition."],
      ["Non-profit", "Proof of non-commercial status and a web presence."],
      ["Yearly saving", "Any customer choosing yearly billing; up to 17%."],
    ],
    troubleshooting: [
      ["You have not received a discount code", "Codes are issued after verification; reply with clearer links to your repository or non-profit documents."],
      ["The yearly saving is below 17%", "Strapi says up to 17%; the exact saving depends on the plan and add-ons."],
    ],
    notes: [
      "Strapi Cloud pricing (reviewed 2026-12-22) shows Yearly • save up to 17%, with monthly prices of $35 per project for Starter, $90 for Pro and $450 for Business.",
      "Extra environments on Pro are +$60 per environment / month, or $600 billed yearly; the discounts page says verified open source projects and non-profits receive a unique discount code.",
    ],
    faqs: [
      ["Does Strapi Cloud have a yearly discount?", "Yes. Strapi's Cloud pricing page says yearly billing saves up to 17% compared with monthly."],
      ["Does Strapi offer a nonprofit discount?", "Yes. Verified non-profits and open source projects receive a unique Strapi Cloud discount code after applying; the amount is not published."],
      ["Is there a public Strapi Cloud coupon code?", "No. Strapi does not publish a general coupon; discount codes are issued individually to verified open source projects and non-profits."],
    ],
  },
  {
    slug: "kagi", name: "Kagi", url: "https://kagi.com/pricing",
    searchTitle: "Kagi Discount: 10% Off Annual Plans & a Free Trial",
    meta: "Kagi pricing checked on the official page: 10% off with annual billing, a free trial of 100 searches, and a credit for any month you don't use your plan.",
    intro: "Kagi takes 10% off its plans when you pay annually, and offers a free trial with 100 searches. Its fair pricing policy also credits your account for any month you do not use your plan.",
    summary: "Use the 100-search trial to check Kagi replaces your current search engine, pick the plan that matches how often you search, then switch to annual billing for the 10% saving.",
    best: "The best published Kagi saving is annual billing at 10% off. On monthly billing, Starter is $5, Professional $10 and Ultimate $25 a month. Kagi's fair pricing policy adds a full credit for any billing month, or year on annual plans, in which you make no searches or AI interactions.",
    related: ["chatgpt", "claude-ai", "notion", "onepassword"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Free Trial", description: "Kagi is an ad-free, privacy-focused paid search engine with Kagi Assistant for AI chat, plus Summarize, Translate and Kagi Mail.", features: ["Ad-free, tracking-free search", "Kagi Assistant with many AI models", "Kagi Summarize and Translate", "Personalized results and site ranking", "Kagi Mail on Ultimate"], longDescription: "Kagi is a subscription search engine that shows no ads and does not track users, funding itself entirely through member fees. Plans include Kagi Assistant, which gives access to models from several AI providers, along with Summarize and Translate tools. Individual plans range from a capped Starter tier to unlimited Professional and Ultimate, with Family and Team options. Paying annually saves 10%, and unused months are credited back." },
    sources: [
      { label: "Kagi pricing", url: "https://kagi.com/pricing" },
      { label: "Kagi plan types", url: "https://help.kagi.com/kagi/plans/plan-types.html" },
    ],
    savings: [
      { type: "Annual billing", saving: "10% off with annual billing", terms: "Kagi's pricing page shows the Annually toggle as 10% off. On monthly billing, Starter is $5 a month with 300 searches, Professional is $10 a month with unlimited searches and Ultimate is $25 a month with premium AI models and Kagi Mail, plus sales tax. The plan types page notes the yearly Starter plan includes 3,600 searches for the year.", sourceUrl: "https://kagi.com/pricing" },
    ],
    options: [
      ["Free trial", "Anyone deciding whether to pay for search", "100 searches and 100 Assistant interactions in total"],
      ["Starter or Professional, billed annually", "Regular searchers settled on Kagi", "Whether 300 searches a month is enough or you need unlimited"],
      ["Ultimate, billed annually", "Heavy users of premium AI models", "Whether you will use Research mode and Kagi Mail"],
    ],
    sections: [
      ["How the annual saving works", "The 10% applies when you switch the pricing page to Annually. Kagi's monthly figures are $5 for Starter, $10 for Professional and $25 for Ultimate. Annual billing commits you for a year, but Kagi lets you upgrade or downgrade at any time with the unused balance pro-rated onto the new plan, which softens the commitment."],
      ["The fair pricing credit", "Kagi automatically credits a month in which you do not use your plan at all, applying it to the next billing cycle. On yearly plans, the plan types page says a full credit equal to the yearly price is applied if you make no searches or AI interactions for the entire billing year. It is a safety net for forgotten subscriptions rather than a discount you can plan around."],
      ["Choosing between Starter and Professional", "Starter caps you at 300 searches a month, or 3,600 for the year on the annual plan. If Kagi becomes your default search engine, most people pass 300 searches quickly, and the help page suggests Professional's unlimited searches at that point. Check your usage during the first month before buying a year of Starter."],
      ["Paying without a subscription", "Kagi supports PayPal and OpenNode for Bitcoin, which do not create a subscription; they top up account credit that funds your membership. That suits anyone who prefers not to auto-renew, though it does not change the price. Family and Team plans are priced separately on their own tabs."],
      ["Students, families and teams", "The Kagi pricing pages reviewed list no student or education discount and publish no coupon codes. The pricing page has separate Family and Team tabs, and the plan types page says adult family members can be upgraded to Ultimate features for an extra monthly fee per upgraded member. Households that share search should compare one Family plan with several individual subscriptions before committing to annual billing."],
    ],
    redeem: [
      "Sign up for the free trial and use the 100 searches as your default search engine.",
      "Pick Starter, Professional or Ultimate based on how many searches you made during the trial.",
      "Switch the pricing page to Annually to take 10% off, or pay by PayPal or OpenNode if you prefer no auto-renewal.",
      "Before the renewal date, check your search volume and downgrade, upgrade or cancel; unused balance is pro-rated when you change plans.",
    ],
    eligibility: [
      ["Annual saving", "Any individual plan billed annually; 10% off."],
      ["Trial", "New accounts get 100 searches and 100 Assistant interactions."],
      ["Students", "No student discount is listed on the pricing pages reviewed."],
    ],
    troubleshooting: [
      ["You ran out of Starter searches", "Starter includes 300 searches a month; upgrade to Professional for unlimited searches, with the unused balance pro-rated."],
      ["You were charged for a month you did not use", "Kagi credits unused months automatically to the next billing cycle; contact support@kagi.com if it does not appear."],
    ],
    notes: [
      "Kagi pricing (reviewed 2026-12-22) shows Annually - 10% off; monthly prices are $5 /mo for Starter, $10 /mo for Professional and $25 /mo for Ultimate.",
      "The trial includes 100 searches and 100 Kagi Assistant interactions, and Kagi applies a full credit for any month in which you don't use your plan.",
    ],
    faqs: [
      ["Does Kagi have a discount?", "Yes. Kagi's pricing page offers 10% off when you pay annually instead of monthly."],
      ["Is there a Kagi coupon code?", "No. Kagi does not publish coupon codes; the published savings are 10% off annual billing and a credit for unused months."],
      ["Does Kagi have a free trial?", "Yes. The free trial includes 100 searches and 100 interactions with Kagi Assistant, with access to all features."],
    ],
  },
  {
    slug: "bitwarden", name: "Bitwarden", url: "https://bitwarden.com/pricing/",
    searchTitle: "Bitwarden Discount: Families for $47.88/yr & Enterprise Perk",
    meta: "Bitwarden pricing checked on the official pages: 6 premium accounts on Families for $47.88 a year, and free sponsored Families plans for Enterprise users.",
    intro: "Bitwarden's Families plan covers up to 6 premium accounts for $47.88 a year, against $19.80 a year for a single Premium account. Enterprise plans also include a free Families plan for every user.",
    summary: "If two or more people in your household want Premium, buy one Families plan instead of separate accounts; if your employer uses Bitwarden Enterprise, check for a free Families sponsorship first.",
    best: "The best Bitwarden saving depends on who you are. Households save with Families, which gives 6 premium accounts for $47.88 a year billed annually. Employees of companies on Bitwarden Enterprise can redeem a sponsored Families plan for free for as long as they remain members. Bitwarden does not publish coupon codes.",
    related: ["onepassword", "tailscale", "auth0", "cloudflare"],
    profile: { isNew: false, categorySlug: "security", pricingModel: "Freemium", description: "Bitwarden is an open source, end-to-end encrypted password manager for individuals, families and businesses, with a free plan and self-hosting options.", features: ["End-to-end encrypted vault", "Free plan with unlimited passwords", "Integrated authenticator on Premium", "Secure sharing with Bitwarden Send", "SSO and self-hosting on Enterprise"], longDescription: "Bitwarden stores passwords, passkeys and other credentials in an end-to-end encrypted vault that syncs across devices, and its code is open source. A free plan covers core password management, while Premium adds an integrated authenticator, file attachments and emergency access. Families, Teams and Enterprise plans add sharing and administration, and Enterprise supports SSO and self-hosting. Families covers 6 premium users on one annual plan, and Enterprise includes free Families plans for its users." },
    sources: [
      { label: "Bitwarden pricing", url: "https://bitwarden.com/pricing/" },
      { label: "Sponsored Families for Members", url: "https://bitwarden.com/help/families-for-enterprise/" },
    ],
    savings: [
      { type: "Organization offer", saving: "Free Families plan for every Enterprise user", terms: "Bitwarden's pricing page lists a free Families plan for all users on Enterprise. The Sponsored Families help article says Enterprise plans can sponsor free Families plans for members, covering premium features for six users and 5 GB of storage, with no payment needed while the employee stays an active member of the sponsoring Enterprise, unless extra storage is added. Organizations can turn the benefit off by policy.", sourceUrl: "https://bitwarden.com/help/families-for-enterprise/" },
    ],
    options: [
      ["Free plan", "Individuals who only need core password management", "Whether you need the authenticator or file attachments"],
      ["Families", "Households with two or more people wanting Premium", "That everyone is happy to be in one family organization"],
      ["Sponsored Families via Enterprise", "Employees of companies on Bitwarden Enterprise", "That your employer has not disabled sponsorships"],
      ["Teams or Enterprise", "Businesses", "Per-user annual cost against the features you need"],
    ],
    sections: [
      ["Families is the household saving", "A single Premium account is $19.80 a year. Families is $47.88 a year for up to 6 people, each with full premium features, plus unlimited sharing and shared folders. Once three people in a household would otherwise each buy Premium, Families costs less, and it adds shared collections that separate Premium accounts cannot use the same way."],
      ["The Enterprise sponsorship", "Bitwarden's Enterprise plan lists a free Families plan for all users. Employees redeem it from the Free Bitwarden Families option in settings on their work account, then link a separate personal account. The plan stays free while the employee is an active member of the sponsoring Enterprise, and the personal account must be in the same region as the employer's plan."],
      ["What happens if you leave the company", "The sponsorship depends on Enterprise membership, so leaving the employer ends the free coverage; the help documentation explains next steps for that case. Because the personal vault is a separate account, your data stays yours. Plan to switch to a paid Families or Premium plan, or the free plan, when you change jobs."],
      ["Business plans are annual by default", "Bitwarden shows Teams at $4 and Enterprise at $6 per user per month, both billed annually, and says pricing is based on an annual subscription. There is no separate annual discount to claim, because the listed prices already assume yearly billing. Both business plans offer a free trial before you commit. The pricing page reviewed does not list nonprofit or education pricing, so ask Bitwarden sales if that applies to you."],
      ["The free plan is genuinely usable", "Bitwarden's free plan covers unlimited passwords across all devices and lets you share vault items with one other user through a free organization. For many individuals that is enough, and it is the first thing to try before paying for anything. Premium mainly adds the integrated authenticator, file attachments, emergency access and security reports."],
    ],
    redeem: [
      "If your employer uses Bitwarden Enterprise, log in to the web app with your work account and open Settings, then Free Bitwarden Families.",
      "Enter your personal email, accept the offer from your inbox and create or link a personal account in the same region.",
      "If you are not sponsored, start a Families trial from the pricing page and invite up to 5 other people.",
      "Before the annual renewal, check how many seats are in use; sponsored plans end if you leave the sponsoring Enterprise, so plan to switch to a paid or free plan then.",
    ],
    eligibility: [
      ["Families", "Up to 6 users, billed annually."],
      ["Sponsored Families", "Active members of an Enterprise organization that has not disabled sponsorships."],
      ["Region", "The personal account must be in the same region as the sponsoring Enterprise plan."],
      ["Coupons", "No public coupon code is published by Bitwarden."],
    ],
    troubleshooting: [
      ["Free Bitwarden Families is missing from settings", "Your organization may not be on Enterprise or may have disabled sponsorships by policy; ask an administrator."],
      ["The sponsorship will not apply to your existing Families plan", "The plan must be in the same region as the sponsoring Enterprise; contact an administrator if unsure."],
    ],
    notes: [
      "Bitwarden pricing (reviewed 2026-12-22): Premium is $1.65 per month billed annually at $19.80, and Families is $3.99 per month for up to 6 users billed annually at $47.88.",
      "Teams is $4 and Enterprise $6 per month per user billed annually; the Enterprise plan lists a free Families plan for all users.",
    ],
    faqs: [
      ["Is there a Bitwarden discount for families?", "Yes. Bitwarden Families covers up to 6 premium accounts for $47.88 a year billed annually, against $19.80 a year for one Premium account."],
      ["Do Bitwarden Enterprise users get a free personal plan?", "Yes. Enterprise plans include a free sponsored Families plan for users, free while they remain active members of the sponsoring Enterprise."],
      ["Is there a Bitwarden coupon code?", "No. Bitwarden does not publish coupon codes; its published savings are the Families plan, sponsored Families for Enterprise users and the free plan."],
    ],
  },
  {
    slug: "langsmith", name: "LangSmith", url: "https://www.langchain.com/startups",
    searchTitle: "LangSmith Startup Discount: $10K in Credits",
    meta: "LangSmith for Startups checked on the official page: $10K in credits for 1 year at Scale tier, and discounted seats for VC-backed startups at Build tier.",
    intro: "LangSmith for Startups gives startups backed by LangChain's premier VC partners $10K in credits for 1 year, and other VC-backed startups discounted seat pricing. Y Combinator companies get 2 years to use their credits.",
    summary: "Create your LangSmith account with your startup domain email before applying, then pick Scale if a LangChain premier VC partner backs you and Build otherwise.",
    best: "The best published LangSmith saving is the Scale tier of LangSmith for Startups: $10K in credits, available for 1 year, for first-time customers at Series A or earlier (up to $50M in funding) backed by a premier VC partner. Startups without a partner investor can apply for the Build tier's discounted seat pricing if they have raised at least $25K and less than $10M.",
    related: ["braintrust", "posthog", "sentry", "datadog"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "LangSmith is LangChain's platform for tracing, evaluating, deploying and improving AI agents, with observability, evals and managed agent infrastructure.", features: ["Agent tracing and observability", "Evaluations and expert feedback", "Agent Server deployment", "Sandboxes for agent-generated code", "Works with or without LangChain"], longDescription: "LangSmith, from the team behind LangChain, records traces of every agent and LLM call so developers can debug non-deterministic behaviour, run evaluations before and after releases, and collect expert feedback. It also hosts long-running agents through Agent Server, managed agents and sandboxes for running generated code. Pricing combines per-seat plans with pay-as-you-go usage, starting with a free Developer plan. Startups can apply for discounted seats or $10K in credits through LangSmith for Startups." },
    sources: [
      { label: "LangSmith for Startups", url: "https://www.langchain.com/startups" },
      { label: "LangSmith pricing", url: "https://www.langchain.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "$10K in LangSmith credits for 1 year (Scale tier)", terms: "LangChain's startup page offers the Scale tier to first-time customers at Series A (up to $50M in funding) or earlier that are backed by a LangChain premier VC partner. Benefits are $10K in LangSmith credits available for 1 year, VIP events, office hours and cohort sessions, a founders' Slack channel and a startup spotlight. The FAQ says credits arrive within a few days of applying and Y Combinator companies have 2 years to use them.", sourceUrl: "https://www.langchain.com/startups" },
      { type: "Organization offer", saving: "Discounted seat pricing for VC-backed startups (Build tier)", terms: "The Build tier gives discounted seat pricing to first-time customers with less than $10M in funding that have raised at least $25K in seed funding. It is open to startups whose VC or accelerator is not a LangChain partner. The discount percentage is not stated, and additional eligibility criteria may apply.", sourceUrl: "https://www.langchain.com/startups" },
    ],
    options: [
      ["Scale tier", "Series A or earlier startups backed by a LangChain premier VC partner", "That your investor is on the partner list"],
      ["Build tier", "VC-backed startups with $25K to under $10M raised", "The discounted seat price offered after approval"],
      ["Developer plan", "Solo builders", "Whether 1 seat and 5k base traces a month is enough"],
    ],
    sections: [
      ["Which tier fits your startup", "The deciding factor is your investor. Scale requires backing from a LangChain premier VC partner and allows companies up to Series A with up to $50M raised. Build does not need a partner investor but caps funding below $10M and requires at least $25K raised in seed funding, so bootstrapped companies without outside investment do not meet the published criteria for either tier."],
      ["How the credits work", "Scale-tier credits are available within a few days of applying and last 1 year, or 2 years for Y Combinator companies. LangSmith bills usage in LangChain Standard Units, so credits offset traces, Agent Server compute, sandboxes and other metered usage. Seats are priced separately, so check whether your seat costs are covered before assuming the whole bill is."],
      ["What Build's discount means in practice", "Build offers discounted seat pricing, but the startup page does not publish the percentage. On the public pricing page Plus is $39 per seat per month, so the saving scales with team size. Ask for the discounted rate in writing when you are approved, and compare it with staying on the free Developer plan if you are a one-person team."],
      ["Apply with the right account", "LangChain asks you to create a LangSmith account with your startup's domain email before applying, and both tiers are limited to first-time customers. If you already pay for LangSmith on another account, you may not qualify, so apply before upgrading to a paid plan."],
      ["Free usage before applying", "The pricing page lists a Developer plan with no seat cost and 5k base traces a month for one user, and during this review it noted that the plan is free for new users until 12/31. Solo founders can use that tier to instrument their agent first, then apply to the startup program once a second engineer joins and per-seat costs on Plus start to matter."],
    ],
    redeem: [
      "Check which tier applies: Scale needs a LangChain premier VC partner; Build needs $25K to under $10M raised.",
      "Create a LangSmith account using your startup's domain email.",
      "Apply for Build or Scale from the LangSmith for Startups page and follow the activation steps in the confirmation email.",
      "Track your credit balance and expiry in billing, and before the 1-year mark price your usage at standard Plus rates or reduce seats and tracing volume before renewal.",
    ],
    eligibility: [
      ["Customer status", "First-time LangSmith customers only."],
      ["Scale tier", "Series A or earlier, up to $50M raised, backed by a LangChain premier VC partner."],
      ["Build tier", "Less than $10M in funding and at least $25K raised in seed funding."],
      ["Y Combinator", "Scale-tier credits last 2 years instead of 1."],
    ],
    troubleshooting: [
      ["Your VC is not a LangChain partner", "Apply for the Build tier instead; it does not require a partner investor."],
      ["You were not approved", "LangChain notes additional eligibility criteria may apply; check that you are a first-time customer and applied with a startup domain email."],
    ],
    notes: [
      "LangSmith for Startups (reviewed 2026-12-22): the Scale tier gives $10K in credits, available for 1 year, to first-time customers at Series A (up to $50M in funding) or earlier backed by a premier VC partner; Y Combinator companies have 2 years to use their credits.",
      "The Build tier offers discounted seat pricing to first-time customers with less than $10M in funding that have raised at least $25K; LangSmith pricing lists Developer at $0 / seat and Plus at $39 / seat per month.",
    ],
    faqs: [
      ["Does LangSmith have a startup program?", "Yes. LangSmith for Startups offers $10K in credits for 1 year at Scale tier and discounted seat pricing at Build tier."],
      ["Who qualifies for LangSmith startup credits?", "First-time customers at Series A or earlier, with up to $50M in funding, backed by a LangChain premier VC partner qualify for the $10K Scale-tier credits."],
      ["Is there a LangSmith promo code?", "No. LangChain does not publish a promo code; startup credits and discounts are applied after an approved application."],
    ],
  },
  {
    slug: "fireworks-ai", name: "Fireworks AI", url: "https://fireworks.ai/pricing",
    searchTitle: "Fireworks AI Discount: 50% Off with Spot & Flex Modes",
    meta: "Fireworks AI pricing checked on the official page: Spot and Flex modes at 50% off Standard, cheaper cached input, and volume discounts for prepaid spend.",
    intro: "Fireworks AI does not publish coupon codes, but its pricing page offers two serverless modes at 50% off Standard rates, Spot and Flex, and bills cached input at 50% off by default. Volume discounts are available for bulk and prepaid purchases.",
    summary: "Route evals, data generation and background agents to Spot or Flex, keep interactive traffic on Standard, and ask Fireworks about volume pricing once your monthly spend is steady.",
    best: "The biggest published Fireworks AI saving is choosing the right serverless mode for your workload: Spot is spare capacity at 50% off Standard that can return 429s under load, and Flex is 50% off Standard at slower speeds without preemption. Cached input is billed at 50% off by default, with deeper discounts on select models, and volume discounts are offered for bulk and prepaid purchases.",
    related: ["braintrust", "typingmind", "claude-ai", "chatgpt"],
    billingModel: "usage",
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Paid", description: "Fireworks AI is an inference and training platform for running open AI models through OpenAI- and Anthropic-compatible APIs, with serverless, reserved and in-cloud deployment.", features: ["Serverless pay-per-token inference", "OpenAI- and Anthropic-compatible APIs", "Spot, Flex, Priority and Fast modes", "Managed fine-tuning and Training API", "Reserved throughput with SLAs"], longDescription: "Fireworks AI serves open models such as DeepSeek, Kimi, GLM and Qwen through APIs compatible with OpenAI and Anthropic clients, so teams can switch by changing an endpoint. It also offers managed training, reserved throughput with an SLA, and Fireworks Sovereign for running inference in a customer's own cloud. Serverless usage is billed per token from prepaid credits with no commitment. Spot and Flex modes cost 50% less than Standard, and cached input is billed at a discount." },
    sources: [
      { label: "Fireworks AI pricing", url: "https://fireworks.ai/pricing" },
      { label: "Fireworks for startups", url: "https://fireworks.ai/solutions/for-startups" },
    ],
    savings: [
      { type: "Team discount", saving: "Volume discounts for bulk and prepaid purchases", terms: "Fireworks AI's pricing page states that volume discounts are available for bulk and prepaid purchases, and that contracted customers can move to post-paid invoicing. Discount levels are not published. Separately, Spot and Flex serverless modes are priced at 50% off Standard, and cached input is billed at 50% off by default.", sourceUrl: "https://fireworks.ai/pricing" },
    ],
    options: [
      ["Spot mode", "Evals and data generation that can retry", "That requests may return 429s under heavy load"],
      ["Flex mode", "Background agents and batch jobs", "Slower responses, and which models support Flex"],
      ["Standard with caching", "Interactive apps with repeated prompts", "How much of each prompt is a reusable prefix"],
      ["Volume or prepaid pricing", "Teams with steady monthly spend", "The discount offered for your commitment"],
    ],
    sections: [
      ["Spot and Flex trade different things", "Both modes cost 50% of Standard but give up different things. Spot uses spare capacity at full speed, so under heavy load requests can be rejected with 429s; it suits work that can retry, such as evals. Flex keeps requests reliable and unpreempted but runs them more slowly, which fits background agents. You can switch modes per request on the same endpoint."],
      ["Caching is automatic", "Fireworks says caching needs no setup and has no write fee, and cached input is billed at 50% off by default, with deeper discounts on select models. Agents that resend a long system prompt or conversation history benefit most. On one model the page notes Flex halves the input price and makes cached input free, while output stays at the Standard price. Keep the stable part of each prompt at the start so it can be reused from cache."],
      ["Output tokens are where costs hide", "Mode and caching discounts apply mostly to input, and output prices on many models are several times the input rate. For agents that write long responses, compare output rates across models before choosing a mode; moving routine turns to a smaller open model can save more than any mode discount."],
      ["When to ask about volume pricing", "Serverless billing draws down prepaid credits with no commitment or minimum. Once spend is predictable, the pricing page says volume discounts are available for bulk and prepaid purchases, and Reserved Throughput adds an SLA with overage billed at serverless rates. Usage through Microsoft Foundry can also count towards an Azure consumption commitment."],
      ["No startup credit amount published", "Fireworks has a For startups page describing pay-per-token pricing with no commitment and savings on cached tokens, but in this review it listed no credit amount or application form. Treat any third-party Fireworks promo code with caution; the dependable savings are the pricing modes on Fireworks' own page."],
    ],
    redeem: [
      "Add a payment method and prepaid credits in the Fireworks console.",
      "Tag retryable workloads for Spot and background jobs for Flex; keep user-facing traffic on Standard or Priority.",
      "Structure prompts with a stable prefix so cached input is billed at the discounted rate.",
      "Set monthly spend limits and review the usage object in responses each month; when spend is steady, ask about volume or prepaid pricing, and turn off Auto Reload if you stop using the service.",
    ],
    eligibility: [
      ["Spot and Flex", "Available on select serverless models to any customer; no application."],
      ["Caching discount", "Applied automatically to cached input."],
      ["Volume discounts", "For bulk and prepaid purchases; terms on request."],
    ],
    troubleshooting: [
      ["Spot requests return 429 errors", "Spot uses spare capacity and can be shed under load; retry, or move the traffic to Flex or Standard."],
      ["Your bill did not fall by half on Flex", "The discount mainly affects input; on some models output stays at the Standard price."],
    ],
    notes: [
      "Fireworks AI pricing (reviewed 2026-12-22): Spot mode is spare capacity at 50% off Standard, and Flex is 50% off Standard at slower speeds without preemption.",
      "The same page says cached input bills at 50% off by default, serverless starts from $0.05 / 1M input tokens with no commitment, and volume discounts are available for bulk and prepaid purchases.",
    ],
    faqs: [
      ["Is there a Fireworks AI promo code?", "No. Fireworks AI does not publish promo codes; its published savings are Spot and Flex modes at 50% off Standard and discounted cached input."],
      ["Does Fireworks AI have startup credits?", "No published amount. The Fireworks for startups page reviewed describes pricing and caching savings but lists no credits."],
      ["Does Fireworks AI offer volume discounts?", "Yes. The pricing page says volume discounts are available for bulk and prepaid purchases, though the discount levels are not published."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_11: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
