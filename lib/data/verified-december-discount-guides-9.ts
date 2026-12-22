import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Ninth December batch: startup programs and published billing savings from brands
// that Search Console already shows SaaSFolio for (their old directory stubs were
// noindexed on 2026-11-05 but still collect impressions for "<brand> discount",
// "coupon" and "promo code" searches). Every program was read on the provider's own
// pages on 2026-12-22. Figures, eligibility limits and renewal rules come from those
// pages; anything a page does not state is described as such rather than estimated.
const REVIEWED_AT = "2026-12-22";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "inngest", name: "Inngest", url: "https://www.inngest.com/startups",
    searchTitle: "Inngest Startup Discount: 50% Off Pro for 12 Months",
    meta: "Inngest Startup Program checked on the official page: 50% off the Pro plan's base fee for 12 months for startups with 3 to 24 employees.",
    intro: "The Inngest Startup Program takes 50% off the Pro plan's base fee for your first 12 months. It is open to new customers founded in the last 5 years with 3 to 24 employees that are bootstrapped or have raised $100K to $5M.",
    summary: "Create a free Inngest account first, because the application form asks for the account email, then apply and only add a card and upgrade to Pro once the approval arrives.",
    best: "The best published Inngest saving is the Startup Program: 50% off the Pro plan's base fee for the first 12 months, then standard Pro pricing. It covers all Pro features and limits, including 15 seats and a 90-day maximum run length, and the startup page lists 1M executions a month and 100 concurrent steps. Usage above Pro's included limits is billed at standard rates.",
    related: ["convex", "neon", "sentry", "resend"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Inngest is a durable workflow and background job platform for running reliable steps, queues, schedules and AI agent workflows from your own code.", features: ["Durable multi-step functions", "Event-driven background jobs", "Concurrency and throttling controls", "Scheduled and delayed runs", "Observability for every run"], longDescription: "Inngest lets developers write workflows as ordinary functions in their own codebase, while the platform handles retries, state, queues and scheduling between steps. It is used for background jobs, data pipelines and long-running AI agent workflows. Plans are priced by executions and concurrency, with a free tier and paid Pro and Enterprise tiers. Early-stage startups can apply for 50% off Pro for their first year." },
    sources: [
      { label: "Inngest Startup Program", url: "https://www.inngest.com/startups" },
      { label: "Inngest pricing", url: "https://www.inngest.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "50% off Inngest Pro for 12 months for startups", terms: "Inngest's startup page offers 50% off the Pro plan's base fee for the first 12 months, then standard Pro pricing, with all Pro features and limits including 15 seats and a 90-day max run length. It is for new customers founded in the last 5 years with 3 to 24 employees, either bootstrapped or having raised between $100K and $5M. Usage above Pro's included limits is billed at standard Pro rates.", sourceUrl: "https://www.inngest.com/startups" },
    ],
    options: [
      ["Inngest Startup Program", "Teams of 3 to 24 founded in the last 5 years", "Total raised between $100K and $5M, or bootstrapped"],
      ["Free tier", "Side projects and evaluation", "Whether the included executions cover production traffic"],
      ["Pro at list price", "Teams outside the startup limits", "Execution volume and concurrency you actually need"],
    ],
    sections: [
      ["What the 50% covers", "The discount applies to the Pro plan's base fee, not to everything on the invoice. Inngest says usage above Pro's included limits is billed at standard Pro rates, so a team that runs far more executions than the plan includes still pays full price for the overage. For most early teams the base fee is the larger part of the bill, which is why the program is still worth applying for."],
      ["The eligibility window is narrow on both ends", "Inngest sets a floor as well as a ceiling: 3 to 24 employees, and either bootstrapped or a total raise between $100K and $5M. A solo founder below 3 people, or a company that has raised under $100K from outside investors, does not fit the published criteria even though both are early-stage. The company must also have been founded in the last 5 years and be a new customer."],
      ["Order of operations", "The page describes three steps: create a free account, apply using that account's email, then add a card and upgrade to Pro once approved, at which point the discount is applied for you. Inngest says it replies within a few business days. Upgrading before you apply is not required, so there is no reason to pay full Pro price while the application is pending."],
      ["Planning for the second year", "After 12 months the plan moves to standard Pro pricing. Before that date, compare your monthly executions and concurrent steps with Pro's included limits at list price. If the workload has grown, the cost change in month 13 comes from both the base fee doubling and any overage that was already billed at full rate."],
      ["Is Inngest the right place to spend first", "Inngest replaces queues, cron jobs and retry logic that teams otherwise build themselves on top of a worker framework. The free account lets you run real functions before applying, which is the best way to judge whether Pro's limits, such as 15 seats and runs of up to 90 days, matter for your workload. If your background work is a handful of simple cron jobs, the free tier may be enough without any discount."],
    ],
    redeem: [
      "Create a free Inngest account and note the email you signed up with.",
      "Check the criteria: founded in the last 5 years, 3 to 24 employees, bootstrapped or $100K to $5M raised, and new to Inngest.",
      "Apply on the Inngest Startup Program page with your account email and company details.",
      "Once approved, add a card and upgrade to Pro; the 50% discount is applied automatically. Before month 12 ends, price your usage on Pro at standard rates and decide whether to renew at full price, change plan or cancel.",
    ],
    eligibility: [
      ["Company age", "Founded in the last 5 years."],
      ["Team size", "3 to 24 employees."],
      ["Funding", "Bootstrapped, or raised between $100K and $5M in total."],
      ["Account", "New Inngest customers; apply with the email of an existing free account."],
    ],
    troubleshooting: [
      ["Your Pro invoice shows the full base fee", "The discount is applied after approval; if you upgraded before being accepted, contact Inngest with your account email rather than cancelling."],
      ["The bill is higher than half of Pro", "Usage above Pro's included limits is billed at standard rates; check executions and concurrency in the usage view."],
    ],
    notes: [
      "Inngest Startup Program (reviewed 2026-12-22): 50% off the Pro plan's base fee for the first 12 months, then standard Pro pricing.",
      "Eligibility on the same page: founded in the last 5 years, 3 to 24 employees, bootstrapped or raised between $100K and $5M.",
    ],
    faqs: [
      ["Does Inngest have a startup discount?", "Yes. The Inngest Startup Program gives qualifying startups 50% off the Pro plan's base fee for their first 12 months, then standard Pro pricing."],
      ["Who qualifies for the Inngest Startup Program?", "New customers founded in the last 5 years with 3 to 24 employees that are bootstrapped or have raised between $100K and $5M."],
      ["Is there an Inngest promo code?", "No public promo code is published. The startup discount is applied to your account after Inngest approves the application."],
    ],
  },
  {
    slug: "mintlify", name: "Mintlify", url: "https://www.mintlify.com/startups",
    searchTitle: "Mintlify Startup Discount: 50% Off Pro for 12 Months",
    meta: "Mintlify for Startups checked on the official page: 50% off Mintlify Pro for 12 months with priority support, and 12 months free for the current YC batch.",
    intro: "Mintlify's Startup Program gives eligible startups 50% off Mintlify Pro for 12 months, plus priority support. Startups must have been founded in the past 2 years and have raised under $2M; Y Combinator companies get a separate offer.",
    summary: "Check whether you are in the current YC batch before applying, because that route gives 12 months free instead of half price; everyone else should confirm the 2-year and $2M limits first.",
    best: "For most teams the best published Mintlify saving is the Startup Program: 50% off Mintlify Pro for 12 months plus priority support, for startups founded in the past 2 years that have raised under $2M. Companies in the current Y Combinator batch get 12 months free, and YC alumni get 50% off for 12 months.",
    related: ["github", "postman", "convex", "sentry"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Mintlify is a documentation platform that builds developer docs from your repository, with an AI assistant for readers and automated doc updates.", features: ["Docs generated from your repo", "AI assistant for doc readers", "Automated updates on merge", "API reference pages", "Analytics and reader feedback"], longDescription: "Mintlify turns a documentation repository into a hosted docs site with API references, search and an AI assistant that answers readers' questions from the docs. Its agent can update documentation as code changes are merged. A free tier covers small projects, with Pro and Enterprise plans for teams. Startups and Y Combinator companies can apply for discounted or free Pro for 12 months." },
    sources: [
      { label: "Mintlify for Startups", url: "https://www.mintlify.com/startups" },
    ],
    savings: [
      { type: "Organization offer", saving: "50% off Mintlify Pro for 12 months for startups", terms: "Mintlify's startup page states that startups founded in the past 2 years that have raised under $2M get Pro at half price for 12 months, plus priority support. Y Combinator companies in the current batch get 12 months free, and YC alumni get 50% off for 12 months. Applications go through the form linked from the page.", sourceUrl: "https://www.mintlify.com/startups" },
    ],
    options: [
      ["Mintlify Startup Program", "Startups under 2 years old that raised under $2M", "Founding date and total funding"],
      ["Current YC batch", "Companies in the active Y Combinator batch", "That you apply through the YC route for 12 months free"],
      ["YC alumni", "Earlier YC companies", "The alumni offer is 50% off for 12 months, not free"],
    ],
    sections: [
      ["Two separate startup routes", "Mintlify publishes two offers on one page. The general Startup Program is half price on Pro for a year. The Y Combinator offer is better for the current batch, at 12 months free, and matches the general offer for alumni at 50% off for 12 months. Pick the route that matches your situation before applying, because the free year is only described for the current batch."],
      ["The limits that decide eligibility", "Mintlify names two conditions for the general program: founded in the past 2 years and raised under $2M. Those are tighter than many developer-tool startup programs, which often allow up to Series A. A three-year-old company or one that has closed a $3M seed will need to price Pro at list rates or talk to sales."],
      ["What Pro adds for a docs team", "The startup page describes Pro as self-updating docs, an assistant that deflects support tickets and the Mintlify agent in Slack, along with priority support for program members. If your docs are a handful of static pages, compare that with the free tier before treating the discount as a saving; the discount matters when the assistant and automatic updates replace work someone would otherwise do."],
      ["Budgeting for the full-price year", "Both the general program and the alumni offer last 12 months. Put the renewal date in your calendar and look at the Pro price at that point, since the discount ends with the 12-month term. If the docs have grown into a support channel by then, the full price may still be justified; if not, the free tier is the fallback."],
      ["Free tier versus the discounted Pro year", "Mintlify's free tier lets you publish docs from a repository before you apply anywhere. Use it to set up navigation, API references and your domain, then judge whether the Pro features named on the startup page, such as self-updating docs and the reader assistant, would save your team time. Applying after the docs are live also gives Mintlify a concrete project to look at."],
    ],
    redeem: [
      "Confirm whether you are in the current YC batch, a YC alumnus, or applying to the general program.",
      "For the general program, check that the company was founded in the past 2 years and has raised under $2M.",
      "Apply through the Startup Program form on Mintlify's startups page.",
      "After approval, set up Pro and note the date the 12-month discount ends, then decide whether to renew at the standard Pro price or move to the free tier.",
    ],
    eligibility: [
      ["Company age", "Founded in the past 2 years for the general program."],
      ["Funding", "Raised under $2M for the general program."],
      ["Y Combinator", "Current batch: 12 months free. Alumni: 50% off for 12 months."],
    ],
    troubleshooting: [
      ["You raised more than $2M", "The general program does not apply; ask Mintlify sales about Pro pricing or check whether a YC offer covers you."],
      ["You expected a free year as a YC alumnus", "Mintlify's page lists 12 months free only for the current batch; alumni get 50% off for 12 months."],
    ],
    notes: [
      "Mintlify for Startups (reviewed 2026-12-22): eligible startups get 50% off Mintlify Pro for 12 months, plus priority support.",
      "The page limits the general program to startups founded in the past 2 years that have raised under $2M; the current YC batch gets 12 months free.",
    ],
    faqs: [
      ["Does Mintlify have a startup discount?", "Yes. Eligible startups get 50% off Mintlify Pro for 12 months plus priority support, if they were founded in the past 2 years and have raised under $2M."],
      ["Is Mintlify free for Y Combinator companies?", "Partly. The current YC batch gets 12 months free; YC alumni get 50% off for 12 months."],
      ["Is there a Mintlify coupon code?", "No public coupon code is published. The startup and YC discounts are granted through Mintlify's application form."],
    ],
  },
  {
    slug: "retool", name: "Retool", url: "https://retool.com/startups",
    searchTitle: "Retool Startup Discount: 100% Off for 1 Year (Up to $60k)",
    meta: "Retool for Startups checked on the official page: a 100% off coupon for one year worth up to $60k, then 25% off the next year; 20% off annual billing.",
    intro: "Retool for Startups gives eligible new customers a 100% off coupon for one year, worth up to $60k, on a monthly Team or Business plan, followed by 25% off the next year. Startups must have raised less than $10 million and been founded within the last 10 years.",
    summary: "Upgrade to a monthly Team or Business plan first, because Retool applies the coupon to that plan's first invoice, then submit the application before the first billing cycle closes.",
    best: "The best published Retool saving is Retool for Startups: a 100% off coupon for one year, with a value up to $60k, on any monthly Team or Business plan, and a 25% discount on the paid plan the following year. It is for new customers that have raised less than $10 million and were founded within the last 10 years. Teams that do not qualify can save 20% with annual billing.",
    related: ["n8n", "make", "zapier", "airtable"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Retool is a platform for building internal tools, workflows and AI apps on top of your databases and APIs, available in the cloud or self-hosted.", features: ["Drag-and-drop internal app builder", "Connectors for databases and APIs", "Workflows and scheduled jobs", "Retool Database", "Cloud or self-hosted deployment"], longDescription: "Retool lets teams assemble internal applications such as admin panels, dashboards and approval tools from prebuilt components wired to their own databases and APIs, with JavaScript where needed. It also offers workflows, a hosted database and mobile apps. Pricing is per builder and per internal user, with a 20% saving for annual billing. Early-stage startups can apply for a year free through Retool for Startups." },
    sources: [
      { label: "Retool for Startups", url: "https://retool.com/startups" },
      { label: "Retool pricing", url: "https://retool.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "100% off for one year (up to $60k), then 25% off the next year", terms: "Retool's startup FAQ states that eligible startups receive a 100% off coupon for one year, with a value up to $60k, on any monthly Team or Business plan. After the year, they receive a 25% discount on the paid plan the following year. Startups must be bootstrapped, angel-funded, debt-funded, pre-seed, seed or Series A, have raised less than $10 million and have been founded within the last 10 years, and must be new customers. The offer cannot be combined with other sales discounts or transferred to another cloud account or a self-hosted deployment.", sourceUrl: "https://retool.com/startups" },
      { type: "Annual billing", saving: "Save 20% with annual billing", terms: "Retool's pricing page shows a 20% saving when the Team plan is billed annually instead of monthly. Builders and internal users are billed separately.", sourceUrl: "https://retool.com/pricing" },
    ],
    options: [
      ["Retool for Startups", "New customers under $10M raised, founded in the last 10 years", "That you are on a monthly Team or Business plan before applying"],
      ["Annual billing", "Teams that do not qualify for the startup offer", "Builder and internal-user counts for a full year"],
      ["Free plan", "Small teams testing internal apps", "Which features you need from Team or Business"],
    ],
    sections: [
      ["How the coupon is applied", "Retool's process is unusual: you upgrade to your chosen monthly plan first, then apply. Once accepted you get a confirmation email, and the discount is applied automatically to your first invoice at the end of the first billing cycle. That means you do not pay up front while waiting, but you should apply promptly after upgrading so the coupon is in place before the first invoice is issued."],
      ["Why monthly, not annual", "The startup coupon applies to monthly Team or Business plans. Annual billing saves 20%, but a team that qualifies for the startup offer gains far more from a free year on monthly billing. Switch to annual later, once the startup year and the 25% second-year discount have run, if the seat count is stable."],
      ["The $60k ceiling and seat planning", "The coupon's value is capped at up to $60k. A small team will not reach that, but a company that adds many builders or internal users on the Business plan during the year could. Retool bills per builder and per internal user, so check how many people will edit apps versus simply use them, because builders cost more."],
      ["Who is excluded", "The offer is for new customers only; Retool says customers who have already been on a paid plan for multiple billing cycles are not eligible. It cannot be combined with other discounts offered by sales, and once claimed it cannot be moved to a different cloud account or to a self-hosted deployment. If you plan to self-host later, factor that into the decision."],
      ["Year two and beyond", "After the free year, Retool gives a 25% discount on the paid plan for the following year. From year three you pay list price, or 20% less on annual billing. Model those three years before building a large internal-tool estate on the platform."],
    ],
    redeem: [
      "Confirm eligibility: under $10 million raised, founded within the last 10 years, new to Retool.",
      "Upgrade to a monthly Team or Business plan in your Retool cloud account.",
      "Submit the Retool for Startups application and wait for the confirmation email.",
      "Check that the 100% coupon appears on the first invoice at the end of the first billing cycle; before the year ends, price year two at 25% off and year three at list or annual rates, then decide whether to renew on the plan.",
    ],
    eligibility: [
      ["Funding", "Bootstrapped, angel-funded, debt-funded, pre-seed, seed or Series A, with less than $10 million raised."],
      ["Company age", "Founded within the last 10 years."],
      ["Plan", "New customer on a monthly Team or Business plan."],
      ["Limits", "Coupon value up to $60k; not combinable with sales discounts; not transferable."],
    ],
    troubleshooting: [
      ["The first invoice is not discounted", "Retool applies the coupon after acceptance at the end of the first billing cycle; reply to the confirmation email or contact startups@retool.com before paying."],
      ["You are an existing Retool customer", "Customers who have been on a paid plan for multiple billing cycles are not eligible; compare annual billing at 20% off instead."],
    ],
    notes: [
      "Retool for Startups FAQ (reviewed 2026-12-22): eligible startups receive a 100% off coupon for one year, with a value up to $60k, then a 25% discount the following year.",
      "Eligibility: less than $10 million raised and founded within the last 10 years; Retool's pricing page shows Save 20% with annual billing.",
    ],
    faqs: [
      ["Does Retool have a startup program?", "Yes. Retool for Startups gives eligible new customers a 100% off coupon for one year, worth up to $60k, then 25% off the following year."],
      ["Who is eligible for Retool for Startups?", "Startups that have raised less than $10 million, were founded within the last 10 years, and are new customers on a monthly Team or Business plan."],
      ["Does Retool offer an annual discount?", "Yes. Retool's pricing page shows a 20% saving with annual billing."],
    ],
  },
  {
    slug: "plain-com", name: "Plain", url: "https://plain.com/startups",
    searchTitle: "Plain Startup Discount: 50% Off Horizon ($6k for 12 Months)",
    meta: "Plain for Startups checked on the official page: 50% off the Horizon plan as a $6k flat fee for 12 months and 10 seats, plus up to 30% off annual billing.",
    intro: "Plain's startup program gives early-stage, VC-backed teams 50% off its Horizon plan: a $6k flat fee for 12 months and 10 seats. Startups must have raised up to $5m, have 10 or fewer people on the support team and be new to Plain.",
    summary: "Book the demo Plain asks for before anything else, since eligibility is confirmed on that call, and count your support seats first because the startup package is fixed at 10.",
    best: "The best published Plain saving is the startup program: 50% off the Horizon plan, priced as a $6k flat fee covering 12 months and 10 seats. It is for VC-backed startups with up to $5m in funding, 10 or fewer people on the support team, that are not already Plain customers. Outside the program, Plain's pricing page shows saving 20% on Foundation and 30% on Horizon by billing annually.",
    related: ["intercom", "help-scout", "zendesk", "freshdesk"],
    profile: { isNew: false, categorySlug: "crm-sales", pricingModel: "Free Trial", description: "Plain is a B2B customer support platform that brings Slack, email and in-app conversations into one workspace with AI triage, workflows and an API.", features: ["Shared inbox for Slack, email and chat", "AI triage and agents", "Workflow automation", "Customer and account context", "Full API access"], longDescription: "Plain is built for B2B support teams that handle customers across shared Slack channels, email and in-app chat. Conversations, account history and knowledge sit in one place, and AI agents can work on the same threads as the human team. Plans are priced per user, with lower rates for annual billing and a 7-day free trial. Early-stage startups can get the Horizon plan at half price for a year." },
    sources: [
      { label: "Plain for Startups", url: "https://plain.com/startups" },
      { label: "Plain pricing", url: "https://plain.com/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "50% off Horizon: $6k flat for 12 months and 10 seats", terms: "Plain's startup page offers 50% off the Horizon plan as a $6k flat fee covering 12 months and 10 seats, with no hidden costs. To be eligible a startup must be VC-backed with up to $5m in funding, have 10 or fewer people on its support team and not already be a Plain customer. Eligibility is confirmed on a demo call before a 7-day free trial.", sourceUrl: "https://plain.com/startups" },
      { type: "Annual billing", saving: "Save 20% on Foundation and 30% on Horizon annually", terms: "Plain's pricing page shows Foundation at $45 per user per month billed annually versus $55 monthly (save 20%), and Horizon at $99 per user per month billed annually versus $139 monthly (save 30%).", sourceUrl: "https://plain.com/pricing" },
    ],
    options: [
      ["Plain startup program", "VC-backed teams with up to $5m raised and 10 or fewer support staff", "That 10 seats and 12 months cover your plan"],
      ["Horizon, annual billing", "Teams outside the startup limits that need Horizon features", "Per-user cost at $99 annual versus $139 monthly"],
      ["Foundation, annual billing", "Smaller support teams with simpler workflows", "Whether Foundation's included credits are enough"],
    ],
    sections: [
      ["A flat fee instead of per-seat pricing", "Plain's regular plans are priced per user per month. The startup package replaces that with one figure: $6k for 12 months and 10 seats on Horizon. For a team that would otherwise pay Horizon's annual per-user rate for several seats, the flat fee is much easier to budget, and Plain stresses there are no hidden fees, upsells or feature gating within the package."],
      ["Who counts as early stage", "Plain lists three conditions: VC-backed with up to $5m in funding, 10 or fewer people on the support team, and not already a Plain customer. The page says VC backed, so a bootstrapped company should ask on the demo call rather than assume it qualifies. The support-team limit is about the people answering customers, not total headcount."],
      ["The demo is the application", "There is no self-serve form. Plain's steps are to book a demo, confirm eligibility on that call and set up a workspace, then start a 7-day free trial. Prepare your funding stage, support-team size and current tools before the call so eligibility can be confirmed in one meeting."],
      ["Comparing with annual billing", "If you do not qualify, annual billing is the published saving: 20% on Foundation and 30% on Horizon per the pricing page. Horizon's annual rate is still per user, so a growing team should recount seats at renewal. Plain also mentions credits that power its AI features on each plan; check whether your volume of automated work fits the included amount."],
      ["Is a support platform worth it this early", "Plain is aimed at B2B teams that support customers in shared Slack channels as well as email and in-app chat. If almost all your support happens in one inbox, a lighter tool may be enough for now. The 7-day free trial after the eligibility call is short, so connect your real Slack channels and email address on the first day and route a week of genuine conversations through Plain before agreeing to the 12-month package."],
    ],
    redeem: [
      "Check the criteria: VC-backed, up to $5m raised, 10 or fewer support staff, new to Plain.",
      "Book a demo from Plain's startups page and confirm eligibility on the call.",
      "Set up the Plain workspace and use the 7-day free trial to connect Slack, email and in-app channels.",
      "Agree the $6k Horizon package for 12 months and 10 seats; before the 12 months end, price Horizon or Foundation at the annual per-user rate for your seat count and decide whether to renew.",
    ],
    eligibility: [
      ["Funding", "VC-backed, up to $5m raised."],
      ["Team", "10 or fewer people on the support team."],
      ["Account", "Not already a Plain customer."],
      ["Package", "Horizon, 12 months, 10 seats, $6k flat."],
    ],
    troubleshooting: [
      ["You need more than 10 seats", "The startup package is described as 10 seats; ask Plain on the demo call how extra seats are priced before committing."],
      ["You are bootstrapped", "The page describes the program as for VC-backed startups; raise it on the call, and otherwise compare annual billing at 20% or 30% off."],
    ],
    notes: [
      "Plain for Startups (reviewed 2026-12-22): 50% off the Horizon plan as a $6k flat fee for 12 months and 10 seats.",
      "Eligibility on the same page: VC-backed with up to $5m in funding and 10 or fewer people on the support team; eligibility is confirmed before a 7-day free trial.",
    ],
    faqs: [
      ["Does Plain have a startup discount?", "Yes. Plain offers 50% off its Horizon plan to eligible startups as a $6k flat fee covering 12 months and 10 seats."],
      ["Who qualifies for Plain's startup program?", "VC-backed startups with up to $5m in funding, 10 or fewer people on the support team, that are not already Plain customers."],
      ["Does Plain discount annual billing?", "Yes. The pricing page shows saving 20% on Foundation and 30% on Horizon when billed annually."],
    ],
  },
  {
    slug: "customer-io", name: "Customer.io", url: "https://customer.io/solutions/startups",
    searchTitle: "Customer.io Startup Discount: Up to 12 Months Free",
    meta: "Customer.io Startup Program checked on the official page: up to 12 months free for startups that raised under $10 million, with 30k profiles included.",
    intro: "Customer.io's Startup Program gives eligible startups up to 12 months of Customer.io free. It is for businesses that have raised less than $10 million, use contact lists they did not buy, and have never been Customer.io customers.",
    summary: "Check your contact lists before applying, because Customer.io requires that they were collected through standard methods rather than purchased, then apply and plan for the graduation offer before the free term ends.",
    best: "The best published Customer.io saving is the Startup Program: up to 12 months free, based on application eligibility, on the Essentials plan, with all Essentials features and 30k profiles (people plus objects) included. Startups must have raised less than $10 million in total, must not use purchased contact lists, and must never have been Customer.io customers. Additional profiles are $0.007 each.",
    related: ["mailchimp", "activecampaign", "beehiiv", "resend"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Paid", description: "Customer.io is a customer messaging platform for sending behaviour-triggered email, SMS, push and in-app messages from product and customer data.", features: ["Behaviour-triggered campaigns", "Email, SMS, push and in-app messages", "Segmentation on product data", "Transactional messaging API", "Journeys and A/B testing"], longDescription: "Customer.io sends lifecycle and transactional messages based on what people do in a product, using event and profile data sent from the app. Teams build journeys across email, SMS, push notifications and in-app messages, with segmentation and testing. Paid plans are priced by profiles and features. Startups that have raised less than $10 million can apply for up to 12 months free." },
    sources: [
      { label: "Customer.io for Startups", url: "https://customer.io/solutions/startups" },
      { label: "Customer.io pricing", url: "https://customer.io/pricing" },
    ],
    savings: [
      { type: "Organization offer", saving: "Up to 12 months of Customer.io free for startups", terms: "Customer.io's startup page offers up to 12 months of free access based on application eligibility. The Startup plan includes all Essentials features with 30k profiles (people plus objects); additional profiles cost $0.007 each, billed monthly, with limited support. Eligible businesses have raised less than $10 million in total funding, obtain contact lists through standard methods rather than purchasing them, and are not and have never been Customer.io customers. Customer.io emails reminders 60 days before the free term ends and then offers a graduation deal.", sourceUrl: "https://customer.io/solutions/startups" },
    ],
    options: [
      ["Customer.io Startup Program", "Startups under $10 million raised, new to Customer.io", "That your lists were not purchased"],
      ["Essentials at list price", "Companies past the funding limit", "Profile count and channels you need"],
      ["Graduation offer", "Program members whose free term is ending", "The terms Customer.io sends before graduation"],
    ],
    sections: [
      ["What is included in the free term", "The startup plan is described as all Essentials features with 30k profiles included, where profiles count people plus objects. That covers email, SMS and push sends from day one, which the pricing page highlights as sending without buying credits. Profiles above 30k are billed at $0.007 each, so a startup importing a large existing user base should expect a bill even inside the free term."],
      ["The list-quality rule", "Customer.io requires contact lists to be obtained through standard methods and not purchased. Messaging tools protect their sending reputation this way, and it matters for eligibility: a startup planning cold outreach to bought lists does not meet the requirement and is better served by a different tool."],
      ["Up to 12 months, not always 12", "The page says up to 12 months, based on application eligibility. Do not budget for a full year until Customer.io confirms the term. The timeline it publishes runs from enrolment through months 1 to 12, a check-in with 60 days left, and graduation onto an exclusive offer."],
      ["Leaving or graduating", "Customer.io says you can cancel anytime or reach out before the free term ends. Use the 60-day reminder to compare the graduation offer with Essentials at list price for your profile count, and with simpler email tools if you only use one channel."],
      ["Sending volume and channels", "The startup plan covers email, SMS and push notifications from one platform, and Customer.io's pricing page frames it as sending from day one without buying credits. SMS usually carries its own carrier charges with most messaging providers, so read how texts are billed in your account before launching a high-volume SMS campaign during the free term. Email-only startups get the most predictable value from the program."],
      ["Support expectations", "The startup plan lists limited support, billed monthly. That is reasonable for a free term, but plan time for your own team to learn segmentation and journey building from Customer.io's documentation rather than expecting hands-on onboarding. Customer.io also runs a Startup Partner Program with more than 150 venture firms, accelerators and founder communities, so ask your investor or accelerator whether they have a direct route in."],
    ],
    redeem: [
      "Confirm you have raised less than $10 million, have never been a Customer.io customer and do not use purchased lists.",
      "Apply from the Customer.io for Startups page; you are prompted to create an account after applying.",
      "Once approved, import profiles and keep an eye on the 30k profile allowance.",
      "When the 60-day reminder arrives, compare the graduation offer with list pricing and decide whether to renew on a paid plan or cancel before the free term ends.",
    ],
    eligibility: [
      ["Funding", "Less than $10 million raised in total."],
      ["Contact lists", "Collected through standard methods, not purchased."],
      ["Account history", "Not currently and never previously a Customer.io customer."],
      ["Included usage", "30k profiles (people plus objects); extra profiles $0.007 each."],
    ],
    troubleshooting: [
      ["You were billed during the free term", "Check whether your profile count went above the 30k included; extra profiles are charged at $0.007 each."],
      ["You used Customer.io before", "The program is only for businesses that have never been customers; compare Essentials pricing instead."],
    ],
    notes: [
      "Customer.io for Startups (reviewed 2026-12-22): up to 12 months free for businesses that have raised less than $10 million.",
      "The Startup plan includes all Essentials features and 30k profiles; additional profiles are $0.007 each.",
    ],
    faqs: [
      ["Does Customer.io have a startup program?", "Yes. Eligible startups can get up to 12 months of Customer.io free, with all Essentials features and 30k profiles included."],
      ["Who qualifies for the Customer.io Startup Program?", "Businesses that have raised less than $10 million, do not use purchased contact lists, and have never been Customer.io customers."],
      ["What happens after the free Customer.io term?", "Customer.io emails reminders with 60 days left and then offers an exclusive graduation deal; you can also cancel before the term ends."],
    ],
  },
  {
    slug: "teamwork-pm", name: "Teamwork.com", url: "https://www.teamwork.com/startups/",
    searchTitle: "Teamwork.com Discounts: Free for 1 Year for Startups & 29% Off Yearly",
    meta: "Teamwork.com discounts checked on the official pages: Teamwork for Startups gives all Teamwork products free for 1 year, and yearly billing saves 29%.",
    intro: "Teamwork for Startups gives eligible startups all Teamwork products free for one year. Teams that do not qualify can save 29% by paying yearly, and there is a free plan for up to 5 projects with 5 users.",
    summary: "Apply to Teamwork for Startups before starting a paid subscription, because the program is not available on accounts that already have a monthly or annual plan.",
    best: "The best published Teamwork.com saving is Teamwork for Startups: all Teamwork products free for one year (365 days), with eligibility based on time in business, revenue and employee numbers. The program is not available on accounts that already have a subscription and asks for a testimonial or case study. Otherwise, Teamwork's pricing page shows a 29% saving on yearly billing.",
    related: ["asana", "monday", "basecamp", "toggl-track"],
    profile: { isNew: false, categorySlug: "project-management", pricingModel: "Freemium", description: "Teamwork.com is project management software for client work, combining projects, resourcing, time tracking, budgets and profitability reporting.", features: ["Client project management", "Resource and capacity planning", "Time tracking and timesheets", "Budgets and profitability", "Task, board, Gantt and table views"], longDescription: "Teamwork.com is aimed at agencies and client-service teams that need to plan projects, schedule people, track time and see whether work is profitable. It includes intake forms, proofing and a help desk alongside project views such as boards and Gantt charts. There is a free plan for small teams and paid tiers priced per user, with a saving for yearly billing. Startups can apply for a year of free access." },
    sources: [
      { label: "Teamwork for Startups", url: "https://www.teamwork.com/startups/" },
      { label: "Teamwork.com pricing", url: "https://www.teamwork.com/pricing/" },
    ],
    savings: [
      { type: "Organization offer", saving: "All Teamwork products free for 1 year for startups", terms: "Teamwork's startup page offers all Teamwork products free for one year. The terms say eligibility is based on length of time in business, revenue and employee numbers; the program runs for 1 year/365 days, after which accounts that do not move to a paid subscription are downgraded to a limited free plan. The Basics plan, or equivalent, is the plan available on each product. It is not available on accounts with an existing monthly or annual subscription, and participation is subject to a testimonial or case study.", sourceUrl: "https://www.teamwork.com/startups/" },
      { type: "Annual billing", saving: "Save 29% with yearly billing", terms: "Teamwork's pricing page shows Yearly save 29% compared with monthly billing, with Basics listed at 9.99 per user per month billed yearly and a 14-day free trial.", sourceUrl: "https://www.teamwork.com/pricing/" },
    ],
    options: [
      ["Teamwork for Startups", "Young, small companies with no Teamwork subscription yet", "That you are willing to provide a testimonial or case study"],
      ["Yearly billing", "Teams buying Basics or higher for a full year", "User count for twelve months"],
      ["Free plan", "Very small teams", "The limit of 5 projects and 5 users"],
    ],
    sections: [
      ["What the startup year includes", "Teamwork says all its products are free for one year for accepted startups, but the plan available is Basics, or its equivalent on each product. That is the entry paid tier, not the top one, so features from higher tiers such as advanced resourcing are not part of the offer. Check that Basics covers the way you plan to run client work."],
      ["How eligibility is judged", "Teamwork does not publish fixed thresholds. Its terms say eligibility depends on length of time in business, revenue and employee numbers, and the application asks for company size, annual revenue, country and website. Fill these in accurately; the decision is made by Teamwork's review, not by a self-serve check."],
      ["Conditions that are easy to miss", "Two conditions sit in the terms. The program cannot be applied to an account that already has a monthly or annual subscription, so do not start a paid trial conversion first. And continued use is subject to providing a testimonial or case study during the program, which some companies' policies do not allow."],
      ["What happens after 365 days", "If you do not move to a paid subscription when the year ends, Teamwork downgrades the account to a limited free plan. Before that date, compare Basics on yearly billing, which the pricing page shows at a 29% saving, with the free plan's limit of 5 projects and 5 users."],
      ["Comparing the startup year with the free plan", "Teamwork's free plan already manages up to 5 projects with 5 users and includes task, list, board, Gantt and table views, client organisation, chat integrations and a choice of US or EU data hosting. A very small team may find that enough. The startup year matters when you need time tracking, budgets or more projects, which is where Teamwork's client-work features come in. Paid tiers start with a 14-day free trial, with no credit card required, if you want to test Basics before applying."],
    ],
    redeem: [
      "Stay on a free account; the startup program is not available once a monthly or annual subscription exists.",
      "Apply through the Teamwork for Startups form with company size, revenue, country and website.",
      "After approval, set up projects on the Basics plan or its equivalent for each Teamwork product.",
      "Before the 365 days end, compare yearly billing at 29% off with the limited free plan and decide whether to subscribe at the regular recurring price when the startup year ends.",
    ],
    eligibility: [
      ["Criteria", "Length of time in business, revenue and employee numbers, judged by Teamwork."],
      ["Account", "No existing monthly or annual subscription."],
      ["Plan", "Basics, or equivalent, on each Teamwork product."],
      ["Commitment", "A testimonial or case study during the program."],
    ],
    troubleshooting: [
      ["The application is refused because you already pay", "The program excludes accounts with an existing subscription; compare yearly billing at 29% off instead."],
      ["Features are missing during the free year", "The startup plan is Basics or equivalent; higher-tier features need a paid upgrade."],
    ],
    notes: [
      "Teamwork for Startups (reviewed 2026-12-22): all Teamwork products free for one year; the program runs for 1 year/365 days.",
      "Teamwork's pricing page shows Yearly save 29% and a 14-day free trial.",
    ],
    faqs: [
      ["Does Teamwork.com have a startup program?", "Yes. Teamwork for Startups gives eligible startups all Teamwork products free for one year on the Basics plan or equivalent."],
      ["Does Teamwork.com offer an annual discount?", "Yes. The pricing page shows a 29% saving with yearly billing."],
      ["Is there a free Teamwork.com plan?", "Yes. The free plan lets small teams manage up to 5 projects with 5 users."],
    ],
  },
  {
    slug: "northflank", name: "Northflank", url: "https://northflank.com/pricing",
    searchTitle: "Northflank Discount & Coupon: Free Sandbox, Per-Second Billing",
    meta: "Northflank pricing checked on the official page: no public coupon code, a free Sandbox with up to $20/mo of resources, and per-second usage billing.",
    intro: "Northflank does not publish a coupon or promo code. Its official pricing page offers a free Sandbox tier with up to $20/mo of resources on Northflank Cloud, then usage billing by the second with no seat fees.",
    summary: "Start on the free Sandbox to measure what your services actually use, then estimate the pay-as-you-go bill from those numbers before asking Northflank about volume pricing.",
    best: "No public Northflank coupon code is published. The best published way to save is the free Sandbox: 2 services, 2 jobs and 1 database with up to $20/mo of resources on Northflank Cloud, plus 1 BYOC cluster of up to 12 vCPU and 48 GB. Paid usage is billed per second from $0.01667 per vCPU hour, with no seat fees, and the pricing table says volume discounts are available under a CSA.",
    billingModel: "usage",
    related: ["railway", "fly-io", "vercel", "heroku"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Northflank is a cloud platform for deploying services, jobs, databases and GPU workloads on Northflank Cloud or in your own cloud account.", features: ["Container services and jobs", "Managed databases and add-ons", "Bring your own cloud (BYOC)", "GPU workloads and autoscaling", "Per-second usage billing"], longDescription: "Northflank runs containerised services, scheduled jobs and managed databases with built-in CI, preview environments and autoscaling. Teams can deploy on Northflank Cloud or connect their own cloud account and run workloads there. Pricing is usage-based, billed to the second with no seat fees, after a free Sandbox tier. The pricing page notes volume discounts under a CSA but publishes no coupon code." },
    sources: [
      { label: "Northflank pricing", url: "https://northflank.com/pricing" },
    ],
    savings: [
      { type: "Team discount", saving: "Volume discounts available under a CSA", terms: "Northflank's pricing table notes that volume discounts are available under a CSA for compute. The discount levels and the commitment required are not published on the pricing page, so they have to be agreed with Northflank directly.", sourceUrl: "https://northflank.com/pricing" },
    ],
    options: [
      ["Free Sandbox", "Prototypes and small always-on services", "The 2 services, 2 jobs and 1 database limit"],
      ["Pay as you go on Northflank Cloud", "Production apps with variable traffic", "vCPU, memory, disk and egress per month"],
      ["BYOC", "Teams with cloud credits or compliance needs", "Per node vCPU billing on top of your cloud bill"],
      ["Volume pricing under a CSA", "Large, steady workloads", "The commitment Northflank asks for in return"],
    ],
    sections: [
      ["Why there is no coupon", "Northflank's pricing page sells usage, not packaged plans, so there is no list price for a code to discount. Searches for a Northflank coupon usually lead to referral links on third-party sites; none of those are published by Northflank. The real levers are the free Sandbox, right-sizing what you run, and negotiated volume pricing."],
      ["What the Sandbox gives you", "The Sandbox is free and always on, with no sleeping: 2 services, 2 jobs and 1 database, up to $20/mo of resources on Northflank Cloud, and 1 BYOC cluster up to 12 vCPU and 48 GB. Northflank requires a valid payment method to prevent abuse, but says there are no unexpected charges on this tier. It is enough to run a small API and database long enough to see real resource usage."],
      ["Reading the usage rates", "Compute on Northflank Cloud starts at $0.01667 per vCPU hour, with memory, persistent disk, extra IOPS and network egress billed separately; ingress is free. Billing is to the second and there are no seat fees, so adding teammates does not change the bill. Most savings come from setting CPU and memory to what the service needs and scaling down preview environments when they are idle."],
      ["Bring your own cloud", "With BYOC, workloads run in your own cloud account and Northflank bills per node vCPU instead of for Northflank Cloud resources. That suits teams with existing cloud credits, such as startup credits from a hyperscaler, because the infrastructure cost lands on those credits while Northflank charges only its platform fee."],
      ["Preview environments and idle cost", "Because Northflank charges by the second for what is running, environments that sit idle still cost money unless they are scaled down or removed. Teams that create a preview environment for every pull request should set them to shut down after review. That habit usually saves more than any discount would, since compute, memory and disk are each metered separately."],
    ],
    redeem: [
      "Create a Northflank account and add a payment method to unlock the free Sandbox.",
      "Deploy your service and database on the Sandbox and record CPU, memory and storage use for a week or two.",
      "Estimate the pay-as-you-go bill from the published per-second rates, or compare BYOC if you hold cloud credits.",
      "For large steady usage, ask Northflank about volume pricing under a CSA, and check the commitment length and renewal terms before signing.",
    ],
    eligibility: [
      ["Coupon codes", "None published by Northflank."],
      ["Sandbox", "Free; a valid payment method is required."],
      ["Seats", "No seat fees on any tier."],
      ["Volume pricing", "Available under a CSA; terms not published."],
    ],
    troubleshooting: [
      ["A third-party code does nothing", "Northflank does not publish coupon codes; use the free Sandbox and the published usage rates instead."],
      ["The Sandbox asks for a card", "Northflank requires a valid payment method on the free tier to help prevent abuse."],
    ],
    notes: [
      "Northflank pricing (reviewed 2026-12-22): the free Sandbox includes 2 services, 2 jobs and 1 database with up to $20/mo of resources on Northflank Cloud.",
      "Paid compute is billed by the second from $0.01667 per vCPU hour, with no seat fees.",
    ],
    faqs: [
      ["Is there a Northflank coupon code?", "No. Northflank does not publish coupon or promo codes; its pricing page offers a free Sandbox and usage billing instead."],
      ["Does Northflank have a free plan?", "Yes. The Sandbox is free and includes 2 services, 2 jobs and 1 database with up to $20/mo of resources on Northflank Cloud."],
      ["Does Northflank offer volume discounts?", "Partly. The pricing table says volume discounts are available under a CSA, but the terms are not published."],
    ],
  },
  {
    slug: "zoho-crm", name: "Zoho CRM", url: "https://www.zoho.com/crm/zohocrm-pricing.html",
    searchTitle: "Zoho CRM Discount: Save up to 34% with Yearly Plans",
    meta: "Zoho CRM discounts checked on the official pages: save up to 34% with yearly plans, a free trial and onboarding, and Zoho for Startups credits.",
    intro: "Zoho CRM's pricing page shows a saving of up to 34% when you pay yearly instead of monthly. Startups recognised under India's Startup India definition can also apply to Zoho for Startups for Zoho Wallet credits.",
    summary: "Run the free trial on the edition you expect to need, then switch the pricing toggle to annual and compare the per-user totals for a full year before committing.",
    best: "For most buyers the best published Zoho CRM saving is yearly billing: the pricing page says you save up to 34% with yearly plans compared with monthly. Eligible startups can also apply to Zoho for Startups, which provides Zoho Wallet credits in two stages; the credit amounts were not readable in this review.",
    related: ["hubspot", "pipedrive", "salesforce", "bigin"],
    profile: { isNew: false, categorySlug: "crm-sales", pricingModel: "Free Trial", description: "Zoho CRM is a customer relationship management platform with pipelines, email and calling, forecasting, automation and AI agents across several editions.", features: ["Multiple sales pipelines", "Email integration and built-in calling", "Sales forecasting", "Custom modules and automation", "AI agents"], longDescription: "Zoho CRM manages leads, contacts, deals and sales pipelines, with built-in email and calling, web forms, forecasting and custom modules. Editions range from Standard for smaller teams to Enterprise and Ultimate for complex sales operations, with a broader CX Platform tier. Prices are per user per month and are lower on yearly plans. Zoho runs a separate Zoho for Startups credit program." },
    sources: [
      { label: "Zoho CRM pricing", url: "https://www.zoho.com/crm/zohocrm-pricing.html" },
      { label: "Zoho for Startups", url: "https://www.zoho.com/startups/" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 34% with yearly plans", terms: "Zoho CRM's pricing page states that annual billing saves up to 34% with yearly plans compared with monthly billing. The saving varies by edition and currency; Zoho shows prices in many currencies on the same page.", sourceUrl: "https://www.zoho.com/crm/zohocrm-pricing.html" },
      { type: "Organization offer", saving: "Zoho Wallet credits through Zoho for Startups", terms: "Zoho for Startups provides Zoho Wallet credits in two stages: Stage 1 for all eligible startups after validation, and Stage 2 for startups that set up domain hosting or registration with Zoho within 15 days of receiving Stage 1 credits. Applicants must meet the Startup India definition of a startup, be new or free Zoho users with no paid subscription history, and be registered with a Zoho collaborator or recognised under DPIIT. The credit amounts were not readable in this review.", sourceUrl: "https://www.zoho.com/startups/" },
    ],
    options: [
      ["Yearly plan", "Teams settled on an edition and seat count", "The saving shown for your edition and currency"],
      ["Monthly plan", "Teams still testing fit or seat numbers", "How much more you pay than yearly"],
      ["Zoho for Startups", "Indian startups recognised under Startup India or DPIIT", "That you have no paid Zoho history"],
    ],
    sections: [
      ["How the yearly saving works", "Zoho's pricing page has a Monthly and Annually toggle and states that you save up to 34% with yearly plans. The words up to matter: the percentage differs by edition, and the page lets you pick from many currencies, so the figure for your region may be lower. Compare the yearly total for your actual seat count rather than relying on the headline."],
      ["Picking an edition before you commit", "Standard is described as beginner-friendly and already includes email integration, built-in calling, multiple pipelines, forecasting, web forms and custom modules. A yearly plan locks you into an edition and seat count, so run the free trial on the edition you expect to need and confirm the features you rely on are in it before switching to annual."],
      ["Zoho for Startups is India-focused", "The startup program uses the Startup India definition of a startup and requires registration with a Zoho collaborator or DPIIT recognition. Credits arrive in two stages, with Stage 2 tied to setting up domain hosting with Zoho within 15 days. Zoho also notes that Stage 2 credits cannot be used for Zoho Workplace or Zoho Mail. Companies outside India should not plan around this program."],
      ["Onboarding and support", "The pricing page highlights free onboarding and human support alongside the plans. That is worth using during the trial: an onboarding session can show whether a lower edition is enough, which is a bigger saving than the billing toggle."],
      ["Monthly first, yearly later", "If your team is still deciding between CRMs, a single month on monthly billing is a cheap way to run a real pipeline after the trial, even though it costs more per user. Switch to yearly once the edition and seat count are settled. Zoho lists prices in many currencies on the same page, including USD, INR, EUR and GBP, so choose your billing currency deliberately; it affects the amount, and possibly the saving, you see."],
    ],
    redeem: [
      "Start a Zoho CRM free trial on the edition you are considering.",
      "Switch the pricing page to Annually and your currency, and note the yearly per-user total.",
      "For Indian startups, check Startup India or DPIIT recognition and apply to Zoho for Startups before buying any paid Zoho plan.",
      "Before the yearly renewal, recount users and re-check the edition, since the renewal is billed for the full year again.",
    ],
    eligibility: [
      ["Yearly saving", "Any customer choosing annual billing; up to 34%."],
      ["Zoho for Startups", "Startup India definition, collaborator registration or DPIIT recognition."],
      ["Account history", "Startup credits need no previous paid Zoho subscription or credit benefit."],
    ],
    troubleshooting: [
      ["The yearly saving is below 34%", "The page says up to 34%; the exact saving depends on edition and currency."],
      ["Stage 2 startup credits are refused", "Stage 2 requires domain hosting with Zoho within 15 days of Stage 1 credits and cannot buy Zoho Workplace or Zoho Mail."],
    ],
    notes: [
      "Zoho CRM pricing (reviewed 2026-12-22) states: Save up to 34% with yearly plans.",
      "Zoho for Startups credits come in two stages; Stage 2 requires domain setup within 15 days of Stage 1 credits.",
    ],
    faqs: [
      ["Does Zoho CRM offer an annual discount?", "Yes. Zoho CRM's pricing page says you save up to 34% with yearly plans compared with monthly billing."],
      ["Does Zoho have a startup program?", "Yes. Zoho for Startups gives Zoho Wallet credits to eligible startups that meet the Startup India definition and are new to paid Zoho plans."],
      ["Is there a Zoho CRM coupon code?", "No public coupon code is published on Zoho's pricing page; the published saving is yearly billing."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_9: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
