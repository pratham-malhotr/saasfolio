import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Fourth December batch, reviewed against official pricing, program and help pages
// on 2026-12-01. Time-limited sales live that day (e.g. a Cyber Week discount ending
// 4 December) are excluded; only standing programs and published billing terms are
// stated as facts. Where a page does not state something, the guide says so.
const REVIEWED_AT = "2026-12-01";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "cloudflare", name: "Cloudflare", url: "https://www.cloudflare.com/plans/",
    searchTitle: "Cloudflare Discounts: Up to $350k Startup Credits & Free Plans",
    meta: "Cloudflare savings checked on official pages: up to $350k in startup credits, free Business-plan protection via Project Galileo, and annual plan pricing.",
    intro: "Cloudflare for Startups gives eligible companies up to $350,000 in credits for a year, and Project Galileo gives qualifying public-interest organizations Business-plan protection for free. Pro and Business plans cost less billed annually.",
    summary: "Most sites can start on Cloudflare's Free plan. Startups building a technology product should check which credit tier they qualify for; nonprofits in human rights, journalism or civil society should apply to Project Galileo.",
    best: "For startups the biggest saving is Cloudflare for Startups: $10k in credits for bootstrapped companies with under $1M raised, $100k for those under $5M funded by an affiliated partner, and $350k for $5M or more from an affiliated partner, valid for one year. Public-interest organizations can get Business-plan protection free through Project Galileo. Otherwise, Pro is $20 a month billed annually versus $25 monthly, and Business $200 versus $250.",
    related: ["vercel", "netlify", "digitalocean", "hostinger"],
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Freemium", description: "Cloudflare provides a CDN, DNS, DDoS protection, a web application firewall and a developer platform including Workers, R2 storage and more.", features: ["CDN and DNS", "DDoS protection and WAF", "SSL/TLS", "Workers serverless platform", "R2 object storage"] },
    sources: [
      { label: "Cloudflare for Startups credit tiers and eligibility", url: "https://www.cloudflare.com/forstartups/" },
      { label: "Project Galileo for public-interest organizations", url: "https://www.cloudflare.com/galileo/" },
      { label: "Cloudflare Workers pricing", url: "https://developers.cloudflare.com/workers/platform/pricing/" },
    ],
    savings: [
      { type: "Organization offer", saving: "Up to $350,000 in credits for a year for eligible startups", terms: "Cloudflare for Startups tiers: $10k for bootstrapped or self-funded startups under $1M raised; $100k for under $5M raised and funded by an affiliated partner; $350k for $5M+ raised and funded by an affiliated partner. Startups must be founded within the last 10 years, funded up to Series B within the last 12 months, building a technology product and new to the program. Credits are valid for one year or until used.", sourceUrl: "https://www.cloudflare.com/forstartups/" },
      { type: "Nonprofit discount", saving: "Business-plan protection free for qualifying public-interest organizations", terms: "Project Galileo gives organizations working in human rights, civil society, journalism or democracy the benefits of Cloudflare's Business plan, sponsored by a partner organization or after an application describing the mission, nonprofit status and public-interest work.", sourceUrl: "https://www.cloudflare.com/galileo/" },
    ],
    options: [
      ["Free plan", "Most personal and small business sites", "CDN, DNS, SSL and basic protection at no cost"],
      ["Cloudflare for Startups", "Tech startups founded within 10 years, up to Series B", "Credit tier by funding, valid for one year"],
      ["Pro or Business, billed annually", "Sites needing more security and performance features", "$20 or $200 a month annually versus $25 or $250 monthly"],
    ],
    sections: [
      ["Start on the Free plan", "Cloudflare's Free plan covers the core of what most sites need: CDN caching, DNS, SSL and baseline DDoS protection. Put your domain on it first and only upgrade when you hit a specific limitation, such as needing more WAF rules or image optimization. Many sites never need a paid website plan, which is the biggest saving of all."],
      ["Find your startup credit tier", "Cloudflare for Startups offers up to $350,000 in credits for a year, in three tiers. Bootstrapped or self-funded startups with under $1M raised can get $10k with no minimum funding required. Startups with under $5M raised and funded by an affiliated partner can get $100k, and those with $5M or more from an affiliated partner $350k. All applicants must be founded within the last 10 years, funded up to Series B within the last 12 months, building a technology product and new to the program."],
      ["Know what startup credits cover", "Credits cover the developer platform, including Workers, Durable Objects, Workflows and R2 storage up to a per-tier cap. Cloudflare's FAQ states that from December 1, 2026, Workers AI is not covered for incoming startups, and AI Gateway and domain registration are not covered either. Credits are valid for one year or until used, and extensions are not currently approved, so plan your usage within the year."],
      ["Public-interest organizations can apply to Project Galileo", "Project Galileo gives organizations working in human rights, civil society, journalism or democracy the benefits of the Business plan for free, including DDoS mitigation, WAF, CDN, DNS and SSL. Ask a partner organization to sponsor you, or submit the application form describing your domain, mission, nonprofit status and the risks you face."],
      ["Pay annually and estimate Workers costs", "Pro is $20 a month billed annually or $25 monthly, and Business $200 annually or $250 monthly, so annual billing saves a fifth on both. For Workers, the Free plan includes 100,000 requests a day, and the Paid plan has a $5 monthly minimum with 10 million requests included each month. Estimate requests and CPU time from a staging deployment before committing."],
    ],
    redeem: [
      "Move the domain to Cloudflare's Free plan and upgrade only for a specific need.",
      "Startups: check your credit tier and apply through Cloudflare for Startups.",
      "Public-interest organizations: seek partner sponsorship or apply to Project Galileo.",
      "If you need Pro or Business, choose annual billing; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Startups", "Founded within 10 years, funded up to Series B within 12 months, building a tech product, new to the program."],
      ["Project Galileo", "Organizations in human rights, civil society, journalism or democracy."],
      ["Annual billing", "Pro $20 versus $25 and Business $200 versus $250 a month."],
    ],
    troubleshooting: [
      ["The startup application was declined", "Consultancies, agencies, MSPs, resellers, personal blogs and educational institutions are not a fit for the program."],
      ["Workers AI usage was billed", "Cloudflare states Workers AI is not covered by startup credits for startups joining from December 1, 2026."],
    ],
    notes: [
      "Cloudflare for Startups (reviewed 2026-12-01) offers up to $350k in credits, with $10k, $100k and $350k tiers, valid for one year.",
      "Project Galileo gives qualifying public-interest organizations the benefits of the Business plan.",
      "Cloudflare startup credits are valid for one year or until used, whichever comes first.",
    ],
    faqs: [
      ["Does Cloudflare have a startup program?", "Yes. Cloudflare for Startups offers $10k, $100k or $350k in credits for a year depending on funding, for tech startups founded within the last 10 years."],
      ["Is Cloudflare free for nonprofits?", "Organizations working in human rights, civil society, journalism or democracy can get Business-plan protection free through Project Galileo."],
      ["How much is Cloudflare Pro?", "Pro is $20 a month billed annually or $25 billed monthly. Confirm the current price on the official pricing page before you buy, as terms can change."],
    ],
  },
  {
    slug: "vercel", name: "Vercel", url: "https://vercel.com/pricing",
    searchTitle: "Vercel Discounts: Up to $30,000 Startup Credits & Free Hobby Plan",
    meta: "Vercel savings checked on official pages: up to $30,000 for startups, the free Hobby plan, Pro's included usage credit and open-source program status.",
    intro: "Vercel for Startups gives eligible teams up to $30,000 in credits plus Enterprise-tier access. The Hobby plan is free, and Pro is $20 a month including $20 of monthly usage credit.",
    summary: "Personal projects can stay on Hobby. Startups affiliated with an approved partner should apply for credits within 12 months of their latest funding round. Open-source program applications are currently closed.",
    best: "The biggest published saving is Vercel for Startups: up to $30,000 in credits, Enterprise-tier access and startup support, for teams affiliated with an approved Startups Partner, at Series A or less and applying within 12 months of their latest round. Otherwise Hobby is free with usage caps, and Pro is $20 a month with $20 of usage credit included. Vercel's open-source program, which offered $3,600 in credits over 3 years, is closed to new applications.",
    related: ["netlify", "cloudflare", "github", "sentry"],
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Freemium", description: "Vercel is a frontend cloud for deploying web apps and Next.js projects, with preview deployments, edge network delivery and serverless functions.", features: ["Git-based deployments", "Preview deployments", "Global edge network", "Serverless and edge functions", "Next.js integration"] },
    sources: [
      { label: "Vercel for Startups", url: "https://vercel.com/startups" },
      { label: "Vercel for Startups credits and eligibility", url: "https://vercel.com/startups/credits" },
      { label: "Vercel Pro plan included credit", url: "https://vercel.com/docs/plans/pro-plan" },
    ],
    savings: [{ type: "Organization offer", saving: "Up to $30,000 in credits for eligible startups", terms: "Vercel for Startups gives eligible teams up to $30,000 plus Enterprise-tier access and startup support. Teams must be affiliated with an approved Startups Partner, have raised Series A or less, apply within 12 months of the latest round, never have received the credits before, and use a company email matching their website. Benefits last up to one calendar year and unused amounts do not roll over.", sourceUrl: "https://vercel.com/startups" }],
    options: [
      ["Hobby", "Personal projects within the usage caps", "Free; additional usage cannot be purchased"],
      ["Pro", "Teams and production apps", "$20 a month with $20 of monthly usage credit and one deploying seat"],
      ["Vercel for Startups", "Partner-affiliated startups at Series A or less", "Up to $30,000 for up to a year"],
    ],
    sections: [
      ["Use Hobby while you can", "Vercel's Hobby plan is free, with usage caps such as 100 GB of fast data transfer and 1,000,000 CDN requests a month. Hobby accounts cannot buy more usage: if you exceed a cap, the feature pauses until the 30-day period resets. That makes Hobby a good fit for personal projects and prototypes, and a poor fit for anything where downtime costs money."],
      ["Understand what Pro includes", "Pro is $20 a month and includes one deploying team seat and $20 of usage credit each month. The credit resets monthly and does not carry over if unused. Additional deploying seats are $20 a month each, while viewer seats are free, so give read-only access to people who only review previews. Overage beyond the credit is billed on demand."],
      ["Apply for startup credits within 12 months of funding", "Vercel for Startups offers up to $30,000, Enterprise-tier access and startup-focused support. Eligibility requires affiliation with an approved Startups Partner such as an accelerator or VC, Series A or less, applying within 12 months of the most recent funding round, never having received the credits, and a company website with matching email. Proof of partner affiliation must be a screenshot of the partner's dashboard or portal; an acceptance email is not accepted."],
      ["Plan the credit year", "For startups accepted from August 6, 2026, benefits last up to one calendar year from when the amount is applied, and unused amounts do not roll over. No more than 50% of the amount can be used on Vercel AI Gateway. Review takes about 5 to 7 days and a payment method must be on file. Track usage against the credit so the switch to paid usage at the end of the year is planned."],
      ["Open-source projects should check the program status", "Vercel's open-source program offered $3,600 in platform credits over 3 years to actively maintained open-source projects that follow a code of conduct. Applications are currently closed. Funded open-source companies are pointed to the startup program instead. If your project is non-commercial, compare Netlify's open source plan as an alternative."],
    ],
    redeem: [
      "Start on Hobby and check its usage caps against your traffic.",
      "Startups: confirm your partner affiliation and apply at vercel.com/startups/credits within 12 months of funding.",
      "On Pro, give reviewers free viewer seats and monitor usage against the $20 credit.",
      "Track startup credit use so the end of the credit year is planned; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Startup credits", "Approved partner affiliation, Series A or less, within 12 months of the latest round, first-time recipients."],
      ["Hobby", "Free with usage caps; extra usage cannot be purchased."],
      ["Open source", "Program applications are currently closed."],
    ],
    troubleshooting: [
      ["The startup application was rejected", "Proof of partner affiliation must be a dashboard or portal screenshot; acceptance emails are not accepted."],
      ["A Hobby feature stopped working", "Hobby usage caps pause features until the 30-day period resets; upgrade to Pro for paid usage."],
    ],
    notes: [
      "Vercel for Startups (reviewed 2026-12-01) offers up to $30,000 in credits with Enterprise-tier access.",
      "Pro is $20 a month and includes $20 of monthly usage credit.",
      "Startup credits last up to one calendar year and unused amounts do not roll over.",
    ],
    faqs: [
      ["Does Vercel have a startup program?", "Yes. Vercel for Startups offers up to $30,000 in credits to partner-affiliated startups at Series A or less, applying within 12 months of their latest round."],
      ["Is Vercel free?", "The Hobby plan is free with usage caps. Pro is $20 a month and includes $20 of usage credit. Confirm the current price on the official pricing page before you buy, as terms can change."],
      ["Can open-source projects get Vercel credits?", "Vercel's open-source program is currently closed to new applications. Confirm the current price on the official pricing page before you buy, as terms can change."],
    ],
  },
  {
    slug: "n8n", name: "n8n", url: "https://n8n.io/pricing/",
    searchTitle: "n8n Discounts: Save 17% Annually, 50% Startup Plan & Free Self-Hosting",
    meta: "n8n savings checked on official pages: save 17% with annual billing, 50% off Business for startups, and the free self-hosted Community edition.",
    intro: "n8n saves 17% with annual billing on its cloud plans, offers startups 50% off the Business plan, and lets anyone self-host the Community edition for free.",
    summary: "Decide between n8n Cloud and self-hosting first. Cloud users should estimate monthly executions and pay annually; startups under 20 employees should check the Startup plan.",
    best: "The cheapest route is self-hosting n8n's free Community edition, which runs indefinitely without a license key. For n8n Cloud, annual billing saves 17%: Starter is 20€ and Pro 50€ a month billed annually. Startups with fewer than 20 employees and less than €5M in funding can get the Startup plan at 50% off Business, 333€ a month billed annually, for a year or longer while they still qualify.",
    related: ["zapier", "make", "airtable"],
    profile: { isNew: false, categorySlug: "dev-tools", pricingModel: "Freemium", description: "n8n is a workflow automation tool with a visual editor, available as a hosted cloud service or self-hosted, billed by workflow executions.", features: ["Visual workflow editor", "Hundreds of integrations", "Code nodes", "Self-hosting option", "Execution-based pricing"] },
    sources: [
      { label: "n8n Startup plan", url: "https://n8n.io/pricing/startup-plan/" },
      { label: "n8n Community edition features", url: "https://docs.n8n.io/deploy/host-n8n/community-edition-features.md" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 17% with annual billing", terms: "n8n's pricing page shows annual billing saving 17%, with Starter at 20€ and Pro at 50€ a month billed annually.", sourceUrl: "https://n8n.io/pricing/" },
      { type: "Organization offer", saving: "50% off the Business plan for startups", terms: "The Startup plan costs 333€ a month billed annually, half the Business price, for startups with fewer than 20 employees and less than €5M in total funding. It can be used for one year, or longer while the startup still meets the requirements, and is delivered as a self-hosted license key.", sourceUrl: "https://n8n.io/pricing/startup-plan/" },
    ],
    options: [
      ["Self-hosted Community edition", "Technical teams comfortable running servers", "Free indefinitely; fewer collaboration features"],
      ["n8n Cloud, billed annually", "Teams wanting managed hosting", "Save 17%; Starter 20€ or Pro 50€ a month"],
      ["Startup plan", "Startups under 20 employees and under €5M funding", "Business features at 333€ a month billed annually, self-hosted"],
    ],
    sections: [
      ["Consider self-hosting first", "n8n's documentation states that without a license key it runs as the free Community edition, and you can stick with it indefinitely. Registering the Community edition with your email gives a free license key that unlocks a few extra features. You pay only for your server, but you take on updates, backups and security, and the Community edition lacks features such as SSO, environments and team projects."],
      ["Estimate executions for n8n Cloud", "n8n Cloud prices by workflow executions with unlimited steps: Starter includes 2.5K executions and Pro 10K. Run your real workflows on the cloud trial, which needs no credit card and allows 1,000 executions, and count how many executions a typical month would use. Consolidating several small workflows into one execution can keep you on a smaller plan."],
      ["Pay annually for 17% off", "The pricing page shows annual billing saving 17%, with Starter at 20€ and Pro at 50€ a month billed annually. Commit to annual once your execution volume is stable, since an annual plan locks in the tier. If volumes are still changing, start monthly and switch once you know which plan fits."],
      ["Startups can get Business at half price", "The Startup plan gives Business-plan features for 333€ a month billed annually, 50% off the regular Business price. You need fewer than 20 employees and less than €5M in total funding. You can keep the discount for a year, or longer if you still meet the requirements. The Business plan, and so the Startup plan, is currently only available for self-hosted deployments, activated with a license key."],
      ["Compare against Zapier and Make", "n8n counts a whole workflow run as one execution, whatever the number of steps, while other tools often bill per task or credit. For long, multi-step workflows this can make n8n much cheaper; for many tiny automations the difference is smaller. Model your top three workflows in each tool's pricing before deciding, and include the cost of hosting if you self-host."],
    ],
    redeem: [
      "Decide whether to self-host the free Community edition or use n8n Cloud.",
      "Run real workflows on the cloud trial (no card) and estimate monthly executions.",
      "Startups under 20 employees and €5M funding: subscribe to the Startup plan for a self-hosted Business license.",
      "Choose annual billing on Cloud for the 17% saving; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Annual billing", "Saves 17% on n8n Cloud plans."],
      ["Startup plan", "Fewer than 20 employees and less than €5M in total funding; self-hosted license key."],
      ["Community edition", "Free to self-host indefinitely without a license key."],
    ],
    troubleshooting: [
      ["The Startup plan is not available on Cloud", "The Business and Startup plans are currently only available for self-hosted n8n."],
      ["A self-hosted license stopped working", "Paid license keys must ping n8n's license server daily to stay active."],
    ],
    notes: [
      "n8n's pricing page (reviewed 2026-12-01) shows annual billing saving 17%, with Starter at 20€ and Pro at 50€ a month billed annually.",
      "The Startup plan is 50% off Business, 333€ a month billed annually, for startups under 20 employees and €5M in funding.",
      "The self-hosted Community edition is free to use indefinitely.",
    ],
    faqs: [
      ["Is n8n free?", "Yes, the self-hosted Community edition is free to use indefinitely. n8n Cloud is paid, with a free trial that needs no credit card."],
      ["Does n8n have a startup discount?", "Yes. Startups with fewer than 20 employees and less than €5M in funding can get the Business plan at 50% off, 333€ a month billed annually."],
      ["How much do you save with n8n annual billing?", "n8n's pricing page shows annual billing saving 17% on cloud plans. Confirm the current price on the official pricing page before you buy, as terms can change."],
    ],
  },
  {
    slug: "claude-ai", name: "Claude", url: "https://claude.com/pricing",
    searchTitle: "Claude Discounts: Pro Annual Pricing, Team Seats & Nonprofit Plans",
    meta: "Claude pricing checked on Anthropic's pages: Pro at $17 a month billed annually, Team annual seats, and nonprofit Team pricing from $8 per user.",
    intro: "Claude Pro costs $17 a month with an annual subscription ($200 billed up front) versus $20 monthly. Nonprofits can get Team plan access for $8 per user a month, or $3 in low- and middle-income countries.",
    summary: "Start on the free plan, move to Pro and pay annually if you use Claude regularly. Teams should compare Team seats billed annually; eligible nonprofits verify through Anthropic's partner to get the nonprofit rate.",
    best: "For individuals the published saving is annual Pro: $17 a month with $200 billed up front, versus $20 billed monthly. Team standard seats are $20 a month billed annually versus $25 monthly. Eligible nonprofits get Team access at $8 per user a month, or $3 per user for nonprofits based in low- or middle-income countries. Universities can arrange an Education plan at discounted rates through Anthropic's education team.",
    related: ["chatgpt", "notion", "typingmind", "jenni-ai"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Claude is Anthropic's AI assistant for writing, analysis, coding and research, available free and on Pro, Max, Team and Enterprise plans.", features: ["AI assistant for writing and analysis", "Coding help", "File and document analysis", "Projects", "Team and Enterprise workspaces"] },
    sources: [
      { label: "Claude nonprofit pricing and eligibility", url: "https://claude.com/solutions/nonprofits" },
      { label: "Claude for Education", url: "https://claude.com/solutions/education" },
    ],
    savings: [
      { type: "Annual billing", saving: "$17 a month for Pro with an annual subscription instead of $20 monthly", terms: "Claude's pricing page lists Pro at $17 a month with the annual subscription discount ($200 billed up front), or $20 billed monthly. Team standard seats are $20 a month billed annually or $25 monthly. Prices exclude tax.", sourceUrl: "https://claude.com/pricing" },
      { type: "Nonprofit discount", saving: "Team plan access from $8 per user a month for nonprofits", terms: "Eligible nonprofits get Team access for $8 per user a month (minimum 2 seats), or $3 per user for nonprofits based in low- or middle-income countries. Eligibility covers registered 501(c)(3) organizations and international equivalents, K-12 schools and certain mission-based healthcare providers; Team customers verify through Anthropic's partner Goodstack.", sourceUrl: "https://claude.com/solutions/nonprofits" },
    ],
    options: [
      ["Free", "Occasional personal use", "Usage limits that reset every 5 hours and weekly"],
      ["Pro, billed annually", "Regular individual use", "$17 a month with $200 billed up front, versus $20 monthly"],
      ["Team, billed annually", "Teams of 2 to 150", "$20 per standard seat a month annually, versus $25 monthly"],
    ],
    sections: [
      ["Use the free plan to find your limits", "Claude's free plan has usage limits that reset every five hours and weekly. Use it for real work for a week or two; if you regularly hit the limit, or need features only paid plans include, that is the signal to upgrade. If you rarely hit the limit, the free plan may be all you need."],
      ["Pay annually for Pro", "Claude Pro is $20 billed monthly, or $17 a month with the annual subscription, $200 billed up front. That saves $40 a year if you would otherwise keep Pro for twelve months. Choose annual only if Claude is part of your regular work; if your use is occasional, monthly lets you pause in quiet months."],
      ["Teams should pay annually per seat", "The Team plan is for teams of 2 to 150. Standard seats are $20 a month billed annually or $25 monthly, and premium seats $100 annually or $125 monthly. Give premium seats only to people who need the higher usage, and keep everyone else on standard seats."],
      ["Nonprofits get Team access at a reduced rate", "Eligible nonprofits can use the Team plan for $8 per user a month with a minimum of 2 seats, and nonprofits based in low- or middle-income countries for $3 per user. Registered 501(c)(3) organizations and international equivalents, K-12 schools and certain mission-based healthcare providers are eligible. Team customers verify through Anthropic's partner Goodstack in a few minutes, and the discount is applied once approved; larger organizations go through sales."],
      ["Education is arranged with the institution", "Anthropic offers an Education plan for universities, covering students, faculty and staff at discounted rates, arranged through its education team. No individual student discount was found on Anthropic's pages, so students should check whether their university has an Education plan."],
      ["Avoid paying twice for the same capability", "Before adding Claude seats, list the AI subscriptions already paid for across the team, including AI features bundled into other tools. Consolidating overlapping assistants is often a bigger saving than any discount. Review seat activity regularly and move occasional users to the free plan rather than keeping a paid seat they rarely use."],
    ],
    redeem: [
      "Use the free plan and note how often you hit usage limits.",
      "Choose Pro with annual billing ($200 up front) if you use Claude regularly.",
      "Teams: buy Team seats with annual billing, premium only where needed.",
      "Nonprofits: verify through Goodstack from Claude's nonprofit page to get the reduced Team rate; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Annual Pro", "$17 a month with $200 billed up front, versus $20 monthly."],
      ["Nonprofits", "501(c)(3) or equivalent, K-12 schools and certain healthcare providers; minimum 2 seats."],
      ["Education", "University-wide plans at discounted rates through Anthropic's education team."],
    ],
    troubleshooting: [
      ["The nonprofit rate is not applied", "Team customers must complete verification through Goodstack; the discount is applied after approval."],
      ["There is no student discount", "No individual student discount was found; check whether your university has an Education plan."],
    ],
    notes: [
      "Claude's pricing page (reviewed 2026-12-01) lists Pro at $17 a month with an annual subscription ($200 billed up front) or $20 monthly.",
      "Team standard seats are $20 a month billed annually.",
      "Nonprofits get Team access for $8 per user a month, or $3 in low- or middle-income countries.",
    ],
    faqs: [
      ["How much is Claude Pro annually?", "Claude Pro is $17 a month with an annual subscription, $200 billed up front, compared with $20 billed monthly."],
      ["Does Claude have a nonprofit discount?", "Yes. Eligible nonprofits get Team plan access for $8 per user a month, or $3 per user in low- or middle-income countries."],
      ["Is there a Claude student discount?", "No individual student discount was found. Universities can arrange an Education plan for students, faculty and staff."],
    ],
  },
  {
    slug: "heygen", name: "HeyGen", url: "https://www.heygen.com/pricing",
    searchTitle: "HeyGen Discounts: 2 Months Free Yearly & Free Plan Limits",
    meta: "HeyGen pricing checked on official pages: two months free with yearly billing, Creator at $24 a month annually, free plan limits and promo code facts.",
    intro: "HeyGen gives two months free on yearly billing: the Creator plan is $29 a month, or $24 a month billed annually. The free plan includes a few watermarked videos a month.",
    summary: "Test on the free plan, estimate the credits your videos need, then choose yearly billing for steady production. HeyGen publishes no education, nonprofit or startup discount.",
    best: "The published way to pay less for HeyGen is yearly billing, shown as two months free on paid plans: Creator is $29 a month or $24 a month billed annually. HeyGen occasionally shares promo codes on social media, which can be entered at checkout, but no education, nonprofit or startup discount program was found on its pages.",
    related: ["synthesia", "colossyan", "elevenlabs", "descript"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "HeyGen is an AI video platform for creating avatar-led videos, translations and voice clones from text, billed in credits.", features: ["AI video avatars", "Custom avatars", "Video translation", "Voice cloning", "Credit-based plans"] },
    sources: [{ label: "HeyGen credit-based plans explained", url: "https://help.heygen.com/en/articles/15125761-heygen-credit-based-pricing-plans-subscriptions-explained" }],
    savings: [{ type: "Annual billing", saving: "Two months free with yearly billing", terms: "HeyGen's pricing page shows two months free on yearly billing for paid plans; its FAQ lists Creator at $29 a month or $24 a month billed annually.", sourceUrl: "https://www.heygen.com/pricing" }],
    options: [
      ["Free", "Testing avatars and short videos", "A few watermarked videos a month, depending on region"],
      ["Creator, billed yearly", "Individual creators", "$24 a month billed annually, versus $29 monthly"],
      ["Pro or Business", "Heavier production and teams", "More credits; Business adds per-seat pricing"],
    ],
    sections: [
      ["Test on the free plan", "HeyGen's free plan lets you create a small number of watermarked videos each month, up to a minute long, with one custom avatar and hundreds of ready-made presenters. HeyGen's help center notes the number of free videos depends on your region. Use it to test avatar quality and your script workflow before paying."],
      ["Choose the plan by credits", "HeyGen's paid plans are credit-based: Creator is $29 a month with 600 credits, Pro $49 with 1,000 credits, and Business $149 for the first seat with 1,500 credits, plus $20 per additional seat. Estimate how many credits a typical month of videos uses, including revisions, because unused capacity is the most common overspend."],
      ["Pay yearly for two months free", "The pricing page shows two months free on yearly billing, and the FAQ lists Creator at $24 a month billed annually versus $29 monthly. Annual subscriptions are billed once a year at a lower effective monthly rate. Commit to yearly once your monthly production volume is steady."],
      ["Look for official promo codes only", "HeyGen's help center explains that if you receive a promo code, you can enter it in the promotion code field at checkout, and that it occasionally shares codes on its social media. No standing code is published, so treat codes from third-party coupon sites with caution and confirm the discount appears before paying."],
      ["Budget for add-ons and extra credits", "Extra capacity costs more: Business accounts can buy extra credits in blocks of 100 for $5, and video avatar slots are an add-on. Creator does not support one-time credit purchases. Include these in your comparison with Synthesia or Colossyan if your production volume varies month to month."],
      ["Plan scripts before rendering", "Credits go furthest when scripts are approved before generation. Finalize the script, choose the avatar and voice, and preview short sections before rendering the full video. Regenerating long videos for small wording changes uses credits quickly, so add a review step to your workflow before committing to a larger plan."],
    ],
    redeem: [
      "Create test videos on the free plan.",
      "Estimate monthly credits, including revisions, to pick Creator, Pro or Business.",
      "Select yearly billing for two months free.",
      "Apply an official HeyGen promo code at checkout if you have one; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Yearly billing", "Two months free on paid plans; Creator $24 a month annually."],
      ["Promo codes", "Shared occasionally by HeyGen on social media; entered at checkout."],
      ["Programs", "No education, nonprofit or startup discount was found."],
    ],
    troubleshooting: [
      ["You cannot buy extra credits on Creator", "Creator does not support one-time credit purchases; upgrade to a plan that does."],
      ["The free plan allows fewer videos than expected", "HeyGen's help center states the number of free videos depends on your region."],
    ],
    notes: [
      "HeyGen's pricing page (reviewed 2026-12-01) shows two months free on yearly billing; Creator is $29 a month or $24 billed annually.",
      "Paid plans are credit-based: Creator 600, Pro 1,000 and Business 1,500 credits a month.",
      "No education, nonprofit or startup discount program was found on HeyGen's pages.",
    ],
    faqs: [
      ["Does HeyGen have an annual discount?", "Yes. HeyGen shows two months free on yearly billing; Creator is $24 a month billed annually versus $29 monthly."],
      ["Is there a free HeyGen plan?", "Yes. The free plan includes a small number of watermarked videos a month, depending on your region. Confirm the current price on the official pricing page before you buy, as terms can change."],
      ["Does HeyGen offer student or nonprofit discounts?", "No education or nonprofit discount program was found on HeyGen's pricing or help pages."],
    ],
  },
  {
    slug: "railway", name: "Railway", url: "https://railway.com/pricing",
    searchTitle: "Railway Discounts: $5 Free Trial Credit, Free Plan & Plan Costs",
    meta: "Railway pricing checked on official pages: a $5 one-time trial credit with no card, the Free plan's monthly credit, and Hobby and Pro plan costs.",
    intro: "Railway's free trial includes a one-time $5 credit that lasts 30 days, with no credit card required. Hobby is $5 a month and Pro $20 a month per workspace, each including the same amount of usage credit.",
    summary: "Use the trial to measure your app's real resource usage, then choose Hobby or Pro. Plan prices include matching usage credit, so the bill depends mainly on what your services consume.",
    best: "Railway has no coupon or startup program on its pages; the ways to pay less are its trial and right-sizing. The trial gives a one-time $5 credit for 30 days with no card, the Free plan includes $1 of usage a month, Hobby is $5 a month including $5 of usage, and Pro is $20 a month per workspace including $20 of usage with unlimited seats.",
    related: ["vercel", "netlify", "digitalocean", "cloudflare"],
    billingModel: "usage",
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Freemium", description: "Railway is an application hosting platform for deploying services, databases and workers from a repository, billed by resource usage.", features: ["One-click deploys from Git", "Managed databases", "Usage-based billing", "Preview environments", "Team workspaces"] },
    sources: [
      { label: "Railway plans", url: "https://docs.railway.com/reference/pricing/plans" },
      { label: "Railway trial and Free plan", url: "https://docs.railway.com/pricing/free-plan" },
    ],
    options: [
      ["Trial", "Evaluating Railway", "$5 one-time credit for 30 days, no card"],
      ["Hobby", "Personal projects and small apps", "$5 a month including $5 of usage"],
      ["Pro", "Teams and production workloads", "$20 a month per workspace including $20 of usage, unlimited seats"],
    ],
    sections: [
      ["Measure usage on the trial", "Railway's trial grants a one-time $5 credit that expires in 30 days, and neither the trial nor the Free plan requires a credit card. The trial ends when 30 days pass or the $5 is spent, and services stop. Deploy your real app and database during the trial and watch the usage dashboard, so you know what a month will cost before choosing a plan."],
      ["Understand the Free plan", "After the trial, the Free plan includes $1 of usage credit each month with no card required. Services sleep after a few minutes without outbound traffic, and the credit resets each billing cycle without rolling over. It suits demos and very light projects, not anything that needs to stay responsive."],
      ["Hobby and Pro include matching usage", "Hobby is $5 a month including $5 of monthly usage credit; Pro is $20 a month per workspace including $20 of usage, with unlimited seats included. Included usage resets each cycle and does not accumulate, and usage above it is billed at Railway's resource rates. For teams, Pro's unlimited seats can be cheaper than per-seat platforms."],
      ["Right-size services to cut the bill", "Railway bills memory, CPU, volumes and egress. The biggest savings come from sizing services to their real needs, removing idle services and environments, and keeping large files in object storage rather than volumes. Review usage monthly; a forgotten preview environment can cost more than the plan itself."],
      ["There is no startup or coupon program", "No startup, open-source or education program was found on Railway's pricing or documentation pages. Railway's FAQ mentions that it waives the Hobby fee for a small set of active builders automatically, but it does not respond to waiver requests, so do not plan around it."],
      ["Compare against your current hosting bill", "Usage-based hosting can be cheaper or more expensive than a fixed server depending on your traffic. Take one month of measured Railway usage and compare it with your current host or a small virtual server, including the time you spend managing it. For spiky or low-traffic apps, paying for usage often wins; for steady heavy workloads, a fixed server can cost less."],
    ],
    redeem: [
      "Start the trial (no card) and deploy your real app to measure usage.",
      "Choose Hobby for personal projects or Pro for teams based on measured usage.",
      "Remove idle services and preview environments regularly.",
      "Review the usage dashboard monthly against the included credit; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Trial", "One-time $5 credit for 30 days; no credit card required."],
      ["Free plan", "$1 of monthly usage credit; services sleep when idle."],
      ["Programs", "No startup, open-source or education program was found."],
    ],
    troubleshooting: [
      ["Services stopped during the trial", "The trial ends after 30 days or when the $5 credit is spent, and services stop."],
      ["Trial credit cannot be topped up", "Trial users must upgrade to Hobby to purchase credits."],
    ],
    notes: [
      "Railway's trial (reviewed 2026-12-01) grants a one-time $5 credit that expires in 30 days, with no credit card required.",
      "Hobby is $5 a month including $5 of usage; Pro is $20 a month per workspace including $20 of usage.",
      "The Free plan includes $1 of usage credit a month that does not roll over.",
    ],
    faqs: [
      ["Does Railway have a free trial?", "Yes. Railway's trial includes a one-time $5 credit valid for 30 days, and no credit card is required."],
      ["How much does Railway cost?", "Hobby is $5 a month and Pro is $20 a month per workspace, each including the same amount of usage credit; extra usage is billed."],
      ["Is there a Railway promo code or startup program?", "No startup program or public promo code was found on Railway's pricing or documentation pages."],
    ],
  },
  {
    slug: "surfer-seo", name: "Surfer", url: "https://surfer.ai/pricing/",
    searchTitle: "Surfer SEO Discounts: Up to 17% Off Annual Plans & 7-Day Trial",
    meta: "Surfer pricing checked on official pages: up to 17% off with annual billing, the 7-day Pro trial that converts automatically, and cancellation rules.",
    intro: "Surfer gives a discount of up to 17% on annual plans compared with monthly payments. New accounts get a 7-day free trial of the Pro plan, which converts to a paid plan automatically if not cancelled.",
    summary: "Use the trial to test content editor workflows, cancel before day 7 if it is not right, and choose annual billing once you know you will use Surfer all year.",
    best: "The standing saving is annual billing, which Surfer's pricing FAQ states gives up to 17% off (up to $720) compared with monthly payments, charged for the full year upfront. New accounts get a 7-day free trial of Pro that does not cancel automatically. Surfer also runs time-limited seasonal sales; check the pricing page for any current offer and its end date.",
    related: ["semrush", "ahrefs", "serpstat", "ranktracker"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Paid", description: "Surfer is an SEO content tool that helps plan, write and optimize articles against search results, with AI writing and search visibility tracking.", features: ["Content editor", "SEO audits", "AI writing", "Topical maps", "AI search visibility tracking"] },
    sources: [
      { label: "Surfer pricing FAQ", url: "https://docs.surferseo.com/en/articles/7545943-pricing-faq" },
      { label: "How the Surfer trial works", url: "https://docs.surferseo.com/en/articles/12944181-how-does-the-surfer-trial-work" },
    ],
    savings: [{ type: "Annual billing", saving: "Up to 17% off with annual billing", terms: "Surfer's pricing FAQ states the annual plan gives a discount of up to 17% (up to $720) compared with monthly payments. The full year is charged upfront.", sourceUrl: "https://surfer.ai/pricing/" }],
    options: [
      ["7-day Pro trial", "New accounts evaluating Surfer", "Converts to a paid plan automatically unless cancelled"],
      ["Monthly plan", "Short projects or uncertain use", "Flexibility at the full monthly price"],
      ["Annual plan", "Ongoing content programs", "Up to 17% off, charged for the full year upfront"],
    ],
    sections: [
      ["Use the trial deliberately", "New Surfer accounts get a 7-day free trial of the Pro plan. Surfer's help center warns the trial does not cancel automatically: after 7 days it converts to the plan you selected and charges your card for the first billing period. The trial is for new accounts only, and a card previously registered on a Surfer account is not eligible. Set a reminder before day 7."],
      ["Test the workflow you will actually use", "During the trial, run your real process: build a content brief, write or optimize two or three articles in the editor and check the audit on an existing page. If those steps save your writers time, the subscription is worth comparing; if you mainly need keyword research, a tool like Semrush or Ahrefs may cover more of your needs."],
      ["Annual billing saves up to 17%", "Surfer's pricing FAQ states the annual plan gives a discount of up to 17%, up to $720, compared with monthly payments, and that the full year is charged upfront. Choose annual once Surfer is part of your ongoing content process; for a one-off project, a monthly plan you cancel afterwards is cheaper."],
      ["Know the cancellation rules", "When you cancel, the subscription stays active until the end of the current billing period, monthly or yearly, and Surfer does not offer pausing. No refund policy was found on the help pages reviewed. Unused limits do not roll over, so size the plan to your real monthly output."],
      ["Watch seasonal offers, but budget at standard prices", "Surfer runs time-limited sales, such as discounts on annual plans for the first year. These can be worthwhile, but they end on fixed dates and apply to the first year only. Budget for the standard annual price at renewal when comparing Surfer with alternatives."],
      ["Size the plan to your publishing volume", "Surfer's plans differ mainly in how many articles and pages you can optimize each month, and unused limits do not roll over. Count the articles your team actually publishes and updates in a typical month, then choose the plan that covers that number rather than the one with the most features."],
    ],
    redeem: [
      "Start the 7-day Pro trial and set a reminder before it converts.",
      "Test briefs, the editor and audits on real content.",
      "Cancel before day 7 if it is not a fit.",
      "Choose annual billing for up to 17% off once Surfer is part of your ongoing workflow; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Annual billing", "Up to 17% off (up to $720) versus monthly; charged upfront."],
      ["Trial", "7 days of Pro for new accounts; converts automatically."],
      ["Cancellation", "Access continues to the end of the paid period; no pausing."],
    ],
    troubleshooting: [
      ["You were charged after the trial", "Surfer's trial converts to a paid plan automatically after 7 days unless cancelled."],
      ["The trial is not available", "Trials are for new accounts only; a card used on a previous Surfer account is ineligible."],
    ],
    notes: [
      "Surfer's pricing page (reviewed 2026-12-01) states the annual plan gives a discount of up to 17% compared with monthly payments.",
      "New accounts get a free trial of the Pro plan that converts to a paid plan automatically unless cancelled.",
      "No refund policy or education, nonprofit or startup discount was found on the pages reviewed.",
    ],
    faqs: [
      ["How much do you save with Surfer annual billing?", "Surfer's pricing FAQ states annual plans give up to 17% off, up to $720, compared with monthly payments."],
      ["Does the Surfer free trial charge automatically?", "Yes. The 7-day Pro trial converts to your selected plan and charges your card unless you cancel before it ends."],
      ["Is there a Surfer student or nonprofit discount?", "No education, nonprofit or startup discount was found on Surfer's pricing and help pages."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_4: DiscountGuideEntry[] = entries.map(entry => ({ reviewedAt: REVIEWED_AT, ...entry }));
