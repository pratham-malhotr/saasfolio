import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Second December batch, reviewed against each provider's official pricing, program
// and help pages on 2026-12-01. Short-lived sale prices seen that day (holiday banners
// ending within days) are deliberately left out; only standing programs and published
// billing terms are stated. Where a page does not state something, the guide says so.
const REVIEWED_AT = "2026-12-01";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "gitlab", name: "GitLab", url: "https://about.gitlab.com/pricing/",
    searchTitle: "GitLab Discounts: Free Ultimate for Startups, Education & Open Source",
    meta: "GitLab programs checked on official pages: free Ultimate for seed-stage startups, unlimited-seat education licenses and open source projects.",
    intro: "GitLab gives away its top Ultimate tier through three official programs: a year free for up to 20 seats for seed-stage startups, unlimited-seat licenses for accredited educational institutions, and free Ultimate for qualifying open source projects.",
    summary: "Work out which program fits your organization before buying Premium. Each program has strict eligibility, renews annually and excludes paid support, so plan for what happens when the free year ends.",
    best: "If you are an externally funded seed-stage startup (up to $5M raised), GitLab for Startups gives a free Ultimate license for a year for up to 20 seats, then 50% off any tier in year two. Series A or B startups with up to $20M raised get 50% off in year one and 25% in year two. Accredited non-profit educational institutions and qualifying open source projects can get Ultimate free on annual renewal. Otherwise Premium is $29 per user a month, billed annually.",
    related: ["github", "coderabbit", "sentry", "linear"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "GitLab is a DevSecOps platform combining source control, CI/CD pipelines, security scanning and planning in one application, available as SaaS or self-managed.", features: ["Git repositories", "CI/CD pipelines", "Security scanning", "Issue and planning tools", "SaaS or self-managed"] },
    sources: [
      { label: "GitLab for Startups tiers and eligibility", url: "https://about.gitlab.com/solutions/startups/" },
      { label: "GitLab for Education requirements", url: "https://about.gitlab.com/solutions/education/join/" },
      { label: "GitLab for Open Source requirements", url: "https://about.gitlab.com/solutions/open-source/join/" },
    ],
    savings: [
      { type: "Organization offer", saving: "Free GitLab Ultimate for up to 20 seats for a year for seed-stage startups", terms: "GitLab for Startups gives Pre-Seed or Seed startups with up to $5M in external funding a free Ultimate license for a year (SaaS or self-managed) for up to 20 seats, support not included, then 50% off any tier in year two. Series A or B startups with up to $20M get 50% off in year one and 25% in year two. New, externally funded customers only, with funding proof such as a Crunchbase or investor page.", sourceUrl: "https://about.gitlab.com/solutions/startups/" },
      { type: "Education offer", saving: "Free GitLab Ultimate with unlimited seats for accredited educational institutions", terms: "Accredited, credential-granting, not-for-profit institutions focused on teaching can get Ultimate licenses with unlimited seats for instructional use and non-commercial research, renewed annually. Full-time faculty or staff apply with an institutional email; licenses are not issued to students directly or for running the institution.", sourceUrl: "https://about.gitlab.com/solutions/education/join/" },
    ],
    options: [
      ["Free tier", "Individuals and small personal projects", "5 users per top-level group and the free compute minutes"],
      ["Startup, education or open source program", "Organizations that meet a program's criteria", "Eligibility evidence, annual renewal and no paid support"],
      ["Premium, billed annually", "Teams that do not qualify for a program", "$29 per user a month and the features you need"],
    ],
    sections: [
      ["Check the startup program's funding tiers", "GitLab for Startups is split by funding stage. Pre-Seed or Seed startups with up to $5M in external funding get a free Ultimate license for a year for up to 20 seats, then 50% off any tier in year two. Series A or B startups with up to $20M get 50% off in year one and 25% off in year two, also for up to 20 users. The program is for new customers and externally funded companies only, so self-funded startups do not qualify, and the application needs a Crunchbase, PitchBook, investor or accelerator page proving the funding."],
      ["Plan for year two before you migrate", "The startup license does not include support, and GitLab contacts members before the first year ends about renewal options. Before moving every repository and pipeline onto Ultimate-only features, estimate what the team will pay when the discount steps down to 50%, then 25%, and finally standard pricing. If the team will outgrow 20 seats, ask GitLab for an add-on quote early rather than discovering the cost at renewal."],
      ["Education licenses are for teaching, not running the school", "GitLab for Education gives accredited, credential-granting, not-for-profit institutions Ultimate licenses with unlimited seats and 50,000 compute minutes a month. Use is limited to instruction and non-commercial academic research: the license explicitly cannot be used to run or administer the institution. Full-time faculty or staff apply with their institution's email; GitLab does not issue licenses to students directly. The license lasts a year and is renewed annually, with employment re-verified."],
      ["Open source projects need every project public and licensed", "The open source program provides Ultimate features with 50,000 compute minutes to qualifying projects. Every project in the namespace must use an OSI-approved license and be publicly visible, the organization cannot sell services or paid add-ons, and personal namespaces are not eligible. Members get no support and must renew annually or be downgraded. If even one private or proprietary project sits in the group, move it out before applying."],
    ],
    redeem: [
      "Decide which program fits: startups by funding stage, education for accredited teaching institutions, or open source for public, OSI-licensed groups.",
      "Gather the evidence: funding profile for startups, an institutional email for education, or a public group for open source.",
      "Apply through the official program page and wait for the license or coupon to be issued.",
      "Record the renewal date and the price you will pay after the free or discounted period ends.",
    ],
    eligibility: [
      ["Startups", "New, externally funded customers: up to $5M raised for the free year, up to $20M for the 50% tier."],
      ["Education", "Accredited, not-for-profit, credential-granting institutions; faculty or staff apply, not students."],
      ["Open source", "Every project OSI-licensed and public; no selling services or add-ons; group namespace, not personal."],
    ],
    troubleshooting: [
      ["The startup application was not considered", "GitLab requires proof of external funding, such as a Crunchbase, PitchBook, investor or accelerator page."],
      ["An education license was refused for IT or admin use", "Education licenses cover instruction and non-commercial research only, not running the institution."],
    ],
    notes: [
      "GitLab for Startups (reviewed 2026-12-01): seed-stage startups with up to $5M raised get Ultimate free for a year for up to 20 seats, then 50% off; Series A or B up to $20M get 50% then 25% off.",
      "The education program offers Ultimate with unlimited seats for accredited non-profit institutions, renewed annually.",
      "Open source members get Ultimate features with no support and must keep every project OSI-licensed and public.",
    ],
    faqs: [
      ["Is GitLab free for startups?", "Seed-stage startups with up to $5M in external funding can get GitLab Ultimate free for a year for up to 20 seats, then 50% off in year two. Series A or B startups get 50% then 25% off."],
      ["Can students get GitLab Ultimate free?", "Not individually. GitLab issues education licenses to accredited institutions through full-time faculty or staff, not directly to students."],
      ["Does GitLab Premium have a discount?", "Premium is $29 per user a month billed annually. Discounts come through the startup, education and open source programs rather than public codes."],
    ],
  },
  {
    slug: "elevenlabs", name: "ElevenLabs", url: "https://elevenlabs.io/pricing",
    searchTitle: "ElevenLabs Discounts: 2 Months Free Yearly & 12-Month Startup Grants",
    meta: "ElevenLabs savings checked on official pages: two months free on annual billing, 12-month startup grants and the free plan's monthly credits.",
    intro: "ElevenLabs gives two months free when you pay annually, and its Startup Grants program offers eligible startups 12 months of the Scale plan free. The free plan includes 10,000 credits a month.",
    summary: "Estimate your monthly character or credit use first. Annual billing suits steady usage; startups building a monetized product with fewer than 25 employees should check the grant before paying at all.",
    best: "The standing ways to pay less are annual billing, which ElevenLabs describes as two months free, and Startup Grants: 12 months of the Scale plan with 33 million characters for eligible startups with fewer than 25 employees and a monetized product. ElevenLabs also runs short-lived promotions, such as discounted first months, so check the pricing page for any current offer before subscribing.",
    related: ["descript", "colossyan", "hedra", "castmagic"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "ElevenLabs provides AI text-to-speech, voice cloning, dubbing and voice agents through a web studio and API.", features: ["Text to speech", "Voice cloning", "Dubbing", "Voice agents", "API access"] },
    sources: [
      { label: "ElevenLabs pricing and annual billing", url: "https://elevenlabs.io/pricing" },
      { label: "ElevenLabs Startup Grants program", url: "https://elevenlabs.io/startup-grants" },
    ],
    savings: [
      { type: "Annual billing", saving: "Two months free with annual billing", terms: "ElevenLabs' pricing FAQ states it offers annual billing with two months free; the annual option is shown on the plan cards.", sourceUrl: "https://elevenlabs.io/pricing" },
      { type: "Organization offer", saving: "12 months of the Scale plan free for eligible startups", terms: "Startup Grants give 12 months free and 33M characters on Scale to startups with a monetized product and fewer than 25 employees, applying with a business email. Agencies, consulting firms, one-off projects and products for children are excluded; existing Enterprise customers are not eligible. One application per company.", sourceUrl: "https://elevenlabs.io/startup-grants" },
    ],
    options: [
      ["Free plan", "Testing voices and small projects", "10,000 credits a month and its project limits"],
      ["Paid plan, billed annually", "Steady monthly voice production", "Two months free versus paying monthly"],
      ["Startup Grant", "Startups with a monetized product under 25 employees", "Eligibility rules and what happens after 12 months"],
    ],
    sections: [
      ["Start with your credit usage", "ElevenLabs plans are built around monthly credits, and the free plan includes 10,000 credits a month. Generate a realistic sample of your actual workload, such as one podcast episode or a week of product voice prompts, and note the credits it uses. That tells you whether the free plan is enough or which paid tier you need, which matters more than any discount."],
      ["Use annual billing once usage is steady", "The pricing FAQ states that annual billing gives two months free. That is worthwhile once you know your monthly volume, because an annual plan commits you for the year at that tier. If your usage swings a lot, stay monthly until it settles, then switch; paying for a higher tier all year to cover a few busy months can cost more than the annual saving."],
      ["Check the Startup Grant before paying", "Startup Grants give eligible startups 12 months free on the Scale plan with 33 million characters. Eligibility is strict: a monetized product or clear business model, fewer than 25 employees when applying, a business email, and no agencies, consulting firms, one-off campaigns or products for children. One application is allowed per company, decisions are communicated within about a week, and the grant converts to the free plan when the 12 months end or the balance runs down."],
      ["Treat banner promotions as short-lived", "ElevenLabs regularly runs time-limited offers, such as a discounted first month on entry plans or seasonal annual sales, and states first-month offers can be used once. These change quickly, so read the current pricing page on the day you subscribe rather than relying on a figure you saw elsewhere. Compare any promotion's first-year cost with the standard annual price you will pay afterwards."],
      ["Work out the cost per finished minute", "Divide the plan price by the minutes of finished audio you publish each month, not by the credits included. Regenerations, alternative takes and abandoned drafts all consume credits, so a plan that looks generous can run short in a busy production month. Track a month of real use, including retries, before committing to annual billing, and keep a note of which voices you have the rights to use commercially."],
    ],
    redeem: [
      "Measure the credits your real workload uses on the free plan.",
      "If you are an eligible startup, apply for a Startup Grant with your business email before paying.",
      "Otherwise choose the tier that covers your usage and select annual billing for two months free.",
      "Check the pricing page for any current promotion and note when its price ends; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Startup Grants", "Monetized product, fewer than 25 employees, business email; agencies and consultancies excluded."],
      ["Annual billing", "Two months free applies when you pay for the year."],
      ["Promotions", "First-month and seasonal offers are time-limited and first-month offers can be used once."],
    ],
    troubleshooting: [
      ["A first-month offer did not apply", "ElevenLabs states first-month offers can be used once; check whether the account already used one."],
      ["The grant account changed to Free", "Grants convert to the free plan when the 12 months end or the balance runs down."],
    ],
    notes: [
      "ElevenLabs' pricing FAQ (reviewed 2026-12-01) states annual billing gives two months free.",
      "Startup Grants offer 12 months free on Scale with 33M characters for eligible startups with fewer than 25 employees.",
      "The free plan includes 10,000 credits a month; seasonal and first-month promotions were running but are time-limited.",
    ],
    faqs: [
      ["Does ElevenLabs have a discount for annual billing?", "Yes. ElevenLabs states annual billing gives two months free compared with paying monthly."],
      ["Can startups get ElevenLabs free?", "Eligible startups can apply for Startup Grants: 12 months of the Scale plan free with 33M characters, for companies under 25 employees with a monetized product."],
      ["Is there an ElevenLabs student or nonprofit discount?", "No education or nonprofit program was found on ElevenLabs' pricing or grants pages."],
    ],
  },
  {
    slug: "make", name: "Make", url: "https://www.make.com/en/pricing",
    searchTitle: "Make.com Discounts: Startup Program, Annual Savings & NGO Pricing",
    meta: "Make.com savings checked on official pages: Teams plan free for up to 6 months for startups, cheaper annual billing and NGO pricing on request.",
    intro: "Make's Startup Program gives eligible new customers its Teams plan free for up to 6 months, then 50% off for the following 3 months. Annual payment is cheaper than monthly, and nonprofits can contact Make about pricing.",
    summary: "Count the credits your scenarios consume before choosing a plan. Funded startups should apply to the Startup Program first; everyone else should compare annual and monthly billing once usage is predictable.",
    best: "For an eligible startup (funding of up to $5 million, a company email and website, a new Make customer, not selling automation as a service) the Startup Program is the biggest saving: the Teams plan free for up to 6 months, then 50% off any plan for 3 months. Otherwise, Make states prices are cheaper with annual payment in advance, and NGOs or nonprofits are invited to contact Make for details. The Free plan includes 1,000 credits a month.",
    related: ["zapier", "airtable", "notion"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Make is a visual automation platform for building scenarios that connect apps, move data and run workflows, billed by credits.", features: ["Visual scenario builder", "App integrations", "Data stores", "Scheduling and webhooks", "Credit-based usage"] },
    sources: [
      { label: "Make pricing and billing FAQ", url: "https://www.make.com/en/pricing" },
      { label: "Make Startup Program benefits and eligibility", url: "https://www.make.com/en/startup-program" },
    ],
    savings: [{ type: "Organization offer", saving: "Teams plan free for up to 6 months, then 50% off for 3 months, for eligible startups", terms: "Make's Startup Program requires funding of up to $5 million, a working company email and website, being a new Make customer, and not providing automation as a service. Existing customers on paid plans within the last 3 months are not eligible.", sourceUrl: "https://www.make.com/en/startup-program" }],
    options: [
      ["Free plan", "Trying automations and light personal use", "1,000 credits a month and one data store"],
      ["Startup Program", "Funded startups new to Make", "Eligibility and the price once the 6 free months and 3 half-price months end"],
      ["Paid plan, paid annually", "Teams with steady automation volume", "Annual prepayment is cheaper but commits the term"],
    ],
    sections: [
      ["Measure credits before choosing a plan", "Make bills in credits, and the Free plan includes 1,000 credits a month. Build the scenarios you actually need and run them for a few days to see how many credits each run consumes, especially scenarios that poll frequently or loop over many records. Multiply that out to a month. Picking a plan from the credit count, rather than the headline price, avoids paying for a tier you outgrow or wasting unused credits."],
      ["Apply to the Startup Program first if you qualify", "Make's Startup Program offers the Teams plan free for up to 6 months, then 50% off any plan for the following 3 months. To qualify you need funding of up to $5 million, a working company email and website, to be a new Make customer, and not to provide automation as a service. Existing customers who paid for a plan within the last 3 months are excluded, so apply before upgrading a trial account."],
      ["Use annual payment once volume is predictable", "Make's pricing FAQ states that prices are cheaper with annual payment in advance compared with monthly payments, though it does not give a single percentage. Annual terms also affect downgrades and how long extra credits last, so switch to annual only once your monthly credit use has been stable for a while. Compare the annual price with your measured usage, not the plan's maximum."],
      ["Nonprofits should ask before buying", "Make says it supports non-profit organizations and invites NGOs and NPOs to contact it for details. No published percentage or eligibility checklist was found, so request the terms in writing before choosing a plan, and compare them with the Startup Program or a lower tier on annual billing. If you compare against Zapier, note Zapier publishes its own nonprofit discount."],
      ["Reduce credit use before paying for more", "Scenario design affects the bill as much as the plan. Use scheduled runs or webhooks instead of frequent polling where an app supports it, filter records early so later modules process fewer items, and disable scenarios that no longer do useful work. A few changes like these can keep a team on a smaller plan, which saves more over a year than moving to a bigger plan with a larger discount."],
    ],
    redeem: [
      "Run your real scenarios on the Free plan and estimate monthly credit use.",
      "If you are a funded startup new to Make, apply to the Startup Program before upgrading.",
      "Nonprofits: contact Make for NGO pricing before purchasing.",
      "Otherwise choose the plan that covers your credits and compare annual payment with monthly; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Startup Program", "Up to $5 million in funding, company email and website, new to Make, not an automation agency."],
      ["Existing customers", "Accounts on a paid plan within the last 3 months cannot join the Startup Program."],
      ["Nonprofits", "NGO and NPO pricing is available by contacting Make; no published percentage was found."],
    ],
    troubleshooting: [
      ["The Startup Program application was rejected", "Check the criteria: new customer, up to $5 million raised, and not providing automation as a service."],
      ["Scenarios stopped running on Free", "The Free plan's 1,000 monthly credits may be used up; check usage before upgrading."],
    ],
    notes: [
      "Make's Startup Program (reviewed 2026-12-01) offers the Teams plan free for up to 6 months, then 50% off for 3 months, for startups with up to $5 million in funding.",
      "The pricing FAQ states prices are cheaper with annual payment in advance and invites NGOs and NPOs to contact Make.",
      "The Free plan includes 1,000 credits a month with one data store.",
    ],
    faqs: [
      ["Does Make have a startup discount?", "Yes. Eligible startups new to Make can get the Teams plan free for up to 6 months, then 50% off for 3 months, if they have raised up to $5 million."],
      ["Is Make cheaper if I pay annually?", "Make's pricing FAQ states prices are cheaper with annual payment in advance than monthly, without giving a single percentage."],
      ["Does Make offer a nonprofit discount?", "Make invites NGOs and nonprofits to contact it for details; no published discount percentage was found."],
    ],
  },
  {
    slug: "todoist", name: "Todoist", url: "https://todoist.com/pricing",
    searchTitle: "Todoist Discounts: Yearly Savings & Student Discount Facts",
    meta: "Todoist pricing checked on official pages: around 30% off with yearly Pro billing, free trials, promo links, and no student or nonprofit discount.",
    intro: "Paying yearly for Todoist Pro costs around 30% less than paying monthly. Todoist's help center states it does not offer separate discounts for students, families or nonprofits.",
    summary: "Check whether the free Beginner plan covers your projects, try Pro or Business on the free trial, then pay yearly. Promo links are occasional and limited to one every 12 months.",
    best: "The reliable saving is yearly billing: Pro is $5 a month billed yearly ($60 a year) versus $7 monthly, which Todoist describes as around 30% less. Business is $8 per user a month billed yearly versus $10 monthly. Todoist states there are no student, family or nonprofit discounts; promotions arrive as unique links, not codes, and only one can be used every 12 months.",
    related: ["sunsama", "akiflow", "notion", "clickup"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Todoist is a task manager for personal and team to-do lists, with projects, filters, reminders and shared team workspaces.", features: ["Tasks and projects", "Filters and labels", "Reminders", "Team workspaces", "Calendar integration"] },
    sources: [
      { label: "Todoist pricing", url: "https://todoist.com/pricing" },
      { label: "Todoist discounts and promo codes help", url: "https://todoist.com/help/todoist/billing/apply-a-discount-or-promo-code-in-todoist-0zvCJlvl0" },
      { label: "Todoist plans, pricing and billing FAQ", url: "https://todoist.com/help/articles/todoist-plans-pricing-and-billing-faq-Vq2z0HWL6" },
    ],
    savings: [{ type: "Annual billing", saving: "Around 30% less with yearly Pro billing", terms: "Todoist's help states a yearly Pro subscription costs around 30% less than paying month to month: $60 a year ($5 a month) versus $7 monthly. Business is $8 per user a month billed yearly versus $10 monthly.", sourceUrl: "https://todoist.com/help/todoist/billing/apply-a-discount-or-promo-code-in-todoist-0zvCJlvl0" }],
    options: [
      ["Beginner (free)", "Personal task lists within the limits", "5 personal projects, 3 filter views and 5 MB uploads"],
      ["Pro, billed yearly", "Individuals needing more projects, filters and reminders", "$60 a year versus $7 a month"],
      ["Business, billed yearly", "Teams sharing projects and workspaces", "$8 per user a month versus $10 monthly"],
    ],
    sections: [
      ["See whether Beginner is enough", "Todoist's free Beginner plan covers up to 5 personal projects, 3 filter views, 5 MB file uploads and a week of activity history, plus a team workspace with its own limits. If your system fits within five projects, you may not need to pay at all. The usual reasons to upgrade are more projects, more filters, reminders and longer history, so list which of those you actually use before comparing plans."],
      ["Pay yearly for the main saving", "Todoist's help center states a yearly Pro subscription costs around 30% less than paying monthly: the pricing page lists Pro at $5 a month billed yearly, $60 in total, versus $7 billed monthly. Business is $8 per user a month billed yearly versus $10 monthly. Because there are no student or nonprofit rates, yearly billing is the most dependable way to pay less."],
      ["Know the facts about student and nonprofit discounts", "Many sites suggest a Todoist student discount, but Todoist's own help center says it does not offer separate discounts or promotions for students, families or non-profit organizations. Treat any third-party 'Todoist student code' with suspicion. If you need a free option as a student, the Beginner plan is the official route."],
      ["Use trials and promo links carefully", "Pro has a 7-day free trial and Business a 14-day free trial. Todoist sends promotions as unique links rather than codes, only one promotion can be used every 12 months, and they apply to the Beginner and Pro plans. An active Pro trial blocks promo links until it is cancelled, so if you have a promotion link, use it before starting a trial."],
      ["Decide between Pro and Business by who shares the work", "Pro is a personal plan; Business adds a shared team workspace billed per user. If only one person manages tasks and occasionally shares a project, Pro on yearly billing is the cheaper route. Move to Business when several people need shared projects, roles and admin controls, and count only the people who actively manage tasks, since every seat is billed. Re-check the seat count before each yearly renewal so departed colleagues are not paid for another year."],
    ],
    redeem: [
      "Check whether the Beginner plan's 5 projects and 3 filter views cover your system.",
      "If you have a Todoist promotion link, use it before starting a Pro trial.",
      "Try Pro (7 days) or Business (14 days) on the free trial.",
      "Choose yearly billing at checkout for around 30% less than monthly on Pro; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Yearly billing", "The around-30% Pro saving applies to yearly subscriptions."],
      ["Students and nonprofits", "Todoist states it offers no separate student, family or nonprofit discount."],
      ["Promotions", "One promotion every 12 months, sent as a unique link, for Beginner and Pro."],
    ],
    troubleshooting: [
      ["A promo link will not apply", "An active Pro trial blocks promotion links until it is cancelled, and only one promotion can be used every 12 months."],
      ["You cannot find a code field", "Todoist promotions are unique links, not codes; Google Play users redeem a promo code in the store instead."],
    ],
    notes: [
      "Todoist's help center (reviewed 2026-12-01) states a yearly Pro subscription costs around 30% less and that there are no student, family or nonprofit discounts.",
      "The pricing page lists Pro at $5 a month billed yearly ($60) or $7 monthly, and Business at $8 per user a month yearly ($96) or $10 monthly.",
      "Pro has a 7-day free trial and Business a 14-day free trial.",
    ],
    faqs: [
      ["Does Todoist have a student discount?", "No. Todoist's help center states it does not offer separate discounts for students, families or nonprofit organizations."],
      ["How much do you save paying for Todoist yearly?", "Todoist states yearly Pro costs around 30% less: $60 a year versus $7 a month billed monthly."],
      ["How do Todoist promo codes work?", "Todoist sends promotions as unique links rather than codes, and only one promotion can be used every 12 months."],
    ],
  },
  {
    slug: "pipedrive", name: "Pipedrive", url: "https://www.pipedrive.com/en/pricing",
    searchTitle: "Pipedrive Discounts: Up to 42% Off Annual Plans & Free Trial",
    meta: "Pipedrive savings checked on official help pages: annual billing discounted up to 42%, a 14-day free trial with no card, and refund rules.",
    intro: "Pipedrive's help center states annual billing is discounted by up to 42% compared with monthly. A 14-day free trial needs no payment details.",
    summary: "Use the trial to set up your pipeline, choose the plan by the features you need, then compare annual and monthly billing. Annual plans are prepaid and cannot be refunded.",
    best: "The published way to pay less for Pipedrive is annual billing, which its help center describes as discounted up to 42% versus standard monthly pricing; the exact saving depends on the plan. Annual subscriptions are paid upfront and cannot be refunded, so start with the 14-day free trial, which needs no payment information. No public coupon code, nonprofit or startup program was found on Pipedrive's help pages.",
    related: ["hubspot", "bigin", "intercom", "snov-io"],
    profile: { isNew: false, categorySlug: "crm-sales", pricingModel: "Paid", description: "Pipedrive is a sales CRM built around visual deal pipelines, activity tracking and sales automation for small and mid-sized teams.", features: ["Visual sales pipeline", "Deal and activity tracking", "Email integration", "Sales automation", "Reporting"] },
    sources: [
      { label: "Pipedrive annual vs monthly billing", url: "https://support.pipedrive.com/en/article/what-is-the-difference-between-annual-and-monthly-billing-in-pipedrive" },
      { label: "Pipedrive free trial", url: "https://support.pipedrive.com/en/article/how-can-i-cancel-my-trial" },
    ],
    savings: [{ type: "Annual billing", saving: "Up to 42% off with annual billing", terms: "Pipedrive's help center lists annual billing as discounted up to 42% against standard monthly pricing; the exact percentage depends on the plan. Annual subscriptions are prepaid for the year and cannot be refunded. Switching from monthly to annual takes effect at the next billing date.", sourceUrl: "https://support.pipedrive.com/en/article/what-is-the-difference-between-annual-and-monthly-billing-in-pipedrive" }],
    options: [
      ["Free trial", "Teams evaluating Pipedrive", "14 days, no payment details required"],
      ["Monthly billing", "Teams still testing fit or headcount", "Standard pricing with flexibility to change"],
      ["Annual billing", "Teams committed for a year", "Up to 42% off, prepaid and non-refundable"],
    ],
    sections: [
      ["Set up your real pipeline on the trial", "Pipedrive's free trial lasts 14 days and does not require payment information to start. Use it to import a sample of real deals, build the pipeline stages your team uses, and connect email, rather than clicking through a demo. Note which features you rely on, because Pipedrive's plans differ by feature and each has its own price per seat."],
      ["Choose the plan by features, then the billing term", "Pipedrive's plans are Lite, Growth, Premium and Ultimate, each priced per seat. Pick the lowest plan that covers the automations, reporting and integrations you tested. Only then compare billing terms, because the annual discount is a percentage of the plan price: choosing a higher plan to get a bigger discount still costs more."],
      ["Annual billing saves up to 42%, but is non-refundable", "Pipedrive's help center describes annual billing as discounted up to 42% against standard monthly pricing, with the exact figure depending on the plan. Annual plans are paid upfront for the year and cannot be refunded because they are prepaid. Switching from monthly to annual starts at your next billing date. Commit to annual only once your seat count and plan are stable."],
      ["Plan for seat changes", "Because pricing is per seat, adding or removing salespeople changes the bill. On an annual plan you have paid for the seats upfront, so check how additions mid-term are charged before hiring. A team expecting rapid growth may prefer monthly billing until headcount settles, then switch to annual for the saving."],
      ["Compare total cost, not the per-seat sticker", "A CRM's real cost includes the plan, every seat, and any add-ons you switch on later for extra automation, reporting or messaging. Before signing an annual contract, write down the full yearly total for your team on the plan you tested, then compare it with alternatives such as HubSpot's free CRM or Zoho Bigin at the same seat count. Keep an export of your deals and contacts so changing tools later stays practical if the team's needs change."],
      ["Ask about pricing before you sign", "No nonprofit, startup or public coupon program was found on Pipedrive's help pages, but larger teams can still ask Pipedrive's sales team about pricing for their seat count before committing to a year. Get any offer in writing and confirm it on the final invoice rather than assuming a percentage seen on a third-party site applies to your account."],
    ],
    redeem: [
      "Start the 14-day free trial; no payment details are needed.",
      "Build your actual pipeline and note the features you depend on.",
      "Choose the lowest plan that covers those features.",
      "Select annual billing for up to 42% off once your seat count is stable, knowing it is non-refundable; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Annual billing", "Discount up to 42% versus monthly, varying by plan; prepaid and non-refundable."],
      ["Trial", "14 days, no payment information required to start."],
      ["Programs", "No nonprofit or startup program was found on Pipedrive's help pages."],
    ],
    troubleshooting: [
      ["You want a refund on an annual plan", "Pipedrive states annual subscriptions cannot be refunded because they are prepaid."],
      ["The switch to annual did not take effect", "Changing from monthly to annual starts at your next billing date."],
    ],
    notes: [
      "Pipedrive's help center (reviewed 2026-12-01) lists annual billing as discounted up to 42% against standard monthly pricing.",
      "The free trial lasts 14 days and does not require payment information.",
      "Annual subscriptions are prepaid and cannot be refunded.",
    ],
    faqs: [
      ["How much is Pipedrive's annual discount?", "Pipedrive's help center describes annual billing as discounted up to 42% versus monthly; the exact saving depends on the plan."],
      ["Does Pipedrive's free trial need a credit card?", "No. Pipedrive states payment information is not required to start the 14-day trial. Confirm the current price on the official pricing page before you buy, as terms can change."],
      ["Does Pipedrive have a nonprofit discount?", "No nonprofit discount was found on Pipedrive's help pages; ask Pipedrive's sales team directly."],
    ],
  },
  {
    slug: "postman", name: "Postman", url: "https://www.postman.com/pricing/",
    searchTitle: "Postman Discounts: Save Up to 25% Annually & Free Plan Limits",
    meta: "Postman pricing checked on official pages: save up to 25% with annual billing, Solo and Team prices, Free plan limits and program facts.",
    intro: "Postman's pricing page offers savings of up to 25% when you pay annually. Solo is $9 a month and Team $19 per user a month, both billed annually.",
    summary: "Check whether the Free plan's single user and monthly limits cover your API work, then choose Solo or Team and pay annually. No student, startup or nonprofit discount program was found on Postman's site.",
    best: "The published saving is annual billing, which Postman labels save up to 25%: Solo is $9 a month and Team $19 per user a month when billed annually. No student, startup, nonprofit or open-source discount program was found on postman.com, so annual billing on the smallest plan that fits is the main way to pay less.",
    related: ["checkly", "browserstack", "github", "sentry"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "Postman is an API platform for designing, testing, documenting and monitoring APIs, with collections, workspaces and automation.", features: ["API client and collections", "Automated API tests", "API documentation", "Monitoring", "Team workspaces"] },
    sources: [{ label: "Postman pricing", url: "https://www.postman.com/pricing/" }],
    savings: [{ type: "Annual billing", saving: "Save up to 25% with annual billing", terms: "Postman's pricing page labels annual billing as saving up to 25%, with Solo at $9 a month and Team at $19 per user a month billed annually. The 25% is a ceiling rather than a per-plan figure.", sourceUrl: "https://www.postman.com/pricing/" }],
    options: [
      ["Free", "Basic solo API work", "1 user, monthly AI credits, monitoring requests and API call limits"],
      ["Solo, billed annually", "An individual needing more than Free", "$9 a month billed annually"],
      ["Team, billed annually", "Teams collaborating on APIs", "$19 per user a month billed annually"],
    ],
    sections: [
      ["Check what the Free plan covers", "Postman describes its Free plan as for basic solo API work: it includes 1 user, a monthly allowance of AI credits, 1,000 monitoring requests a month, up to 5 integrations and 10,000 calls to the Postman API a month. If you work alone and stay inside those limits, you may not need a paid plan. Collaboration and higher limits are the usual reasons to upgrade."],
      ["Choose Solo or Team by collaboration", "Solo is $9 a month billed annually for one person needing more than Free; Team is $19 per user a month billed annually for shared workspaces and collaboration. Postman prices per user, so count only the people who actively build or test APIs, not everyone who reads documentation."],
      ["Pay annually for up to 25% off", "The pricing page offers savings of up to 25% when paying annually, and its FAQ states Postman is priced per user with discounts for annual billing. The 25% is a maximum, not a guaranteed figure for every plan, so compare the annual and monthly totals for your exact seat count on the pricing page toggle before paying."],
      ["There is no student or startup discount program", "Postman's student page is a learning hub with free resources, not a discount, and no startup, nonprofit or open-source pricing program was found on its site. Free learning resources such as Postman Academy are available. If you see a 'Postman student discount' elsewhere, check it against Postman's own pages first."],
      ["Keep seat counts lean on Team", "Because Team is billed per user, the biggest lever after annual billing is who holds a seat. Developers and testers who create and run collections need seats; people who only read published API documentation often do not. Review active users before each annual renewal, remove accounts for people who have left, and keep shared collections in team workspaces so work is not lost when a seat is removed."],
      ["Watch usage-based extras", "Paid plans include monthly allowances such as AI credits, and Postman's documentation notes AI credits renew monthly and do not roll over, with pay-as-you-go turned off by default. Leave pay-as-you-go off unless you need it, and check usage before renewal so the annual plan matches what the team actually uses rather than its peak month."],
    ],
    redeem: [
      "Check whether the Free plan's limits cover your API work.",
      "Count the people who actively build or test APIs.",
      "Choose Solo or Team for that number of users.",
      "Switch the pricing toggle to annual billing for up to 25% off; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Annual billing", "Savings of up to 25% apply when paying annually."],
      ["Per-user pricing", "Team is billed per user, so the saving scales with seats."],
      ["Programs", "No student, startup, nonprofit or open-source discount program was found."],
    ],
    troubleshooting: [
      ["The annual saving is less than 25%", "Postman states up to 25%; the actual saving depends on the plan."],
      ["You hit a Free plan limit", "Free covers 1 user and capped monthly usage; upgrade to Solo or Team for more."],
    ],
    notes: [
      "Postman's pricing page (reviewed 2026-12-01) offers savings of up to 25% when paying annually.",
      "Solo is $9 a month and Team $19 per user a month, both billed annually.",
      "No student, startup, nonprofit or open-source discount program was found on postman.com.",
    ],
    faqs: [
      ["Does Postman have an annual discount?", "Yes. Postman's pricing page offers savings of up to 25% when you pay annually. Confirm the current price on the official pricing page before you buy, as terms can change."],
      ["Is there a Postman student discount?", "No discount program was found. Postman's student page offers free learning resources rather than discounted plans."],
      ["How much does Postman cost per user?", "Team is $19 per user a month billed annually; Solo is $9 a month billed annually for one person."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_2: DiscountGuideEntry[] = entries.map(entry => ({ reviewedAt: REVIEWED_AT, ...entry }));
