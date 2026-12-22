import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Twelfth December batch: published savings from brands whose old /tools stubs
// (noindexed on 2026-11-05) still collect Search Console impressions for
// "<brand> discount", "coupon", "promo code", "pricing" and "student discount"
// searches. Every figure was read on the provider's own pricing, education or help
// pages on 2026-12-22 and re-checked against the server-rendered text the source
// verifier sees. Where a page does not state an amount or a rule, the guide says
// so instead of estimating. Seasonal and year-end promotions are excluded.
const REVIEWED_AT = "2026-12-22";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "mangools", name: "Mangools", url: "https://mangools.com/discounts-and-coupon-codes",
    searchTitle: "Mangools Discount: Up to 44% Off Yearly + 10% New-User Offer",
    meta: "Mangools discounts checked on the official page: up to 44% off annual plans versus monthly, plus a one-time 10% offer if you subscribe within 1 hour.",
    intro: "Mangools publishes two savings on its own discounts page: annual plans cost up to 44% less than paying monthly, and new users who subscribe within 1 hour of registering get a one-time 10% discount.",
    summary: "Decide between monthly and annual before you register, because the 10% new-user offer only lasts an hour after sign-up and is easiest to use on the billing period you actually want.",
    best: "The biggest published Mangools saving is annual billing, which the discounts page says saves up to 44% compared with monthly plans, with the discounted price guaranteed until you cancel. New accounts can also take a one-time 10% early-subscribe discount if they buy within 1 hour of registering. There is no public coupon code; people running SEO courses can ask Mangools for a discount code for their students.",
    related: ["semrush", "ahrefs", "serpstat", "ranktracker"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Free Trial", description: "Mangools is an SEO toolkit that bundles KWFinder, SERPChecker, SERPWatcher, LinkMiner and SiteProfiler under one subscription.", features: ["KWFinder keyword research", "SERPChecker SERP analysis", "SERPWatcher rank tracking", "LinkMiner backlink analysis", "SiteProfiler domain metrics"], longDescription: "Mangools combines five SEO tools in one package: KWFinder for keyword research, SERPChecker for analysing search results, SERPWatcher for rank tracking, LinkMiner for backlinks and SiteProfiler for domain metrics. It also offers free mini tools such as a SERP simulator, a SERP location changer and an AI search grader. Subscriptions are sold monthly or annually and renew automatically. Mangools' discounts page lists up to 44% off on annual plans and a one-time 10% discount for new users who subscribe within an hour of registering." },
    sources: [
      { label: "Mangools discounts and coupon codes", url: "https://mangools.com/discounts-and-coupon-codes" },
      { label: "Mangools plans and pricing", url: "https://mangools.com/plans-and-pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Up to 44% off with annual plans", terms: "Mangools' discounts page states that annual plans save up to 44% compared with monthly plans, and that once you subscribe the discounted price is guaranteed until you decide to cancel. The exact saving depends on the plan; plan prices load in the browser and are not part of the server-rendered page.", sourceUrl: "https://mangools.com/discounts-and-coupon-codes" },
      { type: "Education offer", saving: "Discount coupon for students of SEO training courses (by request)", terms: "The discounts page says Mangools will provide a special discount coupon code for the students of people who run SEO training courses. You request it by contacting Mangools; the size of the discount is not stated.", sourceUrl: "https://mangools.com/discounts-and-coupon-codes" },
    ],
    options: [
      ["Annual plan", "Anyone who will use Mangools for most of a year", "That the yearly total, not the monthly equivalent, fits your budget"],
      ["10% early-subscribe offer", "New accounts ready to buy straight away", "That you subscribe within 1 hour of registering"],
      ["SEO course coupon", "Trainers running SEO courses", "Contact Mangools; the discount amount is not published"],
    ],
    sections: [
      ["Where the 44% comes from", "Mangools frames its biggest saving as a comparison: paying for a year at once costs up to 44% less than paying month by month for the same plan. The words 'up to' matter, because the gap differs between plans and the discounts page does not break it down. Plan prices on the pricing page are loaded by script, so check the actual monthly and yearly figures in your browser before you commit to a year."],
      ["The one-hour window on the 10% offer", "The early-subscribe discount is a one-time offer for newly registered users, and it only applies if you buy a plan within 1 hour of registration. If you create a free account to look around and come back the next day, the window has closed and the offer is gone. The page does not say whether the 10% can be combined with annual pricing, so read the checkout total carefully before paying rather than assuming the two stack."],
      ["The annual price lock", "One detail sets Mangools apart from most SEO tools: the discounts page says that once you subscribe, the discounted price is guaranteed until you decide to cancel. For an annual subscriber that means renewals stay at the price you signed up at, as long as the subscription keeps running. Cancelling and re-subscribing later would put you on whatever pricing applies at that point, so think twice before letting a cheap legacy subscription lapse."],
      ["Refunds and automatic renewal", "Mangools' FAQ says subscriptions renew automatically each month or year until you turn renewal off, and your account stays upgraded until the end of the prepaid period. The refund policy is short: a full refund within 48 hours of payment, which does not apply to two consecutive subscriptions. In practice, treat an annual purchase as a firm commitment once those 48 hours have passed, and set a reminder before each renewal date."],
      ["Teaching SEO and other programs", "Mangools has no general student, nonprofit or startup discount on its discounts page. What it does offer is a special coupon code for people who run SEO training courses, to hand on to their students. The amount is not published; you ask for it through the contact link on the same page. Individual students outside a course should compare the free account and the annual plan instead of looking for a code that does not exist."],
    ],
    redeem: [
      "Compare plans on the Mangools pricing page in your browser and choose monthly or annual before registering.",
      "Register a Mangools account only when you are ready to buy.",
      "Subscribe within 1 hour of registering to use the one-time 10% early-subscribe discount, and confirm it in the checkout total.",
      "Before each renewal, decide whether to keep the locked annual price or turn off auto-renewal in your account, since refunds are limited to 48 hours after payment.",
    ],
    eligibility: [
      ["Annual saving", "Any customer choosing an annual plan; up to 44% versus monthly."],
      ["10% offer", "Newly registered users who subscribe within 1 hour of registration; one time only."],
      ["SEO course coupon", "People running SEO training courses, for their students, by contacting Mangools."],
    ],
    troubleshooting: [
      ["The 10% discount is not showing", "The offer only applies within 1 hour of registration; if that window has passed, annual billing is the remaining published saving."],
      ["You want a refund on an annual plan", "Mangools' FAQ allows a full refund within 48 hours of payment, not for two consecutive subscriptions; contact support straight away."],
    ],
    notes: [
      "Mangools discounts and coupon codes page (reviewed 2026-12-22): annual plans save up to 44% compared with monthly plans, with the discounted price guaranteed until you cancel.",
      "Same page: a one-time 10% early-subscribe discount for newly registered users who subscribe to a plan within 1 hour of registration.",
    ],
    faqs: [
      ["Does Mangools have a discount?", "Yes. Mangools' discounts page lists up to 44% off on annual plans compared with monthly, plus a one-time 10% discount for new users who subscribe within 1 hour of registering."],
      ["Is there a Mangools coupon code?", "No public coupon code is published. The 10% new-user discount applies through the one-hour offer after registration, and SEO course organisers can request a coupon for their students."],
      ["Does Mangools offer a student discount?", "Partly. There is no general student discount, but Mangools offers a discount coupon code to people running SEO training courses for their students; the amount is not stated."],
    ],
  },
  {
    slug: "brevo", name: "Brevo", url: "https://www.brevo.com/pricing/",
    searchTitle: "Brevo Discount: 10% Off Yearly Plans & a Free Plan",
    meta: "Brevo pricing checked on the official page: yearly billing takes 10% off, Starter is $9 a month or $97 a year, and the Free plan sends 300 emails a day.",
    intro: "Brevo's pricing page takes 10% off when you choose yearly billing: Starter is listed at $9 a month or $97 a year, and Standard at $18 a month or $194 a year. Every account also starts on a Free plan that can send up to 300 emails per day once approved.",
    summary: "Start on the Free plan to get your account approved for sending, then pick a monthly or yearly commitment once you know which plan and email volume you need.",
    best: "The best published Brevo saving is yearly billing, which the pricing page marks as 10% off: Starter is $9 a month or $97 a year, Standard $18 a month or $194 a year, and Professional $499 a month or $5389 a year, all in USD. For low or irregular volumes, the Free plan or pay-as-you-go credits that never expire may cost less than any subscription.",
    related: ["mailchimp", "mailerlite", "convertkit", "activecampaign"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Freemium", description: "Brevo is an email, SMS and WhatsApp marketing platform with transactional email, marketing automation and a built-in sales CRM.", features: ["Email and SMS campaigns", "Transactional email via API and SMTP", "Marketing automation workflows", "Sales CRM and pipelines", "Pay-as-you-go email credits"], longDescription: "Brevo brings marketing campaigns, transactional messaging and customer data into one platform, with channels including email, SMS, WhatsApp and web and mobile push. Plans are priced by monthly email volume, with Starter, Standard and Professional tiers above a Free plan, and pay-as-you-go credits for senders who mail infrequently. Higher plans add automation, A/B testing, multi-user access and contact scoring. Brevo's pricing page lists 10% off when you pay yearly." },
    sources: [
      { label: "Brevo pricing", url: "https://www.brevo.com/pricing/" },
      { label: "Brevo Startups & VCs program", url: "https://www.brevo.com/partners/startups/" },
    ],
    savings: [
      { type: "Annual billing", saving: "10% off with yearly billing (Starter $97 a year or $9 a month)", terms: "Brevo's pricing page offers a Monthly or Yearly toggle labelled -10%. It lists Starter at $9 per month or $97 per year and Standard at $18 per month or $194 per year, in USD, with Starter starting from 5,000 emails per month. You choose the commitment period, monthly or yearly, when you sign up.", sourceUrl: "https://www.brevo.com/pricing/" },
    ],
    options: [
      ["Yearly Starter or Standard", "Senders with steady monthly volume", "That the plan's email volume covers your list for a full year"],
      ["Free plan", "New accounts and small lists", "The limit of 300 emails per day after account approval"],
      ["Pay-as-you-go credits", "Occasional senders", "Credits do not expire, but phone support is not included"],
    ],
    sections: [
      ["How the 10% shows up", "Brevo doesn't hand out a coupon for its yearly saving; it prints the yearly price next to the monthly one on each plan card. Starter is $9 a month or $97 a year, and Standard is $18 a month or $194 a year, with the toggle labelled -10%. You pick the commitment period when you sign up, and the plan price rises with the monthly email volume you select, so set the volume first and then compare the two billing periods."],
      ["Use the Free plan first", "Every new Brevo account starts on the Free plan, and the FAQ says no card is needed, just an email address and organisation name. Once Brevo approves the account for sending, you can send up to 300 emails per day. That makes the Free plan a sensible place to test deliverability, templates and your sign-up forms before committing to a year of Starter or Standard, and it costs nothing if the approval takes a little while."],
      ["When pay-as-you-go beats a subscription", "Brevo also sells email credits without any subscription. Its FAQ describes them as suited to organisations that send rarely or have small lists: credits do not expire, one email uses one credit, and you keep the platform features apart from phone support. If you send a newsletter only a few times a year, compare the cost of a credit pack with the yearly plan before choosing the subscription, because the yearly discount only helps if you use the plan every month."],
      ["Startups and nonprofits", "Brevo's Startups & VCs program is aimed at accelerators and investors, who join as partners and then offer exclusive Brevo discounts to the startups they back. The size of those discounts is not published, so a founder would normally get the offer through their accelerator or VC rather than by applying alone. No Brevo nonprofit pricing page was found in this review, so treat any claimed charity discount with caution unless Brevo confirms it."],
      ["Cancelling and monthly periods", "Brevo's FAQ says you can cancel a plan at any time from your account, and your data is kept unless you ask for it to be deleted. Monthly subscriptions run in 30-day periods charged at the start of each period, while email and SMS credits are charged when bought. If you are unsure about volume, a month or two on monthly billing costs slightly more but keeps you flexible before you lock in the yearly price."],
    ],
    redeem: [
      "Create a free Brevo account; only an email address and organisation name are needed.",
      "Wait for sending approval and test your list on the Free plan's 300 emails per day.",
      "On the pricing page, set your monthly email volume, switch to Yearly and choose Starter, Standard or Professional.",
      "Check the yearly total at checkout, and before the term ends decide whether to renew or cancel from your account.",
    ],
    eligibility: [
      ["Yearly discount", "Any customer choosing a yearly commitment on a paid plan."],
      ["Free plan", "All new accounts; sending requires Brevo's account approval."],
      ["Startup discounts", "Through accelerators and VCs in Brevo's Startups & VCs partner program; amounts not published."],
    ],
    troubleshooting: [
      ["You cannot send emails on the Free plan yet", "Brevo has to approve the account for sending first; contact support if approval is still pending."],
      ["The yearly price is higher than the page headline", "Brevo's headline prices start from 5,000 emails per month on Starter; a higher email volume raises the price."],
    ],
    notes: [
      "Brevo pricing page (reviewed 2026-12-22): Monthly or Yearly toggle marked -10%; Starter $9 per month or $97 per year, Standard $18 per month or $194 per year (USD).",
    ],
    faqs: [
      ["Does Brevo have an annual discount?", "Yes. Brevo's pricing page shows 10% off for yearly billing, for example Starter at $97 a year instead of $9 a month."],
      ["Is there a Brevo promo code?", "No public promo code is published on Brevo's pricing page. The published savings are yearly billing and the Free plan."],
      ["Does Brevo have a startup discount?", "Partly. Brevo's Startups & VCs program lets accelerators and investors offer exclusive discounts to their portfolio startups; the discount size is not published."],
    ],
  },
  {
    slug: "milanote", name: "Milanote", url: "https://milanote.com/plans",
    searchTitle: "Milanote Discount: Yearly Pricing & a Team Plan Marked Save 50%",
    meta: "Milanote pricing checked on the official page: $9.99 a month billed annually instead of $12.50 monthly, and a Save 50% team plan for up to 10 people.",
    intro: "Milanote's plans page lists the per-person plan at $9.99 a month billed annually or $12.50 billed monthly, and a team plan for up to 10 people at $49 a month billed annually, marked Save 50%.",
    summary: "Use the free plan until you reach its 100-item limit, then count how many people need full access: one or two people should take the annual per-person plan, while a group nearer 10 should price the team plan.",
    best: "For teams, the best published Milanote saving is the team plan, marked Save 50% on the plans page: $49 a month billed annually for up to 10 people. Individuals save by paying annually, at $9.99 a month instead of $12.50 billed monthly. The free plan has no time limit but stops at 100 notes, images or links and 10 file uploads.",
    related: ["miro", "notion", "canva", "figma"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Freemium", description: "Milanote is a visual workspace for organising creative projects on boards of notes, images, links and files.", features: ["Drag-and-drop boards", "Notes, images, links and file uploads", "Unlimited shared boards", "Templates for briefs and moodboards", "Web clipper, mobile and desktop apps"], longDescription: "Milanote lets designers, writers and creative teams lay out ideas on visual boards that mix notes, images, links, to-do lists and files. Boards can be shared with collaborators, and templates cover moodboards, creative briefs and storyboards, with apps for mobile, iPad, desktop and a web clipper. A free plan with no time limit covers up to 100 items, and paid plans remove the limits. Milanote's plans page lists lower prices for annual billing and a team plan for up to 10 people marked Save 50%." },
    sources: [
      { label: "Milanote plans and pricing", url: "https://milanote.com/plans" },
    ],
    savings: [
      { type: "Team discount", saving: "Team plan for up to 10 people marked Save 50% ($49 a month billed annually)", terms: "Milanote's plans page lists the team plan at $49 per month billed annually for up to 10 people, with unlimited notes, images, links, file uploads and shared boards, and labels it Save 50%. The page does not state what the 50% is measured against. Larger teams are directed to contact sales.", sourceUrl: "https://milanote.com/plans" },
      { type: "Annual billing", saving: "$9.99 a month billed annually instead of $12.50 monthly", terms: "The per-person plan is $9.99 per month billed annually or $12.50 billed monthly, with unlimited notes, images or links, unlimited file uploads and unlimited shared boards.", sourceUrl: "https://milanote.com/plans" },
    ],
    options: [
      ["Free plan", "Trying Milanote or light personal use", "The 100-item and 10-upload limits"],
      ["Per-person plan, annual", "Solo creatives using it every week", "That you will keep using it for 12 months"],
      ["Team plan", "Groups of several people, up to 10", "Headcount; above 10, Milanote asks you to contact sales"],
    ],
    sections: [
      ["How far the free plan goes", "Milanote's free plan has no time limit, which is unusual for a creative tool, but it caps you at 100 notes, images or links and 10 file uploads. Shared boards are unlimited even on free. Moodboards fill up quickly because every image counts as an item, so most regular users reach the cap within a few projects. Treat the free plan as a long trial rather than a permanent home for active client work."],
      ["Annual versus monthly for one person", "The per-person plan is $9.99 a month when billed annually and $12.50 when billed monthly. Both remove the item and upload limits entirely. If you are using Milanote for a single project with a fixed end date, monthly billing lets you stop when it wraps up. For ongoing creative work, a portfolio or a long writing project, annual billing is the cheaper route and avoids paying the higher monthly rate for months you would have used anyway."],
      ["Reading the Save 50% badge", "The team plan is listed at $49 a month billed annually for up to 10 people, with a Save 50% badge. Milanote does not state the comparison behind the badge, so check it against your own headcount. Because the team plan is a flat fee rather than a per-seat price, its value grows as you add people towards the 10-person limit. A pair of collaborators may still be better off on two per-person plans than on one team plan."],
      ["Education and nonprofit buyers", "No Milanote education or nonprofit pricing page was found in this review; the education address returned a not-found page. If you work in a school, university or charity, ask Milanote support directly before buying, rather than relying on third-party claims of a discount. Students on a tight budget can get a long way on the free plan by archiving finished boards and keeping images for active projects only."],
      ["Before the annual plan renews", "Annual plans commit you for the full year, so put the renewal date in your calendar. A month before it, look at how many people are actually editing boards. A team that has shrunk to one or two people may save by moving to per-person plans, while a growing group close to 10 people should check Milanote's contact sales option before adding more collaborators to a plan that cannot hold them."],
    ],
    redeem: [
      "Sign up for the free plan and build a board or two to see how quickly you approach 100 items.",
      "Count the people who need full editing access.",
      "Choose the per-person plan or the team plan on the plans page, and select annual billing for the lower rate.",
      "Note the renewal date of an annual plan and decide before it whether to renew, change plan or return to the free plan.",
    ],
    eligibility: [
      ["Free plan", "Anyone; capped at 100 notes, images or links and 10 file uploads."],
      ["Team plan", "Up to 10 people; larger teams contact sales."],
      ["Annual price", "Requires paying for the year rather than month by month."],
    ],
    troubleshooting: [
      ["You have more than 10 people", "The team plan covers up to 10; use Milanote's contact sales option for a larger team."],
      ["Your free boards stopped accepting images", "You have reached the 100-item or 10-upload cap; upgrade or remove items you no longer need."],
    ],
    notes: [
      "Milanote plans page (reviewed 2026-12-22): per-person plan $9.99 per month billed annually or $12.50 billed monthly.",
      "Same page: team plan $49 per month billed annually for up to 10 people, labelled Save 50%.",
    ],
    faqs: [
      ["Does Milanote have a discount?", "Yes. Milanote's plans page lists $9.99 a month billed annually instead of $12.50 monthly, and a team plan for up to 10 people at $49 a month billed annually marked Save 50%."],
      ["Is Milanote free?", "Partly. The free plan has no time limit but is limited to 100 notes, images or links and 10 file uploads."],
      ["Is there a Milanote coupon code?", "No public coupon code is published on Milanote's plans page; the published savings are annual billing and the team plan."],
    ],
  },
  {
    slug: "copy-ai", name: "Copy.ai", url: "https://www.copy.ai/prices",
    searchTitle: "Copy.ai Discount: 20% Off with Annual Billing",
    meta: "Copy.ai pricing checked on the official page: annual billing is marked 20% Saving on the 5-seat Chat plan, which is $29 a month on monthly billing.",
    intro: "Copy.ai's pricing page marks annual billing as a 20% saving. The Chat plan, with 5 seats and unlimited words in chat, is $29 a month on monthly billing, and the annual toggle shows the lower yearly rate.",
    summary: "Try Copy.ai through the free sign-up first, then choose annual billing only on the plan your team will use all year, since the larger workflow plans are billed annually at four- and five-figure totals.",
    best: "The best published Copy.ai saving is annual billing on the Chat plan, marked 20% Saving: during this review the annual toggle showed $24 a month billed $288 a year, against $29 billed monthly, for 5 seats. The larger Growth plan is $1,000 a month billed $12,000 a year. No student, nonprofit or startup program is published on the pricing page.",
    related: ["chatgpt", "claude-ai", "grammarly", "surfer-seo"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Copy.ai is a go-to-market AI platform that combines multi-model chat with workflow automation for sales and marketing teams.", features: ["Chat with OpenAI, Anthropic and Gemini models", "Unlimited chat projects", "Workflow automation with credits", "API access and bulk runs on Enterprise", "Team seats on every plan"], longDescription: "Copy.ai positions itself as a GTM AI platform for sales, marketing and operations teams. Its Chat plan gives small teams unlimited words in chat with models from OpenAI, Anthropic and Gemini, while Growth and higher plans add monthly workflow credits for automated processes such as research and content generation. Enterprise adds API access, integrations and a designated account team. The pricing page marks annual billing as a 20% saving." },
    sources: [
      { label: "Copy.ai pricing", url: "https://www.copy.ai/prices" },
    ],
    savings: [
      { type: "Annual billing", saving: "20% saving with annual billing on the Chat plan", terms: "Copy.ai's pricing page shows a Monthly/Annually toggle with a 20% Saving label on the Chat plan, which includes 5 seats, unlimited words in chat and unlimited chat projects. Chat is $29 per month billed monthly; the annual price appears when you switch the toggle. Growth is listed at $1,000 per month billed $12,000 per year, with 75 seats and 20K workflow credits a month.", sourceUrl: "https://www.copy.ai/prices" },
    ],
    options: [
      ["Chat, annual", "Small teams of up to 5 using AI chat daily", "That 5 seats and chat-only features fit for a year"],
      ["Chat, monthly", "Teams trying Copy.ai for one project", "The $29 monthly rate and easy cancellation"],
      ["Growth and above", "Organisations automating workflows", "Workflow credit needs; prices are quoted per month and billed yearly"],
    ],
    sections: [
      ["What the Chat plan covers", "The entry paid plan is called Chat. Copy.ai lists 5 seats, unlimited words in chat, unlimited chat projects and access to OpenAI, Anthropic and Gemini models. It does not include the workflow credits the higher plans are built around, so it suits teams that mainly want a shared AI writing and research assistant rather than automated pipelines. If nobody on the team will build workflows, there is little reason to look beyond Chat."],
      ["Annual billing is the only published discount", "The 20% Saving label sits on the Chat plan's Monthly/Annually toggle. In the browser during this review, annual billing showed $24 a month billed as $288 for the year, against $29 on monthly billing; those annual figures load when you flip the toggle, so confirm them on the page. Copy.ai publishes no student, nonprofit or startup program and no public coupon code, which leaves annual billing as the one self-serve saving."],
      ["The workflow plans are a different purchase", "Growth, Expansion and Scale are priced from $1,000 to $3,000 a month and billed annually, with seats and workflow credits rising at each step. Expansion and Scale go through a contact form rather than checkout. Workflow credits are consumed per run depending on the steps and content each run generates, so ask Copy.ai to scope your use cases and estimate credits before signing an annual contract at that level."],
      ["Upgrades, downgrades and proration", "The pricing FAQ says upgrades are charged a prorated amount for the rest of the month, and downgrades are credited on the next month's bill. If you start on monthly Chat to test it and later move to annual billing, check in your billing settings how the remaining days are credited before you switch. That avoids paying twice for overlapping time during the changeover."],
      ["Choosing between Chat and a general chatbot", "Because Chat is essentially a multi-model AI workspace with shared projects, compare it with what your team already pays for. If most people already have a general-purpose AI subscription, the value of Chat lies in shared projects and team seats. If you need repeatable processes such as enrichment or bulk content, the workflow credits on Growth are what justify Copy.ai's higher price."],
    ],
    redeem: [
      "Start with Copy.ai's free sign-up to test chat and its models.",
      "Decide whether you only need chat (Chat plan) or workflow credits (Growth and above).",
      "On the pricing page, switch the toggle to Annually and check the yearly total before paying.",
      "Before the annual term renews, review seat use and decide whether to keep annual billing, move to monthly or cancel.",
    ],
    eligibility: [
      ["Annual saving", "Any customer choosing annual billing on the Chat plan."],
      ["Seats", "Chat includes 5 seats; Growth includes 75."],
      ["Programs", "No student, nonprofit or startup discount is published on the pricing page."],
    ],
    troubleshooting: [
      ["You need more than 5 seats on Chat", "The next listed tier is Growth with 75 seats; talk to Copy.ai's accounts team if that is too large."],
      ["Workflow runs are using credits faster than expected", "Copy.ai says credit use depends on workflow complexity; check 'Credits used' in the run's side panel."],
    ],
    notes: [
      "Copy.ai pricing page (reviewed 2026-12-22): Monthly/Annually toggle labelled 20% Saving; Chat plan $29/mo billed monthly with 5 seats.",
      "Same page: Growth $1,000/mo billed $12,000/yr with 75 seats and 20K workflow credits per month.",
    ],
    faqs: [
      ["Does Copy.ai have a discount?", "Yes. Copy.ai's pricing page marks annual billing as a 20% saving on the Chat plan, which is $29 a month on monthly billing."],
      ["Is there a Copy.ai promo code?", "No public promo code is published on Copy.ai's pricing page; annual billing is the published saving."],
      ["Does Copy.ai offer a student discount?", "No. The pricing page reviewed lists no student, education or nonprofit discount."],
    ],
  },
  {
    slug: "spline", name: "Spline", url: "https://spline.design/pricing",
    searchTitle: "Spline Discount: Up to 20% Off Yearly + Education Discount",
    meta: "Spline pricing checked on the official page: up to 20% off yearly (2 months free), Hobby at $12 vs $15 per seat a month, plus an education discount.",
    intro: "Spline's pricing page takes up to 20% off for yearly billing, described as 2 months free: Hobby is $12 per seat a month billed annually instead of $15. Students and educators can also apply for an education discount on paid plans.",
    summary: "Students and teachers should sign up with a school email and apply for the education discount before upgrading; everyone else should compare yearly and monthly on the plan whose credits match their AI and rendering use.",
    best: "For students and educators, the best Spline saving is the education discount on paid plans, applied for after signing up with a school email; Spline's education page does not state the percentage. Everyone can save up to 20% with yearly billing: Hobby $12 instead of $15, Pro $25 instead of $30 and Max $60 instead of $70 per seat a month, which the pricing page describes as 2 months free.",
    related: ["figma", "framer", "webflow", "sketch"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Freemium", description: "Spline is a browser-based 3D and 2D design tool for building interactive scenes and exporting them to the web, iOS and Android.", features: ["Real-time collaborative 3D editor", "AI agent and 3D, texture and image generation", "Web, iOS and Android exports", "Interactions, APIs and webhooks", "Material and audio library"], longDescription: "Spline lets designers create interactive 3D and 2D scenes in the browser and publish them to the web, iOS and Android without traditional 3D software. Paid plans add monthly credits for AI generation and cloud rendering, watermark-free exports and higher limits, while the free plan covers a limited number of personal files. Teams collaborate in real time in the same file. Yearly billing saves up to 20%, and students and educators can apply for an education discount on paid plans." },
    sources: [
      { label: "Spline pricing", url: "https://spline.design/pricing" },
      { label: "Spline for Education", url: "https://spline.design/education" },
    ],
    savings: [
      { type: "Annual billing", saving: "Up to 20% off yearly (2 months free): Hobby $12 instead of $15 per seat a month", terms: "Spline's pricing page shows a Yearly toggle marked up to 20% off. Billed annually, Hobby is $12 per seat a month instead of $15 (save $36 per seat a year), Pro is $25 instead of $30 (save $60) and Max is $60 instead of $70 (save $120), each described as 2 months free.", sourceUrl: "https://spline.design/pricing" },
      { type: "Education offer", saving: "Education discount on paid plans for students and educators", terms: "Spline's education page says students and educators get a discount on paid plans. You create a free account with a school or university email, apply by saying whether you are a student or educator and describing your course, then upgrade with the discount. If the school email can't be verified, a student or educator ID is needed. The page does not state the discount percentage.", sourceUrl: "https://spline.design/education" },
    ],
    options: [
      ["Education discount", "Students and educators at eligible schools or courses", "A school email, or a student or educator ID"],
      ["Yearly billing", "Regular users on Hobby, Pro or Max", "Up to 20% off; the percentage is smaller on Pro and Max"],
      ["Free plan", "Trying the editor", "Limited personal files and watermarked web exports"],
    ],
    sections: [
      ["The yearly saving differs by plan", "Spline advertises up to 20% off yearly, and the per-plan figures explain the 'up to'. Hobby drops from $15 to $12 per seat a month, saving $36 a seat a year, while Pro drops from $30 to $25 and Max from $70 to $60. Each card calls the yearly price 2 months free. The largest percentage saving is on Hobby, but the largest cash saving is on Max, at $120 per seat a year."],
      ["How the education discount works", "Spline's education page sets out three steps: create a free account with your school or university email, apply by saying whether you are a student or an educator and describing your course, then upgrade using the discount. If Spline can't verify the email, you'll need a student or educator ID instead. The size of the discount is not on the page, so look at the price shown at upgrade before you pay rather than assuming a figure."],
      ["Credits are part of the price", "Every paid seat includes monthly credits that power Spline's AI agent, 3D, texture and image generation and cloud rendering: 2,000 on Hobby, 3,000 on Pro and 10,000 on Max. More can be added per seat as a paid add-on. Credits renew each billing cycle and do not roll over or accumulate, so a cheaper plan that runs out mid-month can end up costing more than moving to the next tier with a larger allowance."],
      ["Cancelling and switching billing", "You cancel from account settings with Cancel Plan and keep the plan's benefits until the end of the active billing period. Spline does not give prorated refunds if you cancel after a new cycle has started. You can switch from monthly to yearly in settings, and the yearly price is charged when the current period ends, which makes a month of monthly billing a low-risk way to test a plan before committing to the cheaper yearly rate."],
      ["Which plan suits classroom work", "Hobby removes the Spline logo from web exports and unlocks the material and sound libraries, which covers most student projects. Pro adds unlimited folders and projects, video export, iOS AR and 3D printing exports and more credits, which matters for portfolio pieces and app prototypes. Educators setting up a class should check that every student applies individually with their own school email, since verification is per account."],
    ],
    redeem: [
      "Create a free Spline account; students and educators should use a school or university email.",
      "Students and educators: submit the education discount application on Spline's education page and wait for verification.",
      "Choose Hobby, Pro or Max and select yearly billing for up to 20% off.",
      "Before renewal, review credit use and cancel from account settings if needed; Spline does not prorate refunds after a new cycle starts.",
    ],
    eligibility: [
      ["Education", "Students and educators at an eligible school or course, with a school email or a student or educator ID."],
      ["Yearly saving", "Any paid seat billed annually."],
      ["Credits", "Included per seat each cycle; they don't roll over."],
    ],
    troubleshooting: [
      ["Your school email isn't verified", "Spline's education page says you'll need to provide a student or educator ID instead."],
      ["You ran out of credits mid-cycle", "Add more credits per seat as an add-on or move to a plan with a larger included allowance."],
    ],
    notes: [
      "Spline pricing page (reviewed 2026-12-22): Yearly toggle marked up to 20% off; Hobby $12 instead of $15 per seat a month, save $36 per seat per year, 2 months free.",
      "Spline for Education page: students and educators get a discount on paid plans after applying with a school email; no percentage is stated.",
    ],
    faqs: [
      ["Does Spline have a student discount?", "Yes. Spline's education page says students and educators get a discount on paid plans after applying with a school email; the percentage is not published."],
      ["Is Spline cheaper billed yearly?", "Yes. Spline's pricing page shows up to 20% off yearly: Hobby is $12 per seat a month billed annually instead of $15, which Spline calls 2 months free."],
      ["Is there a Spline promo code?", "No public promo code is published. The education discount is applied after your application is approved, and yearly billing is chosen at checkout."],
    ],
  },
  {
    slug: "craft-docs", name: "Craft", url: "https://www.craft.do/education",
    searchTitle: "Craft Student Discount: Free Education Plan + 50% Nonprofit",
    meta: "Craft education offer checked on the official page: a free Education plan for students and staff, renewed every 12 months, and up to 50% off for charities.",
    intro: "Craft's Education plan is free for currently enrolled students, faculty and staff of academic institutions who sign up with a school email. It includes Plus features with lower limits, and verification lasts 12 months. Charities, schools and educators can also ask for up to 50% off Plus and Team plans.",
    summary: "Sign up with your school email, or change your existing account's email to it, and click the activation email; if you already pay for Plus, cancel that subscription after the Education plan activates.",
    best: "The best Craft saving is the free Education plan for students, faculty and staff with a school-issued email: unlimited documents, up to 5 spaces, 50 GB per space and a one-time 15-credit AI quota, valid for 12 months at a time with unlimited renewals while you remain eligible. Charities, schools and educators who need Plus or Team can request a discount of up to 50%, according to Craft's pricing page.",
    related: ["notion", "clickup", "trello", "miro"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Craft is a native document and note-taking app for iPhone, iPad, Mac, Windows and the web, with spaces, tasks, daily notes and publishing.", features: ["Native apps with offline editing", "Nested documents and spaces", "Tasks, calendar and daily notes", "Publish documents as websites", "Built-in Craft Assistant"], longDescription: "Craft is a writing and notes app built as native software for Apple devices and Windows, with a web app and full offline editing. Documents nest inside spaces, and tasks, daily notes and calendars sit alongside writing. Documents can be shared by link or published as websites, and the Craft Assistant helps summarise and draft. Craft offers a free Education plan for students and staff, and up to 50% off Plus and Team for charities, schools and educators." },
    sources: [
      { label: "Craft for Education", url: "https://www.craft.do/education" },
      { label: "Craft Education Plan help article", url: "https://support.craft.do/en/account-and-subscription/subscription-plans/education-plan" },
      { label: "Craft pricing", url: "https://www.craft.do/pricing" },
    ],
    savings: [
      { type: "Education offer", saving: "Free Education plan (Plus features) for students and staff, verified every 12 months", terms: "Craft's help centre says the Education plan is free for currently enrolled students, faculty members and staff of academic institutions who can provide a school-issued email. It includes Plus features with lower limits: unlimited documents, up to 5 spaces, 50 GB storage per space, 2 GB per file upload and a one-time AI quota of 15 credits. It covers your individual account only. Verification is valid for 12 months, after which you re-verify.", sourceUrl: "https://support.craft.do/en/account-and-subscription/subscription-plans/education-plan" },
      { type: "Nonprofit discount", saving: "Up to 50% off Plus and Team for charities, schools and educators", terms: "Craft's pricing page says charities, schools and educators get a discount on Plus and Team plans of up to 50%, with verification required. You request it through the page's Get in touch link; the exact discount is not fixed on the page.", sourceUrl: "https://www.craft.do/pricing" },
    ],
    options: [
      ["Education plan", "Students, faculty and staff with a school email", "One-time 15 AI credits and a 5-space limit"],
      ["Nonprofit and education discount", "Charities, schools and educators needing Plus or Team", "Verification; up to 50% off, arranged by contact"],
      ["Starter (free)", "Anyone without a school email", "Document and storage limits"],
    ],
    sections: [
      ["What the free Education plan includes", "Craft's help article compares Education with Plus line by line. Education has unlimited documents, up to 5 spaces against 10, 50 GB per space (250 GB across 5) against 1 TB, and 2 GB file uploads against 5 GB, with the same version history. The biggest difference is AI: Education gets a one-time quota of 15 credits that never refreshes, while Plus gets 50 a month. On-device models stay free and unlimited."],
      ["Activation and the 12-month cycle", "Craft checks whether your registered email belongs to an academic institution and sends an activation email; the plan starts when you click its button. Activation links expire after a week, and the help article suggests resending from docs.craft.do/edu if one doesn't arrive. Verification lasts 12 months, Craft emails a reminder when it is due, and you can renew indefinitely while you are still enrolled or employed by the institution."],
      ["Switching from a paid plan", "If you already pay for Craft, you can move over: change your account email to your school address, activate Education, then cancel the paid subscription yourself. Craft is explicit that activation doesn't stop billing, and App Store subscriptions must be cancelled through Apple. The reverse is harder, because upgrading from Education to a paid tier isn't currently supported; a paid plan later means a new team or a different account."],
      ["Group work and organisations", "The Education plan covers one person and cannot invite team members, though document-level sharing still works with anyone. Student organisations and classroom teams are invited to contact support about a discount on team plans. Separately, Craft's pricing page offers charities, schools and educators up to 50% off Plus and Team after verification, which is the route for a department or nonprofit that needs shared spaces."],
      ["Protect your notes before you graduate", "Your documents are tied to your account email. Craft advises changing the account to a personal address before your school email is deactivated, so you don't lose access when you leave. Do this before the 12-month verification lapses, then decide between the free Starter plan and a paid plan. Exporting important notes to PDF or Markdown beforehand is a sensible backup."],
    ],
    redeem: [
      "Sign up for Craft with your school-issued email, or change your existing account's email to it.",
      "Open the activation email and click its button; resend it from docs.craft.do/edu if needed.",
      "If you were on a paid plan, cancel it in Craft or through your Apple account after Education activates; charities and schools needing Plus or Team should use Get in touch on the pricing page instead.",
      "Re-verify when Craft's 12-month reminder arrives, and move your account to a personal email before your school address is deactivated.",
    ],
    eligibility: [
      ["Education plan", "Currently enrolled students, faculty members and staff with a school-issued email."],
      ["Scope", "Individual account only; each person verifies separately."],
      ["Renewal", "Verification valid for 12 months; re-verify to continue."],
      ["Nonprofit discount", "Charities, schools and educators on Plus or Team, verification required."],
    ],
    troubleshooting: [
      ["The activation email didn't arrive", "Check spam, then sign in at docs.craft.do/edu and select Resend Activation Email; activation links expire after a week."],
      ["Your school doesn't issue email addresses", "Contact Craft support, which says it will explore other options with you."],
    ],
    notes: [
      "Craft Education Plan help article (reviewed 2026-12-22): free for students, faculty and staff with a school email; verification valid for 12 months; one-time quota of 15 AI credits.",
      "Craft pricing page: charities, schools and educators get a discount on Plus and Team plans, up to 50% off, verification required.",
    ],
    faqs: [
      ["Does Craft have a student discount?", "Yes. Craft's Education plan is free for students, faculty and staff with a school email, with Plus features at lower limits, verified every 12 months."],
      ["Does Craft offer a nonprofit discount?", "Yes. Craft's pricing page says charities, schools and educators can get up to 50% off Plus and Team plans after verification."],
      ["Is there a Craft promo code?", "No public promo code is published. The Education plan activates through school-email verification, and nonprofit discounts are arranged through Craft's contact link."],
    ],
  },
  {
    slug: "zeplin", name: "Zeplin", url: "https://zeplin.io/pricing/",
    searchTitle: "Zeplin Discount: Up to 2 Months Free on Annual Plans",
    meta: "Zeplin pricing checked on the official page: annual billing saves up to 2 months, with 1 month off Basic and Advanced at $12 per seat a month annually.",
    intro: "Zeplin's pricing page says annual billing saves up to 2 months. Basic, priced per project, gets 1 month free when paid annually, and Advanced, priced per seat, is shown as 2 months off at $12 per seat a month.",
    summary: "Count projects before seats: if a few projects are shared by many designers and developers, per-project Basic usually costs less, while a design team with many projects should price Advanced annually.",
    best: "The best published Zeplin saving is annual billing on Advanced, which the pricing page shows as 2 months off: $12 per seat a month, paid annually, with 50 projects and free reviewers. Basic, billed per project with unlimited members, gets 1 month free on annual plans. The Free plan covers 1 project with unlimited users.",
    related: ["figma", "sketch", "framer", "miro"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Freemium", description: "Zeplin is a design handoff tool that turns designs into specs, assets and code snippets for developers.", features: ["Design specs for developers", "Asset export and code snippets", "Styleguides and components", "Flow Boards", "AI design review (beta)"], longDescription: "Zeplin sits between design tools and development, publishing screens with measurements, assets, styleguides and component references that developers can inspect. Basic is priced per project with unlimited users, while Advanced is priced per designer and developer seat with a team workspace and role-based permissions. AI features for design review and organisation are in beta. Zeplin's pricing page says annual billing saves up to 2 months." },
    sources: [
      { label: "Zeplin pricing", url: "https://zeplin.io/pricing/" },
    ],
    savings: [
      { type: "Annual billing", saving: "Up to 2 months free with annual billing (Advanced $12 per seat a month)", terms: "Zeplin's pricing page lists an Annual option that saves up to 2 months. Basic, priced per project (1, 3, 6, 9 or 12 projects) with unlimited members, gets 1 month free on annual plans. Advanced, priced per designer and developer seat with 50 projects and free reviewers, is $12 per seat per month paid annually, shown as 2 months off.", sourceUrl: "https://zeplin.io/pricing/" },
    ],
    options: [
      ["Basic, annual", "Small teams with a handful of projects and many collaborators", "Project count, from 1 to 12"],
      ["Advanced, annual", "Design teams needing a shared workspace and permissions", "Seat count for designers and developers"],
      ["Free plan", "A single project", "Screen and AI beta limits"],
    ],
    sections: [
      ["Per project or per seat", "Zeplin is one of the few handoff tools that sells by project. On Basic you pay a flat fee for 1, 3, 6, 9 or 12 projects and invite unlimited designers and developers at no extra cost. Advanced switches to per-seat billing for designers and developers, adds a team workspace, Flow Boards and role-based permissions, and makes reviewers free. Which is cheaper depends on how many people touch how many projects."],
      ["What annual billing actually saves", "The annual discount is not the same on both paid plans. Basic gets 1 month free when paid annually, while Advanced is shown as 2 months off at $12 per seat a month. The headline 'save up to 2 months' therefore applies in full only to Advanced. Monthly prices appear when you switch the toggle in the browser, so compare the two figures on the page for your own project or seat count before you choose."],
      ["How far the Free plan goes", "Zeplin's Free plan includes 1 project with unlimited users and around 100 screens, plus limited AI beta usage. For a freelancer handing off a single product, or a team trying Zeplin on one workstream, that can be enough. Agencies juggling several clients will hit the single-project limit almost immediately, and only Owners can publish and delete designs on Free and Basic, which shapes how a team divides the work."],
      ["Planning for growth during the year", "Advanced includes 50 projects; Basic tops out at 12, after which Zeplin asks you to contact them for more. If your project count is likely to grow during the year, compare the cost of moving from Basic to Advanced mid-term against starting on Advanced. An annual plan bought for the wrong model can leave you paying for a year of the less suitable structure."],
      ["No program discounts published", "Zeplin's pricing page does not list a student, education, nonprofit or startup program, and there is no public coupon code. The education address returned a not-found page during this review. Students and small teams who need more than one project should weigh Basic's per-project pricing, which avoids per-seat charges for collaborators, as the closest thing to a budget option."],
    ],
    redeem: [
      "List how many active projects you run and how many designers and developers need access.",
      "Pick Basic (per project) or Advanced (per seat) on Zeplin's pricing page.",
      "Select Annual billing to get 1 month free on Basic or 2 months off on Advanced.",
      "Before renewal, re-count projects and seats and adjust or cancel the plan in billing settings.",
    ],
    eligibility: [
      ["Annual saving", "Any Basic or Advanced plan paid annually."],
      ["Basic", "1 to 12 projects, unlimited members."],
      ["Advanced", "Per designer and developer seat; reviewers are free."],
    ],
    troubleshooting: [
      ["You need more than 12 projects on Basic", "Zeplin's page says to contact them, or move to Advanced with 50 projects."],
      ["Reviewers seem to be counted as paid seats", "On Advanced, reviewers are listed as free; check role assignments in the user dashboard."],
    ],
    notes: [
      "Zeplin pricing page (reviewed 2026-12-22): Annual option saves up to 2 months; Basic annual plans get 1 month free.",
      "Same page: Advanced is $12 per seat per month, paid annually, shown as 2 months off.",
    ],
    faqs: [
      ["Does Zeplin have an annual discount?", "Yes. Zeplin's pricing page says annual billing saves up to 2 months: 1 month free on Basic and 2 months off on Advanced at $12 per seat a month."],
      ["Is Zeplin free?", "Partly. Zeplin's Free plan covers 1 project with unlimited users; more projects need Basic or Advanced."],
      ["Is there a Zeplin coupon code?", "No public coupon code is published on Zeplin's pricing page; the published saving is annual billing."],
    ],
  },
  {
    slug: "runwayml", name: "Runway", url: "https://runway.com/educators",
    searchTitle: "Runway Student Discount: 25% Off Any Paid Plan",
    meta: "Runway's education discount checked on the official page: students and educators get 25% off any paid plan via SheerID, and yearly billing takes 20% off.",
    intro: "Runway gives verified students and educators 25% off any paid plan, with verification handled through SheerID. Separately, yearly billing takes 20% off, bringing Standard to $12 a month instead of $15.",
    summary: "Verify through SheerID on Runway's education page before you subscribe, then decide between monthly and yearly based on how many credits you will actually use.",
    best: "The best Runway saving for students and educators is the 25% discount on any paid plan, verified through SheerID. Educators buying for a class of 3 or more can request up to 25% off classroom licenses. Everyone else can take 20% off with yearly billing: Standard $12 instead of $15 a month (save $36 a year), Pro $28 instead of $35 (save $84) and Max $76 instead of $95 (save $228). The education page does not say whether the student discount combines with yearly pricing.",
    related: ["synthesia", "heygen", "descript", "elevenlabs"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Runway is an AI media platform for generating and editing video, images and audio with its own Gen models and models from other labs.", features: ["Text and image to video", "AI image generation", "Video editing with natural language", "4K video upscaling", "Credits shared across models"], longDescription: "Runway offers generative video, image and audio tools in one workspace, including its own Gen-4.5 and Aleph models alongside models from other labs. Paid plans are credit-based, with credits on Standard, Pro and Max and a one-time allowance on the free plan. Runway also runs an API platform for developers and enterprise plans for creative teams. Yearly billing takes 20% off, and students and educators get 25% off any paid plan." },
    sources: [
      { label: "Runway for Education", url: "https://runway.com/educators" },
      { label: "Runway pricing", url: "https://runway.com/pricing" },
    ],
    savings: [
      { type: "Education offer", saving: "25% off any paid plan for students and educators", terms: "Runway's education page says it has partnered with SheerID so students and educators can verify their status instantly and get 25% off any paid plan. For educators rolling Runway out to a class, program or university, Runway offers up to 25% off for classes of 3 or more licenses, through a request form that asks for a school-issued email, institution, number of students, budget, preferred plan and course start date.", sourceUrl: "https://runway.com/educators" },
      { type: "Annual billing", saving: "20% off yearly: Standard $12 instead of $15 a month", terms: "Runway's pricing page shows a Yearly option at -20%. Billed annually, Standard is $12 a month instead of $15 (save $36 a year), Pro $28 instead of $35 (save $84) and Max $76 instead of $95 (save $228). The free plan gives 125 one-time credits.", sourceUrl: "https://runway.com/pricing" },
    ],
    options: [
      ["Student or educator discount", "Verified students and teachers", "SheerID verification; 25% off any paid plan"],
      ["Classroom licensing", "Educators buying 3 or more licenses", "Course start date, budget and payment by credit card"],
      ["Yearly billing", "Regular creators not eligible for education pricing", "Credits are allocated per year on yearly plans"],
    ],
    sections: [
      ["Verification through SheerID", "Runway doesn't ask for documents itself. Its education page routes students and educators to SheerID, which checks status in minutes, after which the 25% applies to any paid plan immediately. Because the discount covers any paid plan, it is worth more in cash terms on Pro or Max than on Standard. Verify with the same account you intend to pay from, so the discount lands on the right subscription."],
      ["Classroom licences for teachers", "Educators running a class can request classroom licensing, with up to 25% off for classes of 3 or more licenses. The form asks for a school-issued email linked to the Runway account, the institution, number of students, budget, preferred plan and course start date. It also requires the school to pay by credit card and each student to create their own account with a school-issued email, so plan the sign-up before the course begins."],
      ["How yearly plans handle credits", "Runway's yearly plans quote credits per year rather than per month: 7,500 for Standard, 27,000 for Pro and 114,000 for Max. Max also lets unused credits roll over for one month. If your usage comes in bursts around projects, a yearly allocation can suit you better than monthly credits. Check how much each model costs per generation, because premium video models use credits far faster than image models."],
      ["Promotions this guide leaves out", "At the time of review Runway's site also showed an enterprise promotion with a year-end signing deadline. It applies only to enterprise contracts and is time-limited, so this guide doesn't treat it as a standing discount. Runway publishes no coupon code for individual plans; the education discount comes through SheerID and the yearly saving through the billing toggle on the pricing page."],
      ["Changing plans later", "Runway's pricing FAQ says upgrades take effect immediately and are prorated, so you pay only the time-adjusted difference and receive the extra credits straight away. Downgrades apply the unused balance as a credit toward the next billing cycle, and your current plan stays active until then. Students who start on Standard can therefore move up for a big project without losing what they have already paid."],
    ],
    redeem: [
      "Open Runway's education page and choose I'm a Student or I'm an Educator.",
      "Verify your status through SheerID; educators buying for a class of 3 or more should submit the classroom licensing form instead.",
      "Pick Standard, Pro or Max; the 25% discount applies to any paid plan.",
      "Before renewal, review your credit use; downgrades take effect at the next billing cycle.",
    ],
    eligibility: [
      ["Students", "Verified through SheerID."],
      ["Educators", "Verified through SheerID; classroom licensing for 3 or more licenses."],
      ["Classroom", "Students sign up with school-issued emails, and the school pays by credit card."],
    ],
    troubleshooting: [
      ["SheerID can't confirm your status", "Retry from Runway's education page with your school-issued email, or contact Runway support; the page doesn't describe a manual route."],
      ["The discount isn't showing at checkout", "Make sure you are signed in to the same Runway account you verified before choosing a plan."],
    ],
    notes: [
      "Runway for Education page (reviewed 2026-12-22): students and educators who verify through SheerID get 25% off any paid plan; classroom licensing offers up to 25% off for 3 or more licenses.",
      "Runway pricing page: Yearly -20%; Standard $12 per month billed annually instead of $15, saving $36 a year.",
    ],
    faqs: [
      ["Does Runway have a student discount?", "Yes. Runway gives students and educators 25% off any paid plan after verifying through SheerID."],
      ["Is Runway cheaper if I pay yearly?", "Yes. Runway's pricing page shows 20% off yearly billing, for example Standard at $12 a month instead of $15."],
      ["Is there a Runway promo code?", "No public promo code is published. The education discount is applied after SheerID verification and the yearly saving through the billing toggle."],
    ],
  },
  {
    slug: "feather-so", name: "Feather", url: "https://feather.so/",
    searchTitle: "Feather Discount: 2 Months Free Yearly + 7-Day Free Trial",
    meta: "Feather pricing checked on the official page: yearly billing gives 2 months free, every plan has a 7-day free trial, and plans start at $39 a month.",
    intro: "Feather, the Notion-to-blog platform, gives 2 months free when you pay yearly and starts every plan with a 7-day free trial. Plans are priced by monthly pageviews, starting at $39 a month billed monthly for up to 10K pageviews.",
    summary: "Use the 7-day trial to connect your Notion workspace and publish a few posts, then switch to yearly billing once you know which pageview tier your traffic falls into.",
    best: "The best published Feather saving is yearly billing, which the pricing section describes as 2 months free. The entry tier is $39 a month billed monthly for up to 10K pageviews, with tiers up to 1M+ pageviews. Every plan begins with a 7-day free trial, and Notion's free plan is enough to use Feather.",
    related: ["notion", "ghost", "webflow", "beehiiv"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Free Trial", description: "Feather turns Notion pages into SEO-optimised blogs with custom domains, themes and analytics.", features: ["Publish from Notion", "Unlimited blog sites and custom domains", "Themes, fonts and colours", "Email collection and comments", "Programmatic SEO and localisation"], longDescription: "Feather lets founders and marketers write in Notion and publish to a hosted blog that Feather keeps fast and search-friendly. Plans include unlimited blog sites and custom domains, advanced analytics, comments, email collection, localisation and programmatic SEO. Pricing is based on monthly pageviews, and Notion's free plan is enough to use it. Yearly billing gives 2 months free, and every plan starts with a 7-day free trial." },
    sources: [
      { label: "Feather pricing (feather.so)", url: "https://feather.so/" },
    ],
    savings: [
      { type: "Annual billing", saving: "2 months free with yearly billing", terms: "Feather's pricing section offers Monthly or Yearly billing, with Yearly labelled 2 months free. Plans are tiered by pageviews (10K, 100K, 200K, 500K and 1M+ per month); the 10K tier is $39 per month billed monthly. Every plan includes unlimited blog sites and custom domains and starts with a 7-day free trial.", sourceUrl: "https://feather.so/" },
    ],
    options: [
      ["Yearly billing", "Blogs with steady traffic", "Which pageview tier you will sit in for 12 months"],
      ["Monthly billing", "New blogs with uncertain traffic", "$39 a month at the 10K-pageview tier"],
      ["7-day free trial", "Testing the Notion workflow", "Publish real posts before the trial ends"],
    ],
    sections: [
      ["Pricing by pageviews, not by blog", "Feather doesn't charge per site. Every plan includes unlimited blog sites and unlimited custom domains, and the price is set by total monthly pageviews in tiers from 10K to 1M+. An agency or consultant running several small client blogs can therefore stay on a low tier, while one popular blog may need a higher tier on its own. Add up traffic across every site you plan to host before picking a tier."],
      ["Going over the limit", "Feather's FAQ says it won't automatically charge extra or restrict a blog that goes over its pageview limit. Instead, it contacts you and gives you time to decide and upgrade. That lowers the risk of choosing a yearly tier that later turns out to be slightly too small, though you should still expect to move up a tier if traffic keeps climbing after a successful post or launch."],
      ["Two months free on yearly billing", "Feather labels its yearly option 2 months free. The yearly figures appear in the browser when you switch the toggle, while the monthly price for the 10K tier is $39. If you are still testing whether a blog will gain traction, a month or two on monthly billing after the trial is a reasonable step. Once posts are ranking and traffic is predictable, yearly billing is the cheaper way to keep the blog running."],
      ["What you need from Notion", "You do not need a paid Notion plan; Feather's FAQ says Notion's free plan is enough. Feather also states it is an independent product, not affiliated with Notion. Writing happens entirely in Notion, so check that your team is comfortable drafting there, since the value of Feather depends on Notion being where your content already lives."],
      ["No program discounts or codes", "Feather's pricing section lists no student, nonprofit or startup discount and no public coupon code. The 7-day free trial and the yearly 2 months free are the published ways to pay less. Before the trial ends, publish real posts on your own domain and check analytics, because the trial is the only no-cost window to judge the platform."],
    ],
    redeem: [
      "Start the 7-day free trial from Feather's pricing section.",
      "Connect your Notion workspace and publish a few posts on your custom domain.",
      "Choose the pageview tier that matches your traffic and switch to Yearly for 2 months free.",
      "Before the yearly term renews, compare your pageviews with the tier and change plan or cancel in your account.",
    ],
    eligibility: [
      ["Trial", "Every plan starts with a 7-day free trial."],
      ["Yearly saving", "Any plan paid yearly."],
      ["Notion", "A free Notion plan is sufficient."],
    ],
    troubleshooting: [
      ["Your traffic passed the plan limit", "Feather says it will contact you rather than charge extra; upgrade within the time it gives you."],
      ["The yearly price isn't visible", "Yearly figures load when you switch the toggle in a browser; check them there before paying."],
    ],
    notes: [
      "Feather pricing section on feather.so (reviewed 2026-12-22): 7 day free trial; Yearly billing labelled 2 months free.",
      "Same section: up to 10K pageviews a month for $39 / mo billed monthly, with unlimited blog sites and custom domains.",
    ],
    faqs: [
      ["Does Feather have a discount?", "Yes. Feather's pricing section gives 2 months free when you pay yearly instead of monthly."],
      ["Does Feather have a free trial?", "Yes. Every Feather plan starts with a 7-day free trial, so you can test it on your own content before the first charge and before choosing yearly billing."],
      ["Is there a Feather coupon code?", "No public coupon code is published on Feather's site; yearly billing is the published saving."],
    ],
  },
  {
    slug: "youcanbookme", name: "YouCanBookMe", url: "https://youcanbook.me/pricing",
    searchTitle: "YouCanBookMe Educator Discount: 30% Off + Up to 20% Yearly",
    meta: "YouCanBookMe discounts checked on official pages: 30% off Professional and Team for qualifying educators, and 10% off yearly or 20% off 2-year billing.",
    intro: "YouCanBookMe gives educators at qualifying educational institutions a 30% discount on its Professional and Team plans. Anyone can save 10% by paying yearly or 20% by paying for two years, and a free plan and 14-day trial are available.",
    summary: "Educators should apply through the help-centre form before upgrading; everyone else should run the free trial, then pick yearly or two-year billing on the plan that fits.",
    best: "The best published YouCanBookMe discount is the Educators' discount: 30% off Professional and Team plans for educators at qualifying institutions, granted after an application. For everyone, the pricing page lists 10% off when billed yearly and 20% off when billed for 2 years. Publicly funded schools and universities qualify; private tuition-charging institutions generally don't, except accredited universities.",
    related: ["calendly", "cal-com", "zoom", "typeform"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "YouCanBookMe is an online scheduling tool that connects to your calendars and gives clients a customisable booking page.", features: ["Customisable booking pages", "Google, Apple and Microsoft calendar sync", "Zoom, Teams and Meet links", "Stripe payments for bookings", "Reminder emails and SMS"], longDescription: "YouCanBookMe lets individuals and teams publish booking pages that check their calendars for availability, collect booking-form answers and send confirmations and reminders. It connects to Zoom, Microsoft Teams and Google Meet, and can take payments through Stripe before a meeting is confirmed. A free plan covers one calendar connection and one booking page, with paid plans adding calendars, branding and team features. Educators at qualifying institutions can get 30% off Professional and Team, and yearly or two-year billing saves 10% or 20%." },
    sources: [
      { label: "YouCanBookMe pricing", url: "https://youcanbook.me/pricing" },
      { label: "YouCanBookMe scheduling for education", url: "https://youcanbook.me/scheduling-for-education" },
    ],
    savings: [
      { type: "Education offer", saving: "30% off paid plans for eligible educators", terms: "YouCanBookMe's help-centre article says educators who work at qualifying educational institutions can receive a 30% discount, on the Professional and Team plans only. Educators at publicly funded institutions such as state schools and public universities are eligible; private institutions that charge tuition generally are not, except accredited universities. You need an existing YouCanBookMe account before submitting the application form.", sourceUrl: "https://youcanbook.me/scheduling-for-education" },
      { type: "Annual billing", saving: "10% off billed yearly, 20% off billed every 2 years", terms: "YouCanBookMe's pricing page offers Billed Monthly, Billed Yearly (10% off) and Billed 2 Years (20% off), with prices shown in USD, GBP or EUR. The educators' help article confirms that 12-month or 24-month upgrades give a 10% or 20% discount respectively.", sourceUrl: "https://youcanbook.me/pricing" },
    ],
    options: [
      ["Educators' discount", "Teachers and staff at public schools and universities", "The plan must be Professional or Team"],
      ["Two-year billing", "Settled users who will keep the tool", "20% off, but a 24-month commitment"],
      ["Parent-Teacher Conference Plan", "Schools needing bookings a few times a year", "Usable up to 4 times a year; apply via the help article"],
    ],
    sections: [
      ["Who counts as a qualifying institution", "YouCanBookMe draws the line by funding. Educators at publicly funded institutions such as state schools and public universities qualify for the Educators' discount. Private institutions that charge tuition generally do not, with an exception for accredited universities. If you are unsure where your organisation falls, the help article says to complete the application anyway and the team will review your case individually."],
      ["The 30% covers two plans", "The Educators' discount applies to the Professional and Team plans only, so a teacher on the lower Individual tier would need to move up to use it. Apply before upgrading, and note that the form requires an existing YouCanBookMe account email, so create a free account first. Team is the plan to look at when several teachers in one department share booking pages for office hours or admissions."],
      ["Yearly or two-year billing", "For people who don't qualify as educators, the pricing page offers three billing periods: monthly, yearly at 10% off and two years at 20% off. Two-year billing is the deepest public discount, but it locks in the plan for 24 months. The 30-day money-back guarantee on paid plans gives a short window to change your mind after signing up, which is worth knowing before choosing the longer term."],
      ["Short-term use for schools", "Schools that only need bookings for occasional events such as parent-teacher conferences can apply for a special Parent-Teacher Conference Plan, which can be used up to 4 times a year. For individual teachers with simple needs, the help article points to the free plan, which includes one calendar connection, one booking page and 30 bookings a month, without any payment details required."],
      ["Promo codes on the pricing page", "YouCanBookMe's pricing page mentions promo codes and vouchers, but these are a feature for your own clients: you can use Stripe's coupons and codes to offer discounts on bookings you charge for. They are not a discount on YouCanBookMe itself. The company does not publish a public coupon code for its subscriptions, so the educator discount and longer billing periods are the real savings."],
    ],
    redeem: [
      "Create a free YouCanBookMe account, since the educators' form requires an existing account email.",
      "Educators: complete the Application for Educators' Discount form in the help centre; everyone else can start the 14-day free trial.",
      "When upgrading, choose Billed Yearly (10% off) or Billed 2 Years (20% off) on the plan you need.",
      "Before each renewal, review the plan and billing period; the 30-day money-back guarantee applies after signing up for a paid plan.",
    ],
    eligibility: [
      ["Educators", "Educators at qualifying institutions; publicly funded schools and public universities qualify."],
      ["Private institutions", "Generally not eligible unless an accredited university."],
      ["Plans", "The educator discount covers Professional and Team only."],
      ["Account", "An existing YouCanBookMe account is needed to apply."],
    ],
    troubleshooting: [
      ["You work at a private school", "Private tuition-charging institutions are generally excluded; apply anyway for a review, or use yearly (10%) or two-year (20%) billing."],
      ["You only need bookings for conference nights", "Apply for the Parent-Teacher Conference Plan, usable up to 4 times a year."],
    ],
    notes: [
      "YouCanBookMe's education page (reviewed 2026-12-22) offers 30% off paid plans for eligible educators; the help-centre application describes a further reduction on longer prepaid upgrades.",
      "YouCanBookMe pricing shows Billed Yearly at 10% off and Billed 2 Years at 20% off.",
      "YouCanBookMe pricing page: Billed Yearly 10% off, Billed 2 Years 20% off; all features can be trialled for 14 days, with a 30 day money back guarantee.",
    ],
    faqs: [
      ["Does YouCanBookMe have an education discount?", "Yes. Educators at qualifying institutions can get 30% off the Professional and Team plans by applying through YouCanBookMe's help-centre form."],
      ["Is YouCanBookMe cheaper billed yearly?", "Yes. The pricing page lists 10% off for yearly billing and 20% off for two-year billing."],
      ["Is there a YouCanBookMe promo code?", "No. YouCanBookMe publishes no public promo code; the promo codes on its pricing page are a feature for charging your own clients through Stripe."],
    ],
  },
  {
    slug: "wave-invoicing", name: "Wave", url: "https://www.waveapps.com/pricing",
    searchTitle: "Wave Discount: Pro at $190 a Year (Save $38) & Free Starter",
    meta: "Wave pricing checked on the official page: Pro is $190 a year instead of $19 a month (save $38), Starter is $0, and new monthly Pro users get a promo.",
    intro: "Wave's Starter plan is free, and its Pro plan costs $19 USD a month or $190 a year, which Wave labels as a $38 saving. New Pro subscribers who buy monthly through Wave's website can also get a promo price of $9.50 a month for their first 3 months.",
    summary: "Start on the free Starter plan; if you upgrade to Pro, compare the introductory monthly promo with the annual price, since the promo only covers 3 monthly payments while annual billing keeps the lower rate all year.",
    best: "Over a full year, the best published Wave saving is annual Pro: $190 USD a year instead of $19 a month, which Wave shows as saving $38 ($250 CAD a year, saving $50 CAD). New Pro subscribers paying monthly through the website can instead pay $9.50 a month for the first 3 months, then the listed monthly price. Starter costs $0 for invoicing and bookkeeping.",
    related: ["xero", "shopify", "hubspot", "jotform"],
    profile: { isNew: false, categorySlug: "finance", pricingModel: "Freemium", description: "Wave is invoicing and accounting software for small businesses, with a free Starter plan and a paid Pro plan.", features: ["Unlimited invoices and estimates", "Bookkeeping records and dashboards", "Online card and bank payments", "Bank transaction import (Pro)", "Receipt capture and late-payment reminders (Pro)"], longDescription: "Wave gives freelancers and small businesses invoicing, estimates, bills and bookkeeping in one account, with a mobile app for invoicing on the go. The free Starter plan covers unlimited invoices and records, while Pro adds automatic bank imports, transaction categorisation, receipt capture, late-payment reminders and lower card fees on the first transactions each month. Payroll and other services are sold separately. Pro costs less when billed annually, and new monthly subscribers can get an introductory price for 3 months." },
    sources: [
      { label: "Wave pricing", url: "https://www.waveapps.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Pro $190 a year instead of $19 a month (save $38)", terms: "Wave's pricing page lists Pro at $19 USD per month billed monthly or $190 USD per year billed annually, with a Save $38 label ($25 CAD monthly or $250 CAD yearly, Save $50). Pricing is per business: each business profile on the Pro plan is subscribed and paid for separately.", sourceUrl: "https://www.waveapps.com/pricing" },
    ],
    options: [
      ["Starter ($0)", "Freelancers who mainly need invoices and records", "Card fees of 2.9% + $0.60 per transaction"],
      ["Pro, annual", "Businesses that want bank imports and receipts all year", "The $190 yearly payment per business"],
      ["Pro, monthly promo", "New Pro subscribers who want to start small", "Covers only 3 monthly payments, then the list price"],
    ],
    sections: [
      ["Starter really is free", "Wave's Starter plan costs $0 and includes unlimited estimates, invoices, bills and bookkeeping records, optional online payments and the mobile app. Wave earns on payments instead: Starter card payments are charged 2.9% + $0.60 per transaction, and 3.4% + $0.60 for Amex. For a freelancer sending a handful of invoices a month who doesn't need bank feeds, Starter may be all the accounting software required."],
      ["Annual Pro and the $38 label", "Pro is $19 USD a month or $190 a year, and the page marks the annual option as saving $38; in Canada it is $25 or $250 CAD, saving $50. Pro adds automatic bank imports and categorisation, unlimited receipt capture, automated late-payment reminders and a lower card rate of 2.9% + $0 on the first ten transactions in each monthly period, which can offset part of the subscription for businesses taking card payments."],
      ["The introductory monthly promo", "The page currently shows a promo for new Pro subscribers: $9.50 USD a month instead of $19, a saving of $28.50 over the first 3 months. The footnote limits it to new Pro subscribers buying a monthly subscription on Wave's website, one offer per customer, applied for three monthly payment periods, after which the account is charged the listed monthly price. Wave gives no end date, so confirm it is still shown before relying on it."],
      ["Pricing is per business", "One Wave login can hold several business profiles, but Pro is billed per business. Wave's own example: three businesses on Pro means subscribing and paying $19 USD three times. If you run several small ventures, keep those that only need invoicing on Starter and upgrade only the business that benefits from bank imports and receipt capture."],
      ["Promo or annual: doing the comparison", "The promo and annual billing suit different buyers. The promo lowers the cost of trying Pro for a quarter, then reverts to the monthly price; annual billing gives the lower rate for twelve months but needs the full payment up front. If you already know you want Pro for the year, annual is simpler. If you are unsure whether bank imports will save you time, the promo is the cheaper test."],
    ],
    redeem: [
      "Create a free Wave account and set up your business on Starter.",
      "Decide whether Pro's bank imports, receipt capture and reminders are worth paying for.",
      "Choose annual Pro at $190 a year or, if you are new to Pro, the monthly promo on Wave's website.",
      "After the promo's 3 months or before the annual renewal, check the price you'll be charged and cancel or switch plans in settings if needed.",
    ],
    eligibility: [
      ["Starter", "Free for any business."],
      ["Monthly promo", "New Pro Plan subscribers buying monthly on Wave's website; one offer per customer."],
      ["Pricing unit", "Each business profile is subscribed separately."],
    ],
    troubleshooting: [
      ["The promo price isn't showing", "It only applies to new Pro subscribers purchasing a monthly plan on Wave's website, not to annual plans or returning subscribers."],
      ["You were charged for Pro more than once", "Pro is billed per business; check whether more than one business profile is subscribed."],
    ],
    notes: [
      "Wave pricing page (reviewed 2026-12-22): Pro $19 USD/month billed monthly or $190 USD/year billed annually, labelled Save $38.",
      "Same page: promo for new Pro subscribers buying monthly on Wave's website at $9.50 USD/month, save $28.50 off the first 3 months, then the listed monthly price.",
    ],
    faqs: [
      ["Is Wave free?", "Partly. Wave's Starter plan is $0 for invoicing and bookkeeping; Pro costs $19 a month or $190 a year."],
      ["Does Wave have a discount on Pro?", "Yes. Paying annually costs $190 a year instead of $19 a month, a $38 saving, and new monthly Pro subscribers can pay $9.50 a month for the first 3 months."],
      ["Is there a Wave promo code?", "No promo code is published. The introductory Pro price is a discount on the listed monthly price for eligible new monthly subscribers on Wave's website."],
    ],
  },
  {
    slug: "submagic", name: "Submagic", url: "https://www.submagic.co/pricing",
    searchTitle: "Submagic Discount: Save Up to 41% with Yearly Billing",
    meta: "Submagic pricing checked on the official page: yearly billing saves up to 41%, with Pro at $276 a year instead of $39 a month and Starter at $144 a year.",
    intro: "Submagic's pricing FAQ says paying yearly saves up to 41% compared with monthly billing. In USD, Starter is $19 a month or $144 a year, Pro $39 a month or $276 a year, and Business $69 a month or $492 a year.",
    summary: "Try Submagic without a card first, then compare yearly prices in USD; the yearly saving is largest on Pro, so choose yearly only once you know your monthly video volume.",
    best: "The best published Submagic saving is yearly billing, which the FAQ puts at up to 41% versus monthly: Pro is $276 a year instead of $39 a month, Business $492 a year instead of $69, and Starter $144 a year instead of $19. Submagic publishes no student, nonprofit or startup discount and no public coupon code.",
    related: ["descript", "heygen", "synthesia", "riverside-fm"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Paid", description: "Submagic is an AI video editor that captions, cuts and clips long videos into short-form content for social platforms.", features: ["AI captions with templates", "Long video to short clips", "Silence and bad-take removal", "AI clean audio and b-roll", "Publishing and analytics for social"], longDescription: "Submagic is built for short-form video: it generates captions, removes silences and bad takes, cleans audio, adds b-roll and clips long videos into shorts. Plans are credit-based, with monthly credits for captioned videos and long-video clipping, and higher tiers allow longer videos and higher export quality. Teams and agencies can use the Business plan or a custom plan with API access. Submagic says yearly billing saves up to 41% compared with monthly." },
    sources: [
      { label: "Submagic pricing", url: "https://www.submagic.co/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 41% with yearly billing (Pro $276 a year or $39 a month)", terms: "Submagic's pricing FAQ says paying yearly saves up to 41% compared with paying monthly for the same plan. In USD, Starter is $19 per month or $144 per year, Pro is $39 per month or $276 per year, and Business is $69 per month or $492 per year. Monthly credits are 45 on Starter, 120 on Pro and 300 on Business.", sourceUrl: "https://www.submagic.co/pricing" },
    ],
    options: [
      ["Starter, yearly", "Creators making their first shorts", "45 credits a month and a 2-minute video limit"],
      ["Pro, yearly", "Creators posting every week", "120 credits a month and the largest yearly saving"],
      ["Business, yearly", "Teams and agencies", "300 credits a month and 30-minute videos"],
    ],
    sections: [
      ["Where the 41% applies", "Submagic's 'up to 41%' is the best case rather than a flat rate. Working from its own USD figures, Pro shows the largest gap: $39 a month against $276 a year. Starter's yearly price of $144 against $19 a month is a smaller saving in percentage terms, and Business sits close to Pro. Read the per-plan prices rather than the headline before committing, especially if you only need Starter."],
      ["Prices can display in your local currency", "The pricing page can show local currency. In this review, a visit from one region showed rupee prices with a 'save up to 17%' label on the toggle, while the USD view and the FAQ stated up to 41%. If what you see differs from this guide, check the currency selector and compare the yearly and monthly totals yourself before paying, since the size of the saving depends on the currency shown."],
      ["Credits decide which plan you need", "Each plan includes monthly credits: 45 on Starter, 120 on Pro and 300 on Business, which Submagic translates into captioned videos and long videos clipped. Higher plans also raise the maximum video length and export quality, from 1080p on Starter to 4K on Business. API minutes are sold separately as credit packs after you buy a plan, so developers should price those on top."],
      ["No programs or public codes", "Submagic's pricing page lists no student, education, nonprofit or startup discount and no public coupon code. It links to an affiliate program, which is aimed at people referring others rather than at reducing your own bill. Yearly billing is the one published saving, which makes the trial period the right time to work out whether you will use the credits every month."],
      ["Trying before you commit", "Submagic says no credit card is required to start and that you can cancel anytime. Use that window to run a few of your own long videos through the clipping and captioning tools, then count how many finished shorts you would publish in a typical month. That number maps directly onto the credit allowance and tells you whether Starter, Pro or Business is worth paying for yearly."],
    ],
    redeem: [
      "Sign up from Submagic's pricing page; no credit card is required to start.",
      "Set the currency to USD or your own, and compare monthly with yearly for each plan.",
      "Choose Starter, Pro or Business by monthly credits and video length, and select yearly billing.",
      "Before the yearly renewal, check credit use and cancel or change plan in your account.",
    ],
    eligibility: [
      ["Yearly saving", "Any plan paid yearly."],
      ["Credits", "45, 120 or 300 a month depending on plan."],
      ["Programs", "No student or nonprofit discount is published."],
    ],
    troubleshooting: [
      ["The page shows a smaller saving than 41%", "You may be seeing local-currency pricing; switch the currency or compare yearly and monthly totals directly."],
      ["You need more API minutes", "Submagic sells API credit packs after you buy a plan."],
    ],
    notes: [
      "Submagic pricing page FAQ (reviewed 2026-12-22): paying yearly saves up to 41% compared with paying monthly for the same plan.",
      "Same FAQ: Starter is $19 per month or $144 per year, Pro is $39 per month or $276 per year, and Business is $69 per month or $492 per year (USD).",
    ],
    faqs: [
      ["Does Submagic have a discount?", "Yes. Submagic's pricing FAQ says yearly billing saves up to 41% versus monthly; Pro is $276 a year instead of $39 a month."],
      ["Is there a Submagic coupon code?", "No public coupon code is published on Submagic's pricing page; yearly billing is the published saving."],
      ["Does Submagic offer a student discount?", "No. The pricing page reviewed lists no student, education or nonprofit discount."],
    ],
  },
  {
    slug: "saleor", name: "Saleor", url: "https://saleor.io/pricing",
    searchTitle: "Saleor Cloud Discount: 2 Months Free on Annual Plans",
    meta: "Saleor Cloud pricing checked on the official page: annual payment gives twelve months for the price of ten, with Accelerator and Made-to-Measure included.",
    intro: "Saleor Cloud gives two months free on annual payment: twelve months for the price of ten. Select is $1599 a month or $15,990 paid annually, and Volume is $3999 a month or $39,990 paid annually, with Accelerator, Made-to-Measure and High Tide included on annual terms.",
    summary: "Build on the free sandbox first, then compare annual and monthly Saleor Cloud with your go-live date in mind, since the paid term starts when you launch.",
    best: "The best published Saleor saving is annual payment on Saleor Cloud: two months free, or twelve months for ten, so Select is $15,990 a year instead of $1599 a month and Volume $39,990 instead of $3999 a month. Annual terms also include Accelerator, Made-to-Measure and High Tide, which are optional extras on monthly payment. Saleor is open source, and development sandboxes are free.",
    related: ["shopify", "squarespace", "wix", "webflow"],
    profile: { isNew: false, categorySlug: "ecommerce", pricingModel: "Freemium", description: "Saleor is an open-source, GraphQL-first headless commerce platform, also sold as the managed Saleor Cloud.", features: ["GraphQL commerce API", "Free development sandboxes", "GMV-based Cloud plans", "High Tide burst allowances", "Made-to-Measure build services"], longDescription: "Saleor provides an open-source GraphQL API for building custom storefronts and commerce back ends, aimed at developers and businesses that want to own their code and data. Saleor Cloud is the managed version, priced by monthly gross merchandise value, with Select for new projects, Volume for high-volume merchants and custom Enterprise agreements. Free development sandboxes let teams build and test before going live. Paying annually for Saleor Cloud gives two months free and includes onboarding and build services." },
    sources: [
      { label: "Saleor pricing", url: "https://saleor.io/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Two months free on annual payment (twelve months for the price of ten)", terms: "Saleor's pricing page says paying annually gets twelve months for the price of ten, with Accelerator and Made-to-Measure included. Select is $1599 per month or $15,990 paid annually (up to $200,000 GMV monthly) and Volume is $3999 per month or $39,990 paid annually (up to $1,000,000 GMV monthly). The paid subscription term starts when you go live. Enterprise agreements are custom.", sourceUrl: "https://saleor.io/pricing" },
    ],
    options: [
      ["Select, annual", "New projects and smaller companies", "Monthly GMV up to $200,000; 0.8% on orders above it"],
      ["Volume, annual", "High-volume merchants", "Monthly GMV up to $1,000,000; 0.4% on orders above it"],
      ["Free sandbox", "Building and testing before launch", "No card needed; a paid plan is required to go live"],
    ],
    sections: [
      ["Twelve months for the price of ten", "Saleor states its annual discount plainly: pay annually and get twelve months for the price of ten. On Select that means $15,990 a year against $1599 a month; on Volume, $39,990 against $3999. Because billing starts at go-live rather than at signing, the build phase supported by Accelerator does not eat into the paid year, which matters for projects with a long implementation."],
      ["What annual payment adds", "The bigger difference may be what comes bundled. Annual plans include Accelerator, which gives your team fully supported Saleor Cloud while you build, Made-to-Measure, where Saleor engineers build storefront changes and integrations with you, and High Tide. On monthly payment, Accelerator and Made-to-Measure are optional, and Made-to-Measure's upfront fee is credited back as subscription credits over your first year live."],
      ["High Tide for seasonal peaks", "High Tide lets annual customers use up to three times their monthly GMV and API allowances in a single month without overage, as long as they stay within the annual allowance. Saleor's example: on annual Volume, a $3.5M month with enough allowance left counts $3M against the allowance and bills the remaining $500,000 at 0.4%, a $2,000 overage. Unused annual allowances expire at the end of the subscription year."],
      ["Upgrades during a contract", "Moving to a larger plan on an annual contract starts a new contract term, and Saleor says any credit from the previous agreement is negotiated rather than applied automatically. Size the plan carefully at the start, using realistic GMV projections, because an early upgrade can mean renegotiating instead of a simple top-up. Enterprise agreements are custom and are the route for merchants above Volume's limits."],
      ["Sandboxes and the open-source route", "Saleor's development sandboxes are free, include the full Saleor API and need no credit card, so teams can build and test a storefront before choosing a plan. Saleor's pricing page also describes the platform as open source, with storefronts, apps, integrations and commerce data belonging to you. There is no student, startup or nonprofit program on the pricing page."],
    ],
    redeem: [
      "Start a free Saleor Cloud sandbox and build your storefront against the full API.",
      "Estimate monthly GMV to choose between Select (up to $200,000) and Volume (up to $1,000,000).",
      "Ask Saleor for annual payment to get twelve months for the price of ten, with Accelerator, Made-to-Measure and High Tide included.",
      "Before the annual term ends, review GMV against your allowance, since unused allowance expires at year end and upgrades start a new term; decide before renewal whether the current plan still fits.",
    ],
    eligibility: [
      ["Annual discount", "Select and Volume Saleor Cloud plans paid annually."],
      ["Term start", "The paid subscription term starts at go-live."],
      ["Enterprise", "Custom agreements negotiated with Saleor."],
    ],
    troubleshooting: [
      ["A peak month exceeded your GMV allowance", "On annual plans, High Tide covers up to three times the monthly allowance within the annual total; anything beyond is billed at the plan's overage rate."],
      ["You need to upgrade mid-contract", "An annual upgrade starts a new contract term and previous credit is negotiated; raise it with Saleor before signing."],
    ],
    notes: [
      "Saleor pricing page (reviewed 2026-12-22): Get two months free. Pay annually and get twelve months for the price of ten, with Accelerator and Made-to-Measure included.",
      "Same page: Select $1599/mo or $15,990 paid annually; Volume $3999/mo or $39,990 paid annually.",
    ],
    faqs: [
      ["Does Saleor have a discount?", "Yes. Saleor Cloud gives two months free on annual payment, twelve months for the price of ten; Select is $15,990 a year instead of $1599 a month."],
      ["Is Saleor free?", "Partly. Saleor is open source and Saleor Cloud development sandboxes are free with no card, but going live on Saleor Cloud requires a paid plan starting with Select."],
      ["Is there a Saleor promo code?", "No public promo code is published; the annual discount is built into Saleor Cloud's plan pricing."],
    ],
  },
  {
    slug: "crazy-egg", name: "Crazy Egg", url: "https://www.crazyegg.com/pricing",
    searchTitle: "Crazy Egg Nonprofit & Education Discount + 30-Day Free Trial",
    meta: "Crazy Egg pricing checked on the official page: nonprofit and education discounts through sales, a 30-day free trial on every paid plan, and a free plan.",
    intro: "Crazy Egg's pricing FAQ confirms it offers discounts to nonprofits and education customers, arranged through its sales team. Every paid plan starts with a 30-day free trial, and all paid plans are billed annually.",
    summary: "If you are a nonprofit or school, contact Crazy Egg sales about the discount before the 30-day trial ends; everyone else should use the trial to confirm which pageview tier they need, since plans are billed annually.",
    best: "The best published Crazy Egg saving for nonprofits and education is the discount its pricing FAQ confirms, available by contacting sales; the amount is not stated. For everyone, the 30-day free trial on every paid plan is the main way to test before paying, and a free plan covers web analytics, instant heatmaps and surveys. Paid plans start at $29 a month and are billed annually.",
    related: ["hubspot", "semrush", "moz-pro", "typeform"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Free Trial", description: "Crazy Egg is a website optimisation tool with heatmaps, session recordings, A/B testing and surveys.", features: ["Heatmap reports", "Session recordings", "A/B testing", "Surveys and popup CTAs", "Error tracking and conversion funnels"], longDescription: "Crazy Egg shows how visitors use a website through heatmaps and session recordings, and lets teams act on that with A/B tests, surveys and popup calls to action. Plans are tiered by tracked pageviews, heatmap reports and recordings, from Starter up to Enterprise, and all paid plans are billed annually. A free plan covers basic web analytics and instant heatmaps. Crazy Egg offers discounts to nonprofits and education customers through its sales team, and every paid plan has a 30-day free trial." },
    sources: [
      { label: "Crazy Egg pricing", url: "https://www.crazyegg.com/pricing" },
      { label: "Crazy Egg for Education", url: "https://www.crazyegg.com/education" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "Nonprofit and education discount (amount by request)", terms: "Crazy Egg's pricing FAQ answers 'Do you offer discounts to nonprofits or education?' with yes, and directs you to contact sales for more information. The page does not state the size of the discount or the eligibility criteria.", sourceUrl: "https://www.crazyegg.com/pricing" },
    ],
    options: [
      ["Nonprofit or education discount", "Charities, schools and universities", "Ask sales for the amount; it isn't published"],
      ["30-day free trial", "Anyone choosing a paid plan", "Plans are billed annually once the trial ends"],
      ["Free plan", "Basic analytics and instant heatmaps", "No credit card needed"],
    ],
    sections: [
      ["A discount you have to ask for", "Crazy Egg confirms the discount in one line of its pricing FAQ: yes, it offers discounts to nonprofits or education, and you contact sales for more information. There is no figure, no application page and no list of qualifying organisations. Have your registration details or institutional email ready when you contact sales, and get the quoted price in writing before the trial ends, so the annual bill matches what you were offered."],
      ["Annual billing is the default", "A footnote on the pricing page says all plans are billed annually, with no overages. Starter is listed at $29 a month, Plus at $99, Pro at $249 and Enterprise at $599, each as the monthly equivalent of an annual bill. There is no cheaper annual toggle to compare against a monthly price, so the trial is the main protection against buying a year of the wrong tier."],
      ["Use the 30 days well", "Every paid plan starts with a 30-day free trial, and Crazy Egg says you can cancel anytime. Install the tracking script early, set up heatmaps on your key pages and let recordings build up, because the value of the trial depends on how much real traffic you capture. Check tracked pageviews against the plan limit before the trial converts, since moving up later means a larger annual bill."],
      ["The free plan", "Crazy Egg's free plan doesn't need a credit card and includes web analytics, instant heatmaps, conversion analytics and surveys. For a small site wanting a basic view of where visitors click, it may be enough on its own. Nonprofits with modest traffic should try it before asking for a discounted paid plan, because the free features may already answer the main questions about their site."],
      ["Choosing a tier by traffic", "The paid tiers differ mainly in tracked pageviews, heatmap reports and recordings: Starter covers 5,000 tracked pageviews a month, while Plus jumps to 150,000. Recording history also lengthens on higher plans. Estimate the traffic to the pages you actually want to study, not the whole site, because heatmaps target specific pages and a lower tier may cover the pages that matter."],
    ],
    redeem: [
      "Start the 30-day free trial on the paid plan whose pageview limit fits your traffic.",
      "Nonprofits and education customers: contact Crazy Egg sales and ask for the discount before the trial ends.",
      "Confirm the annual total, including any discount, in writing.",
      "Before the trial converts to an annual bill, cancel if Crazy Egg isn't right, and note the renewal date of the annual term.",
    ],
    eligibility: [
      ["Nonprofit and education", "Discount confirmed in the FAQ; criteria not published."],
      ["Trial", "30-day free trial on every paid plan."],
      ["Billing", "All paid plans are billed annually."],
    ],
    troubleshooting: [
      ["Sales hasn't quoted a nonprofit price before your trial ends", "Cancel before the trial converts, then subscribe once the discounted quote arrives."],
      ["Your traffic exceeds the plan's tracked pageviews", "Crazy Egg says to contact sales for more heatmaps or recordings, or move to a higher plan."],
    ],
    notes: [
      "Crazy Egg pricing page (reviewed 2026-12-22): every paid plan offers a free 30-day trial; all plans are billed annually; the FAQ states Crazy Egg does offer discounts to nonprofits or education.",
    ],
    faqs: [
      ["Does Crazy Egg offer a nonprofit discount?", "Yes. Crazy Egg's pricing FAQ says it offers discounts to nonprofits and education customers through its sales team; the amount is not published."],
      ["Does Crazy Egg have a free trial?", "Yes. Every paid Crazy Egg plan starts with a 30-day free trial, and there is also a free plan."],
      ["Is there a Crazy Egg coupon code?", "No public coupon code is published on Crazy Egg's pricing page; the published routes are the 30-day trial, the free plan and the nonprofit and education discount."],
    ],
  },
  {
    slug: "smartsheet", name: "Smartsheet", url: "https://www.smartsheet.com/pricing",
    searchTitle: "Smartsheet Discount: Lower Yearly Pricing & 30-Day Free Trial",
    meta: "Smartsheet pricing checked on the official page: yearly billing lowers the per-member price of Pro and Business, and the 30-day trial needs no credit card.",
    intro: "Smartsheet's pricing page lists a lower per-member price for Pro and Business when billed yearly instead of monthly, and offers 30 days free with no credit card required.",
    summary: "Use the 30-day trial to confirm how many paid Members you need, since Contributors are unlimited, then switch the toggle to Yearly pricing to see the lower rate before buying.",
    best: "The best published Smartsheet saving is yearly billing. In the USD view of the pricing page during this review, Pro was $12 per member a month on monthly billing against $9 on yearly billing; check the toggle in your browser, because prices vary by currency. The 30-day free trial needs no credit card. Smartsheet's education page refused automated access in this review, so no education pricing is confirmed here.",
    related: ["asana", "monday", "clickup", "airtable"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Free Trial", description: "Smartsheet is a work management platform that combines a spreadsheet-style grid with project, portfolio and resource planning.", features: ["Spreadsheet-style sheets", "Project views and dashboards", "Workflow automation", "Forms and reports", "Portfolios on higher plans"], longDescription: "Smartsheet organises work in sheets that look like spreadsheets but add project views, automation, forms and dashboards. Pro suits teams of 1 to 10 Members, Business is for 3 or more Members with unlimited Guests, and Enterprise and Advanced Work Management cover portfolios, single sign-on and connected systems. Contributors are unlimited on paid plans. Yearly billing lowers the per-member price, and a 30-day free trial is available." },
    sources: [
      { label: "Smartsheet pricing", url: "https://www.smartsheet.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Lower per-member price on yearly billing", terms: "Smartsheet's pricing page has Monthly pricing and Yearly pricing toggles. Pro (1 to 10 Members, unlimited Contributors) and Business (3+ Members, unlimited Guests and Contributors) are each listed at a lower per-member monthly price when billed yearly. Prices are shown in several currencies; Enterprise and Advanced Work Management are custom-priced.", sourceUrl: "https://www.smartsheet.com/pricing" },
    ],
    options: [
      ["Pro, yearly", "Teams of up to 10 Members", "Member count; Contributors are free"],
      ["Business, yearly", "Teams of 3 or more Members", "Need for Guests and broader admin features"],
      ["30-day trial", "Anyone evaluating Smartsheet", "No credit card required"],
    ],
    sections: [
      ["Members versus Contributors", "Smartsheet charges per Member, and the pricing page notes unlimited Contributors on Pro and unlimited Guests and Contributors on Business. Before you price a plan, work out who actually needs to create and own sheets and who only updates rows or fills in forms. Paying for fewer Members usually does more for the bill than any billing toggle, so this is the first decision to make."],
      ["Seeing the yearly price", "The page shows Monthly pricing and Yearly pricing side by side in many currencies. In the USD figures served during this review, Pro fell from $12 to $9 per member a month on yearly billing, and Business also showed a lower yearly rate. Toggle to your own currency in the browser, because the amounts differ by currency and can change, and confirm the total at checkout rather than relying on a quoted figure."],
      ["Getting the most from the trial", "Smartsheet offers 30 days free with no credit card required. That is long enough to build a real project, set up automations and invite the colleagues who will use it. Use the trial to settle the Pro-or-Business question, since Pro is limited to 10 Members, and to test whether dashboards and reports cover what your managers ask for each week."],
      ["Education and nonprofit pricing", "Smartsheet links to an education solutions page from its pricing page, but the page refused automated access during this review, so this guide does not confirm any education or nonprofit discount. If you work at a school or charity, ask Smartsheet sales directly and get any price in writing. Do not rely on third-party coupon sites, which often list expired or invented codes for enterprise software like this."],
      ["Enterprise buying and payment", "Enterprise and Advanced Work Management are custom-priced through sales, and the FAQ says Enterprise subscriptions that meet a minimum fee can be paid by invoice via card, check, ACH or wire. Self-serve plans accept major credit cards and ACH direct debit. Larger organisations negotiating a contract should treat the published yearly rate as a starting point for the conversation."],
    ],
    redeem: [
      "Start Smartsheet's 30-day free trial; no credit card is required.",
      "Count Members versus Contributors and choose Pro (1 to 10 Members) or Business (3+ Members).",
      "Switch the pricing toggle to Yearly pricing and check the total in your currency.",
      "Before the yearly renewal, review your Member count and remove unused seats or cancel in your account.",
    ],
    eligibility: [
      ["Pro", "1 to 10 Members, unlimited Contributors."],
      ["Business", "3 or more Members, unlimited Guests and Contributors."],
      ["Trial", "30 days free, no credit card required."],
    ],
    troubleshooting: [
      ["You need more than 10 Members on Pro", "Move to Business, which is for 3 or more Members."],
      ["The price differs from what you expected", "Prices vary by currency on the page; check the toggle for your billing country."],
    ],
    notes: [
      "Smartsheet pricing page (reviewed 2026-12-22): Monthly pricing and Yearly pricing toggle, with lower per-member prices billed yearly; 30 days free, no credit card required.",
    ],
    faqs: [
      ["Is Smartsheet cheaper if you pay yearly?", "Yes. Smartsheet's pricing page lists a lower per-member monthly price for Pro and Business when billed yearly."],
      ["Does Smartsheet have a free trial?", "Yes. Smartsheet offers 30 days free with no credit card required, which gives time to compare plans before committing to yearly billing."],
      ["Is there a Smartsheet promo code?", "No public promo code is published on Smartsheet's pricing page; yearly billing is the published saving."],
    ],
  },
  {
    slug: "buzzsprout-podcast", name: "Buzzsprout", url: "https://www.buzzsprout.com/pricing",
    searchTitle: "Buzzsprout Discount: Annual Billing Savings & a Free Plan",
    meta: "Buzzsprout pricing checked on the official page: every plan can be paid annually at a discount, Audio is $15 a month billed yearly, plus a free plan.",
    intro: "Buzzsprout says all its plans can be paid annually at a discount, with the Audio plan listed at $15 a month when billed annually. A free plan includes 2 hours of uploads a month, with episodes hosted for 90 days.",
    summary: "Start on the free plan to learn the workflow, then move to an annual paid plan before your first episodes reach the free plan's 90-day hosting limit.",
    best: "The best published Buzzsprout saving is annual billing: the pricing FAQ says every plan can be paid annually for a discount, and the page lists Audio at $15 a month, Audio + Video at $25 and Multi-Podcast from $30 when billed annually. The percentage is not stated. Podcasters who stop publishing can move to the $5 a month Archive plan.",
    related: ["riverside-fm", "descript", "beehiiv", "mailchimp"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Freemium", description: "Buzzsprout is a podcast hosting platform that publishes audio and video podcasts to Apple Podcasts, Spotify, YouTube and other directories.", features: ["Podcast hosting and directory listing", "Video distribution to Apple, Spotify and YouTube", "Automatic transcripts", "Advanced stats", "Cohost AI and Magic Mastering add-ons"], longDescription: "Buzzsprout hosts podcasts and lists them in directories, with an Audio + Video plan that publishes video to Apple Podcasts, Spotify and YouTube. Paid plans include unlimited episodes, advanced stats, a podcast website and automatic transcripts, and are priced by upload hours. Optional add-ons include Cohost AI and Magic Mastering. A free plan covers 2 hours of uploads a month, and all plans can be paid annually for a discount." },
    sources: [
      { label: "Buzzsprout pricing", url: "https://www.buzzsprout.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Annual billing discount on every plan (Audio $15 a month billed annually)", terms: "Buzzsprout's pricing FAQ says all plans have the option to pay annually and receive a discount, and that annual plans include a full year of upload hours. The page lists Audio at $15 per month, Audio + Video at $25 and Multi-Podcast from $30 when billed annually. The size of the discount is not stated on the page.", sourceUrl: "https://www.buzzsprout.com/pricing" },
    ],
    options: [
      ["Annual Audio", "Single audio podcasts", "Up to 72 upload hours a year"],
      ["Annual Audio + Video", "Podcasts publishing video", "Video distribution to Apple Podcasts, Spotify and YouTube"],
      ["Free plan", "Trying podcasting", "Episodes are hosted for 90 days only"],
    ],
    sections: [
      ["Upload hours on annual plans", "Buzzsprout prices plans by upload time. The Audio plan allows up to 72 hours a year, and annual plans include the full year's hours from the start, so a burst of long episodes early in the year is not a problem. Unused hours don't roll over to the next year. If you go over, Buzzsprout keeps publishing and bills the extra time at your plan's hourly rate, billed monthly on an annual plan."],
      ["What the free plan leaves out", "The free plan includes 2 hours of uploads each month, but Buzzsprout only hosts those episodes for 90 days, and it excludes paid add-ons and video distribution. It works well for recording a pilot and learning how directory listings work. It isn't a long-term home for a back catalogue, because older episodes drop off and listeners arriving later will find gaps."],
      ["The Archive plan for paused shows", "If you stop publishing, Buzzsprout offers an Archive plan at $5 a month that keeps the podcast live without new uploads. That is much cheaper than keeping a full plan running during a long break between seasons, and you can switch back to a standard plan when you start recording again. It is a useful alternative to cancelling, which would take the show offline."],
      ["Legacy plans and tax-exempt groups", "Existing customers can keep Legacy plans and their pricing, but downgrading, cancelling or moving the podcast ends that eligibility, so review a Legacy plan carefully before changing anything. Buzzsprout doesn't publish a nonprofit discount; tax-exempt organisations can send a support request with their exemption form, which deals with tax on the bill rather than the plan price."],
      ["Choosing between audio and video", "Audio + Video costs more than Audio but adds publishing to Apple Podcasts, Spotify and YouTube from the same place, at 1080p. If you already record video for YouTube separately, paying for Buzzsprout's video distribution may duplicate work. If you want one upload to reach every platform, the annual Audio + Video plan is the cleaner setup for a single show."],
    ],
    redeem: [
      "Create a free Buzzsprout account; no credit card is required.",
      "Pick Audio, Audio + Video or Multi-Podcast based on media type and yearly upload hours.",
      "Choose Annually on the pricing toggle to get the annual discount.",
      "Before renewal, check upload hours used, and if you are pausing the show, switch to the $5 Archive plan instead of cancelling.",
    ],
    eligibility: [
      ["Annual discount", "Available on all plans."],
      ["Free plan", "2 hours of uploads a month; episodes hosted for 90 days."],
      ["Legacy pricing", "Lost on downgrade, cancellation or moving the podcast."],
    ],
    troubleshooting: [
      ["Older free-plan episodes have disappeared", "The free plan hosts episodes for 90 days; upgrade to a paid plan to keep episodes online."],
      ["You were billed for extra upload time", "Uploads beyond your plan's hours are billed at the plan's hourly rate; choose a larger plan if it happens often."],
    ],
    notes: [
      "Buzzsprout pricing page (reviewed 2026-12-22): all plans can be paid annually for a discount; Audio $15 / month when billed annually; the free plan hosts episodes for 90 days.",
    ],
    faqs: [
      ["Does Buzzsprout have a discount?", "Yes. Buzzsprout says all plans can be paid annually at a discount, with Audio listed at $15 a month billed annually; the percentage isn't stated."],
      ["Is Buzzsprout free?", "Partly. The free plan includes 2 hours of uploads a month, but episodes are hosted for 90 days only."],
      ["Is there a Buzzsprout promo code?", "No public promo code is published on Buzzsprout's pricing page; annual billing is the published saving."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_12: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
