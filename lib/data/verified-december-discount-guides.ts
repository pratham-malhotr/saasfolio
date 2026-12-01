import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Reviewed against each provider's official pricing and help pages on 2026-12-01.
// Only terms stated on those pages are presented as facts; where a page does not
// state something (stacking, a regional price, a program answer), the guide says so.
const REVIEWED_AT = "2026-12-01";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "mailchimp", name: "Mailchimp", url: "https://mailchimp.com/pricing/",
    searchTitle: "Mailchimp Discounts: 15% Nonprofit Rate & 50% Off 12 Months",
    meta: "Mailchimp discounts checked on official pages: 15% for verified nonprofits, a limited-time 50% off for 12 months, and Free plan limits.",
    intro: "Mailchimp publishes a 15% discount for verified nonprofits and charities, and its pricing page currently advertises 50% off paid marketing plans for 12 months as a limited-time offer. Request the nonprofit rate before you buy: Mailchimp does not apply it retroactively.",
    summary: "Size your contact list and monthly sends first, then compare the Free plan limits with the first-year promotional price and the price after it ends. Nonprofits should verify their organization before purchasing a plan.",
    best: "For most new paid accounts the largest published saving is the limited-time 50% off for 12 months on Essentials, Standard or Premium, governed by Mailchimp's promotional offer terms. A verified nonprofit or charity can also request Mailchimp's 15% discount, but must do so before purchasing, because Mailchimp states it cannot provide retroactive discounts or refunds. The pages reviewed do not say whether the two can be combined, so confirm the invoice with Mailchimp's billing team rather than adding the percentages.",
    related: ["mailerlite", "convertkit", "beehiiv", "buttondown"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Freemium", description: "Mailchimp is an email and marketing automation platform with audience management, campaign sending, automations and plan-dependent reporting.", features: ["Email campaigns", "Audience management", "Marketing automations", "Signup forms", "Plan-dependent reporting"] },
    sources: [
      { label: "Mailchimp pricing, promotional offer and Free plan limits", url: "https://mailchimp.com/pricing/" },
      { label: "Mailchimp nonprofit discount requirements", url: "https://mailchimp.com/help/about-nonprofit-discount/" },
      { label: "Mailchimp promotional offer terms", url: "https://mailchimp.com/legal/promotional-offer-terms/" },
    ],
    savings: [{ type: "Nonprofit discount", saving: "15% off for verified nonprofits and charities", terms: "Mailchimp's help article offers 15% to verified nonprofit organizations and charities on a Mailchimp marketing plan. US organizations add their EIN and may be asked for a 501(c)(3) letter; international organizations provide their website. Request it through Billing before purchasing: Mailchimp states it cannot provide retroactive discounts or refunds on past purchases.", sourceUrl: "https://mailchimp.com/help/about-nonprofit-discount/" }],
    options: [
      ["Free plan", "Small lists sending occasionally", "250 contacts and a maximum of 500 sends a month or 250 a day"],
      ["Paid plan on the 50% offer", "Growing lists that need automations or more sends", "The promotional term, offer terms and the price once it ends"],
      ["Paid plan with the nonprofit rate", "Verified nonprofits and charities", "Verification completed before purchase and the final invoice"],
    ],
    sections: [
      ["Start from your list size and send volume", "Mailchimp prices largely by contacts, so count the contacts you will actually keep subscribed and the campaigns you send each month before comparing plans. The Free plan stated on the pricing page is limited to 250 contacts and a maximum of 500 sends a month or 250 a day, and Mailchimp pauses sending when either limit is exceeded. If a single newsletter to your list would already pass those numbers, the Free plan is not a realistic option and the comparison is between paid tiers."],
      ["Read the 50% offer as a first-year price", "The pricing page advertises 50% off for 12 months, labelled a limited-time offer and governed by Mailchimp's promotional offer terms. Treat it as a first-year price, not the ongoing cost: work out what the same plan and contact tier will cost in month thirteen and budget for that. The page states you can cancel or downgrade to the Free plan at any time, which matters if the list does not grow as planned. Check the offer terms page before signing up, since promotional eligibility and duration can change."],
      ["Request the nonprofit discount before you pay", "Mailchimp's help article states that verified nonprofit organizations and charities receive 15%. The order matters: create the account, request the discount through the Billing contact form, and only then purchase a plan, because Mailchimp says it cannot apply the discount retroactively or refund past purchases. US organizations add their EIN and may be asked for their 501(c)(3) letter; international organizations provide a link to their website. Eligibility is decided by the account's primary contact address."],
      ["Plan for the price after the promotion", "Annual prepayment is not published as a self-serve saving on the pricing page: it directs larger lists to call sales for custom pricing and annual plans. That makes the main decision whether the promotional first year, the nonprofit rate or a competitor's standard price gives the lowest total over two years. Compare that figure with MailerLite, Kit or beehiiv at the same contact count rather than the first month's price alone, and export your audience periodically so moving later stays possible."],
    ],
    redeem: [
      "Count active contacts and monthly sends, and check them against the Free plan's 250-contact and 500-send limits.",
      "If you are a nonprofit or charity, create a free account and request the 15% discount through Billing before buying any plan.",
      "Choose the plan and read Mailchimp's promotional offer terms for the current 50% offer before checkout.",
      "Record the promotional end date and the post-promotion price so the renewal is not a surprise.",
    ],
    eligibility: [
      ["Nonprofit status", "Verified nonprofits and charities qualify for 15%; US organizations provide an EIN and possibly a 501(c)(3) letter."],
      ["Timing", "The nonprofit discount must be requested before purchase; Mailchimp does not apply it retroactively."],
      ["Promotional offer", "The 50% for 12 months is a limited-time offer subject to Mailchimp's promotional offer terms."],
    ],
    troubleshooting: [
      ["The nonprofit discount is missing from a plan you already bought", "Mailchimp states it cannot provide retroactive discounts or refunds; contact Billing about future charges."],
      ["Sending stopped on the Free plan", "Mailchimp pauses sending when the 250-contact or monthly/daily send limit is exceeded."],
    ],
    notes: [
      "Mailchimp's pricing page (reviewed 2026-12-01) advertises 50% off for 12 months as a limited-time offer and links to its promotional offer terms.",
      "The nonprofit help article states 15% for verified nonprofits and charities and rules out retroactive discounts.",
      "The Free plan is limited to 250 contacts and a maximum of 500 sends a month or 250 a day; annual plans are offered through sales for larger lists.",
    ],
    faqs: [
      ["Does Mailchimp have a nonprofit discount?", "Yes. Mailchimp's help center states a 15% discount for verified nonprofit organizations and charities, requested through Billing before you purchase a plan."],
      ["Is Mailchimp's 50% off permanent?", "No. The pricing page describes 50% off for 12 months as a limited-time offer under its promotional offer terms; budget for the regular price afterwards."],
      ["Can I combine Mailchimp's nonprofit discount with the 50% offer?", "The pages reviewed do not say. Ask Mailchimp's billing team to confirm the final invoice rather than adding the two percentages."],
    ],
  },
  {
    slug: "calendly", name: "Calendly", url: "https://calendly.com/pricing",
    searchTitle: "Calendly Discounts: Save Up to 20% Yearly & Team Seat Pricing",
    meta: "Calendly pricing checked on official pages: up to 20% off with yearly billing, lower Teams seat prices above 30 seats, Free plan and trial.",
    intro: "Calendly's pricing page states you save up to 20% with yearly billing: 17% on Standard and 20% on Teams. Larger teams on annual Teams billing get a lower per-seat price automatically once they pass 30 seats.",
    summary: "Decide whether one event type on the Free plan is enough, then compare monthly and yearly billing for the seats you need. New users start on a two-week Teams Plus trial and move to Free automatically.",
    best: "The published way to pay less for Calendly is yearly billing, which the pricing page shows saving 17% on Standard ($10 per seat a month billed yearly) and 20% on Teams ($16 per seat a month billed yearly). Teams on annual billing also get automatic volume pricing above 30 seats, falling to $12.00 per seat a month at 301 or more seats. No public coupon code or published nonprofit percentage was found on Calendly's pages.",
    related: ["cal-com", "reclaim-ai", "motion-calendar", "morgen-calendar"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Calendly is a scheduling platform for booking pages, event types, calendar connections and team routing.", features: ["Booking pages", "Event types", "Calendar connections", "Team scheduling", "Plan-dependent integrations"] },
    sources: [
      { label: "Calendly pricing: yearly savings and plan prices", url: "https://calendly.com/pricing" },
      { label: "Calendly Teams seat pricing by team size", url: "https://calendly.com/help/choose-the-right-calendly-plan-for-your-team" },
      { label: "Calendly billing overview and trial", url: "https://calendly.com/help/billing-overview" },
    ],
    savings: [
      { type: "Annual billing", saving: "Up to 20% with yearly billing (17% on Standard, 20% on Teams)", terms: "The pricing page shows Standard at $10 and Teams at $16 per seat a month when billed yearly, labelled Save 17% and Save 20%. Yearly billing is charged for the year; Enterprise starts at $15k a year for 50 seats and is priced separately.", sourceUrl: "https://calendly.com/pricing" },
      { type: "Team discount", saving: "Lower Teams per-seat price above 30 seats on annual billing", terms: "Calendly's help center lists annual Teams pricing of $16.00 per seat a month for 1–30 seats, $14.50 for 31–50, $14.00 for 51–100, $13.50 for 101–200, $13.00 for 201–300 and $12.00 for 301 or more, applied automatically.", sourceUrl: "https://calendly.com/help/choose-the-right-calendly-plan-for-your-team" },
    ],
    options: [
      ["Free plan", "One person with a single meeting type", "One event type and one calendar connection"],
      ["Standard, billed yearly", "Individuals needing several event types and integrations", "Saves 17% versus monthly; check the features you need"],
      ["Teams, billed yearly", "Teams that route or share scheduling", "Saves 20%; per-seat price falls automatically above 30 seats"],
    ],
    sections: [
      ["Check whether the Free plan is enough", "Calendly's Free plan includes one event type and one calendar connection, with a customizable booking page. If you only offer one kind of meeting from one calendar, that may be all you need and there is nothing to discount. The moment you need separate event types, for example a short intro call and a longer consultation, or more than one connected calendar, you are comparing paid plans and the billing choice starts to matter."],
      ["Use yearly billing once the plan is settled", "The pricing page states savings of up to 20% with yearly billing: Standard is $10 per seat a month and Teams $16 per seat a month when billed yearly, labelled 17% and 20% savings. Yearly billing commits you for the year, so use the monthly plan or the trial to confirm the features first. Count seats carefully: the saving applies per seat, and seats you do not use still cost money for the whole term."],
      ["Let team size work for you", "Calendly's help center publishes annual Teams pricing that steps down as a team grows: $16.00 per seat a month up to 30 seats, then $14.50, $14.00, $13.50, $13.00 and finally $12.00 per seat at 301 or more seats. The billing help states that annual Teams plans get this discount automatically above 30 seats. Teams Plus follows the same tiers at a higher price. For a growing team, model the total at your expected size for the next year rather than today's headcount."],
      ["Use the trial to test, not to decide the term", "New Calendly users start with a free two-week trial of Teams Plus and move to the Free plan automatically afterwards, with no action needed. Use those two weeks to test routing, integrations and the event types you would actually run, then choose the plan and billing period. Enterprise starts at $15k a year for 50 seats and is priced in USD only, so larger organizations should request a quote rather than extrapolating from per-seat prices."],
    ],
    redeem: [
      "Confirm whether the Free plan's one event type and one calendar connection cover your scheduling.",
      "Use the two-week Teams Plus trial to test the features you would pay for.",
      "Choose Standard or Teams and select yearly billing on the pricing page for the published saving.",
      "For teams above 30 seats, check the annual tier price that applies to your seat count before checkout; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["Billing period", "The published 17% and 20% savings require yearly billing."],
      ["Team size", "Annual Teams volume pricing applies automatically above 30 seats."],
      ["Enterprise", "Enterprise starts at $15k a year for 50 seats and is quoted separately."],
    ],
    troubleshooting: [
      ["Your account moved to Free after two weeks", "That is the documented trial behaviour: new users move from the Teams Plus trial to Free automatically."],
      ["The per-seat price did not drop", "Volume pricing applies to annual Teams plans above 30 seats; check your plan, billing period and seat count."],
    ],
    notes: [
      "Calendly's pricing page (reviewed 2026-12-01) shows Save up to 20%, with Standard at $10 and Teams at $16 per seat a month billed yearly.",
      "The help center lists annual Teams per-seat prices that step down as the team grows beyond 30 seats and says discounts apply automatically.",
      "New users get a two-week Teams Plus trial; the pricing page FAQ addresses nonprofit pricing, but no published nonprofit percentage was verified.",
    ],
    faqs: [
      ["How much do you save with Calendly annual billing?", "The pricing page states up to 20%: 17% on Standard ($10 per seat a month billed yearly) and 20% on Teams ($16 per seat a month billed yearly)."],
      ["Does Calendly have a nonprofit discount?", "Calendly's pricing FAQ addresses nonprofit pricing, but no published percentage was verified on its pages. Ask Calendly directly before purchasing."],
      ["Is there a Calendly free trial?", "Yes. Calendly's billing help states new users start with a free two-week trial of Teams Plus and then move to the Free plan automatically."],
    ],
  },
  {
    slug: "shopify", name: "Shopify", url: "https://www.shopify.com/pricing",
    searchTitle: "Shopify Discounts: Free Trial, Intro Pricing & Yearly Savings",
    meta: "Shopify savings checked on official pages: free trial with reduced first-3-month pricing, cheaper yearly billing and new-merchant credits.",
    intro: "Shopify's pricing page offers a short free trial followed by a reduced price for the first three months, and its yearly billing has a lower effective monthly rate than paying monthly. Trial length and promotional pricing vary by store location.",
    summary: "Use the trial and the reduced first months to build and test the store, then decide between monthly and yearly billing once the plan is clear. New merchants can also earn subscription credits during their first six months.",
    best: "For a new store the most valuable published offer is Shopify's trial followed by reduced pricing for the first three months; the exact amount depends on the store's location, so check the current offer on Shopify's pricing or free-trial page. After that, yearly billing lowers the effective monthly rate: on the pricing table reviewed, yearly prices for Basic, Grow and Advanced were about 25% below the monthly prices (our calculation; Shopify does not publish a percentage). No public coupon code, startup, nonprofit or education program was found on Shopify's pages.",
    related: ["mailchimp", "mailerlite", "canva"],
    profile: { isNew: false, categorySlug: "ecommerce", pricingModel: "Free Trial", description: "Shopify is an e-commerce platform for building an online store, managing products and orders, and taking payments online and in person.", features: ["Online store builder", "Product and order management", "Shopify Payments", "Point of sale", "App ecosystem"] },
    sources: [
      { label: "Shopify pricing: plans, trial and yearly billing", url: "https://www.shopify.com/pricing" },
      { label: "Shopify free trial and promotional pricing rules", url: "https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/free-trial" },
      { label: "Shopify offers for new merchants", url: "https://help.shopify.com/en/manual/your-account/manage-billing/offers" },
    ],
    savings: [{ type: "Annual billing", saving: "Lower effective monthly rate when you pay yearly", terms: "Shopify's help states that annual billing charges the full year upfront and presents a lower effective monthly rate than month-to-month billing. On the pricing table reviewed, yearly Basic, Grow and Advanced prices were about 25% below monthly (our calculation from the displayed prices; amounts shown vary by region).", sourceUrl: "https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/free-trial" }],
    options: [
      ["Trial then reduced first months", "Anyone building and testing a new store", "Current trial length and introductory price for your location"],
      ["Monthly billing", "Stores still validating demand", "Flexibility to change or cancel versus a higher monthly rate"],
      ["Yearly billing", "Stores confident in their plan for a year", "Full year paid upfront at a lower effective monthly rate"],
    ],
    sections: [
      ["Use the trial and the reduced months to build", "Shopify's pricing page offers a short free trial followed by a reduced price for the first three months; when reviewed it read 'Try 3 days free' followed by a low monthly price for three months, shown in local currency. Shopify's help states that trial length and pricing vary by store location and that promotional pricing is only available to eligible merchants on eligible plans. Use this window to build the catalog, test checkout and payments, and confirm the plan you need, because Shopify does not extend or reset trials or promotional pricing."],
      ["Pick the plan by what the store needs", "The pricing table compares Basic, Grow and Advanced, with Plus quoted separately for larger businesses. Choose by the features and staff accounts the store actually needs, not by the introductory price, since the reduced months end and the regular rate applies. If you sell in person, the point-of-sale add-on is priced per location on top of the plan, so include it in the comparison from the start."],
      ["Switch to yearly once the store is proven", "Shopify's help explains that annual billing charges the full year upfront with a lower effective monthly rate than month-to-month billing. On the pricing table reviewed, yearly prices for Basic, Grow and Advanced were about 25% below the monthly prices; that is our calculation from the displayed figures, not a percentage Shopify publishes, and the prices shown vary by region. Moving to yearly makes sense once sales justify committing to the plan for twelve months."],
      ["Claim new-merchant credits early", "Shopify's offers help describes subscription credits for new merchants. During the first six months, the rewards promotion pays 1% back on transactions processed through Shopify Payments and 0.5% on other payment providers, up to a cap per plan (examples given: up to $5,000 USD on Basic, $7,500 on Grow and $10,000 on Advanced). New merchants can also earn credits for buying, transferring or connecting a domain within 180 days of creating the store. Both are limited to new merchants and governed by their own terms."],
    ],
    redeem: [
      "Start the free trial from Shopify's pricing page and note the introductory price shown for your store's location.",
      "Build and test the store during the trial and reduced-price months; Shopify does not extend or reset them.",
      "Set up Shopify Payments and connect or buy a domain early to qualify for new-merchant credits.",
      "Once the plan is settled, compare yearly and monthly billing and switch to yearly if the store will run for twelve months; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["New merchants", "Promotional pricing, rewards credits and domain credits are for new merchants on eligible plans."],
      ["Location", "Trial length and introductory pricing vary by store location."],
      ["Billing period", "The lower effective rate requires paying for the full year upfront."],
    ],
    troubleshooting: [
      ["The trial or reduced price ended early", "Shopify states it does not extend or reset free trials or promotional pricing."],
      ["Credits are not appearing", "Rewards and domain credits apply only to new merchants and within their stated windows, such as 180 days for the domain offer."],
    ],
    notes: [
      "Shopify's pricing page (reviewed 2026-12-01) offered a short free trial followed by reduced pricing for three months, shown in local currency.",
      "Help pages state trial and promotional pricing vary by location and are not extended or reset; annual billing has a lower effective monthly rate.",
      "The new-merchant rewards promotion pays 1% back on Shopify Payments and 0.5% on other providers for the first six months, up to a per-plan cap.",
    ],
    faqs: [
      ["Is there a Shopify discount code?", "No public Shopify coupon code was found. The published savings are the trial with reduced first-month pricing, yearly billing and new-merchant credits."],
      ["How much cheaper is Shopify yearly billing?", "Shopify says yearly billing has a lower effective monthly rate. On the pricing table reviewed it was about 25% below monthly for Basic, Grow and Advanced (our calculation; prices vary by region)."],
      ["Does Shopify have a nonprofit or student discount?", "No startup, nonprofit or education program was found on Shopify's pricing or billing help pages."],
    ],
  },
  {
    slug: "digitalocean", name: "DigitalOcean", url: "https://www.digitalocean.com/pricing",
    searchTitle: "DigitalOcean Discounts & Credits: What's Actually Available",
    meta: "DigitalOcean credits checked on official pages: the current new-user credit, the paused startup program and how the referral program works.",
    intro: "DigitalOcean's pricing page currently describes a $5 credit valid for 90 days, not the larger credits many coupon sites still advertise. Its startup program is paused for new applicants until early 2027.",
    summary: "Treat old promo codes with caution and check the credit shown when you sign up. For lower ongoing costs, size resources correctly and use the free tiers for static sites and the container registry.",
    best: "The credit DigitalOcean currently describes on its pricing page is $5, valid for 90 days, with your card charged only after the credit is used or expires. Larger credits advertised elsewhere were not found on DigitalOcean's own pages, and its Hatch startup program is paused for new applicants until an updated program launches in early 2027. The referral program pays the referrer $25 once the new customer spends $25; DigitalOcean does not state a dollar credit for the person referred.",
    related: ["hostinger", "namecheap", "sentry", "github"],
    billingModel: "usage",
    profile: { isNew: false, categorySlug: "hosting", pricingModel: "Paid", description: "DigitalOcean is a cloud platform offering virtual machines (Droplets), managed databases, App Platform, object storage and GPU infrastructure billed by usage.", features: ["Droplets (virtual machines)", "App Platform", "Managed databases", "Spaces object storage", "GPU Droplets"] },
    sources: [
      { label: "DigitalOcean pricing and the free credit FAQ", url: "https://www.digitalocean.com/pricing" },
      { label: "DigitalOcean Startups (Hatch) program status", url: "https://www.digitalocean.com/hatch" },
      { label: "DigitalOcean referral program", url: "https://www.digitalocean.com/referral-program" },
    ],
    options: [
      ["New account with the current credit", "Trying DigitalOcean on a small project", "The credit shown at signup and its 90-day expiry"],
      ["Free tiers", "Static sites and small container workflows", "Three free static sites and a free single-repository registry"],
      ["Startup program", "Eligible funded startups", "Applications paused until the updated program launches in early 2027"],
    ],
    sections: [
      ["Check the credit you will actually get", "DigitalOcean's pricing FAQ describes a $5 credit valid for 90 days and states that your card is charged only after the credits are used or the credit period ends. Many coupon sites still list larger sign-up credits, and DigitalOcean's old free-trial offer address now redirects to its homepage, so do not plan a project around a credit you have not seen confirmed in your own account at signup. Any unused credit is lost after the 90 days."],
      ["Know the startup program's status", "DigitalOcean's Hatch page states that applications for the current cohort are paused while an updated program is prepared for early 2027. When it was open, it offered credits for 12 months through approved partners, standard-tier support, and partner perks, and it prioritized AI-native startups that had raised $10 million or less, excluding service businesses such as agencies and consultancies. It was for new team accounts that had not used prior DigitalOcean credits, so avoid spending other credits if you plan to apply when it reopens."],
      ["Understand what the referral program gives", "The referral program pays the referrer $25 after the person they referred spends their first $25. The referral page does not state a specific dollar credit for the new customer, so a referral link is not a guaranteed discount for you. If someone offers you a referral link with a promised credit, confirm the credit appears in your account before relying on it."],
      ["Lower the bill by sizing, not codes", "Because DigitalOcean bills by usage, the lasting savings come from the resources you run. The pricing page lists free static-site hosting for three sites and a free container registry with one repository and 500 MiB of storage. Start with the smallest Droplet or App Platform size that handles your load, watch bandwidth, and destroy idle resources, since you pay for what is provisioned. Compare a full month's estimate with a managed host such as Hostinger before committing."],
    ],
    redeem: [
      "Create an account and confirm the credit amount and expiry shown in your billing dashboard.",
      "Use the credit within 90 days on the project you are evaluating; unused credit expires.",
      "Deploy static sites on the free tier where possible and size Droplets or apps to actual load.",
      "If you are an eligible startup, check the Hatch page for the 2027 relaunch before using other credits; before renewal, check the renewal price and whether the plan still fits.",
    ],
    eligibility: [
      ["New-user credit", "The pricing FAQ describes a $5 credit valid for 90 days; eligibility details are shown at signup."],
      ["Startup program", "Paused for new applicants; when open it required $10 million or less raised and excluded service businesses."],
      ["Referral", "The referrer earns $25 after the referred customer spends $25; no referred-user credit amount is stated."],
    ],
    troubleshooting: [
      ["A promo code for a large credit did not work", "Larger sign-up credits were not found on DigitalOcean's own pages; the pricing FAQ describes a $5 credit for 90 days."],
      ["You were charged before the credit seemed used", "The FAQ states charges begin after the credit is used or the 90-day period ends, whichever comes first."],
    ],
    notes: [
      "DigitalOcean's pricing FAQ (reviewed 2026-12-01) describes a $5 credit valid for 90 days; the former free-trial offer URL redirects to the homepage.",
      "The Hatch startup program page states applications are paused, with an updated program scheduled for early 2027.",
      "The referral program pays the referrer $25 after the referred customer spends $25; no referred-user dollar credit is stated.",
    ],
    faqs: [
      ["Does DigitalOcean still give $200 in free credit?", "That offer was not found on DigitalOcean's own pages. Its pricing FAQ currently describes a $5 credit valid for 90 days; check the credit shown at signup."],
      ["Is the DigitalOcean startup program open?", "No. The Hatch page states applications are paused while an updated program is prepared for early 2027."],
      ["What does a DigitalOcean referral link give me?", "The referral page states the referrer earns $25 after you spend $25. It does not state a specific credit for the person referred."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES: DiscountGuideEntry[] = entries.map(entry => ({ reviewedAt: REVIEWED_AT, ...entry }));
