import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Eighth December batch: startup, open-source and nonprofit programs from developer
// infrastructure brands that Search Console already associates with SaaSFolio
// (their old directory stubs were noindexed on 2026-11-05). Each program was read on
// the provider's own pages on 2026-12-15. Credit amounts, plan lengths, eligibility
// limits and expiry rules come from those pages; anything a page does not state is
// described as such rather than estimated.
const REVIEWED_AT = "2026-12-15";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "convex", name: "Convex", url: "https://www.convex.dev/startups",
    searchTitle: "Convex Startup Discount: Up to 1 Year of Professional Free",
    meta: "Convex for Startups checked on the official page: up to 1 year of Convex Professional free, no seat fees and 30% off usage fees up to $30k.",
    intro: "Convex for Startups gives eligible teams up to 1 year of Convex Professional free, including no seat fees and 30% off usage-based fees up to $30k. It is aimed at startups at Series A or earlier with fewer than 20 employees.",
    summary: "Move onto the Starter plan with a card on file first, because Convex requires that before it reviews a startup application, then apply and keep building on the free tier while you wait.",
    best: "The best published Convex saving is the Convex for Startups program: up to 1 year free of Convex Professional, which the page says includes no seat fees and 30% off usage-based fees up to $30k. Startups must be at Series A or earlier, have fewer than 20 employees, be less than 3 years old and have a company profile on LinkedIn, Crunchbase, PitchBook or a similar platform.",
    related: ["mongodb", "github", "sentry", "postman"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Convex is a reactive backend platform with a TypeScript database, server functions, file storage and realtime sync, available as a cloud service or self-hosted.", features: ["Reactive TypeScript database", "Server functions and scheduling", "Realtime sync to clients", "Authentication integrations", "Open-source self-hosted backend"], longDescription: "Convex combines a document database, server functions written in TypeScript and live queries that push updates to clients, so apps stay in sync without a separate cache or websocket layer. Teams can use the hosted Convex Cloud or run the open-source convex-backend themselves. Hosted plans charge for seats and usage above the included allowances. Early-stage startups can apply for up to a year of Convex Professional free." },
    sources: [
      { label: "Convex for Startups", url: "https://www.convex.dev/startups" },
      { label: "Convex open source", url: "https://www.convex.dev/open-source" },
    ],
    savings: [
      { type: "Organization offer", saving: "Up to 1 year of Convex Professional free for startups", terms: "Convex's startup page states that eligible teams can get up to 1 year free of Convex Professional, including no seat fees and 30% off usage-based fees up to $30k. The program is for startups at Series A or earlier with fewer than 20 employees that are less than 3 years old and have a company profile on LinkedIn, Crunchbase, PitchBook or another recognised deal-flow platform. Applicants must be on at least the Starter plan with a card on file.", sourceUrl: "https://www.convex.dev/startups" },
    ],
    options: [
      ["Convex for Startups", "Series A or earlier, under 20 people, under 3 years old", "A Starter plan with a card on file before you apply"],
      ["Free tier", "Prototypes and side projects", "Whether included usage covers your current traffic"],
      ["Self-hosted open-source backend", "Teams with compliance or lock-in concerns", "Who will run upgrades, backups and monitoring"],
    ],
    sections: [
      ["What the startup program includes", "Convex describes the benefit as up to 1 year of Convex Professional at no cost. The same page spells out two parts of that: no seat fees for the team, and 30% off usage-based fees up to $30k. That second part matters for apps with heavy function calls or bandwidth, because the discount applies to metered usage rather than only to the plan's base price. The page says every application is reviewed by a person on a rolling basis."],
      ["Who qualifies", "Convex lists three hard limits: the company is at Series A or earlier, has fewer than 20 employees and is less than 3 years old. It also asks for a company profile on LinkedIn, Crunchbase, PitchBook or another recognised deal-flow platform that links directly to the company, plus social proof. A solo project without a company profile is unlikely to meet the bar, even if the code is production-ready."],
      ["The Starter-plan prerequisite", "Before applying, Convex asks you to be on at least the Starter plan with a card on file, set up in billing settings. Do this first, otherwise the application can stall. Keep an eye on usage while you wait for the decision so the first invoice is not a surprise; the program does not state that it backdates credits to before approval."],
      ["Cloud or self-hosted", "Convex open-sourced its backend so teams can self-host or develop locally without fear of lock-in. Self-hosting removes the hosted bill but moves upgrades, backups and uptime onto your team. For most early startups the year of Professional is the cheaper route; self-hosting makes more sense when a customer contract requires infrastructure you control."],
      ["Planning for month thirteen", "The program is time-limited. Before the year ends, look at seat count and metered usage on the Professional plan at list price, since the 30% usage discount and the waived seat fees stop with it. If the numbers no longer fit, the free tier or self-hosting are the documented alternatives."],
    ],
    redeem: [
      "Upgrade to at least the Convex Starter plan and add a card in billing settings.",
      "Check that the company is at Series A or earlier, under 20 employees and under 3 years old, with a linked company profile.",
      "Apply on the Convex for Startups page and wait for the human review.",
      "Before the up-to-1-year period ends, price your seats and usage on Professional at list rates and decide whether to renew on a paid plan, downgrade or self-host.",
    ],
    eligibility: [
      ["Stage", "Series A or earlier."],
      ["Size and age", "Fewer than 20 employees and less than 3 years old."],
      ["Proof", "A company profile on LinkedIn, Crunchbase, PitchBook or a similar platform linked to the company."],
      ["Account", "At least the Starter plan with a card on file before applying."],
    ],
    troubleshooting: [
      ["The application is not reviewed", "Confirm the team is on the Starter plan with a card on file; Convex lists that as a prerequisite."],
      ["You are past Series A or have 20+ employees", "The startup program will not apply; compare the free tier, Professional list pricing and self-hosting instead."],
    ],
    notes: [
      "Convex for Startups (reviewed 2026-12-15) offers up to 1 year free of Convex Professional, with no seat fees and 30% off usage-based fees up to $30k.",
      "The program is for startups at Series A or earlier with fewer than 20 employees that are less than 3 years old.",
    ],
    faqs: [
      ["Does Convex have a startup program?", "Yes. Convex for Startups offers up to 1 year free of Convex Professional, including no seat fees and 30% off usage-based fees up to $30k, for eligible early-stage companies."],
      ["Who is eligible for Convex for Startups?", "Startups at Series A or earlier, with fewer than 20 employees, less than 3 years old, and a company profile on LinkedIn, Crunchbase, PitchBook or a similar platform."],
      ["Do I need a paid Convex plan to apply?", "Partly. Convex asks applicants to be on at least the Starter plan with a card on file before applying; the program then covers Professional for up to a year."],
    ],
  },
  {
    slug: "livekit-cloud", name: "LiveKit", url: "https://livekit.com/startups",
    searchTitle: "LiveKit Startup Discount: $23K in Credits & 12 Months of Scale",
    meta: "LiveKit Startup Program checked on the official page: $23K in credits, including 12 months of the Scale plan ($6,000) for voice and video AI startups.",
    intro: "LiveKit's Startup Program gives eligible voice, video and physical AI startups $23K in value: one year of the Scale plan with the $500/month fee waived ($6,000), $10,000 in additional Cloud credits and $7,000 in inference credits.",
    summary: "Check the eligibility limits first (under 50 employees, under $5M raised and pre-Series A), and if you are YC-backed use LiveKit's separate YC offer instead, because the two cannot be combined.",
    best: "The best published LiveKit saving is the Startup Program: $23K in total, made up of one year of the Scale plan with its $500/month fee waived ($6,000), $10,000 in additional Cloud credits and $7,000 in inference credits ($1K with each participating inference partner). Voice, video or physical AI must be core to the product, and the startup should have fewer than 50 employees and under $5M raised before Series A.",
    related: ["github", "sentry", "postman", "elevenlabs"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "LiveKit is an open-source realtime platform and cloud for voice, video and AI agents, with hosted agents, telephony, observability and inference.", features: ["Open-source WebRTC media server", "Hosted voice and video AI agents", "Telephony integration", "Observability for sessions", "SDKs for web, mobile and servers"], longDescription: "LiveKit provides an open-source media server and an agents framework for building realtime voice, video and physical AI applications, plus LiveKit Cloud to host them. Cloud plans add hosted agents, telephony, observability and inference, with usage billed on top of a plan fee. The Scale plan carries a $500 monthly fee. Early-stage AI startups can apply for a $23K Startup Program package that waives that fee for a year and adds Cloud and inference credits." },
    sources: [
      { label: "LiveKit Startup Program", url: "https://livekit.com/startups" },
      { label: "LiveKit pricing", url: "https://livekit.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "$23K in credits, including 12 months of the Scale plan free", terms: "LiveKit's startup page lists $23K in value: one year of the Scale plan with the $500/month fee waived ($6,000), $10,000 in additional Cloud credits and $7,000 in inference credits, $1K with each participating inference partner. Voice, video or physical AI must be core to the product; the startup should have fewer than 50 employees, under $5M raised and be pre-Series A ($5M+ reviewed case by case), with a live website, a publicly identifiable founding team and real end users. Credits expire 12 months from the date they are issued.", sourceUrl: "https://livekit.com/startups" },
    ],
    options: [
      ["Startup Program", "Pre-Series A voice, video or physical AI startups", "Under 50 employees and under $5M raised"],
      ["LiveKit YC offer", "Y Combinator companies", "The YC offer cannot be combined with the Startup Program"],
      ["Build or Ship plans", "Teams that do not qualify yet", "Whether usage fits before you need Scale features"],
    ],
    sections: [
      ["How the $23K is made up", "The headline figure combines three parts. The first is a year of the Scale plan, normally $500 a month, with that fee waived, worth $6,000. The second is $10,000 of extra Cloud credits on top of what Scale includes, which the page shows applying to agent hosting, observability, telephony and inference. The third is $7,000 of inference credits, given as $1K with each participating inference partner, such as speech-to-text and voice providers."],
      ["Eligibility in detail", "LiveKit lists seven criteria. Voice, video or physical AI must be core to the product; the company has fewer than 50 employees; it has raised under $5M and is pre-Series A, with larger raises reviewed case by case; it has a live website with a publicly identifiable founding team; it is building for real end users; it is incorporated or incorporating; and it is in production or launching within 6 months. Teams that have used LiveKit for a while or are already paying may be declined but can explain their case."],
      ["Credit expiry is the main trap", "Credits expire 12 months from the date they are issued or when fully used, whichever comes first, and unused credits do not roll over. The clock starts at issuance, not at first use, so apply when you are close to launch rather than months ahead. The page also notes that a card on file is required to enroll and that approved startups receive a promo code to enter when they start the Scale plan."],
      ["YC companies and regulated data", "Y Combinator companies have a separate offer at livekit.com/yc, and the page states the two offers cannot be combined. For healthcare and other regulated workloads, a BAA is available to Scale and Enterprise customers, but program approval does not include one automatically; each request goes through its own compliance review."],
    ],
    redeem: [
      "Confirm voice, video or physical AI is core to the product and that you are under 50 employees, under $5M raised and pre-Series A.",
      "Apply on the LiveKit Startup Program page (YC companies use livekit.com/yc instead).",
      "When approved, add a card and enter the emailed promo code as you start the Scale plan.",
      "Track usage against the 12-month credit expiry; after the year the Scale plan renews with its $500/month fee unless you change plans.",
    ],
    eligibility: [
      ["Product", "Voice, video or physical AI is core to the product, built for real end users."],
      ["Company", "Fewer than 50 employees; under $5M raised and pre-Series A ($5M+ reviewed case by case)."],
      ["Presence", "A live website with a publicly identifiable founding team; incorporated or incorporating."],
      ["Timing", "In production or launching within 6 months."],
    ],
    troubleshooting: [
      ["You are YC-backed", "Apply through LiveKit's separate YC offer; the page says it cannot be combined with the Startup Program."],
      ["Credits run out early", "Credits end after 12 months or when consumed; usage continues at normal Scale pricing."],
    ],
    notes: [
      "The LiveKit Startup Program page (reviewed 2026-12-15) lists $23K: 12 months of the Scale plan with the $500/month fee waived ($6,000), $10,000 in Cloud credits and $7,000 in inference credits.",
      "Eligibility is fewer than 50 employees and under $5M raised before Series A; credits expire 12 months from issuance.",
    ],
    faqs: [
      ["Does LiveKit have a startup program?", "Yes. LiveKit's Startup Program offers $23K: a year of the Scale plan with the $500/month fee waived, $10,000 in Cloud credits and $7,000 in inference credits."],
      ["How long do LiveKit startup credits last?", "Credits expire 12 months from the date they are issued, or once fully consumed, whichever comes first; unused credits do not roll over."],
      ["Can YC companies use the LiveKit Startup Program?", "No. YC-backed companies have a separate offer at livekit.com/yc, and the two cannot be combined."],
    ],
  },
  {
    slug: "fly-io", name: "Fly.io", url: "https://fly.io/startups/",
    searchTitle: "Fly.io Startup Discount: Up to $100,000 in Credits",
    meta: "Fly.io startup credits checked on the official page: up to $1,000 bootstrapped, $25,000 venture-backed and $100,000 for top-tier VC-backed startups.",
    intro: "Fly.io offers startup credits in three tiers: up to $1,000 for registered bootstrapped companies, up to $25,000 for VC or accelerator-backed startups, and up to $100,000 for startups backed by a qualifying top-tier VC or accelerator.",
    summary: "Create a Fly.io organization with a payment method first, include its slug in the application, and pick the tier that matches how you are funded; credits expire one year after they are added.",
    best: "The largest Fly.io saving is its startup credit program, which tops out at up to $100,000 for startups backed by a qualifying top-tier VC or enrolled in a qualifying accelerator. Venture-backed startups that raised a pre-seed, seed or Series A round can get up to $25,000, and registered bootstrapped companies up to $1,000. Credits apply to usage across Machines, Sprites, Managed Postgres, volumes and bandwidth.",
    related: ["digitalocean", "heroku", "railway", "vercel"],
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Freemium", description: "Fly.io runs apps in fast-booting VMs close to users, with managed Postgres, volumes, object storage, private networking and usage-based billing.", features: ["Fly Machines microVMs in many regions", "Managed Postgres", "Volumes and object storage", "Private networking and global routing", "Per-second billing"], longDescription: "Fly.io deploys Docker images as hardware-isolated microVMs called Machines, placed in regions near your users, and bills them by the second so idle Machines can stop. The platform adds managed Postgres, NVMe volumes, S3-compatible object storage, Redis and private networking between apps. Pricing is usage-based rather than per seat. Startups can apply for credits of up to $1,000, $25,000 or $100,000 depending on how they are funded." },
    sources: [
      { label: "Fly.io for Startups", url: "https://fly.io/startups/" },
      { label: "Fly.io pricing", url: "https://fly.io/pricing/" },
    ],
    savings: [
      { type: "Organization offer", saving: "Up to $100,000 in startup credits", terms: "Fly.io's startup page lists three tiers: Bootstrapped, up to $1,000 for self-funded companies registered as a business with an EIN or local equivalent; Venture-backed, up to $25,000 for startups that raised a pre-seed, seed or Series A round from a VC firm or are backed by a qualifying accelerator; and Top-tier VC or accelerator, up to $100,000. Angel or friends-and-family funding alone does not qualify for the venture-backed tier, and companies that received Fly.io startup credits before are not eligible. Credits expire one year after they are added and do not cover support plans or Machine reservations.", sourceUrl: "https://fly.io/startups/" },
    ],
    options: [
      ["Bootstrapped tier (up to $1,000)", "Self-funded registered businesses", "An EIN or local business registration number"],
      ["Venture-backed tier (up to $25,000)", "Pre-seed to Series A VC or accelerator backing", "The investor or accelerator name for verification"],
      ["Top-tier tier (up to $100,000)", "Startups backed by qualifying top-tier VCs or accelerators", "Whether your backer qualifies; Fly.io may ask to verify"],
    ],
    sections: [
      ["Three tiers, three proofs", "Fly.io sizes the credit by funding source. Bootstrapped companies enter a business tax ID or registration number, such as an EIN or VAT number, and Fly.io checks that the registered name matches the website or product; a personal tax ID is not accepted. Venture and accelerator-backed startups name their investor or accelerator and may be asked to verify it. Angel or friends-and-family money alone does not move you into the venture-backed tier."],
      ["What the credits pay for", "Credits are added to your Fly.io organization and apply to usage across Machines, Sprites, Managed Postgres, volumes and bandwidth. They do not cover support plans or Machine reservations, which are billed separately. Because Machines are billed by the second and can stop when idle, credits stretch further for apps with bursty traffic than for always-on workloads."],
      ["Timing and expiry", "Fly.io says it reviews applications and follows up by email in about one week, and adds credits once the organization has a payment method on file. Credits expire one year after they are added. When they run out, apps keep running at standard per-second pricing, so set billing alerts before the balance reaches zero rather than discovering the switch on an invoice."],
      ["Shared Slack and support", "Both funded tiers include a shared Slack channel with Fly.io engineers; the bootstrapped tier does not. That channel can matter as much as the credit for a small team running production on a new platform, so note it when weighing the venture-backed tier against simply paying for a support plan later."],
      ["Moving an existing app", "Fly.io runs anything you can put in a Docker image as a hardware-isolated microVM, and pairs it with managed Postgres, NVMe volumes and private networking between apps. That makes it a common landing spot for teams leaving other platforms. Before applying, deploy a staging copy to see how many Machines and how much storage you actually need, because the credit tier is fixed by funding, not by usage, and a realistic estimate shows how long it will last."],
    ],
    redeem: [
      "Sign up and create a Fly.io organization, then add a payment method.",
      "Apply on the Fly.io for Startups page with the organization slug and your funding details or business registration number.",
      "Wait for the email decision (about one week); approved credits are added to the organization.",
      "Use the credits within one year; they do not renew, and afterwards usage is billed at standard per-second Fly.io pricing.",
    ],
    eligibility: [
      ["Bootstrapped", "Registered business with an EIN or local equivalent; up to $1,000."],
      ["Venture-backed", "Pre-seed, seed or Series A from a VC firm, or a qualifying accelerator; up to $25,000."],
      ["Top-tier", "Backed by a qualifying top-tier VC or accelerator; up to $100,000."],
      ["Limits", "One-time only: companies that received Fly.io startup credits before are not eligible."],
    ],
    troubleshooting: [
      ["Credits do not appear after approval", "Add a payment method to the organization; Fly.io adds credits only once one is on file."],
      ["Your funding is angel-only", "Angel or friends-and-family funding alone does not qualify for the venture-backed tier; apply as bootstrapped if the business is registered."],
    ],
    notes: [
      "Fly.io for Startups (reviewed 2026-12-15) lists up to $1,000 for bootstrapped companies, up to $25,000 for venture-backed startups and up to $100,000 for top-tier VC or accelerator-backed startups.",
      "Credits expire one year after they are added and do not cover support plans or Machine reservations.",
    ],
    faqs: [
      ["Does Fly.io give startup credits?", "Yes. Fly.io offers up to $1,000 for bootstrapped companies, up to $25,000 for venture-backed startups and up to $100,000 for startups backed by a qualifying top-tier VC or accelerator."],
      ["Do Fly.io startup credits expire?", "Yes. The FAQ says credits expire one year after they are added; afterwards usage is billed at standard pricing."],
      ["Can bootstrapped companies get Fly.io credits?", "Yes. Self-funded companies registered as a business with an EIN or local equivalent can get up to $1,000."],
    ],
  },
  {
    slug: "neon", name: "Neon", url: "https://neon.com/startups",
    searchTitle: "Neon Startup Discount: Up to $200K in Credits",
    meta: "Neon startup credits checked on the official page: up to $200K for VC-backed startups and up to $1,000 for self-funded ones, valid for 12 months.",
    intro: "Through the Databricks Startup Program, VC-backed startups with at least $1M raised (or in a recognised accelerator) can get up to $200K in Neon and Databricks credits, and self-funded startups with less than $1M can get up to $1,000 in Neon credits.",
    summary: "Decide which track fits your funding, apply from the Neon startups page, and plan around the 12-month validity of the credits; existing Neon users can apply without migrating.",
    best: "The largest published Neon saving is the Databricks Startup Program: up to $200K in Neon and Databricks credits for VC-backed startups with at least $1M in funding or participants in recognised accelerators such as Y Combinator. Self-funded startups with less than $1M can receive up to $1,000 in Neon credits. Credits are valid for 12 months from acceptance, and existing users can apply.",
    related: ["mongodb", "github", "sentry", "postman"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Neon is serverless Postgres with autoscaling, branching and instant restore, now part of Databricks, with a free plan and usage-based paid plans.", features: ["Serverless Postgres with autoscaling", "Database branching per pull request", "Instant restore", "Vector and full-text search", "Free plan"], longDescription: "Neon separates storage from compute so Postgres databases can scale to zero, autoscale with traffic and branch instantly, which suits preview environments and AI app builders that create many databases. It also offers instant restore, vector search and managed authentication. Neon is now part of Databricks. Paid plans are billed on usage, and startups can apply through the Databricks Startup Program for up to $200K in credits." },
    sources: [
      { label: "Neon credits for startups (Databricks Startup Program)", url: "https://neon.com/startups" },
      { label: "Neon open source program", url: "https://neon.com/programs/open-source" },
    ],
    savings: [
      { type: "Organization offer", saving: "Up to $200K in Neon and Databricks credits for startups", terms: "Neon's startup page describes two tracks of the Databricks Startup Program. VC-backed startups with at least $1M in funding, or participants in recognised accelerators such as Y Combinator, can receive up to $200K in Neon and Databricks credits. Self-funded startups with less than $1M in funding can receive up to $1,000 in Neon credits. Both tracks are for early-stage products or MVPs. Credits are valid for 12 months from the date of acceptance, and existing Neon or Databricks users can apply.", sourceUrl: "https://neon.com/startups" },
    ],
    options: [
      ["VC-backed track (up to $200K)", "Startups with $1M+ raised or in a recognised accelerator", "How much of the credit applies to Neon versus Databricks"],
      ["Self-funded track (up to $1,000)", "Bootstrapped startups with under $1M raised", "Whether $1,000 covers 12 months of your usage"],
      ["Free plan", "Prototypes and small apps", "Compute and storage limits against your workload"],
    ],
    sections: [
      ["Two tracks, very different amounts", "Neon's startup page runs through the Databricks Startup Program and splits it by funding. VC-backed startups with at least $1M raised, or companies in a recognised accelerator such as Y Combinator, can receive up to $200K in credits for Neon and Databricks together. Self-funded startups with less than $1M get up to $1,000 in Neon credits. The page says the exact amount depends on stage and funding, so treat the figures as ceilings."],
      ["What is shared with Databricks", "The larger credit covers both Neon and Databricks, which is useful if the startup also runs analytics or AI workloads there. If you only need a Postgres database, the practical value is whatever share of the credit your Neon usage actually consumes in 12 months, not the full headline amount."],
      ["Validity and existing accounts", "Credits are valid for 12 months from acceptance. Existing Neon or Databricks users can apply, and approved credits are added to the current account without a migration. When credits end, the account continues on the selected plan and usage beyond the credit is billed normally; the page says there is no commitment to stay."],
      ["Open-source maintainers", "Neon also runs a separate open-source program and commits a minimum of $200,000 a year to cash sponsorships for maintainers, paid monthly through GitHub Sponsors. That is a sponsorship rather than a discount on Neon itself, but maintainers of Postgres-adjacent projects should read that page as well."],
      ["Making credits last on serverless Postgres", "Neon's compute scales with traffic and can scale to zero, and branching creates a copy of the database per pull request or preview. Both are useful, but long-running branches and high autoscaling limits consume compute steadily. Set autoscaling limits and delete stale preview branches early in the credit year, so the balance is spent on production rather than forgotten test environments."],
    ],
    redeem: [
      "Check whether you are VC-backed with at least $1M raised (or in a recognised accelerator) or self-funded with under $1M.",
      "Apply on the Neon startups page; existing Neon users can apply with their current account.",
      "Wait for the review (typically a few business days) and confirm the credit amount you were granted.",
      "Use the credits within 12 months; they do not renew, and afterwards the account continues on its plan with usage billed normally.",
    ],
    eligibility: [
      ["VC-backed", "At least $1M raised, or participation in a recognised accelerator such as Y Combinator."],
      ["Self-funded", "Less than $1M in funding."],
      ["Stage", "Building an early-stage product or MVP."],
    ],
    troubleshooting: [
      ["You received less than $200K", "The page says the exact amount depends on stage and funding; $200K is the maximum for the VC-backed track."],
      ["Credits ended mid-project", "Credits last 12 months from acceptance; the account then bills usage on its selected plan."],
    ],
    notes: [
      "Neon's startup page (reviewed 2026-12-15) offers up to $200K in Neon and Databricks credits for VC-backed startups and up to $1,000 for self-funded startups with less than $1M raised.",
      "Self-funded startups with less than $1M in funding qualify for the up-to-$1,000 track; VC-backed startups need at least $1M raised or a recognised accelerator.",
    ],
    faqs: [
      ["Does Neon have a startup program?", "Yes. Through the Databricks Startup Program, VC-backed startups can get up to $200K in Neon and Databricks credits and self-funded startups up to $1,000 in Neon credits."],
      ["How long are Neon startup credits valid?", "Credits are valid for 12 months from the date of acceptance. After that, the account continues on its selected plan and usage beyond the credit is billed normally."],
      ["Can existing Neon users apply for startup credits?", "Yes. Existing Neon or Databricks users can apply, and approved credits are added to the current account."],
    ],
  },
  {
    slug: "braintrust", name: "Braintrust", url: "https://www.braintrust.dev/startups",
    searchTitle: "Braintrust Startup Discount: 6–12 Months of Pro Free",
    meta: "Braintrust for startups checked on the official page: 6 months of Pro with $100k+ in funding, or 12 months through partner VC firms at Series A or earlier.",
    intro: "Braintrust gives new customers with at least $100k in funding six months of Pro plan access, and startups funded by its partner VC firms at Series A or earlier twelve months, plus office hours and startup events.",
    summary: "Check whether one of your investors is a Braintrust partner before applying, because that decides whether you get six or twelve months of Pro.",
    best: "The best published Braintrust saving is its startup program: any new customer with at least $100k in funding is eligible for six months of Pro plan access, while startups funded by Braintrust's partner VC firms at Series A or earlier are eligible for twelve months. The program also includes office hours and startup events, and applications are approved on a rolling basis.",
    related: ["sentry", "github", "postman", "chatgpt"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Paid", description: "Braintrust is an AI evaluation and observability platform for tracing LLM apps, running evals, comparing prompts and monitoring production quality.", features: ["Tracing for LLM and agent calls", "Evals and experiments", "Prompt playground", "Dataset management", "Production monitoring"], longDescription: "Braintrust helps teams building AI products log and trace model calls, turn real user interactions into datasets, and run evaluations so prompt and model changes are tested before they ship. A playground supports comparing prompts and models side by side, and production monitoring flags regressions. It works with existing models and frameworks. Startups with at least $100k in funding can apply for six to twelve months of the Pro plan." },
    sources: [
      { label: "Braintrust for startups", url: "https://www.braintrust.dev/startups" },
      { label: "Braintrust pricing", url: "https://www.braintrust.dev/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "6–12 months of Braintrust Pro for startups", terms: "Braintrust's startup page states that any new customer with at least $100k in funding is eligible for six months of Pro plan access, while those funded by its partner VC firms at Series A or earlier are eligible for twelve months. Benefits vary with funding sources, amount raised and startup stage, and applications are approved on a rolling basis. The program also includes office hours and startup events.", sourceUrl: "https://www.braintrust.dev/startups" },
    ],
    options: [
      ["12 months of Pro", "Series A or earlier startups funded by a Braintrust partner VC", "Whether your investor is on the partner list"],
      ["6 months of Pro", "New customers with at least $100k in funding", "Proof of funding and that you are a new customer"],
      ["Pay for Pro", "Teams that do not meet the funding threshold", "Expected trace and eval volume against plan limits"],
    ],
    sections: [
      ["Six or twelve months", "Braintrust ties the length of free Pro access to who funded you. Any new customer with at least $100k in funding qualifies for six months. Startups funded by Braintrust's partner VC firms at Series A or earlier qualify for twelve. The page names partners including Accel and Founders Fund, and invites VCs, incubators and private equity firms to become partners so their portfolios can access the perk."],
      ["Who should apply", "The program is for new customers at Series A or earlier. If you already pay for Braintrust, the page does not describe a retroactive credit. Teams below the $100k funding line are not covered by the published terms, so plan on the regular Pro price or the free entry tier if one fits."],
      ["Getting value from the free months", "Pro time is most useful when you already have traffic to trace. Instrument your agent or LLM calls first, so the free months go to building evals from real production data and catching regressions, rather than to setup. Office hours included with the program can shorten that setup."],
      ["Before the period ends", "Benefits vary depending on funding source, amount raised and stage, so confirm the exact end date in your approval. Ahead of it, compare your trace and evaluation volume with Pro list pricing and decide whether to continue, since the program does not state any ongoing discount after the free period."],
      ["Partner firms and open questions", "Braintrust names Accel, Founders Fund, Khosla Ventures, Kleiner Perkins and Y Combinator among its partner VC firms, and investors can ask to join through startups@braintrustdata.com. The page's FAQ lists questions about how credits are applied, how long you have to use them and other details, but the answers were not readable in this review, so confirm those terms in your approval email rather than assuming them."],
    ],
    redeem: [
      "Check whether one of your investors is a Braintrust partner VC and that you are at Series A or earlier.",
      "Apply on the Braintrust startups page with a work email and company website.",
      "Once approved, instrument your LLM calls so the free Pro months are spent on evals and monitoring.",
      "Before the 6- or 12-month period ends, compare your usage with Pro list pricing and decide whether to renew on a paid plan.",
    ],
    eligibility: [
      ["Funding", "At least $100k raised for six months of Pro."],
      ["Partner VC", "Funded by a Braintrust partner VC at Series A or earlier for twelve months."],
      ["Customer status", "New Braintrust customers."],
    ],
    troubleshooting: [
      ["You were offered six months, not twelve", "Twelve months is limited to startups funded by Braintrust partner VC firms at Series A or earlier."],
      ["You raised less than $100k", "The published terms start at $100k in funding; compare the regular plans instead."],
    ],
    notes: [
      "Braintrust's startup page (reviewed 2026-12-15) offers six months of Pro to new customers with at least $100k in funding and twelve months to startups funded by its partner VC firms at Series A or earlier.",
    ],
    faqs: [
      ["Does Braintrust have a startup program?", "Yes. New customers with at least $100k in funding get six months of Pro, and startups funded by Braintrust partner VC firms at Series A or earlier get twelve months."],
      ["Who gets twelve months of Braintrust Pro?", "Startups funded by Braintrust's partner VC firms at Series A or earlier; other qualifying startups with $100k+ in funding get six months."],
      ["Is the Braintrust startup program for existing customers?", "No. The page describes it as a program for new customers at Series A or earlier."],
    ],
  },
  {
    slug: "resend", name: "Resend", url: "https://resend.com/nonprofits",
    searchTitle: "Resend Nonprofit Discount: 50% Off Paid Plans",
    meta: "Resend for Nonprofits checked on the official page: approved nonprofits get 50% off paid plans, verified against official government registers.",
    intro: "Resend gives approved nonprofits 50% off its paid plans. Organisations must be registered as a nonprofit, charity or tax-exempt public-benefit organisation in their country and have a verified domain.",
    summary: "Create a Resend team and verify your organisation's domain first, since the application needs both, then apply; existing paying teams can apply and get the discount from the next billing cycle.",
    best: "The best published Resend saving is Resend for Nonprofits: 50% off paid plans for organisations registered as a nonprofit, charity or tax-exempt public-benefit organisation, verifiable through an official government source. Government bodies, political organisations, schools, universities, hospitals, religious congregations, trade and member associations and for-profit social enterprises are excluded.",
    related: ["mailchimp", "convertkit", "github", "postman"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Resend is an email API for developers, with official SDKs, React Email, broadcasts, automations, inbound email and webhooks.", features: ["Transactional email API", "Official SDKs in 9 languages", "React Email templates", "Broadcasts and automations", "Inbound email and webhooks"], longDescription: "Resend provides an API for sending transactional email, with official SDKs for Node.js, Python, Ruby, PHP, Go, Rust, Java and .NET, and React Email for building templates as components. It has grown to include broadcasts, audiences, automations, inbound email and dedicated IPs. Plans are tiered by sending volume, with a free tier for small projects. Registered nonprofits can apply for 50% off paid plans." },
    sources: [
      { label: "Resend for Nonprofits", url: "https://resend.com/nonprofits" },
      { label: "Resend open source", url: "https://resend.com/open-source" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "50% off paid plans for approved nonprofits", terms: "Resend's nonprofit page states that approved organisations get 50% off paid plans with the full platform included. Eligible organisations are registered as a nonprofit, charity or tax-exempt public-benefit organisation in their country, verifiable through an official government source, and need a verified domain. Government bodies, political organisations, schools, universities, hospitals, religious congregations, trade and member associations and for-profit social enterprises are not eligible. Existing paying teams can apply, and the discount applies from the next billing cycle.", sourceUrl: "https://resend.com/nonprofits" },
    ],
    options: [
      ["Nonprofit discount", "Registered nonprofits and charities", "That your registration appears in an official government register"],
      ["Free tier", "Low-volume sending", "Whether monthly volume stays under the free limit"],
      ["Paid plan at list price", "Excluded organisations such as schools or hospitals", "Sending volume and dedicated IP needs"],
    ],
    sections: [
      ["What approved nonprofits get", "Resend's nonprofit program is simple to describe: 50% off paid plans, with the same API, broadcasts and automations every team uses. The page frames it around donation receipts, newsletters and volunteer updates, and lists organisations already in the program, from animal rescue to food redistribution."],
      ["Strict eligibility", "Eligibility is narrower than many nonprofit programs. The organisation must be registered as a nonprofit, charity or tax-exempt public-benefit organisation in its country, and Resend checks official government registers. Schools, universities, hospitals, religious congregations, government bodies, political organisations, trade and member associations and for-profit social enterprises are explicitly excluded, even if some of them are nonprofits under local law."],
      ["Three-step application", "Resend asks you to create an account and a team for the organisation, add and verify the organisation's domain through DNS, then submit the form. If your country has no public register, Resend may ask for a registration certificate or tax-exemption letter. Doing the domain verification first avoids a back-and-forth after you apply. Resend reviews each application and replies by email."],
      ["Existing customers and ongoing status", "Teams already paying for Resend can apply, and once approved the discount applies from the next billing cycle rather than retroactively. Resend decides eligibility at its discretion and may re-verify or end the discount if the organisation's status changes or it breaches the acceptable use policy, so keep registration details current."],
      ["Startups and open source projects", "Resend's open-source page lists the projects it maintains, including React Email and official SDKs for nine languages, and the teams it sponsors, such as Tailwind CSS, Can I Email and Input OTP. It does not describe a separate startup or open-source discount on its plans, so companies that are not registered nonprofits should plan on the free tier or standard pricing rather than expecting a reduced rate."],
    ],
    redeem: [
      "Create a Resend account and a team for your organisation.",
      "Add and verify the organisation's domain through its DNS records.",
      "Submit the nonprofit application form and provide registration evidence if your country has no public register.",
      "Once approved, 50% off applies from the next billing cycle and to future invoices while you remain eligible; Resend may re-verify status later.",
    ],
    eligibility: [
      ["Organisation", "Registered nonprofit, charity or tax-exempt public-benefit organisation, verifiable through an official government source."],
      ["Domain", "A verified domain that belongs to the organisation."],
      ["Excluded", "Government bodies, political organisations, schools, universities, hospitals, religious congregations, trade and member associations and for-profit social enterprises."],
    ],
    troubleshooting: [
      ["Your country has no public nonprofit register", "Resend may ask for a government-issued document such as a registration certificate or tax-exemption letter."],
      ["The discount is not on your current invoice", "For existing customers it applies from the next billing cycle after approval."],
    ],
    notes: [
      "Resend's nonprofit page (reviewed 2026-12-15) states that approved organisations get 50% off paid plans.",
      "Eligibility is checked against official government registers, and existing customers receive the discount from the next billing cycle.",
    ],
    faqs: [
      ["Does Resend have a nonprofit discount?", "Yes. Approved nonprofits, charities and tax-exempt public-benefit organisations get 50% off Resend's paid plans."],
      ["Are schools and universities eligible for Resend's nonprofit discount?", "No. Resend excludes schools, universities, hospitals, religious congregations, government bodies, political organisations and trade associations."],
      ["Can existing Resend customers get the nonprofit discount?", "Yes. Existing paying teams can apply, and once approved the 50% discount applies from the next billing cycle."],
    ],
  },
  {
    slug: "tailscale", name: "Tailscale", url: "https://tailscale.com/startup-program",
    searchTitle: "Tailscale Startup Discount: 1 Year of a Business Plan Free",
    meta: "Tailscale for Startups checked on the official page: a full year of a Tailscale business plan at no cost for new customers from pre-Seed to Series B.",
    intro: "Tailscale for Startups gives accepted startups a full year of a Tailscale business plan at no cost. It is for first-time customers from pre-Seed to Series B, including bootstrapped companies, with a live domain and a work email.",
    summary: "Apply with a work email on a live company domain before creating any paid account, because current and past paying Tailscale customers are excluded.",
    best: "The best published Tailscale saving is Tailscale for Startups: accepted startups get a full year of a business plan at no cost. The program is for first-time Tailscale customers at pre-Seed, Series A or Series B (bootstrapped companies are encouraged to apply), with a live domain and a work email, building product-focused software or hardware. Service businesses, agencies, retail and ecommerce companies are not accepted.",
    related: ["onepassword", "auth0", "github", "cloudflare"],
    profile: { isNew: false, categorySlug: "security", pricingModel: "Freemium", description: "Tailscale is a WireGuard-based private network that connects devices, servers and cloud workloads with identity-based access controls.", features: ["WireGuard mesh networking", "Identity-based access controls", "Kubernetes and CI/CD connectivity", "Privileged access management", "Free personal plan"], longDescription: "Tailscale builds a private network between laptops, servers, containers and cloud resources on top of WireGuard, so teams can reach internal services without a traditional VPN concentrator. Access rules follow user and device identity, and the platform extends to Kubernetes, CI/CD runners, privileged access and AI agent connectivity. A free personal plan suits individuals, while companies pay for business plans. Early-stage startups can apply for a full year of a business plan at no cost." },
    sources: [
      { label: "Tailscale for Startups", url: "https://tailscale.com/startup-program" },
      { label: "Tailscale pricing", url: "https://tailscale.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "A full year of a Tailscale business plan at no cost", terms: "Tailscale's startup page states that accepted startups enjoy a full year of its business plan at no cost. Applicants must be first-time customers (current or past paying customers are not eligible), at pre-Seed, Series A or Series B funding stages or bootstrapped, with an active domain and a work email, and building product-focused software or hardware. Service businesses such as agencies and consultancies, retail and ecommerce companies are not accepted. The terms mention logo rights, a case study and research participation, one offer per startup, no combination with other offers, and purchase required after the offer period.", sourceUrl: "https://tailscale.com/startup-program" },
    ],
    options: [
      ["Tailscale for Startups", "First-time customers from pre-Seed to Series B", "A work email on a live company domain"],
      ["Free personal plan", "Individuals and homelabs", "Whether a personal tailnet covers your use"],
      ["Paid business plan", "Later-stage companies or existing customers", "Seat counts and features needed"],
    ],
    sections: [
      ["What accepted startups receive", "Tailscale describes the benefit as a full year of its business plan at no cost. Accepted startups choose one of the standard business plans, with the same benefits and terms of service as any other organisation. Tailscale's page adds that, upon acceptance, the account is automatically enrolled in its 14-day free trial with no credit card required."],
      ["Eligibility is about being new", "The program is for first-time Tailscale customers. Organisations that are current or past paying customers are not eligible, and upgrades or purchases through resellers do not qualify. Apply before you start a paid business plan, otherwise you may rule yourself out."],
      ["Stage, domain and industry", "Tailscale welcomes pre-Seed, Series A and Series B startups and encourages bootstrapped companies to apply; companies beyond Series B are not eligible. You need an active working domain and must create the new Tailscale account on that domain, using a work email rather than a personal address. The program prefers product-focused software and hardware companies and excludes consultancies, agencies, custom development shops, marketing services, retail and ecommerce."],
      ["The fine print", "The offer terms ask for logo rights, a case study with Tailscale and participation in research. It is limited to one offer per startup, cannot be combined with other promotions, and Tailscale may extend, modify or end it at its discretion. At the end of the year you must purchase a plan to keep using the business features, so put the renewal date in your calendar when you are accepted."],
      ["Response times and the personal plan", "Tailscale says it follows up within 7 business days of an application and asks applicants who have not heard back within 10 business days to email startup@tailscale.com. If you do not have a custom work email domain, the page points to Tailscale's personal plan, which it describes as allowing use at no cost. That suits solo founders and homelabs that are not yet ready for the startup program."],
    ],
    redeem: [
      "Confirm you have never paid for Tailscale and are at pre-Seed to Series B or bootstrapped.",
      "Apply on the Tailscale for Startups page with a work email on your company's live domain.",
      "Create the free Tailscale account on that same domain and choose a business plan when accepted.",
      "Before the year ends, budget for the business plan at list price, since you must purchase to continue.",
    ],
    eligibility: [
      ["Customer status", "First-time Tailscale customers; current or past paying customers are not eligible."],
      ["Stage", "Pre-Seed, Series A or Series B, or bootstrapped; not beyond Series B."],
      ["Company", "Live domain, work email, product-focused software or hardware; no agencies, consultancies, retail or ecommerce."],
    ],
    troubleshooting: [
      ["You already pay for Tailscale", "Existing and past paying customers are excluded; compare business plans at list price."],
      ["You have no company domain", "The program needs a work email on a live domain; Tailscale's free personal plan is the alternative."],
    ],
    notes: [
      "Tailscale for Startups (reviewed 2026-12-15) gives accepted startups a full year of a business plan at no cost.",
      "Upon acceptance the account is enrolled in Tailscale's 14-day free trial; current or past paying customers are not eligible.",
    ],
    faqs: [
      ["Does Tailscale have a startup program?", "Yes. Tailscale for Startups gives accepted early-stage companies a full year of a business plan at no cost."],
      ["Which startups qualify for Tailscale for Startups?", "First-time customers at pre-Seed, Series A or Series B, or bootstrapped, with a live domain and work email, building product-focused software or hardware."],
      ["Can existing Tailscale customers join the startup program?", "No. Organisations that are current or past paying Tailscale customers are not eligible."],
    ],
  },
  {
    slug: "chatwoot", name: "Chatwoot", url: "https://www.chatwoot.com/pricing",
    searchTitle: "Chatwoot Discounts: Free Startups Plan for Open Source Projects",
    meta: "Chatwoot pricing checked on the official page: the Startups plan ($19/agent) is free for open source projects, with a free Hacker plan for 2 agents.",
    intro: "Chatwoot offers its Startups plan, normally $19 per agent per month, free of charge to open source projects, and invites nonprofits to email about the same support. Everyone can use the free Hacker plan for up to 2 agents or a 15-day trial of paid plans.",
    summary: "Start on the free Hacker plan or the 15-day trial; if you run an open source project or nonprofit, email Chatwoot before paying for the Startups plan.",
    best: "The best published Chatwoot saving is for open source projects: Chatwoot's pricing FAQ says it offers the Startups plan free of charge for open source projects, and asks open source projects and nonprofits to email hello@chatwoot.com with details. The Startups plan otherwise costs $19 per agent per month. Small teams can also use the free Hacker plan for up to 2 agents.",
    related: ["zendesk", "freshdesk", "help-scout", "hubspot"],
    profile: { isNew: false, categorySlug: "crm-sales", pricingModel: "Freemium", description: "Chatwoot is an open-source omnichannel customer support desk with live chat, email and social inboxes, AI assistance and a self-hosted option.", features: ["Omnichannel shared inbox", "Live chat widget", "Captain AI reply suggestions", "Help center", "Cloud or self-hosted"], longDescription: "Chatwoot brings live chat, email, social and messaging channels into one shared inbox for support teams, with a help center, automation rules and Captain AI for reply suggestions, summaries and translation. It is open source and can be self-hosted, or used as a cloud service billed per agent. The cloud plans range from a free Hacker plan for 2 agents to Startups, Business and Enterprise. Open source projects can get the Startups plan free of charge." },
    sources: [
      { label: "Chatwoot pricing and FAQ", url: "https://www.chatwoot.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "Startups plan free for open source projects", terms: "Chatwoot's pricing FAQ states that it offers the Startups plan free of charge for open source projects, and that open source projects and nonprofits should email hello@chatwoot.com with details of what they are building. The Startups plan is listed at $19 per agent per month with unlimited conversations, all channels, 300 Captain AI credits, a help center and 1 year of data retention.", sourceUrl: "https://www.chatwoot.com/pricing" },
    ],
    options: [
      ["Hacker plan ($0)", "Up to 2 agents with live chat", "500 conversations a month and 30-day retention"],
      ["Free Startups plan for open source", "Open source projects (nonprofits by email)", "Send project details to Chatwoot before paying"],
      ["Startups or Business plan", "Paying teams that need all channels", "$19 or $39 per agent per month"],
    ],
    sections: [
      ["The open source offer", "Chatwoot's pricing FAQ answers the discount question directly: it offers the Startups plan free of charge for open source projects. The same answer asks open source projects and nonprofits to email hello@chatwoot.com with details about what they are building. The page does not publish a separate nonprofit percentage, so nonprofits should treat the email as a request rather than a guaranteed free plan."],
      ["What the Startups plan normally costs", "Chatwoot lists Startups at $19 per agent per month, with unlimited conversations, all channels, a help center, 300 Captain AI credits a month and 1 year of data retention. Business is $39 per agent per month and adds voice, teams, automation rules and 2 years of retention, while Enterprise is $99. Additional Captain AI credits are billed at $20 per 1,000."],
      ["Free options before you ask", "The Hacker plan is free for up to 2 agents with live chat, 500 conversations a month and 30 days of retention. Chatwoot also offers a 15-day free trial of the paid plans. For a small community project, Hacker may be enough; the open source offer matters once you need email and social channels or longer retention."],
      ["Cloud versus self-hosted", "Because Chatwoot is open source, a project can also self-host it at no licence cost and handle hosting, upgrades and backups itself. The free Startups plan for open source removes that operational work, which is usually the better trade for a volunteer-run project."],
      ["Refunds, credits and leaving", "Chatwoot's FAQ says it offers refunds for all Cloud plans, and that your data can be exported through its API at any time. Every paid plan includes monthly Captain AI credits, 300 on Startups and 500 on Business, which cover reply suggestions, summaries, translation and knowledge base answers. If you plan to rely on the AI features heavily, estimate usage before assuming the included credits are enough."],
    ],
    redeem: [
      "Start on the free Hacker plan or the 15-day trial to set up your inbox.",
      "Email hello@chatwoot.com with details of your open source project or nonprofit.",
      "Once Chatwoot sets up the Startups plan, invite your agents and connect channels.",
      "If the request is declined, compare Hacker ($0), Startups ($19/agent) and Business ($39/agent); paid plans are recurring per-agent charges, so remove unused agents before each renewal.",
    ],
    eligibility: [
      ["Open source projects", "The Startups plan is offered free of charge."],
      ["Nonprofits", "Invited to email Chatwoot with details; no published percentage."],
      ["Everyone", "Free Hacker plan for up to 2 agents, and a 15-day trial of paid plans."],
    ],
    troubleshooting: [
      ["Your project is not open source", "The free Startups plan is described for open source projects; nonprofits should email and ask, others can use Hacker or pay."],
      ["You run out of Captain AI credits", "Extra credits are billed at $20 per 1,000 on paid plans."],
    ],
    notes: [
      "Chatwoot's pricing FAQ (reviewed 2026-12-15) offers the Startups plan free of charge for open source projects.",
      "The Startups plan is listed at $19 per agent per month and Business at $39; a 15-day free trial is offered.",
    ],
    faqs: [
      ["Does Chatwoot offer discounts for open source projects?", "Yes. Chatwoot's pricing FAQ says it offers the Startups plan free of charge for open source projects; email hello@chatwoot.com with details."],
      ["Does Chatwoot have a nonprofit discount?", "Partly. Chatwoot asks nonprofits to email hello@chatwoot.com, but its page does not publish a nonprofit percentage."],
      ["Is Chatwoot free?", "Yes, for small teams. The Hacker plan is $0 for up to 2 agents with live chat and 500 conversations a month, with 30 days of data retention."],
    ],
  },
  {
    slug: "turso", name: "Turso", url: "https://turso.tech/pricing",
    searchTitle: "Turso Discounts: Yearly Billing Savings & Startup Credits",
    meta: "Turso pricing checked on the official page: yearly billing saves $1 to $82.42 a month, and a startup program offers credits to venture-backed teams.",
    intro: "Turso's yearly billing lowers every paid plan: Developer to $4.99/month (save $1), Scaler to $24.92/month (save $4.08) and Pro to $416.58/month (save $82.42). Venture-backed startups can also apply for Turso credits.",
    summary: "Start on the free plan, switch to yearly billing when you move to a paid plan, and apply to the startup program if you have raised at least one funding round.",
    best: "For most teams the best Turso saving is yearly billing, which the pricing page shows as Developer at $4.99/month (save $1/month), Scaler at $24.92/month (save $4.08/month) and Pro at $416.58/month (save $82.42/month). Early-stage, venture-backed startups with at least one funding round can also apply to Turso for Startups for credits; the page does not state an amount.",
    related: ["mongodb", "github", "sentry", "postman"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Turso is a SQLite-compatible database platform for many small databases, with embedded replicas, sync and a free plan; it is now part of Supabase.", features: ["SQLite-compatible databases", "Many databases per account", "Embedded replicas and sync", "Point-in-time restore", "Free plan"], longDescription: "Turso builds on libSQL, a fork of SQLite, so teams can create very large numbers of lightweight databases, for example one per user or per tenant, and sync them to the edge or into the app. Paid plans add storage, rows read and written, point-in-time restore and compliance features. Turso is now part of Supabase. Yearly billing reduces the monthly price of each paid plan, and venture-backed startups can apply for credits." },
    sources: [
      { label: "Turso pricing", url: "https://turso.tech/pricing" },
      { label: "Turso for Startups", url: "https://turso.tech/startups" },
    ],
    savings: [
      { type: "Annual billing", saving: "Yearly billing saves $1 to $82.42 a month", terms: "Turso's pricing page, on the yearly toggle, lists Developer at $4.99/month (save $1/month), Scaler at $24.92/month (save $4.08/month) and Pro at $416.58/month (save $82.42/month). The Free plan is $0/month with 100 databases and 5GB of storage.", sourceUrl: "https://turso.tech/pricing" },
      { type: "Organization offer", saving: "Turso credits for venture-backed startups", terms: "Turso for Startups offers credits, technical support, early access and co-marketing to early-stage, venture-backed startups with at least one round of funding and verifiable funding from recognised investors or accelerators. The page does not state a credit amount.", sourceUrl: "https://turso.tech/startups" },
    ],
    options: [
      ["Free plan", "Prototypes and per-user databases at small scale", "100 databases and 5GB storage limits"],
      ["Yearly billing", "Teams settled on Developer, Scaler or Pro", "That you will stay on the plan for the year"],
      ["Turso for Startups", "Venture-backed startups with a funding round", "Verifiable funding from recognised investors"],
    ],
    sections: [
      ["What yearly billing saves", "Turso's pricing page has a monthly/yearly toggle. On yearly, Developer is listed at $4.99 a month (save $1 a month), Scaler at $24.92 a month (save $4.08 a month) and Pro at $416.58 a month (save $82.42 a month). That is a consistent reduction across tiers, so the decision is simply whether you are confident about the plan for a full year."],
      ["The startup program", "Turso for Startups promises credits, priority access to the engineering team for architecture reviews, early access to features and co-marketing. Eligibility is narrow: early-stage, venture-backed startups with at least one round of funding and verifiable backing from recognised investors or accelerators. The page does not publish a credit amount, so ask for it in writing before planning around it."],
      ["Choosing a plan", "The Free plan includes 100 databases and 5GB of storage, which covers many prototypes. Developer removes the database limit and adds storage, while Scaler and Pro raise read, write and sync allowances and add longer point-in-time restore and audit-log retention. Pick the tier from your rows read and written per month, since overages are charged per billion reads and per million writes."],
      ["Turso is now part of Supabase", "Turso's pages note that Turso is now part of Supabase and that use of Turso is governed by the Supabase terms of service. Existing plans and the startup program are still presented on turso.tech, but check the current terms before committing to a yearly plan."],
      ["Free plan limits in practice", "Turso's Free plan lists 500 million rows read and 10 million rows written per month, 3GB of syncs and 1 day of point-in-time restore. Developer raises that to 2.5 billion reads, 25 million writes and 10 days of restore, with unlimited databases. A per-tenant design with many small databases usually hits the database count or write limits first, so watch those numbers before paying."],
    ],
    redeem: [
      "Create a free Turso account and measure your databases, storage and row usage.",
      "If you are venture-backed with at least one funding round, apply to Turso for Startups and ask for the credit amount.",
      "When you upgrade, choose yearly billing on the plan that fits your usage.",
      "Before the yearly term renews, check usage against your plan and the Supabase terms that now govern Turso.",
    ],
    eligibility: [
      ["Yearly billing", "Available to anyone on Developer, Scaler or Pro."],
      ["Startup program", "Early-stage, venture-backed startups with at least one round of funding."],
      ["Proof", "Verifiable funding from recognised investors or accelerators."],
    ],
    troubleshooting: [
      ["You are bootstrapped", "The startup program is limited to venture-backed startups; use the Free plan or yearly billing instead."],
      ["Usage exceeds plan allowances", "Overages are billed per billion rows read and per million rows written; move up a tier if overages are regular."],
    ],
    notes: [
      "Turso's pricing page (reviewed 2026-12-15) lists yearly prices of $4.99/month for Developer (save $1/month), $24.92/month for Scaler (save $4.08/month) and $416.58/month for Pro (save $82.42/month).",
      "Turso for Startups offers credits to early-stage, venture-backed startups with at least one round of funding; no credit amount is stated.",
    ],
    faqs: [
      ["Does Turso have a discount code?", "No public code was found. Turso's savings are yearly billing (save $1 to $82.42 a month depending on plan) and credits through Turso for Startups."],
      ["Does Turso have a startup program?", "Yes. Turso for Startups offers credits, technical support and early access to early-stage, venture-backed startups with at least one funding round."],
      ["Is Turso free?", "Yes. Turso's Free plan is $0/month with 100 databases, 5GB of storage, 500 million rows read and 10 million rows written per month."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_8: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
