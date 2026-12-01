import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Fifth December batch: brands new to the catalog, reviewed against official pricing,
// program and help pages on 2026-12-01. Promotional prices labelled as current
// promotions are excluded; only standing programs, published codes on the provider's
// own site and billing terms are stated. Where a page does not state something, the
// guide says so.
const REVIEWED_AT = "2026-12-01";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "zoom", name: "Zoom", url: "https://zoom.us/pricing",
    searchTitle: "Zoom Discounts: 50% Off for Nonprofits & Annual Plan Pricing",
    meta: "Zoom savings checked on official pages: 50% off for eligible nonprofits, lower annual prices for Pro and Business, and free Basic plan limits.",
    intro: "Zoom gives verified nonprofits 50% off Zoom Workplace Pro, Business, Webinars and Large Meetings through Zoom Cares. Paying annually also lowers the per-user price of Pro and Business.",
    summary: "Check whether the free Basic plan's 40-minute meetings are enough, then compare annual and monthly billing. Eligible nonprofits should apply through Zoom Cares before buying an annual plan.",
    best: "For nonprofits the biggest published saving is Zoom Cares: 50% off Zoom Workplace Pro, Business, Large Meetings and Webinars on annual plans, for 501(c)(3) organizations and international equivalents with operating budgets of $10 million or less, verified by Goodstack. Everyone else saves by paying annually: Pro is $14.16 per user a month billed annually versus $16.99 monthly, and Business $18.33 versus $21.99.",
    related: ["slack", "loom", "google-workspace", "microsoft-365"],
    profile: { isNew: true, categorySlug: "productivity", pricingModel: "Freemium", description: "Zoom Workplace provides video meetings, team chat, webinars and AI meeting assistance, with a free Basic plan and paid per-user plans.", features: ["Video meetings", "Team chat", "Webinars", "AI meeting summaries", "Cloud recording"], longDescription: "Zoom Workplace combines video meetings, team chat and collaboration tools, with webinars and large meetings available as add-ons. The free Basic plan limits meetings to 40 minutes and 100 participants, while paid plans extend meeting length and add features such as cloud recording. Prices are per user, with lower rates when billed annually. Verified nonprofits can apply for Zoom Cares pricing, and accredited schools buy education bundles through Zoom or its resellers. Compare the meeting length and participant limits you actually need before choosing a plan." },
    sources: [
      { label: "Zoom Cares nonprofit discount", url: "https://www.zoom.com/en/zoom-cares/" },
      { label: "Zoom education pricing", url: "https://zoom.us/pricing/education" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "50% off Zoom Workplace Pro, Business, Webinars and Large Meetings for nonprofits", terms: "Zoom Cares offers 50% off select products on annual plans to 501(c)(3) organizations, public libraries and international equivalents with operating budgets of $10 million or less, verified by Goodstack. Education organizations are excluded and directed to education pricing. Existing customers qualify only if they bought annual plans on Zoom's website.", sourceUrl: "https://www.zoom.com/en/zoom-cares/" },
      { type: "Annual billing", saving: "Lower per-user price with annual billing", terms: "Zoom's pricing page lists Pro at $16.99 per user a month billed monthly or $14.16 billed annually, and Business at $21.99 monthly or $18.33 annually.", sourceUrl: "https://zoom.us/pricing" },
    ],
    options: [
      ["Basic (free)", "Short meetings and occasional use", "40 minutes per meeting and 100 participants"],
      ["Pro or Business, billed annually", "Regular meetings and small teams", "$14.16 or $18.33 per user a month annually"],
      ["Zoom Cares nonprofit pricing", "501(c)(3) or equivalent nonprofits under $10M budget", "50% off select products on annual plans"],
    ],
    sections: [
      ["Check whether Basic is enough", "Zoom's free Basic plan allows meetings of up to 40 minutes with 100 participants, plus limited AI meeting summaries. If your meetings are short or you mainly join other people's meetings, you may not need a paid plan. The moment you host regular meetings longer than 40 minutes, or need cloud recording, a paid plan becomes worthwhile."],
      ["Pay annually for Pro or Business", "The pricing page lists Pro at $16.99 per user a month billed monthly or $14.16 billed annually, and Business at $21.99 monthly or $18.33 annually. That is roughly a sixth cheaper on annual billing. Zoom also mentions quarterly billing and multi-year prepaid packages through sales. Commit annually once you know how many hosts actually need a paid licence."],
      ["Nonprofits should apply through Zoom Cares", "Zoom Cares gives nonprofits 50% off Zoom Workplace Pro, Business, the Large Meeting add-on and Webinars, on annual plans only. Eligibility requires 501(c)(3) status or an officially recognised international equivalent, or a public library, and an operating budget of $10 million or less. Goodstack verifies eligibility and sends purchase instructions. Existing customers can apply only if they bought annual plans through Zoom's website, not through a sales quote."],
      ["Schools buy education bundles instead", "Educational institutions are excluded from Zoom Cares and directed to Zoom One for Education. School and Campus is $10 per user a month billed annually with a minimum order of 20 licences, available through Zoom or its resellers rather than online. Higher education institutions on Enterprise agreements can add free student licences."],
      ["License only the hosts", "Zoom charges per licensed user, but only people who host meetings need a licence; participants join free. Audit which colleagues actually schedule meetings and remove licences from occasional hosts, who can use Basic for short calls. That often saves more than the billing-term discount."],
      ["Use the free plan for occasional hosts", "Not everyone who hosts a meeting needs a paid licence. Colleagues who host only short internal check-ins can stay on Basic, while people running client calls, webinars or long workshops get paid licences. Review licence usage before each annual renewal and reassign idle licences rather than buying new ones."],
    ],
    redeem: [
      "Confirm whether the Basic plan's 40-minute limit affects your meetings.",
      "Nonprofits: apply through Zoom Cares and complete Goodstack verification before buying.",
      "Buy licences only for people who host meetings.",
      "Choose annual billing for Pro or Business; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Nonprofits", "501(c)(3) or international equivalent, or public library, with an operating budget of $10 million or less."],
      ["Products", "The nonprofit discount covers Pro, Business, Large Meetings and Webinars on annual plans."],
      ["Education", "Schools are excluded from Zoom Cares and buy education bundles instead."],
    ],
    troubleshooting: [
      ["An existing account cannot get the nonprofit price", "Zoom Cares covers existing customers only if they bought annual plans on Zoom's website, not through sales."],
      ["Meetings end after 40 minutes", "That is the Basic plan limit; the host needs a paid licence for longer meetings."],
    ],
    notes: [
      "Zoom Cares (reviewed 2026-12-01) offers nonprofits with operating budgets of $10 million or less 50% off select products on annual plans.",
      "Zoom's pricing page lists Pro at $16.99 monthly or $14.16 billed annually, and Business at $21.99 or $18.33.",
      "The free Basic plan limits meetings to 40 minutes and 100 participants.",
    ],
    faqs: [
      ["Does Zoom have a nonprofit discount?", "Yes. Through Zoom Cares, eligible nonprofits with operating budgets of $10 million or less get 50% off Zoom Workplace Pro, Business, Large Meetings and Webinars on annual plans."],
      ["How much does Zoom Pro cost annually?", "Zoom's pricing page lists Pro at $14.16 per user a month billed annually, compared with $16.99 billed monthly."],
      ["Is there a Zoom education discount?", "Schools are excluded from Zoom Cares; they buy Zoom One for Education bundles, such as School and Campus at $10 per user a month billed annually with a 20-licence minimum."],
    ],
  },
  {
    slug: "squarespace", name: "Squarespace", url: "https://www.squarespace.com/pricing",
    searchTitle: "Squarespace Discounts: 50% Student Offer, GIMME10 Code & Free Trial",
    meta: "Squarespace savings checked on official pages: 50% off a first annual plan for students, the GIMME10 code, a 14-day trial and a free first-year domain.",
    intro: "Squarespace offers eligible students 50% off their first annual website plan, and its own coupons page lists the code GIMME10 for 10% off a first annual plan. Every site starts with a 14-day free trial.",
    summary: "Build on the free trial, choose annual billing for the lower price and a free first-year domain, and apply the student discount or the GIMME10 code at checkout if you are eligible.",
    best: "Students at eligible colleges and universities get the best published deal: 50% off the first annual plan purchased on a site, verified through Student Beans. Anyone else can use the code GIMME10 from Squarespace's coupons page for 10% off a first annual website plan. Annual plans also include one year of free domain registration, and Squarespace states annual billing saves up to 36% versus monthly.",
    related: ["wix", "shopify", "hostinger", "canva"],
    profile: { isNew: true, categorySlug: "hosting", pricingModel: "Free Trial", description: "Squarespace is a website builder with designer templates, hosting, domains, online stores and marketing tools in one subscription.", features: ["Website templates", "Hosting and SSL", "Domains", "Online store", "Email marketing"], longDescription: "Squarespace bundles website templates, hosting, domains and commerce tools into a single subscription. Every site starts with a 14-day free trial, and annual plans cost less than monthly and include a year of free domain registration. Plans differ mainly in commerce features and transaction fees, so the right plan depends on whether you sell online. Students can get a discount on a first annual plan through Squarespace's student program, and Squarespace publishes occasional promo codes on its own coupons page. Compare the renewal price, since discounts apply to the first payment." },
    sources: [
      { label: "Squarespace student discount", url: "https://support.squarespace.com/hc/articles/206537277" },
      { label: "Squarespace coupons page", url: "https://www.squarespace.com/coupons" },
      { label: "Squarespace website trial", url: "https://support.squarespace.com/hc/articles/205809808" },
    ],
    savings: [
      { type: "Education offer", saving: "50% off the first annual plan for students", terms: "Squarespace's help center states eligible current full-time students at a college or university get 50% off the first annual plan purchased on a site, verified through Student Beans. Alumni, staff and high school students are excluded; renewals and plan changes are charged at full price, and the discount does not combine with other codes.", sourceUrl: "https://support.squarespace.com/hc/articles/206537277" },
      { type: "Annual billing", saving: "Save up to 36% with annual billing", terms: "Squarespace's pricing page states paying annually saves up to 36% compared with monthly, and annual website plans include one year of free domain registration.", sourceUrl: "https://www.squarespace.com/pricing" },
    ],
    options: [
      ["14-day free trial", "Anyone building a site", "No credit card required; one 7-day extension available"],
      ["Annual plan with GIMME10", "New customers", "10% off a first annual website plan"],
      ["Student discount", "Current full-time college or university students", "50% off the first annual plan"],
    ],
    sections: [
      ["Build the site on the free trial", "Every Squarespace website starts with a 14-day free trial, and no credit card is required. Use it to build your real pages rather than a test site, so you can judge templates and features properly. If you need more time, Squarespace's help center explains you can request a one-time, seven-day extension."],
      ["Pay annually for the lower price and a free domain", "Squarespace's pricing page states paying annually saves up to 36% compared with monthly. Annual website plans also include one year of free domain registration on available domains, which renews at the standard rate afterwards and must be registered within a year. If you plan to keep the site for a year, annual billing is the simplest saving."],
      ["Use the GIMME10 code on a first purchase", "Squarespace's own coupons page lists the code GIMME10 for 10% off an annual website plan, valid for your first purchase only. Enter it on the review order page at checkout. Because it applies to the first purchase, use it when you first upgrade from the trial rather than at renewal."],
      ["Students get 50% off the first annual plan", "Squarespace's help center states eligible students get 50% off the first annual plan purchased on their site. You must be a current full-time student at an eligible college or university, verified through Student Beans. The discount applies to annual plans only, cannot be combined with other codes, and later renewals or plan changes are charged at full price."],
      ["Plan for the renewal price", "Both the student discount and promo codes apply to the first payment. Squarespace's FAQ notes changes take effect at the end of the billing cycle and that cancelled service continues through the paid period. Budget for the regular annual price from the second year, and compare it with Wix or a self-built site if cost matters more than convenience."],
      ["Compare plans by commerce needs", "Squarespace plans differ mainly in commerce features and transaction fees. If you will not sell online, the entry plan is usually enough; if you will, compare the transaction fees on each plan against your expected sales, because a higher plan with lower fees can be cheaper once sales grow."],
    ],
    redeem: [
      "Build your site on the 14-day free trial (no credit card).",
      "Students: verify through Student Beans for the 50% first-year discount; others can use code GIMME10.",
      "Choose an annual plan at checkout and apply the discount on the review order page.",
      "Register the included free domain; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Students", "Current full-time college or university students; alumni, staff and high school students are excluded."],
      ["GIMME10", "10% off an annual website plan, for a first purchase only."],
      ["Free domain", "Included with annual website plans; renews at the standard rate after the first year."],
    ],
    troubleshooting: [
      ["The student discount and GIMME10 will not combine", "Squarespace states the student discount is not valid with other offer codes."],
      ["The renewal was charged at full price", "The student discount and promo codes apply to the first payment only."],
    ],
    notes: [
      "Squarespace's help center (reviewed 2026-12-01) states eligible students get 50% off the first annual plan.",
      "Squarespace's coupons page lists code GIMME10 for 10% off an annual website plan on a first purchase.",
      "Every site starts with a 14-day free trial; the pricing page states annual billing saves up to 36%.",
    ],
    faqs: [
      ["Is there a Squarespace coupon code?", "Yes. Squarespace's own coupons page lists GIMME10 for 10% off an annual website plan, valid for your first purchase only. Enter it on the review order page at checkout."],
      ["Does Squarespace have a student discount?", "Yes. Eligible current full-time college and university students get 50% off their first annual plan, verified through Student Beans."],
      ["How long is the Squarespace free trial?", "Every Squarespace website starts with a 14-day free trial with no credit card required, and you can request a one-time seven-day extension."],
    ],
  },
  {
    slug: "wix", name: "Wix", url: "https://www.wix.com/plans",
    searchTitle: "Wix Discounts: 70% Off for Nonprofits, Student Offer & Free Domain",
    meta: "Wix savings checked on official help pages: 70% off a 2-year plan for nonprofits, 50% off yearly plans for students, a free domain and refunds.",
    intro: "Wix offers nonprofits a 70% discounted rate on a 2-year Premium plan through TechSoup, and students 50% off yearly plans. New Premium plans come with a 14-day money-back guarantee.",
    summary: "Start on the free plan, then choose a yearly or multi-year Premium plan for lower prices and a free domain voucher. Nonprofits and students should claim their program discounts before paying.",
    best: "The largest published discount is for nonprofits: a 70% discounted rate on a 2-year Wix Premium plan for one website, requested through TechSoup, including a free 1-year domain voucher. Wix also states students can save 50% off yearly plans. Yearly plans include a 1-year free domain voucher, longer terms cost less, and new Premium plans have a 14-day money-back guarantee.",
    related: ["squarespace", "shopify", "hostinger", "framer"],
    profile: { isNew: true, categorySlug: "hosting", pricingModel: "Freemium", description: "Wix is a website builder with drag-and-drop design, hosting, domains, online stores and business tools, with a free plan and Premium plans.", features: ["Drag-and-drop editor", "Hosting and domains", "Online store", "Bookings and business apps", "Free plan"], longDescription: "Wix lets you build and host a website with a drag-and-drop editor, templates and business apps for stores, bookings and marketing. The free plan shows Wix ads and uses a Wix subdomain; Premium plans add a custom domain and more resources. Yearly and multi-year plans cost less than monthly and include a free domain voucher for a year. Nonprofits can get a large discount on a 2-year plan through TechSoup, and new Premium plans include a 14-day money-back guarantee. Prices vary by region, so check the price shown for your location." },
    sources: [
      { label: "Wix nonprofit Premium plan discount", url: "https://support.wix.com/en/article/premium-plan-discount-for-charities-or-non-profit-organizations" },
      { label: "Wix Premium plan refunds", url: "https://support.wix.com/en/article/requesting-a-refund-for-a-premium-plan" },
      { label: "Wix free domain voucher", url: "https://support.wix.com/en/article/about-your-free-domain-voucher" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "70% off a 2-year Premium plan for nonprofits", terms: "Wix's help center describes a 70% discounted rate for a 2-year Wix Premium plan to create and host one website, with a free 1-year domain voucher, for TechSoup members in eligible countries. One coupon every 2 years; not for Studio plans or organizations already on Premium. After 2 years it renews at the standard rate unless cancelled.", sourceUrl: "https://support.wix.com/en/article/premium-plan-discount-for-charities-or-non-profit-organizations" },
    ],
    options: [
      ["Free plan", "Testing and simple personal sites", "Wix ads, a Wix subdomain and limited storage"],
      ["Yearly or multi-year Premium", "Sites that need a custom domain", "Lower price than monthly and a free domain voucher"],
      ["Nonprofit 2-year plan", "TechSoup member nonprofits", "70% discounted rate for one website"],
    ],
    sections: [
      ["Start on the free plan", "Wix's free plan lets you build and publish a site, but it shows Wix ads, uses a Wix subdomain and includes limited storage and bandwidth. Use it to build your site before paying. A Premium plan is needed to connect a custom domain, and Wix does not offer a free trial of Premium plans, relying on a money-back guarantee instead."],
      ["Choose a yearly or longer term", "Wix states 2-year and 3-year subscriptions offer savings over yearly or monthly plans, charged upfront and renewing automatically. Yearly and multi-year plans also include a 1-year free domain voucher, which must be claimed within about two months of purchase. Monthly plans do not include the voucher. Prices vary by region, so compare the totals shown for your location."],
      ["Nonprofits get 70% off a 2-year plan", "Wix's help center describes a 70% discounted rate for a 2-year Premium plan to create and host one website, including a free 1-year domain voucher. It is available to TechSoup members in eligible countries, one coupon every 2 years, and not for Studio plans or organizations already on Premium. After two years it renews at the standard rate unless cancelled."],
      ["Students can save on yearly plans", "Wix's current promotions page directs students to the Wix for Students page, stating students can save 50% off yearly plans when upgrading a site, with verification through Student Beans. Check the current terms on that page before upgrading."],
      ["Use the money-back window", "Wix offers a 14-day money-back guarantee for new Premium plans, monthly or yearly, but not for renewals or upgrades, and domain purchases are not refundable. Upgrade when your site is nearly ready so you can test the Premium features within the 14 days."],
      ["Pick the plan by features, not the discount", "Wix's Premium plans differ in storage, ecommerce features and business tools. Choose the lowest plan that covers what your site needs today, since you can upgrade later. A large discount on a plan with features you never use still costs more than a smaller plan at full price."],
    ],
    redeem: [
      "Build your site on the free plan before paying.",
      "Nonprofits: request the 2-year coupon through TechSoup; students: verify through Wix for Students.",
      "Choose a yearly or multi-year plan and claim the free domain voucher within two months.",
      "Test Premium within the 14-day money-back window; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Nonprofits", "TechSoup members in eligible countries; one coupon every 2 years; not for organizations already on Premium."],
      ["Money-back guarantee", "14 days for new Premium plans; not for renewals, upgrades or domains."],
      ["Free domain voucher", "Included with yearly and multi-year plans, not monthly plans."],
    ],
    troubleshooting: [
      ["No free domain voucher appeared", "Vouchers come with yearly or multi-year plans, not monthly plans, and must be claimed within about two months."],
      ["A domain was not refunded", "Wix states domain purchases do not have the 14-day money-back guarantee."],
    ],
    notes: [
      "Wix's help center (reviewed 2026-12-01) describes a 70% discounted rate for a 2-year Premium plan for nonprofits through TechSoup.",
      "New Premium plans have a 14-day money-back guarantee; domains are excluded.",
      "Yearly and multi-year plans include a 1-year free domain voucher.",
    ],
    faqs: [
      ["Does Wix have a nonprofit discount?", "Yes. Wix offers a 70% discounted rate on a 2-year Premium plan for one website to eligible nonprofits through TechSoup, including a free 1-year domain voucher."],
      ["Does Wix offer refunds?", "Yes. New Premium plans have a 14-day money-back guarantee, though renewals, upgrades and domain purchases are excluded."],
      ["Does Wix include a free domain?", "Yearly and multi-year Premium plans include a 1-year free domain voucher, which must be claimed within about two months; monthly plans do not."],
    ],
  },
  {
    slug: "onepassword", name: "1Password", url: "https://1password.com/pricing/business",
    searchTitle: "1Password Discounts: Free for Students, Nonprofit Pricing & Free Trial",
    meta: "1Password savings checked on official pages: two free years for students, nonprofit and journalist discounts, a 14-day free trial and plan prices.",
    intro: "Verified post-secondary students can get 1Password free for two years through the GitHub Student Developer Pack. 1Password also offers discounts for nonprofits and journalists through its sales team.",
    summary: "Try 1Password free for 14 days with no credit card. Students should claim the GitHub Student Pack offer; nonprofits and journalists should contact sales; everyone else should compare yearly plans.",
    best: "Students get the best deal: two free years of 1Password Individual for verified post-secondary students through the GitHub Student Developer Pack, redeemable once. Nonprofits and journalists can ask 1Password's sales team about their discounts. Everyone can try Individual, Families, Teams or Business free for 14 days with no credit card; Business is $8.99 per user a month billed yearly.",
    related: ["github", "google-workspace", "microsoft-365", "slack"],
    profile: { isNew: false, categorySlug: "security", pricingModel: "Free Trial", description: "1Password is a password manager for individuals, families and businesses, with secure vaults, sharing, passkeys and admin controls.", features: ["Password and passkey vaults", "Secure sharing", "Browser and app autofill", "Admin controls", "Breach monitoring"], longDescription: "1Password stores passwords, passkeys and other secrets in encrypted vaults, with autofill across browsers and devices. Personal plans cover individuals and families, while Teams and Business add admin controls and shared vaults. Every plan can be tried free for 14 days without a credit card. Students can get free years through the GitHub Student Developer Pack, and 1Password offers discounts to eligible nonprofits and journalists through sales. Compare the number of users and the admin features you need before choosing a business plan." },
    sources: [
      { label: "1Password for students", url: "https://1password.com/developers/students" },
      { label: "1Password personal pricing and trial", url: "https://1password.com/pricing/personal" },
    ],
    savings: [
      { type: "Education offer", saving: "Two free years for verified post-secondary students", terms: "1Password's student page offers two free years of 1Password Individual to verified post-secondary students through the GitHub Student Developer Pack, redeemable once; active students may afterwards be able to claim a 50% student discount.", sourceUrl: "https://1password.com/developers/students" },
      { type: "Organization offer", saving: "Discounts for eligible nonprofits and journalists", terms: "1Password's business pricing FAQ states it offers discounts for eligible organizations, including nonprofits and journalists, and volume-based pricing, through its sales team. No percentage is published.", sourceUrl: "https://1password.com/pricing/business" },
    ],
    options: [
      ["14-day free trial", "Anyone evaluating 1Password", "No credit card required"],
      ["Student offer", "Verified post-secondary students", "Two free years of Individual via GitHub Student Pack"],
      ["Business, billed yearly", "Organizations", "$8.99 per user a month; nonprofits and journalists can ask sales for discounts"],
    ],
    sections: [
      ["Start with the free trial", "1Password lets you try Individual, Families, Teams Starter Pack and Business free for 14 days, with no credit card required. Use the trial to import your passwords from your browser or previous manager and install the apps on every device you use, so you can judge autofill before paying."],
      ["Students can get two free years", "1Password's student page offers two free years of 1Password Individual to any verified post-secondary student through the GitHub Student Developer Pack. You first join GitHub's student program, then redeem the 1Password offer; it can only be redeemed once and is for Individual accounts, not Families. Afterwards, active students may be able to claim a 50% student discount."],
      ["Nonprofits and journalists should ask sales", "1Password's business pricing FAQ states it offers discounts for eligible organizations, including nonprofits and journalists, as well as volume-based pricing. No percentage or application form is published, so contact 1Password's sales team with your organization's details before buying Business."],
      ["Choose the right business plan", "Teams Starter Pack covers up to 10 users for $24.95 a month billed yearly, while Business is $8.99 per user a month billed yearly with more admin and security controls. For a small team, the Starter Pack can be cheaper than per-user Business; above ten users, compare the features you actually need."],
      ["Use what your organization already provides", "Some universities and employers provide 1Password memberships. 1Password's help center explains how to sign up with an organization's coupon code using your institutional email. Check with your school or company before paying for a personal plan."],
      ["Count users before choosing a business plan", "1Password's business plans are priced per user or as a fixed pack, so count the people who need access, including contractors. Family and personal vaults for employees may be included on some business plans, which can replace separate personal subscriptions. Review active users before each yearly renewal and remove people who have left."],
    ],
    redeem: [
      "Try 1Password free for 14 days with no credit card.",
      "Students: join the GitHub Student Developer Pack and redeem the two free years.",
      "Nonprofits and journalists: contact 1Password sales about discounts before buying.",
      "Choose a yearly plan sized to your users; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Students", "Verified post-secondary students via the GitHub Student Developer Pack; redeemable once, Individual only."],
      ["Nonprofits and journalists", "Discounts available through 1Password's sales team; no percentage published."],
      ["Trial", "14 days for personal and business plans, no credit card required."],
    ],
    troubleshooting: [
      ["The student offer cannot be used for Families", "The GitHub Student Pack offer is for Individual accounts only."],
      ["No nonprofit discount appears at checkout", "Nonprofit and journalist discounts are arranged through 1Password's sales team, not at checkout."],
    ],
    notes: [
      "1Password's student page (reviewed 2026-12-01) offers two free years to verified post-secondary students via the GitHub Student Developer Pack.",
      "The business pricing FAQ states discounts are available for eligible nonprofits and journalists through sales.",
      "Personal and business plans can be tried free for 14 days with no credit card.",
    ],
    faqs: [
      ["Is 1Password free for students?", "Verified post-secondary students can get two free years of 1Password Individual through the GitHub Student Developer Pack, redeemable once."],
      ["Does 1Password have a nonprofit discount?", "Yes. 1Password states it offers discounts for eligible nonprofits and journalists through its sales team; no percentage is published."],
      ["Does 1Password have a free trial?", "Yes. You can try 1Password Individual, Families, Teams Starter Pack or Business free for 14 days with no credit card required."],
    ],
  },
  {
    slug: "zendesk", name: "Zendesk", url: "https://www.zendesk.com/pricing/",
    searchTitle: "Zendesk Discounts: Free for Startups & 20% Off Annual Plans",
    meta: "Zendesk savings checked on official pages: Zendesk for Startups free for 6 months up to 2 years, 20% off annual plans and a 14-day free trial.",
    intro: "Zendesk for Startups gives eligible new customers Zendesk free for a baseline of 6 months, extended up to 2 years through partner VCs and accelerators, for up to 50 agents. Annual plans are 20% off.",
    summary: "Startups should apply before buying. Everyone else should use the 14-day trial, choose the lowest suite that fits, and pay annually.",
    best: "For startups the biggest published saving is Zendesk for Startups: Zendesk free for up to 50 agents, with a baseline of 6 months and extended terms of 1 or 2 years through Zendesk's VC and accelerator partners, for new customers with outside funding up to Series B and fewer than 250 employees. Otherwise, Zendesk shows 20% off annual billing; Suite Team is $55 per agent a month paid yearly versus $69 monthly.",
    related: ["freshdesk", "intercom", "hiver", "hubspot"],
    profile: { isNew: true, categorySlug: "crm-sales", pricingModel: "Free Trial", description: "Zendesk is a customer service platform with ticketing, messaging, help centers, AI agents and agent copilot, priced per agent.", features: ["Ticketing and messaging", "Help center", "AI agents and Copilot", "Workflow automation", "Reporting"], longDescription: "Zendesk provides customer service software for handling tickets, messaging and voice from one workspace, with help centers and AI tools. Plans are priced per agent and cost less when paid yearly. A 14-day free trial gives access to the Suite Professional plan. Startups that are new to Zendesk can apply for its startup program, which offers free access for a baseline period and longer terms through partners. Count the agents who handle tickets and the AI add-ons you need before comparing plans." },
    sources: [
      { label: "Zendesk for Startups", url: "https://www.zendesk.com/startups/" },
    ],
    savings: [
      { type: "Organization offer", saving: "Zendesk free for startups for 6 months, up to 2 years with partners", terms: "Zendesk for Startups offers free access for up to 50 agents: a baseline of 6 months, extended to 1 or 2 years through VC and accelerator partners. Applicants must be new Zendesk customers with outside funding up to Series B, under 10 years old, and with 50 or fewer employees, or 250 or fewer if referred by a partner. No credit card is required upfront.", sourceUrl: "https://www.zendesk.com/startups/" },
      { type: "Annual billing", saving: "20% off with annual billing", terms: "Zendesk's pricing page shows 20% off annual billing; Suite Team is $55 per agent a month paid yearly versus $69 monthly, and Support Team $19 versus $25.", sourceUrl: "https://www.zendesk.com/pricing/" },
    ],
    options: [
      ["14-day free trial", "Teams evaluating Zendesk", "Access to Suite Professional for 14 days"],
      ["Zendesk for Startups", "New, funded startups up to Series B", "Free for 6 months, up to 2 years via partners, up to 50 agents"],
      ["Paid suite, billed yearly", "Established support teams", "20% off versus monthly; per-agent pricing"],
    ],
    sections: [
      ["Apply to the startup program first", "Zendesk for Startups gives eligible companies Zendesk free for up to 50 agents. The baseline program length is 6 months, and extended terms of 1 or 2 years are tied to Zendesk's VC and accelerator partners. You must be a brand-new Zendesk customer with outside funding (angel through Series B), under 10 years old, with 50 or fewer employees, or up to 250 if referred by a partner. No credit card is needed upfront; when the program ends you choose a paid plan."],
      ["Use the trial to pick the right suite", "Zendesk's 14-day free trial gives access to Suite Professional, including Copilot by default. That makes it easy to rely on features you will not buy, so note the features your team actually uses, such as messaging channels, automations or reporting, and pick the lowest suite that covers them."],
      ["Pay annually for 20% off", "The pricing page shows 20% off annual billing. Suite Team is $55 per agent a month paid yearly versus $69 monthly, Suite Professional $115 versus $149, and Support Team $19 versus $25. Commit to annual once your agent count is stable."],
      ["Count agents and AI add-ons", "Zendesk is priced per agent, and AI features such as Copilot are add-ons with their own per-agent price. Count only the people who handle tickets, and add AI tools where they clearly reduce workload. Deflecting common questions with a help center reduces the agents you need, which saves more than any billing discount."],
      ["Compare against Freshdesk and Intercom", "Support platforms price differently: Freshdesk and Zendesk charge per agent, while Intercom mixes seats and usage-based AI resolutions. Model your ticket volume and agent count in each before committing, and include the cost of AI add-ons rather than comparing only base plan prices."],
      ["Reduce ticket volume before adding agents", "Every agent seat adds to the bill, so reducing ticket volume is a direct saving. Build help center articles for your most common questions, use macros for routine replies and route simple requests automatically. Review the top ticket reasons each month before adding another agent."],
    ],
    redeem: [
      "Startups: apply to Zendesk for Startups, through a partner if you have one, before buying.",
      "Start the 14-day trial and note which Suite Professional features you actually use.",
      "Pick the lowest suite that covers those features and count agents carefully.",
      "Choose annual billing for 20% off; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Startups", "New Zendesk customers, outside funding up to Series B, under 10 years old, 50 employees (250 with a partner)."],
      ["Program length", "Baseline 6 months; 1 or 2 years through VC and accelerator partners."],
      ["Annual billing", "20% off compared with monthly billing."],
    ],
    troubleshooting: [
      ["The startup offer is only 6 months", "Longer terms of 1 or 2 years require referral through one of Zendesk's VC or accelerator partners."],
      ["The trial includes features your plan lacks", "The trial runs on Suite Professional; lower plans include fewer features."],
    ],
    notes: [
      "Zendesk for Startups (reviewed 2026-12-01) offers free access for up to 50 agents, with a baseline of 6 months and up to 2 years through partners.",
      "Zendesk's pricing page shows 20% off annual billing.",
      "A 14-day free trial gives access to Suite Professional.",
    ],
    faqs: [
      ["Is Zendesk free for startups?", "Eligible new startups can get Zendesk free for up to 50 agents through Zendesk for Startups, for a baseline of 6 months or up to 2 years via partner VCs and accelerators."],
      ["How much do you save with Zendesk annual billing?", "Zendesk's pricing page shows 20% off annual billing; for example, Suite Team is $55 per agent a month paid yearly versus $69 monthly."],
      ["How long is the Zendesk free trial?", "Zendesk's free trial lasts 14 days and gives access to the Suite Professional plan, with Copilot included by default."],
    ],
  },
  {
    slug: "xero", name: "Xero", url: "https://www.xero.com/us/pricing-plans/",
    searchTitle: "Xero Discounts: 80% Off First 3 Months & Nonprofit Pricing (US)",
    meta: "Xero US savings checked on official pages: 80% off the first 3 months for new customers, a nonprofit discount and regular plan prices.",
    intro: "Xero's US pricing page offers new customers 80% off their plan for the first 3 months with an official code. Eligible nonprofits can claim a discount by raising a case in Xero Central.",
    summary: "New US customers should apply the introductory code when buying their first organization. Nonprofits should claim their discount during the trial or within 31 days of subscribing.",
    best: "For new US customers the largest published saving is 80% off the base Early, Growing or Established plan for the first 3 months, using code DC80325309US when purchasing a first organization on xero.com; Xero says it can change or cancel the offer at any time. Afterwards the regular prices apply: $27, $59 and $97 a month. Nonprofits can claim Xero's nonprofit discount through Xero Central within 31 days of subscribing.",
    related: ["shopify", "baremetrics", "hubspot"],
    profile: { isNew: true, categorySlug: "finance", pricingModel: "Paid", description: "Xero is cloud accounting software for small businesses, with invoicing, bank reconciliation, bill payments, reporting and payroll add-ons.", features: ["Invoicing", "Bank reconciliation", "Bill payments", "Financial reporting", "Payroll add-on"], longDescription: "Xero provides online accounting for small businesses, covering invoicing, bank feeds and reconciliation, bills and financial reporting, with add-ons such as inventory and payroll. US plans are billed monthly and differ by invoicing limits and features. New customers may be offered an introductory discount for their first months, and eligible nonprofits can claim a nonprofit discount by contacting Xero. Compare the plan's limits with your monthly invoices and bills, and include add-on costs, before choosing." },
    sources: [
      { label: "Xero US nonprofit discount", url: "https://www.xero.com/us/small-businesses/non-profit/" },
    ],
    savings: [{ type: "Nonprofit discount", saving: "Nonprofit discount for eligible organizations", terms: "Xero's US nonprofit page states eligible organizations can claim Xero's nonprofit discount by raising a case in Xero Central with evidence of nonprofit status during the free trial or within 31 days of subscribing. The discount amount is set out in Xero Central rather than on the page.", sourceUrl: "https://www.xero.com/us/small-businesses/non-profit/" }],
    options: [
      ["Early", "Very small businesses with few invoices", "$27 a month regular price"],
      ["Growing", "Growing businesses with more transactions", "$59 a month regular price"],
      ["Established", "Businesses needing advanced features", "$97 a month regular price"],
    ],
    sections: [
      ["Apply the introductory code on your first organization", "Xero's US pricing page offers new customers 80% off their plan for the first 3 months, using code DC80325309US when purchasing their first organization on xero.com. It applies to base Early, Growing and Established subscriptions, not add-ons, usage or payment fees, and cannot be combined with other offers. Xero states it can change or cancel the offer at any time, so check the pricing page on the day you buy."],
      ["Budget for the regular price", "After the first 3 months, regular prices apply and plans auto-renew monthly until cancelled: Early is $27 a month, Growing $59 and Established $97. Choose the plan by your monthly invoices, bills and features, not by the introductory price, since the discount ends quickly."],
      ["Nonprofits should claim within 31 days", "Xero's US nonprofit page states eligible organizations can get Xero's nonprofit discount by raising a case in Xero Central with evidence of nonprofit status, during the free trial or within 31 days of subscribing. Xero applies the discount once eligibility is confirmed. Check the discount details in Xero Central and claim promptly, because the window is limited."],
      ["Include add-ons and payment fees", "Xero's optional add-ons cost extra: Inventory Plus is $5 a month on Growing and Established, and Xero Payroll powered by Gusto has its own monthly and per-employee price. Payment fees are not eligible for subscription discounts. Include these in your comparison with other accounting software."],
      ["Use the free onboarding help", "Xero lists free expert setup help on all plans, with coaches free for your first 90 days. Using them to set up bank feeds, invoice templates and reconciliation rules correctly saves time every month, which matters more over a year than the size of the introductory discount."],
      ["Check plan limits against your transactions", "Xero's US plans differ in features and limits such as invoices and bills per month. Count your typical monthly invoices and bills before choosing, because a plan that is too small forces a mid-year upgrade, while a larger plan costs more every month whether you use it or not."],
    ],
    redeem: [
      "Choose the plan that fits your monthly invoices, bills and features.",
      "New US customers: apply code DC80325309US when purchasing your first organization on xero.com.",
      "Nonprofits: raise a case in Xero Central with proof of status within 31 days of subscribing.",
      "Note when the introductory months end; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Introductory offer", "New US customers purchasing their first organization on xero.com; base plans only."],
      ["Nonprofits", "Claim with evidence of nonprofit status during the trial or within 31 days of subscribing."],
      ["Exclusions", "Add-ons, usage and payment fees are not discounted."],
    ],
    troubleshooting: [
      ["The introductory discount did not apply", "It is for new US customers buying their first organization on xero.com and cannot be combined with other offers."],
      ["The nonprofit discount was refused", "Claims must be made during the trial or within 31 days of subscribing, with evidence of nonprofit status."],
    ],
    notes: [
      "Xero's US pricing page (reviewed 2026-12-01) offers new customers 80% off for the first 3 months; Xero can change or cancel the offer at any time.",
      "Regular US prices are $27 for Early, $59 for Growing and $97 for Established a month.",
      "Nonprofits claim Xero's discount through Xero Central within 31 days of subscribing.",
    ],
    faqs: [
      ["Is there a Xero discount code?", "Xero's US pricing page lists code DC80325309US for 80% off the first 3 months for new customers buying their first organization on xero.com; Xero can change or cancel it at any time."],
      ["Does Xero have a nonprofit discount?", "Yes. Eligible US nonprofits can claim Xero's nonprofit discount by raising a case in Xero Central during the trial or within 31 days of subscribing."],
      ["Can I pay for Xero annually?", "Xero's US plans are billed monthly and auto-renew until cancelled; no annual-billing discount was found on the pricing page."],
    ],
  },
  {
    slug: "grammarly", name: "Grammarly", url: "https://www.grammarly.com/plans",
    searchTitle: "Grammarly Discounts: Student, Education & Annual Billing Facts",
    meta: "Grammarly pricing checked on official pages: annual versus monthly billing, education discounts for institutions, and student and refund facts.",
    intro: "Grammarly offers discounts for educational institutions through its sales team, and annual billing costs less per month than monthly. No individual student or nonprofit discount was found on Grammarly's pages.",
    summary: "Start on the free plan, decide whether the paid features justify a subscription, and pay annually if you will use it all year. Students should check whether their institution already provides Grammarly.",
    best: "The published ways to pay less for Grammarly are annual billing, which has a lower monthly price than paying monthly, and institutional licences: Grammarly states it offers discounts for educational institutions through its education sales team. No individual student or nonprofit discount was found. Promotional rates apply to one subscription period and the first seat only, and refunds are issued only if required by law.",
    related: ["linguix", "paperpal", "jenni-ai", "text-blaze"],
    profile: { isNew: true, categorySlug: "productivity", pricingModel: "Freemium", description: "Grammarly is an AI writing assistant that checks grammar, clarity and tone and helps rewrite text across apps and browsers.", features: ["Grammar and spelling checks", "Clarity and tone suggestions", "AI rewriting", "Works across apps and browsers", "Team style guides"], longDescription: "Grammarly checks grammar, spelling, clarity and tone as you write, and its paid plans add AI rewriting and advanced suggestions. It works in browsers, desktop apps and documents. Paid plans cost less per month when billed annually, and educational institutions can arrange discounted licences through Grammarly's sales team. Subscriptions renew automatically at the standard rate, and promotional prices apply to one period only. Decide whether the free plan covers your writing before paying." },
    sources: [
      { label: "Grammarly subscriptions and billing policy", url: "https://support.grammarly.com/hc/en-us/articles/115000090132-Subscriptions-Billing-Policy" },
      { label: "Grammarly refunds", url: "https://support.grammarly.com/hc/en-us/articles/360049189071-About-Grammarly-refunds" },
      { label: "Grammarly for education", url: "https://www.grammarly.com/edu" },
    ],
    savings: [{ type: "Education offer", saving: "Discounts for educational institutions", terms: "Grammarly's plans FAQ states it offers discounts for educational institutions, arranged through its education sales team. No individual student discount was found on Grammarly's pages.", sourceUrl: "https://www.grammarly.com/plans" }],
    options: [
      ["Free plan", "Basic grammar and spelling checks", "No cost; fewer advanced suggestions"],
      ["Paid plan, billed annually", "Regular writers wanting AI rewriting", "Lower monthly price than monthly billing"],
      ["Institutional licence", "Schools and universities", "Discounted pricing through education sales"],
    ],
    sections: [
      ["See whether the free plan covers you", "Grammarly's free plan checks grammar, spelling and basic clarity across apps and browsers. For many students and casual writers that is enough. Use it for a couple of weeks and note which premium suggestions it hints at; pay only if those suggestions would genuinely change your writing."],
      ["Pay annually if you will use it all year", "Grammarly charges monthly, quarterly or annually, and annual billing has a lower monthly price than paying month to month. Subscriptions renew automatically at the standard rate unless cancelled before the end of the billing cycle, so if you only need Grammarly for a project or semester, a shorter term you cancel afterwards can be cheaper."],
      ["Students should check their institution first", "No individual student discount was found on Grammarly's pages; the students page offers the free plan. Grammarly does offer discounts to educational institutions through its education sales team, so check whether your school or university already provides a licence before paying yourself."],
      ["Understand promotions and refunds", "Grammarly's billing policy states promotional offers are valid for one subscription period only and apply to the first seat; the subscription then renews at the standard rate. Its refund article states refunds are issued only if required by law. Treat any promotional price as a first-term discount and budget for the standard renewal."],
      ["Compare with alternatives for your writing", "If you write mainly academic papers, tools focused on academic writing may fit better; for business writing, a style-guide feature for teams may matter more. Compare Grammarly's paid features with alternatives such as Linguix or Paperpal for the kind of writing you actually do."],
      ["Use Grammarly where you write most", "Grammarly works in browsers, desktop apps and documents, but its value depends on where you do most of your writing. Install it in the tools you use daily during the free period. If it rarely triggers useful suggestions in your main writing tools, a paid plan is unlikely to be worth it."],
    ],
    redeem: [
      "Use the free plan and note which premium suggestions you would actually use.",
      "Students: check whether your institution provides a Grammarly licence.",
      "Choose annual billing only if you will use Grammarly all year.",
      "Cancel automatic renewal before the cycle ends if you no longer need it; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Education", "Discounts for educational institutions through Grammarly's sales team."],
      ["Students and nonprofits", "No individual student or nonprofit discount was found."],
      ["Promotions", "Valid for one subscription period and the first seat only."],
    ],
    troubleshooting: [
      ["The renewal price was higher than the first payment", "Grammarly's promotional rates apply to one period only; renewals are at the standard rate."],
      ["A refund was declined", "Grammarly states refunds are issued only if required by law; App Store purchases go through Apple."],
    ],
    notes: [
      "Grammarly's billing policy (reviewed 2026-12-01) states promotional offers are valid for one subscription period and apply to the first seat only.",
      "Grammarly states refunds are issued only if required by law.",
      "Educational institutions can arrange discounts through Grammarly's sales team; no individual student or nonprofit discount was found.",
    ],
    faqs: [
      ["Does Grammarly have a student discount?", "No individual student discount was found on Grammarly's pages. Grammarly offers discounts to educational institutions, so check whether your school provides a licence."],
      ["Can I get a refund from Grammarly?", "Grammarly states that refunds are issued only if required by law, and App Store purchases must be refunded through Apple."],
      ["Is Grammarly cheaper annually?", "Yes. Grammarly's annual billing has a lower monthly price than monthly billing, though subscriptions renew automatically at the standard rate."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_5: DiscountGuideEntry[] = entries.map(entry => ({ reviewedAt: REVIEWED_AT, ...entry }));
