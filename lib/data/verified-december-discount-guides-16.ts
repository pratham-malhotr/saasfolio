import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Sixteenth December batch: guides whose official figures changed since their
// last review. Railway raised its Free plan from $1 to $5 of monthly usage; its
// pricing, plans and Free plan pages were re-read on 2026-12-24.
const REVIEWED_AT = "2026-12-24";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "railway", name: "Railway", url: "https://railway.com/pricing",
    searchTitle: "Railway Discounts: $5 Trial Credit, $5 Free Plan & Plan Costs",
    meta: "Railway pricing checked on official pages: a $5 one-time trial credit with no card, a Free plan with $5 of monthly usage, and Hobby and Pro costs.",
    intro: "Railway's free trial includes a one-time $5 credit that lasts 30 days, with no credit card required. The Free plan that follows includes $5 of usage every month. Hobby is $5 a month and Pro $20 a month per workspace, each including the same amount of usage credit.",
    summary: "Use the trial to measure your app's real resource usage, then stay on Free if your services can sleep, or choose Hobby or Pro. Plan prices include matching usage credit, so the bill depends mainly on what your services consume.",
    best: "Railway has no coupon or startup program on its pages; the ways to pay less are its trial, its Free plan and right-sizing. The trial gives a one-time $5 credit for 30 days with no card, the Free plan includes $5 of usage a month, Hobby is $5 a month including $5 of usage, and Pro is $20 a month per workspace including $20 of usage with unlimited seats.",
    related: ["vercel", "netlify", "digitalocean", "cloudflare"],
    billingModel: "usage",
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Freemium", description: "Railway is an application hosting platform for deploying services, databases and workers from a repository, billed by resource usage.", features: ["One-click deploys from Git", "Managed databases", "Usage-based billing", "Preview environments", "Team workspaces"] },
    sources: [
      { label: "Railway plans", url: "https://docs.railway.com/reference/pricing/plans" },
      { label: "Railway trial and Free plan", url: "https://docs.railway.com/pricing/free-plan" },
    ],
    options: [
      ["Trial", "Evaluating Railway", "$5 one-time credit for 30 days, no card"],
      ["Free", "Small apps that can sleep when idle", "$0 a month including $5 of usage, no card"],
      ["Hobby", "Personal projects and small apps", "$5 a month including $5 of usage"],
      ["Pro", "Teams and production workloads", "$20 a month per workspace including $20 of usage, unlimited seats"],
    ],
    sections: [
      ["Measure usage on the trial", "Railway's trial grants a one-time $5 credit that expires in 30 days, and neither the trial nor the Free plan requires a credit card. The trial ends when 30 days pass or the $5 is spent, and services stop. Deploy your real app and database during the trial and watch the usage dashboard, so you know what a month will cost before choosing a plan."],
      ["Understand the Free plan", "After the trial, the Free plan includes $5 of resource usage each month with no card required. Services sleep after 5 to 10 minutes without outbound traffic and wake on the next request, and they stop until the next cycle once the $5 is used. The allowance does not roll over. It suits small apps that can sleep; Hobby costs the same $5 but keeps services always on."],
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
      ["Free plan", "$5 of usage each month with no card; services sleep when idle."],
      ["Programs", "No startup, open-source or education program was found."],
    ],
    troubleshooting: [
      ["Services stopped during the trial", "The trial ends after 30 days or when the $5 credit is spent, and services stop."],
      ["Trial credit cannot be topped up", "Trial users must upgrade to Hobby to purchase credits."],
    ],
    notes: [
      "Railway's trial (reviewed 2026-12-24) grants a one-time $5 credit that expires in 30 days, with no credit card required.",
      "Hobby is $5 a month including $5 of usage; Pro is $20 a month per workspace including $20 of usage.",
      "The Free plan includes $5 of usage a month that does not roll over.",
    ],
    faqs: [
      ["Does Railway have a free trial?", "Yes. Railway's trial includes a one-time $5 credit valid for 30 days, and no credit card is required."],
      ["How much does Railway cost?", "Hobby is $5 a month and Pro is $20 a month per workspace, each including the same amount of usage credit; extra usage is billed."],
      ["Is Railway's Free plan really free?", "Yes. It costs $0 a month, needs no credit card and includes $5 of usage each month. Services sleep when idle and stop when the $5 is used up, until the next billing cycle."],
      ["Is there a Railway promo code or startup program?", "No startup program or public promo code was found on Railway's pricing or documentation pages."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_16: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
