import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Fourteenth December batch: refreshed guides for AI assistant, meeting and
// research brands whose earlier automated source checks lapsed (a figure was no
// longer found on the official page, or the page refused the verifier). Every
// figure was re-read on the provider's own pricing, help, startup or coupon pages
// on 2026-12-22. Figures that only appear in browser-rendered or collapsed content
// are stated in the prose and attributed to the page, never in the checked savings
// or source notes. Seasonal and time-limited sales (Otter's head-start sale,
// TypingMind's weekly lifetime-deal discount, ChatGPT's closed back-to-school
// offer) are excluded.
const REVIEWED_AT = "2026-12-22";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "chatgpt", name: "ChatGPT", url: "https://chatgpt.com/pricing",
    searchTitle: "ChatGPT Discount: $8 Nonprofit Seats & Annual Business",
    meta: "ChatGPT discounts checked on OpenAI's pages: nonprofit Business seats at $8 a month billed annually, and $20 instead of $25 with annual Business billing.",
    intro: "OpenAI's help center lists two real ways to pay less for ChatGPT. Eligible nonprofits get ChatGPT Business Standard seats for $8 per user a month billed annually ($10 billed monthly), and any Business workspace pays $20 instead of $25 per Standard seat by choosing annual billing.",
    summary: "Individuals have no annual option: Plus is $20 a month, billed monthly. Teams save by committing to annual Business billing, and verified nonprofits should get approved through OpenAI for Nonprofits before they buy seats.",
    best: "The deepest published ChatGPT saving is OpenAI for Nonprofits: verified nonprofits pay $8 per Business Standard seat a month billed annually or $10 monthly, and larger nonprofits can ask sales about up to 75% off ChatGPT Enterprise. Other teams save by choosing annual Business billing, which cuts a Standard seat from $25 to $20 a month and a Premium seat from $125 to $100. Plus stays $20 a month with no annual plan.",
    related: ["claude-ai", "notion", "typingmind", "jenni-ai"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "ChatGPT is OpenAI's AI assistant for writing, analysis, coding and research, available free and on paid individual, team and enterprise plans.", features: ["Conversational AI assistant", "File and data analysis", "Image generation", "Custom GPTs", "Team workspaces on Business"] },
    sources: [
      { label: "OpenAI for Nonprofits (help center)", url: "https://help.openai.com/en/articles/9359041-openai-for-nonprofits" },
      { label: "ChatGPT Business overview and seat pricing", url: "https://help.openai.com/en/articles/8792828" },
      { label: "What is ChatGPT Plus?", url: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus" },
      { label: "ChatGPT for Teachers", url: "https://help.openai.com/en/articles/12844995-chatgpt-for-teachers" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "$8 per Business Standard seat a month billed annually ($10 monthly) for nonprofits; up to 75% off Enterprise via sales", terms: "OpenAI for Nonprofits prices ChatGPT Business Standard seats at $8 per user a month billed annually or $10 billed monthly. Premium seats are not discounted, and in a mixed workspace only Standard seats get the nonprofit price. Goodstack validates eligibility. Larger nonprofits ready for a large deployment can contact sales about up to 75% off ChatGPT Enterprise.", sourceUrl: "https://help.openai.com/en/articles/9359041-openai-for-nonprofits" },
      { type: "Annual billing", saving: "$20 instead of $25 per Standard seat, and $100 instead of $125 per Premium seat, with annual Business billing", terms: "OpenAI's Business overview lists Standard seats at $25 per user a month billed monthly or $20 billed annually, and Premium seats at $125 monthly or $100 annually. A workspace can start with one paid seat. Pricing may vary by country and currency.", sourceUrl: "https://help.openai.com/en/articles/8792828" },
    ],
    options: [
      ["Plus, billed monthly", "One person who uses ChatGPT most days", "$20 a month; OpenAI offers no annual Plus plan"],
      ["Business, billed annually", "Teams that want a shared, managed workspace", "Standard seats at $20 a month each instead of $25"],
      ["OpenAI for Nonprofits", "Verified nonprofits", "Approval first, then Standard seats at $8 a month billed annually"],
    ],
    sections: [
      ["What changed in OpenAI's nonprofit pricing", "OpenAI no longer describes its nonprofit offer for small teams as a percentage. The help center now quotes a flat price: ChatGPT Business Standard seats cost $8 per user a month on an annual plan or $10 on a monthly plan for approved nonprofits. The up to 75% figure still exists, but the help center ties it to ChatGPT Enterprise for larger nonprofits that contact sales. If an older article promised your charity three quarters off a Business plan, plan around the flat seat price instead."],
      ["Getting approved before you pay", "The order matters. A nonprofit that is not yet on Business fills in OpenAI's short form with the email it will use for the workspace, waits for Goodstack to validate its status, then creates the account and subscribes; the discount should appear on Standard seats at checkout. An existing Business workspace applies with the account email and gets a prorated discount for the current billing cycle. If checkout still shows the regular price, OpenAI asks you to stop before subscribing and contact support with your approval confirmation."],
      ["Annual Business billing for everyone else", "Companies that do not qualify as nonprofits save by committing for a year. A Standard seat is $25 a month on monthly billing and $20 on annual billing, and Premium seats, which carry higher ChatGPT and Codex usage limits, drop from $125 to $100. Seats are capacity you assign, so you can buy a few Standard seats and one Premium seat for a heavy user. Only lock in a year once you know roughly how many people will use the workspace every week."],
      ["Plus and Pro are monthly only", "For personal accounts there is no billing-period discount to find. OpenAI's Plus article prices the plan at $20 a month and states that it does not support annual billing or paying for several months in advance. The practical saving is timing: Plus renews monthly until you stop it in Settings, and cancelling stops future renewals without refunding the current charge, so cancel before the renewal date in months you will not use it."],
      ["Teachers, students and closed offers", "OpenAI runs ChatGPT for Teachers, a free workspace for verified US K-12 teachers, staff and district administrators that its help center says is free through June 2028; it is not for students. A back-to-school offer of free Plus months for US college students closed to new claims on October 31, 2026, so it is not a current discount. Outside those programs, no general student price appears on OpenAI's pages."],
    ],
    redeem: [
      "Decide whether one person needs Plus or whether several people need a shared Business workspace.",
      "Nonprofits: submit OpenAI's nonprofit form with the workspace email and wait for Goodstack validation before buying seats.",
      "Business buyers: choose Standard or Premium seats and select annual billing to get the lower per-seat price.",
      "Before each renewal, compare the seats you pay for with active users and check the next invoice shows any nonprofit discount on Standard seats.",
    ],
    eligibility: [
      ["Nonprofit Business pricing", "Nonprofits validated by Goodstack; applies to Business Standard seats only, not Premium."],
      ["Nonprofit Enterprise discount", "Larger nonprofits ready for large-scale deployment, arranged with OpenAI's sales team; up to 75% off."],
      ["ChatGPT for Teachers", "Verified staff of accredited US K-12 schools or districts; not available to students."],
    ],
    troubleshooting: [
      ["Your approved nonprofit discount is missing at checkout", "Sign in as the approved purchaser, check that the seats are Standard, and contact OpenAI Support with your approval before selecting Subscribe; you do not need to reapply."],
      ["You cannot find an annual option for Plus", "OpenAI does not offer annual billing or multi-month prepayment for Plus; annual pricing exists only for Business and Enterprise."],
    ],
    notes: [
      "OpenAI for Nonprofits help article (reviewed 2026-12-22): Business Standard seats cost $8 per user a month billed annually or $10 billed monthly for nonprofits; up to 75% off Enterprise for larger nonprofits through sales.",
      "ChatGPT Business overview: Standard seats are $25 per user a month billed monthly or $20 billed annually; Premium seats are $125 monthly or $100 annually.",
      "What is ChatGPT Plus?: Plus costs $20 a month, billed monthly, with no annual billing option.",
    ],
    faqs: [
      ["Does ChatGPT have a nonprofit discount?", "Yes. Through OpenAI for Nonprofits, approved nonprofits pay $8 per Business Standard seat a month billed annually or $10 monthly, and larger nonprofits can ask sales about up to 75% off Enterprise."],
      ["Is there an annual discount on ChatGPT Plus?", "No. OpenAI states it does not support annual billing or paying several months ahead for Plus, which is $20 a month and renews monthly until cancelled."],
      ["How much does annual billing save on ChatGPT Business?", "A Standard seat costs $20 a month on annual billing instead of $25 monthly, and a Premium seat $100 instead of $125, according to OpenAI's help center."],
      ["Is there a ChatGPT student discount?", "Not currently. The back-to-school free Plus offer for US college students closed on October 31, 2026; ChatGPT for Teachers is free for verified US K-12 staff, not students."],
    ],
  },
  {
    slug: "zoom", name: "Zoom", url: "https://zoom.us/pricing",
    searchTitle: "Zoom Discount: 50% Off for Nonprofits + Annual Pricing",
    meta: "Zoom discounts checked on Zoom's own pages: 50% off select annual plans for nonprofits with budgets of $10 million or less, plus lower annual pricing.",
    intro: "Zoom's support center confirms the Zoom for Nonprofits program: verified nonprofits with operating budgets of $10 million or less get 50% off Zoom Workplace Pro, Business, the Large Meeting add-on and Webinars on annual plans. Everyone else saves by paying annually, which the pricing page shows as $14.16 instead of $16.99 per user a month for Pro.",
    summary: "Nonprofits should get verified through Goodstack before buying or renewing, and must be on annual billing. Other buyers should license only the people who host meetings and choose annual billing once that number is stable.",
    best: "The biggest published Zoom saving is the Zoom for Nonprofits discount: 50% off Workplace Pro, Workplace Business, Large Meetings and Webinars on annual plans, for 501(c)(3) nonprofits or equivalents with budgets of $10 million or less, verified by Goodstack. For everyone else, annual billing is the lever: the pricing page lists Pro at $14.16 per user a month billed annually versus $16.99 monthly, and Business at $18.33 versus $21.99.",
    related: ["slack", "loom", "google-workspace", "microsoft-365"],
    profile: { isNew: true, categorySlug: "productivity", pricingModel: "Freemium", description: "Zoom Workplace provides video meetings, team chat, webinars and AI meeting assistance, with a free Basic plan and paid per-user plans.", features: ["Video meetings", "Team chat", "Webinars", "AI meeting summaries", "Cloud recording"], longDescription: "Zoom Workplace combines video meetings, team chat and collaboration tools, with webinars and large meetings available as add-ons. The free Basic plan limits meetings to 40 minutes and 100 participants, while paid plans extend meeting length and add features such as cloud recording. Prices are per user, with lower rates when billed annually. Verified nonprofits can apply for Zoom Cares pricing, and accredited schools buy education bundles through Zoom or its resellers. Compare the meeting length and participant limits you actually need before choosing a plan." },
    sources: [
      { label: "Subscribing to Zoom as a nonprofit organization (Zoom Support)", url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0080298" },
      { label: "Zoom Cares nonprofit program", url: "https://www.zoom.com/en/zoom-cares/" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "50% off Zoom Workplace Pro, Business, Large Meetings and Webinars on annual plans for nonprofits with budgets of $10 million or less", terms: "Zoom's support article says the 50% discount covers annual subscriptions to Workplace Pro, Workplace Business, the Large Meeting add-on (up to 1,000 participants) and Zoom Webinar (up to 5,000 attendees). Organisations need 501(c)(3) status or an officially recognised international equivalent, verified by Goodstack. Schools, healthcare organisations, government agencies, 501(c)(4) and 501(c)(6) groups are excluded, as are customers who bought through a direct sales quote.", sourceUrl: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0080298" },
      { type: "Annual billing", saving: "Lower per-user price when Pro or Business is billed annually", terms: "Zoom's pricing page shows Pro at $16.99 per user a month billed monthly or $14.16 billed annually, and Business at $21.99 or $18.33. The prices load in the browser, so confirm them in your region and currency before buying.", sourceUrl: "https://zoom.us/pricing" },
    ],
    options: [
      ["Basic (free)", "People who mostly join meetings or host short ones", "Meetings are capped at 40 minutes on the pricing page"],
      ["Pro or Business, billed annually", "Regular hosts and small teams", "Annual billing lowers the per-user monthly price"],
      ["Zoom for Nonprofits", "501(c)(3) or equivalent nonprofits with budgets up to $10 million", "50% off select products, annual plans only, after Goodstack verification"],
    ],
    sections: [
      ["How Zoom's nonprofit verification works", "Zoom hands eligibility checks to Goodstack. From the Zoom Cares page you pick your operating budget; if it is $10 million or less you are taken to a verification flow that asks for your country, the organisation's legal name, your name and an official organisation email that matches your Zoom account. Goodstack emails next steps within two to three business days and supplies a coupon you apply when purchasing or renewing. Start this well before a renewal date rather than the week it falls due."],
      ["Who is excluded from the 50% discount", "The exclusion list is long, so read it before applying. K-12 schools, universities and teaching hospitals are directed to Zoom for Education instead. Public and private hospitals, clinics and other healthcare providers are excluded, as are government agencies and nonprofits registered as 501(c)(4) or 501(c)(6). Any account bought through a direct sales quote is also ineligible, which catches organisations that once negotiated with a Zoom representative."],
      ["Switching an existing subscription", "What happens to an existing plan depends on how you bought it. An annual plan bought online with no discount can take the coupon immediately; Zoom cancels the old subscription and credits the unused amount to the new term. A monthly plan has to move to annual billing first. If a marketing coupon is already on the account, you must cancel and resubscribe, and a TechSoup discount simply runs to the end of its term before the Goodstack discount applies at renewal."],
      ["Annual billing for everyone else", "Zoom's pricing page, which renders its prices in the browser, shows Pro at $16.99 per user a month on monthly billing and $14.16 on annual billing, with Business at $21.99 and $18.33. That gap is roughly a sixth of the monthly price. Because the annual price is a commitment for every licensed user, count the people who actually host meetings first; colleagues who only join calls never need a paid licence at all."],
      ["Keeping licence costs down at renewal", "Nonprofits can add licences to their existing Pro or Business base plan and keep the discount while the coupon is active, but cannot move from Pro to Business at the discounted rate, so pick the right tier up front. Zoom does not refund subscription costs paid before you proved eligibility. Before each renewal, review which hosts used their licence, drop idle ones, and confirm the next invoice still carries the nonprofit coupon."],
    ],
    redeem: [
      "List the people who host meetings; participants who only join calls do not need paid licences.",
      "Nonprofits: start verification from the Zoom Cares page and wait for Goodstack's coupon before buying or renewing.",
      "Choose annual billing for Pro or Business, and switch a monthly nonprofit plan to annual before applying the coupon.",
      "Before each renewal, remove unused licences and confirm the next invoice still shows the nonprofit discount.",
    ],
    eligibility: [
      ["Nonprofit discount", "501(c)(3) nonprofits, public libraries with that status, or recognised international equivalents with budgets of $10 million or less."],
      ["Covered products", "Workplace Pro, Workplace Business, Large Meeting add-on and Zoom Webinar, on annual subscriptions only."],
      ["Not eligible", "Schools and universities, healthcare providers, government agencies, 501(c)(4) and 501(c)(6) groups, and sales-quote customers."],
    ],
    troubleshooting: [
      ["The nonprofit coupon says it was already redeemed", "Zoom's support article sends redeemed-coupon problems to Goodstack, and other coupon errors to Zoom Support with your Goodstack verification."],
      ["You cannot apply the coupon to a monthly plan", "The discount only works on annual subscriptions; change the billing cycle from monthly to annual first."],
    ],
    notes: [
      "Zoom Support, Subscribing to Zoom as a nonprofit organization (reviewed 2026-12-22): 50% off select products for verified nonprofits with operating budgets of $10 million or less, on annual subscriptions.",
      "Same article: Goodstack verifies status and supplies the coupon; educational, healthcare and government organisations and sales-quote customers are not eligible.",
    ],
    faqs: [
      ["Does Zoom have a nonprofit discount?", "Yes. Verified 501(c)(3) nonprofits or equivalents with operating budgets of $10 million or less get 50% off Workplace Pro, Business, Large Meetings and Webinars on annual plans."],
      ["How much cheaper is Zoom Pro billed annually?", "Zoom's pricing page shows Pro at $14.16 per user a month billed annually compared with $16.99 billed monthly; confirm the figure in your currency in the browser."],
      ["Can schools use the Zoom nonprofit discount?", "No. K-12 schools, colleges and teaching hospitals are excluded from the nonprofit program and are directed to Zoom for Education pricing instead."],
      ["Will Zoom refund what we paid before we were verified?", "No. Zoom's support article says it does not refund subscription costs paid before eligibility was proven, so verify before your next renewal."],
    ],
  },
  {
    slug: "otter-ai", name: "Otter.ai", url: "https://otter.ai/pricing",
    searchTitle: "Otter.ai Discount: 51% Off Annual Pro + 20% Student Price",
    meta: "Otter.ai discounts from its own pricing page: Pro at $8.33 a month billed annually (save 51%) and 20% off Pro for students and teachers with a .edu email.",
    intro: "Otter.ai's pricing page shows annual billing cutting Pro to $8.33 per user a month, labelled save 51%, and Business to $19.99, labelled save 33%. Students and teachers with a .edu email get a further 20% off Pro: $6.67 a month billed $79.99 a year, or $13.59 on monthly billing.",
    summary: "Individuals should compare Pro annual with the student price if they have a .edu address. Teams should look at Business annual, and nonprofits can request a Business discount through TechSoup.",
    best: "The cheapest published Otter.ai route for an individual is the Student & Teacher price: 20% off Pro, which the pricing page lists as $6.67 a month billed $79.99 annually, for people signing up with a .edu email. Everyone else saves most with annual billing: Pro drops to $8.33 per user a month (save 51%) and Business to $19.99 (save 33%). Check meeting length and minute limits before choosing a plan.",
    related: ["notta", "fireflies-ai", "tactiq", "tldv"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "AI meeting transcription and notes software with searchable conversations, summaries and individual or shared workspace plans.", features: ["Live meeting transcription", "AI summaries and conversation chat", "Audio and video file imports", "Individual and team workspaces"] },
    sources: [
      { label: "Otter.ai Student & Teacher discount program", url: "https://help.otter.ai/hc/en-us/articles/4402467517847-Student-Teacher-discount-program-for-the-Pro-plan" },
      { label: "Otter x TechSoup nonprofit discount", url: "https://help.otter.ai/hc/en-us/articles/15871360236951-Otter-x-TechSoup-Nonprofit-discount" },
    ],
    savings: [
      { type: "Annual billing", saving: "Pro at $8.33 per user a month billed annually (save 51%); Business at $19.99 (save 33%)", terms: "Otter's pricing page labels annual billing as save 51% and lists Pro at $8.33 and Business at $19.99 per user a month when billed annually, in USD. Monthly Pro is shown as $16.99. A separate time-limited sale shown on the page at the time of review is excluded here.", sourceUrl: "https://otter.ai/pricing" },
      { type: "Education offer", saving: "20% off Pro for students and teachers: $6.67 a month billed $79.99 annually, or $13.59 monthly", terms: "The pricing FAQ offers 20% off Otter Pro monthly and annual plans for individual students and teachers using an email address ending in .edu. Otter's help center adds that it covers the individual Pro plan only, without Workspace features, and that staff of accredited schools and school districts also qualify; schools without a .edu domain can contact support with proof of accreditation.", sourceUrl: "https://otter.ai/pricing" },
    ],
    options: [
      ["Pro, billed annually", "Individuals and small teams who record meetings weekly", "$8.33 per user a month; compare the 90-minute meeting cap with your calls"],
      ["Student & Teacher Pro", "Students, faculty and staff with a .edu email", "$6.67 a month billed $79.99 a year; individual plan only"],
      ["Business, billed annually", "Teams needing longer meetings and admin tools", "$19.99 per user a month; nonprofits can ask TechSoup for a Business discount"],
    ],
    sections: [
      ["Reading Otter's annual percentages", "The pricing toggle says annual billing saves 51%, and that matches the Pro numbers: $8.33 per user a month on an annual plan against $16.99 on a monthly one. Business saves less, 33%, at $19.99 a month billed annually. Ignore promotional banners when you compare; at the time of this review Otter was also running a short head-start sale through separate claim links, which will expire long before an annual plan renews."],
      ["The student and teacher price", "Otter's pricing FAQ gives individual students and teachers 20% off Pro on either billing period, which works out to $6.67 a month billed $79.99 a year, or $13.59 on monthly billing. You sign up for the free Basic plan with your school email, open Upgrade plan from your profile and choose the Student & Teacher Discount link under the plans. The discount lives on an individual account, so it cannot be combined with a shared Workspace."],
      ["Who counts as eligible for education pricing", "The help center lists individual students, faculty and full-time staff at nonprofit educational institutions, accredited primary, secondary and tertiary schools, and school districts or regional service agencies. Affiliated hospitals and government education departments are excluded. If your school email does not end in .edu, checkout will block you; Otter's support team can review proof of accreditation instead. People already on a paid plan have to cancel it before switching, and earlier fees are not refunded."],
      ["Nonprofits go through TechSoup", "Otter's nonprofit discount applies to the Business plan, and TechSoup registration is the only way to get it; organisations need 501(c)(3) status or a local charity registration that TechSoup can validate. Neither help article states the size of the discount. New users apply the TechSoup coupon at checkout with annual billing selected, while existing Pro or Business customers either ask support to move them to Basic first or redeem the code when their current term ends."],
      ["Matching the plan to your minutes", "Discounts only help if the plan fits. Basic allows 300 monthly transcription minutes and 30 minutes per conversation, Pro raises that to 1,200 minutes and 90-minute meetings, and Business removes the in-app minute cap with meetings up to four hours. Minutes do not roll over. If your calls regularly run past 90 minutes, Business annual may be cheaper in practice than Pro plus workarounds, so check before the plan renews."],
    ],
    redeem: [
      "Count your monthly recording minutes and longest meeting length, then pick Pro or Business.",
      "Students and teachers: create a Basic account with your .edu email and choose the Student & Teacher Discount link under the plans.",
      "Everyone else: switch the pricing toggle to annual billing; nonprofits apply a TechSoup coupon to Business annual at checkout.",
      "Before the annual renewal, check your minute usage and whether you still qualify for the education price.",
    ],
    eligibility: [
      ["Student & Teacher discount", "Individual students, faculty and full-time staff at accredited schools, nonprofit educational institutions or school districts, using a .edu email."],
      ["Excluded from education pricing", "Affiliated hospitals and medical centres, government education offices, and anyone inside a shared Workspace."],
      ["Nonprofit discount", "Organisations with 501(c)(3) or equivalent charitable status validated by TechSoup; applies to Otter Business."],
    ],
    troubleshooting: [
      ["Checkout rejects your school email", "Otter only auto-approves .edu addresses; contact Otter support with documents confirming your school's accreditation."],
      ["The TechSoup coupon shows as invalid", "Otter's help center says the most common cause is a space before or after the code; paste it again with annual billing selected."],
    ],
    notes: [
      "Otter.ai pricing page (reviewed 2026-12-22): annual billing labelled save 51%; Pro $8.33 and Business $19.99 per user a month billed annually (Business save 33%).",
      "Same page, pricing FAQ: 20% off Pro for students and teachers with a .edu email, at $6.67 a month billed $79.99 annually or $13.59 monthly.",
    ],
    faqs: [
      ["Does Otter.ai have a student discount?", "Yes. Students and teachers using a .edu email get 20% off Otter Pro, listed at $6.67 a month billed $79.99 annually or $13.59 on monthly billing."],
      ["How much does Otter.ai annual billing save?", "The pricing page labels annual billing as save 51%: Pro is $8.33 per user a month billed annually versus $16.99 monthly, and Business $19.99 annually."],
      ["Does Otter.ai offer a nonprofit discount?", "Yes, on the Business plan, through TechSoup only. Otter's help center does not state the amount; you apply the TechSoup coupon at checkout with annual billing."],
      ["Can I switch my current Pro plan to the student price?", "Not directly. Otter's help center says paid subscribers must cancel first and then buy the discounted plan, and earlier subscription fees are not refunded."],
    ],
  },
  {
    slug: "fireflies-ai", name: "Fireflies.ai", url: "https://fireflies.ai/pricing",
    searchTitle: "Fireflies.ai Discount: Save Up to 44% Annually",
    meta: "Fireflies.ai savings from its official pages: up to 44% off with annual billing, Pro at $10 a seat a month annually, volume pricing and a startup program.",
    intro: "Fireflies.ai's pricing page says annual billing saves up to 44%, with Pro at $10 per seat a month and Business at $19 billed annually. Teams buying more than 50 seats can ask for volume pricing, and early-stage startups can apply for a free stretch of the Business plan.",
    summary: "Most buyers save by choosing annual billing for the number of seats that actually record meetings. Large teams should ask about volume pricing first, and qualifying startups should apply to the startup program before paying.",
    best: "The main published Fireflies.ai saving is annual billing, which the pricing page says saves up to 44%: Pro is $10 per seat a month and Business $19 per seat a month billed annually, while Enterprise is $39 and annual only. Teams buying for more than 50 members can ask for volume pricing, and startups that qualify for Fireflies for Startups can get the Business plan free for a period. Count seats carefully, because every workspace member is billed.",
    related: ["otter-ai", "fathom", "tldv"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "AI meeting assistant for recording, transcribing and searching conversations, with summaries and integrations for team follow-up.", features: ["Meeting transcription and summaries", "Search across meeting conversations", "Video and transcript exports on eligible plans", "Team integrations and AI-credit features"] },
    sources: [
      { label: "Fireflies.ai pricing and FAQ", url: "https://fireflies.ai/pricing" },
      { label: "Fireflies for Startups", url: "https://fireflies.notion.site/fireflies/Fireflies-ai-dda82ff4717c4ab99fb72b382c4340e0" },
      { label: "Fireflies guide: discounts on pricing plans", url: "https://guide.fireflies.ai/articles/8062778578-learn-about-discounts-on-the-fireflies-pricing-plan" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 44% with annual billing: Pro $10, Business $19 and Enterprise $39 per seat a month", terms: "Fireflies.ai's pricing page states annual billing saves up to 44% and lists Pro at $10, Business at $19 and Enterprise at $39 per seat a month, billed annually. Enterprise is sold on annual terms only. Monthly prices are shown in the browser when you switch the toggle.", sourceUrl: "https://fireflies.ai/pricing" },
      { type: "Team discount", saving: "Volume pricing for teams buying more than 50 seats", terms: "The pricing FAQ says Fireflies offers volume discounts and asks anyone buying a plan for more than 50 members to contact the company. The size of the discount is not published.", sourceUrl: "https://fireflies.ai/pricing" },
      { type: "Organization offer", saving: "Free Business plan period for eligible early-stage startups (by application)", terms: "Fireflies for Startups, linked from the pricing page footer, offers qualifying startups six months of the Business plan free with unlimited seats and 10,000 AI credits. The page lists eligibility as less than $5M raised and incorporation within the last five years, with decisions within 48 hours. A separate partner route mentions up to $500 in credits for startups at participating accelerators.", sourceUrl: "https://fireflies.notion.site/fireflies/Fireflies-ai-dda82ff4717c4ab99fb72b382c4340e0" },
    ],
    options: [
      ["Pro, billed annually", "Individuals and small teams who need recordings and downloads", "$10 per seat a month; 8,000 minutes of storage per seat"],
      ["Business, billed annually", "Growing teams that want unlimited storage and analytics", "$19 per seat a month; ask about volume pricing above 50 seats"],
      ["Fireflies for Startups", "Startups under $5M raised and less than five years old", "Apply first; approval is not automatic"],
    ],
    sections: [
      ["Why every seat counts", "Fireflies bills each teammate added to the workspace as a seat on paid plans. That makes seat hygiene the first saving: you can share individual meeting recaps with people outside the workspace for free, so colleagues who only read notes do not need to be invited as members. Before choosing annual billing, list the people who actually need the notetaker in their own meetings and buy that many seats."],
      ["How the up to 44% annual saving works", "The pricing page advertises annual billing as saving up to 44%, and quotes its annual prices up front: Pro at $10 per seat a month, Business at $19 and Enterprise at $39, the last sold on annual terms only. The words up to matter, because the gap between monthly and annual differs by plan. Flip the toggle in your browser to see the monthly rate for the plan you want, then decide whether a year's commitment is worth it."],
      ["Startups: apply before you pay", "Fireflies runs a startup program from a page linked in its pricing footer. Qualifying companies, described as having raised less than $5M and incorporated within the last five years, can get six months of the Business plan free with unlimited seats and 10,000 AI credits, and the company says it decides within 48 hours. Startups attached to a partner accelerator may instead get up to $500 in credits. Because the free period ends, put a reminder in the calendar before the first paid renewal."],
      ["Students, NGOs and nonprofits", "Fireflies' own help guide describes a 10% discount on Pro, Business or Enterprise for NGOs, students and nonprofit organisations, on monthly or yearly plans. You sign up with the school or organisation email domain and email support for a discounted invoice, or upgrade first and claim the difference as a refund. A custom organisation domain must run on paid Google Workspace or Microsoft 365. That guide is not readable by automated checks, so confirm the figure with support before relying on it."],
      ["Large teams and renewal", "Above 50 members, the pricing FAQ invites you to contact Fireflies for volume pricing, which is not published. Use the seat count from your own workspace and ask for the quote in writing, including what happens at renewal if headcount changes. Free plans keep unlimited transcription but limited summaries and 400 minutes of team storage, so some light users can stay on Free while heavy users get paid seats."],
    ],
    redeem: [
      "List who needs the notetaker in their own meetings; share recaps with everyone else without adding seats.",
      "Startups: apply to Fireflies for Startups and wait for the decision before buying paid seats.",
      "Choose annual billing for Pro or Business, or contact Fireflies for volume pricing if you need more than 50 seats.",
      "Before the annual renewal, remove inactive members and confirm the seat count on the next invoice.",
    ],
    eligibility: [
      ["Annual billing", "Any customer on Pro or Business; Enterprise is only sold on annual billing."],
      ["Volume pricing", "Teams buying for more than 50 members, by contacting Fireflies."],
      ["Startup program", "Startups that raised less than $5M and were incorporated within the last five years, approved on application."],
    ],
    troubleshooting: [
      ["Your bill is higher than expected", "Every teammate added to the workspace is a billed seat; remove read-only colleagues and share meeting recaps with them instead."],
      ["The startup offer did not apply to your workspace", "The free Business period needs approval through the startup application; contact Fireflies support with your approval email."],
    ],
    notes: [
      "Fireflies.ai pricing page (reviewed 2026-12-22): annual billing saves up to 44%; Pro $10, Business $19 and Enterprise $39 per seat a month, billed annually.",
      "Same page, FAQ: volume discounts are available for plans covering more than 50 members, by contacting Fireflies.",
    ],
    faqs: [
      ["How much does Fireflies.ai save with annual billing?", "Fireflies.ai's pricing page says annual billing saves up to 44%, with Pro at $10 and Business at $19 per seat a month billed annually."],
      ["Does Fireflies.ai have a startup program?", "Yes. Fireflies for Startups offers qualifying startups, under $5M raised and less than five years old, a free period of the Business plan after an application."],
      ["Does Fireflies.ai offer student or nonprofit discounts?", "Its help guide describes 10% off paid plans for students, NGOs and nonprofits, claimed by emailing support from your organisation domain; confirm current terms with support."],
      ["Are there Fireflies.ai volume discounts?", "Yes. The pricing FAQ says teams buying for more than 50 members should contact Fireflies for volume pricing; the discount amount is not published."],
    ],
  },
  {
    slug: "tldv", name: "tl;dv", url: "https://tldv.io/app/pricing/",
    searchTitle: "tl;dv Discount: Nonprofit Offers & Up to 40% Off Yearly",
    meta: "tl;dv discounts from its own help center and pricing page: tailored offers for nonprofits and NGOs, plus up to 40% off when you pay annually.",
    intro: "tl;dv's help center confirms that it gives nonprofits and NGOs discounts on request: you message support with the number of seats and your cause, and tl;dv replies with an offer. Its pricing page also shows annual billing as up to 40% off.",
    summary: "Most teams only need a few paid seats, because tl;dv lets any number of Free members sit alongside paid ones. Nonprofits should ask for an offer before buying, and everyone should compare annual and monthly prices for the seats they keep.",
    best: "For mission-driven organisations, the best tl;dv saving is the nonprofit and NGO discount: you contact support with your seat count and cause and receive a tailored offer. For everyone else, the pricing page shows annual billing as up to 40% off. The bigger saving is often seat planning, since you only pay for members who need paid features and Free users can watch recordings, so size the plan before renewal.",
    related: ["fathom", "tactiq", "meetgeek", "fireflies-ai"],
    profile: { isNew: true, categorySlug: "productivity", pricingModel: "Freemium", description: "Meeting recording and transcription software with AI notes, searchable conversations and workflows for sharing customer insights.", features: ["Meeting recording and transcription", "AI notes and summaries", "Searchable meeting conversations", "CRM and collaboration workflows"] },
    sources: [
      { label: "tl;dv help: discounts for non-profits and NGOs", url: "https://support.tldv.io/en/articles/7262297-are-you-offering-discounts-for-non-profits-and-ngos" },
      { label: "tl;dv help: limits of the Free plan", url: "https://support.tldv.io/en/articles/8919450-what-are-the-limits-of-the-free-plan" },
      { label: "tl;dv help: which team members do I pay for?", url: "https://support.tldv.io/en/articles/6137335-which-team-members-do-i-pay-for" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "Tailored discount for nonprofits and NGOs, quoted on request", terms: "tl;dv's help center says it offers discounts for non-profits and NGOs. Send a message through the support chat with the number of seats you need and the cause of your organisation, and tl;dv replies with an offer. The discount size is not published.", sourceUrl: "https://support.tldv.io/en/articles/7262297-are-you-offering-discounts-for-non-profits-and-ngos" },
    ],
    options: [
      ["Free plan", "People who mainly watch other people's recordings", "Recordings are kept for 3 months and AI notes are limited"],
      ["Pro or Business, billed annually", "Members who record and act on important meetings", "Pricing page shows up to 40% off annually; pay only for members who need it"],
      ["Nonprofit or NGO offer", "Mission-driven organisations", "Message support with seats and cause before buying"],
    ],
    sections: [
      ["Asking for the nonprofit offer", "tl;dv's co-founder answers the nonprofit question directly in the help center: the company offers discounts for nonprofits and NGOs and asks you to write through the support chat with the number of seats and the cause of your organisation. There is no form and no published percentage, so the offer depends on what you ask for. Prepare an accurate seat count and a short description of your mission before you write, and ask for the offer to cover renewal too."],
      ["Pay only for members who need paid features", "The help center states you can have as many Free and Pro members in a workspace as you like, for example one Pro account and 100 Free users. tl;dv recommends paid seats for people who regularly record and manage important meetings, such as sales, customer success, product and research staff, while colleagues who mostly consume recordings can stay free. That makes the seat list the biggest lever on what you pay."],
      ["What the Free plan really limits", "Free recordings are stored for 3 months, and you get a warning four weeks before deletion with a window to download them. After three days they move to archived storage, and unarchiving can take up to an hour and a half. Only your first ten meetings get full automatic AI notes; after that, notes cover the first ten minutes of each meeting. These limits apply for the life of the account and do not reset, which is why heavy users eventually need a paid seat."],
      ["Annual versus monthly", "tl;dv's pricing page renders its prices in the browser and shows them in your local currency. At the time of this review it advertised annual billing as up to 40% off, with Pro and Business priced per seat a month billed annually. The page also showed some visitors a regional parity-purchasing code; that code depends on your location, so use it only if your own browser shows it and never one copied from a coupon site."],
      ["Cancelling and renewal", "Paid subscriptions are managed through Stripe: open Account and Billing, choose Manage subscription and then Cancel plan. Because an annual seat renews for another year, check before each renewal which paid members still record meetings, move occasional users back to Free and confirm the seat count. Remember that recordings made while on the Free plan cannot be downloaded after their window passes, even after upgrading."],
    ],
    redeem: [
      "List which teammates record important meetings and which only watch recordings.",
      "Nonprofits and NGOs: message tl;dv support with your seat count and cause, and wait for the written offer.",
      "Buy paid seats only for recording-heavy members and compare annual and monthly prices in your currency.",
      "Before each renewal, move occasional users back to Free and cancel unused paid seats through Manage subscription.",
    ],
    eligibility: [
      ["Nonprofit and NGO discount", "Organisations working for a social cause; tl;dv reviews each request and replies with an offer."],
      ["Paid seats", "Only members who need paid features; Free members in the same workspace are not billed."],
      ["Free plan", "Anyone; limits such as 3-month storage and ten fully summarised meetings apply for the life of the account."],
    ],
    troubleshooting: [
      ["You were not offered a nonprofit price at checkout", "There is no automatic checkout discount; ask through the support chat with your seat count and cause before paying."],
      ["Old Free-plan recordings will not download", "Free recordings can only be downloaded in the four weeks before deletion, even after upgrading; download them inside that window."],
    ],
    notes: [
      "tl;dv help center (reviewed 2026-12-22): discounts are offered to non-profits and NGOs; contact support chat with seat count and cause to receive an offer.",
      "tl;dv help center, Free plan limits: Free recordings are stored for 3 months; only members needing paid features have to be paid seats.",
    ],
    faqs: [
      ["Does tl;dv have a nonprofit discount?", "Yes. tl;dv's help center says it offers discounts to nonprofits and NGOs; message support with your seat count and cause to receive a tailored offer."],
      ["Is there a tl;dv coupon code?", "No universal code is published. The pricing page may show a location-based parity code to some visitors; only use one your own browser displays on tl;dv's site."],
      ["Do I have to pay for every tl;dv user?", "No. You only pay for members who need paid features; tl;dv says a workspace can run one Pro account alongside 100 Free users."],
      ["How much does tl;dv annual billing save?", "The pricing page advertised annual billing as up to 40% off at the time of review; compare both prices in your currency before renewal."],
    ],
  },
  {
    slug: "riverside-fm", name: "Riverside", url: "https://riverside.com/pricing",
    searchTitle: "Riverside Discount: Up to 20% Off Yearly Plans",
    meta: "Riverside pricing checked on its official page: up to 20% off yearly plans, a free trial on each plan, and student or nonprofit help from support.",
    intro: "Riverside's pricing page says yearly plans save up to 20%: Pro drops from $29 to $24 a month, Grow from $39 to $34 and Webinar from $99 to $79. Each self-serve plan starts with a free trial, and Riverside's help center asks students and nonprofits to contact support.",
    summary: "Use the free trial to confirm the plan, then pay yearly if you record consistently. Students and nonprofit organisations should contact Riverside support before buying, because no public education or nonprofit price is listed.",
    best: "The published Riverside saving is yearly billing, which its pricing page says cuts up to 20%: Pro falls from $29 to $24 a month, Grow from $39 to $34 and Webinar from $99 to $79 when billed annually. Riverside suggests monthly billing for seasonal or project-based recording. Students and nonprofits are told to contact support, and promotional codes apply only to individual plans, so pick the plan by studio count and download hours first.",
    related: ["descript", "streamyard", "notta"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Free Trial", description: "Remote audio and video production software for recording guests, editing content and publishing podcasts, streams or webinars.", features: ["Remote audio and video recording", "Separate-track production workflows", "Text-based editing and clips", "Podcast, livestream and webinar packages"] },
    sources: [
      { label: "Riverside help: coupons, discounts or promotions", url: "https://support.riverside.com/hc/en-us/articles/11084604328221-Do-you-have-coupons-discounts-or-promotions" },
      { label: "Riverside help: apply a discount code", url: "https://support.riverside.com/hc/en-us/articles/7781140196381-Apply-a-discount-code" },
    ],
    savings: [
      { type: "Annual billing", saving: "Lower monthly price on Pro, Grow and Webinar with yearly billing", terms: "Riverside's pricing page, rendered in the browser, says annual billing saves up to 20%: Pro from $29 to $24 a month, Grow from $39 to $34 and Webinar from $99 to $79. Riverside recommends monthly billing for seasonal, trial or project-based use.", sourceUrl: "https://riverside.com/pricing" },
    ],
    options: [
      ["Pro, billed yearly", "Solo podcasters and creators recording every week", "One studio and 15 hours of separate track downloads a month"],
      ["Webinar, billed yearly", "Teams running registration-based webinars", "Needed for registration, Q&A, polls and HubSpot sync"],
      ["Monthly plan", "Seasonal shows or short projects", "Higher monthly price, but you can stop between seasons"],
    ],
    sections: [
      ["What yearly billing saves", "Riverside's own FAQ spells out the trade: annual billing saves up to 20%, taking Pro from $29 to $24 a month, Grow from $39 to $34 and Webinar from $99 to $79. It also says monthly makes sense if you record seasonally, are still testing the platform or need it for a short project. A podcast that publishes weekly all year is the clearest case for yearly billing; a limited series is not."],
      ["Pick the plan by studios and download hours", "Plans differ less by recording quality than by capacity. Pro includes one studio and 15 hours of separate track downloads a month, Grow two studios and 20 hours, and Webinar three studios and 25 hours. Recording itself is unlimited, but once you hit the download cap you wait for the next billing cycle or upgrade. If you run two shows or work for two clients, Riverside suggests a studio per show, which pushes you towards Grow."],
      ["Webinar features are not in Grow", "Grow adds live streaming, multistreaming, a creator website and podcast hosting for two shows, but audience registration, Q&A, polls, automated reminder emails, HubSpot sync and webinar analytics are only on the Webinar plan. Buying Grow to save money and then discovering registration is missing is a common way to pay twice. If lead capture matters, compare Webinar yearly with Business, which is quoted by sales and starts above 100 registrants."],
      ["Students, nonprofits and promo codes", "Riverside's help center says it runs promotions from time to time for new or existing customers on Individual plans, applied through a discount code, and asks students and members of nonprofit organisations to contact support. No student or nonprofit price is published, so ask support what applies before buying a year. Codes from coupon sites are not verified by Riverside; only a code Riverside itself sends or shows you should be trusted."],
      ["Trials, AI credits and renewal", "Each self-serve plan on the pricing page starts with a free trial, which is the moment to test guest recording, editing and export with a real episode. AI credits power features like translation and AI B-roll; Pro users start with 400 credits and can buy more, while core tools such as Magic Clips do not use credits. Before a yearly plan renews, check whether you used your download hours and studios, and drop to a smaller plan if not."],
    ],
    redeem: [
      "Start the free trial on the plan that matches your number of shows and monthly download hours.",
      "Students and nonprofits: contact Riverside support before paying to ask what discount applies.",
      "Choose yearly billing if you record all year, or monthly for a seasonal show, and enter any code Riverside gave you at checkout.",
      "Before the yearly renewal, compare your studios and download hours used against the plan and downgrade if you have spare capacity.",
    ],
    eligibility: [
      ["Yearly billing", "Any customer on Pro, Grow or Webinar; Business is priced through sales."],
      ["Promotions and codes", "Offered from time to time to new or existing customers on Individual plans."],
      ["Students and nonprofits", "Asked to contact Riverside support; no public discount amount is listed."],
    ],
    troubleshooting: [
      ["A discount code is rejected", "Riverside's promotions apply to Individual plans; codes from coupon sites may never have been valid, so contact support with the code Riverside sent you."],
      ["You ran out of separate track downloads", "Recording continues, but new separate tracks wait for the next billing cycle unless you upgrade; check the cap before choosing a plan."],
    ],
    notes: [
      "Riverside pricing page (reviewed 2026-12-22 in the browser): yearly billing is presented as cheaper than monthly on Pro, Grow and Webinar; Business is priced through sales.",
      "Riverside help center: promotions are offered from time to time on Individual plans, and students or nonprofit organisations are asked to contact support.",
    ],
    faqs: [
      ["How much does Riverside save with yearly billing?", "Riverside's pricing page says annual billing saves up to 20%: Pro drops from $29 to $24 a month, Grow from $39 to $34 and Webinar from $99 to $79."],
      ["Does Riverside have a student or nonprofit discount?", "No public price is listed. Riverside's help center asks students and people at nonprofit organisations to contact support to find out what is available."],
      ["Is there a Riverside coupon code?", "Riverside runs occasional promotions on Individual plans with codes it sends or shows itself; it publishes no permanent public code."],
      ["Should I choose Riverside monthly or yearly?", "Riverside recommends yearly if you record consistently and monthly for seasonal or project-based work; decide before the plan renews."],
    ],
  },
  {
    slug: "julius-ai", name: "Julius AI", url: "https://julius.ai/pricing",
    searchTitle: "Julius AI Discount Code: 50% Off First Year",
    meta: "Julius AI discount code PRATHAM50OFFYJ: 50% off your first year via our partner link. Annual billing also saves 20% on Plus, Pro and Business.",
    intro: "SaaSFolio's Julius AI partner code PRATHAM50OFFYJ gives 50% off your first year, according to Julius AI's partner program. Julius's own pricing page publishes one further saving: annual billing, labelled save 20%. Plus falls from $20 to $16 a month, Pro from $45 to $37 and Business from $450 to $375, with the year's credits granted up front.",
    summary: "Try the free plan on a dataset you already understand, then pick the plan whose monthly credits match your work. Choose annual billing only once your credit use is steady, because annual plans grant credits per year.",
    best: "The lowest Julius AI price available through SaaSFolio is the partner code PRATHAM50OFFYJ, which gives 50% off the first year according to Julius AI's partner program. Pick the plan by credit usage first, then compare annual billing (labelled save 20% on the pricing page: Plus $16 instead of $20 a month, Pro $37 instead of $45) and confirm the discounted total and the renewal price at checkout.",
    related: ["typingmind", "consensus", "airtable"],
    profile: { isNew: true, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Julius AI analyzes spreadsheets, CSV files and databases through chat, turning questions into charts, statistics and shareable reports.", features: ["AI data analysis", "Charts and visualizations", "Spreadsheet and CSV analysis", "Database connections", "Reports and notebooks"], longDescription: "Julius AI lets you ask questions of your data in plain language. Upload a spreadsheet or connect a data source, ask for a chart, a statistical test or a summary, and Julius writes and runs the analysis for you. Evaluate it on a dataset you already understand, so you can check its output before relying on it for decisions." },
    sources: [
      { label: "Julius AI pricing", url: "https://julius.ai/pricing" },
      { label: "Julius docs: understanding credits", url: "https://julius.ai/docs/billing/credits-overview" },
    ],
    savings: [
      { type: "Annual billing", saving: "Lower monthly price on Plus, Pro and Business with annual billing", terms: "Julius AI's pricing page labels annual billing save 20%. Plus is $20 a month billed monthly or $16 billed annually, Pro $45 or $37, and Business $450 or $375. Annual plans grant credits per year (24,000, 60,000 and 720,000) instead of per month. The page renders in the browser.", sourceUrl: "https://julius.ai/pricing" },
    ],
    options: [
      ["Free", "Trying Julius on a few files", "Daily free credits and Lite models only"],
      ["Plus or Pro, billed annually", "Analysts who use Julius every week", "Plus $16 or Pro $37 a month billed annually; credits granted for the year"],
      ["Business, billed annually", "Teams sharing data connectors and threads", "$375 a month billed annually for up to 50 members"],
    ],
    sections: [
      ["Credits decide the plan", "Julius prices plans by credits rather than seats or messages. Plus includes 2,000 credits a month, Pro 5,000 and Business 60,000, and every paid plan adds 100 daily refresh credits. Analysis, presentations, websites, images and video all draw on the same balance. Before paying, run a typical week of work on the free plan and watch how quickly credits disappear; that tells you more than the headline price."],
      ["How the annual saving works", "The billing toggle on the pricing page is labelled save 20%. On annual billing, Plus costs $16 a month instead of $20, Pro $37 instead of $45, and Business $375 instead of $450. Annual plans grant the year's credits as a block, 24,000 on Plus and 60,000 on Pro, which suits steady users and penalises people who only analyse data in occasional bursts. If your use is lumpy, monthly billing lets you pause between projects."],
      ["What Pro adds over Plus", "Both paid individual plans include frontier models, chart and presentation creation and website publishing on a custom Julius domain. Pro doubles the memory to 32 GB, adds unlimited parallel agents and priority email support, and more than doubles the credits. For spreadsheets with hundreds of thousands of rows or long multi-step analyses, the extra memory matters; for occasional charts from a CSV, Plus is usually enough."],
      ["When Business beats several individual plans", "Business is built for teams: shared workspaces, files and threads, Postgres, BigQuery, Snowflake and other connectors without table limits, centralised billing and up to 50 team members. At $375 a month billed annually it only pays off once several analysts share data sources. Enterprise is quoted on request, with unlimited credits and access to all models, and the pricing FAQ points purchase-order buyers towards invoicing."],
      ["The partner code and other discounts", "PRATHAM50OFFYJ is a partner code supplied to SaaSFolio through Julius AI's affiliate program; it is not listed on Julius's public pricing page. Open Julius through the partner link, choose the plan and billing period, and enter the code in the promo field at checkout; Julius decides which plans it applies to and shows the discount before you pay. The 50% covers the first year only, so the renewal is charged at the regular plan price. Julius lists no student, education or nonprofit discount on its pricing page, and codes on coupon sites are not published by Julius. Manage renewals and billing details from the Subscription page before the first year ends."],
    ],
    redeem: [
      "Run a typical week of analysis on the free plan and note how many credits it uses.",
      "Pick Plus, Pro or Business based on monthly credits, memory and whether teammates need shared connectors.",
      "Open Julius through the SaaSFolio partner link, choose monthly or annual billing, enter PRATHAM50OFFYJ in the promo code field and confirm the discount shown before paying.",
      "Before the plan renews, check your credit usage on the Subscription page and downgrade or switch to monthly if credits went unused.",
    ],
    eligibility: [
      ["Annual billing", "Any customer on Plus, Pro or Business."],
      ["Business plan", "Teams of up to 50 members sharing one workspace and data connectors."],
      ["Partner code", "PRATHAM50OFFYJ is supplied through Julius AI's affiliate program; Julius decides which plans it applies to. No student, education, nonprofit or startup discount was listed on Julius's pricing page."],
    ],
    troubleshooting: [
      ["Credits ran out mid-month", "Paid plans add 100 daily refresh credits; for regular overruns, compare the next plan up rather than buying ad hoc."],
      ["You need an invoice or purchase order", "Julius's pricing FAQ has a purchase-order and invoice question; contact the Julius team through the pricing page's Get in touch link before paying by card."],
    ],
    notes: [
      "Julius AI pricing page (reviewed 2026-12-22 in the browser): annual billing is labelled as a saving on Plus, Pro and Business, and annual plans grant credits per year rather than per month.",
      "Same page: no coupon, student, nonprofit or startup discount is listed; Business supports up to 50 team members.",
    ],
    faqs: [
      ["Does Julius AI have a discount?", "Yes. SaaSFolio's partner code PRATHAM50OFFYJ gives 50% off the first year, and Julius AI's pricing page labels annual billing save 20%: Plus is $16 a month instead of $20, Pro $37 instead of $45 and Business $375 instead of $450."],
      ["Is there a Julius AI student discount?", "No student, education or nonprofit discount is listed on Julius's pricing page; the free plan is the low-cost option for occasional use."],
      ["How do Julius AI annual credits work?", "Annual plans grant the year's credits up front: 24,000 on Plus, 60,000 on Pro and 720,000 on Business, plus 100 daily refresh credits."],
      ["What is the Julius AI discount code?", "SaaSFolio's Julius AI partner code is PRATHAM50OFFYJ, which gives 50% off the first year according to Julius AI's partner program. Enter it at checkout after opening Julius through the partner link; the renewal is charged at the regular price."],
    ],
  },
  {
    slug: "consensus", name: "Consensus", url: "https://consensus.app/pricing/",
    searchTitle: "Consensus Discount: 40% Off for Students + Annual Saving",
    meta: "Consensus discounts from its official pages: 40% off for students and faculty, 25% off for clinicians, and Pro at $144 a year instead of $20 a month.",
    intro: "Consensus publishes three ways to pay less: students and faculty get 40% off, US clinicians with an NPI number get 25% off, and annual billing brings Pro to $144 a year, the equivalent of $12 a month instead of $20.",
    summary: "Students, faculty and clinicians should verify through the Claim button before checkout. Everyone else should compare Pro and Deep on annual billing, and research groups should look at Teams volume pricing.",
    best: "The best published Consensus discount is 40% off for students and faculty who verify an academic email, while US clinicians verifying an NPI number get 25% off. Annual billing is the other lever: Pro costs $144 a year (equivalent to $12 a month) versus $20 monthly, and Deep $540 a year versus $65 monthly. Labs of 2 to 200 users get volume pricing on Teams, so compare plans before renewal.",
    related: ["elicit", "scispace", "paperguide"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Scientific literature search software with paper search, AI research messages, study summaries and deeper review workflows through free and paid plans.", features: ["Scientific paper search", "Pro research messages", "Deep reviews", "Study Snapshots", "Team subscriptions"] },
    sources: [
      { label: "Consensus help: student, faculty and clinician discounts", url: "https://help.consensus.app/en/articles/10064359-how-to-get-a-student-or-clinician-discount" },
      { label: "Consensus help: subscription plans", url: "https://help.consensus.app/en/articles/10087865-subscription-plans" },
    ],
    savings: [
      { type: "Education offer", saving: "Discount for students and faculty who verify an academic email", terms: "Consensus's help center lists 40% off for students and faculty. Click Claim under the plans on the pricing page, choose your profession and verify your academic email; if automatic verification fails, email student@consensus.app with proof such as a student ID or faculty profile.", sourceUrl: "https://help.consensus.app/en/articles/10064359-how-to-get-a-student-or-clinician-discount" },
      { type: "Organization offer", saving: "Discount for US clinicians who verify an NPI number", terms: "The same help article lists 25% off for clinicians, verified by entering a National Provider Identifier (NPI) number through the Claim button. The discount is applied at checkout once verified.", sourceUrl: "https://help.consensus.app/en/articles/10064359-how-to-get-a-student-or-clinician-discount" },
      { type: "Annual billing", saving: "Lower yearly cost on Pro and Deep with annual billing", terms: "Consensus's subscription-plans article prices Pro at $20 a month or $144 a year (equivalent to $12 a month) and Deep at $65 a month or $540 a year (equivalent to $45 a month). The pricing page shows these totals in the browser.", sourceUrl: "https://help.consensus.app/en/articles/10087865-subscription-plans" },
    ],
    options: [
      ["Pro, billed annually", "Everyday research and regular use in AI tools", "$144 a year, the equivalent of $12 a month"],
      ["Student, faculty or clinician discount", "Verified academics and US clinicians", "40% off for academics, 25% off for clinicians, via Claim"],
      ["Teams", "Labs and departments with 2 to 200 users", "Self-serve volume pricing with central billing"],
    ],
    sections: [
      ["Verifying the academic or clinician discount", "Consensus does not hide its education pricing behind a sales call. On the pricing page, the Claim button below the plans opens a short flow where you choose your profession. Students and faculty verify an academic email and get 40% off; clinicians enter an NPI number and get 25% off. Once verified, the discount is applied at checkout. If your school email is not recognised, Consensus asks you to email proof of enrolment or employment, plus your graduation year if relevant."],
      ["What annual billing saves", "Consensus's help center quotes Pro at $20 a month or $144 a year, which it describes as $12 a month, and Deep at $65 a month or $540 a year, equivalent to $45 a month. On the pricing page those annual totals appear as a yearly saving of $96 on Pro and $240 on Deep. A dissertation or a review that runs for a year fits annual billing; a single literature search for one paper usually does not."],
      ["Pro versus Deep", "Both paid plans share one monthly usage allowance across the research agent, paper search, data extraction and the API and MCP connections; the plan simply sets how large that allowance is. Pro gives expanded usage and Deep maximum usage, aimed at frequent literature reviews and power users. Higher effort levels consume more of the allowance than plain paper search, so check your usage under Settings before paying for Deep."],
      ["Teams and enterprise volume pricing", "Groups of 2 to 200 people can buy Teams, which Consensus prices by team size with volume discounts, self-serve setup, centralised billing and an individual allowance for each member. Above 200 users, Enterprise adds greater volume discounts, library integrations and training, quoted through sales. For a lab, one Teams subscription is usually simpler to manage than reimbursing individual student plans, though students paying themselves may still find the 40% price cheaper."],
      ["Additional usage and renewal", "Pro and Deep subscribers can switch on additional usage past the plan limit, which is off by default and billed monthly with a spending cap you set under Settings and Usage. That can quietly raise a bill, so leave it off unless you need it. Usage resets on a date shown in your settings. Before an annual plan renews, compare how much of your allowance you actually used, and recheck that your academic status still qualifies for the discount."],
    ],
    redeem: [
      "Open the Consensus pricing page and choose monthly or annual billing for Pro or Deep.",
      "Students, faculty and clinicians: click Claim under the plans and verify an academic email or NPI number before checkout.",
      "Confirm the discount appears in the checkout total, or email student@consensus.app if automatic verification fails.",
      "Before renewal, review your usage and additional-usage charges under Settings and confirm you still qualify for the discounted price.",
    ],
    eligibility: [
      ["Students and faculty", "People with a verifiable academic email or other proof of academic status; 40% off."],
      ["Clinicians", "US healthcare providers with a valid NPI number; 25% off."],
      ["Teams pricing", "Research groups, labs and departments with 2 to 200 users; larger institutions use Enterprise."],
    ],
    troubleshooting: [
      ["Your academic email is not recognised", "Email student@consensus.app with your account email and proof such as a student ID, enrolment letter or faculty profile."],
      ["Your bill is higher than the plan price", "Additional usage past the plan limit is billed monthly; check and cap it under Settings and Usage."],
    ],
    notes: [
      "Consensus pricing page (reviewed 2026-12-22): monthly and annual billing options, a student, faculty and clinician discount claimed through the Claim button, and separate Team and Enterprise pricing for organizations.",
      "Consensus help center: discounts for students and faculty and for clinicians are verified by academic email or NPI number and applied at checkout.",
    ],
    faqs: [
      ["Does Consensus have a student discount?", "Yes. Students and faculty who verify an academic email get 40% off a Consensus subscription, claimed through the Claim button on the pricing page."],
      ["Is there a Consensus discount for doctors?", "Yes. US clinicians who verify a valid NPI number get 25% off, according to Consensus's help center."],
      ["How much does Consensus Pro cost annually?", "Consensus lists Pro at $144 a year, equivalent to $12 a month, compared with $20 billed monthly; Deep is $540 a year or $65 monthly."],
      ["Does Consensus offer team discounts?", "Yes. Teams for 2 to 200 users includes volume discounts and central billing, and Enterprise above 200 users adds greater volume discounts."],
    ],
  },
  {
    slug: "paperguide", name: "Paperguide", url: "https://paperguide.ai/pricing/",
    searchTitle: "Paperguide Discount: 50% Off Yearly + RESEARCH20 Code",
    meta: "Paperguide discounts from its official pages: save 50% with yearly billing, Plus at $8 a seat a month, and the published RESEARCH20 code for 20% off.",
    intro: "Paperguide's pricing page says yearly billing saves 50%, putting Plus at $8 per seat a month billed $96 a year. Its own coupons page also publishes RESEARCH20, a code for 20% off any paid plan that stays on the subscription at renewal.",
    summary: "Choose yearly billing for the plan you need, then apply Paperguide's published code at checkout. Labs and review teams buying several seats should ask for group pricing before paying.",
    best: "The best published Paperguide deal stacks two savings: yearly billing, which the pricing page says saves 50% and puts Plus at $8 per seat a month billed $96 annually, plus the RESEARCH20 code from Paperguide's own coupons page, which takes 20% off any paid plan and stays on the subscription at renewal. Labs buying several seats can ask for customised group pricing, so compare plan credits and seat count first.",
    related: ["scispace", "elicit", "consensus"],
    profile: { isNew: true, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Research software combining paper discovery, reference management, evidence extraction and writing, with free and paid plans for individuals and teams.", features: ["Research Agent", "Reference manager", "Systematic review workflows", "Evidence extraction", "AI Writer"] },
    sources: [
      { label: "Paperguide pricing", url: "https://paperguide.ai/pricing/" },
      { label: "Paperguide official coupon codes", url: "https://paperguide.ai/coupons/" },
      { label: "Paperguide referral program", url: "https://paperguide.ai/referrals/" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 50% with yearly billing: Plus $8, Pro $19.50 and Evidence Teams $39.50 per seat a month", terms: "Paperguide's pricing page labels yearly billing save 50% and lists Plus at $8 per seat a month billed $96 annually, Pro at $19.50 billed $234 and Evidence Teams at $39.50 billed $474. Enterprise is priced on request.", sourceUrl: "https://paperguide.ai/pricing/" },
      { type: "Team discount", saving: "Customised group pricing for labs, departments and review teams", terms: "Paperguide's coupons page invites anyone buying seats for a lab, a department or an Evidence review team to contact it for pricing based on the number of seats. Team buyers of Evidence can also ask Paperguide to apply a discount for them.", sourceUrl: "https://paperguide.ai/coupons/" },
    ],
    options: [
      ["Plus, billed yearly", "Students and independent researchers", "$8 per seat a month, billed $96 a year"],
      ["Pro, billed yearly", "Advanced researchers, faculty and small teams", "$19.50 per seat a month, billed $234 a year"],
      ["RESEARCH20 code", "Anyone buying a paid plan", "20% off at checkout, kept at renewal while the plan stays active"],
    ],
    sections: [
      ["Yearly billing comes first", "Paperguide's pricing toggle is labelled save 50%, and the yearly prices bear that out: Plus is $8 per seat a month billed $96 a year, Pro $19.50 billed $234 and Evidence Teams $39.50 billed $474. Each card also states the yearly amount saved. Because systematic reviews and theses tend to run for months, yearly billing is usually the right base before any code is applied."],
      ["Using the official RESEARCH20 code", "Paperguide is one of the few research tools that publishes its own codes. Its coupons page lists RESEARCH20 for 20% off Plus, Pro or Evidence, on monthly or yearly billing, and says the discount stays on the subscription for every renewal as long as the plan stays active. On yearly billing that takes Plus to $6.40 a month. Paste the code into the coupon field at checkout and check the total before paying."],
      ["The trial-user code and referrals", "The same page lists OT50, a one-time 50% discount on the first payment of a monthly plan for trial users; it does not work on yearly billing, so it only helps if you want a single month. New users who join through a friend's referral link get 30% off a yearly plan or 20% off a monthly one. The coupons page does not say these offers combine, so compare the checkout total for each and keep whichever is lowest for the billing period you want."],
      ["No standard student discount", "Despite the Plus plan being aimed at students, Paperguide's FAQ says it does not currently offer a standard student discount and reviews special pricing case by case by email. In practice, the yearly price plus the published code is the student route. Researchers in pharma, life sciences, biotech or healthcare who help Paperguide publish an industry case study can ask about a 40% discount, which is a negotiated arrangement rather than a public offer."],
      ["Credits, seats and renewal", "Plans differ mainly in monthly AI credits and systematic review size: Plus includes 12,500 credits and reviews of up to 1,000 papers, Pro 50,000 credits and 3,000 papers, and Evidence Teams 100,000 credits, dual-reviewer reviews and 5,000 papers. Prices are per seat, so a lab adding members should ask for group pricing rather than stacking individual plans. Before renewal, confirm the code is still applied on the next invoice."],
    ],
    redeem: [
      "Compare monthly credits and review size on the Paperguide pricing page, and choose yearly billing for long projects.",
      "Copy RESEARCH20 from Paperguide's official coupons page, or use a friend's referral link if you are a new user.",
      "Paste the code into the coupon field at checkout and confirm the discounted total before paying.",
      "Before each renewal, check that the code still appears on the invoice and that your seat count matches active researchers.",
    ],
    eligibility: [
      ["Yearly billing", "Any customer on Plus, Pro or Evidence Teams."],
      ["RESEARCH20", "Any paid plan, monthly or yearly; OT50 is for trial users on a first monthly payment only."],
      ["Group pricing", "Labs, departments and Evidence review teams buying several seats, by contacting Paperguide."],
    ],
    troubleshooting: [
      ["A code from a coupon site does not work", "Paperguide says most codes on coupon sites have expired or were never real; use a code from paperguide.ai/coupons or its built-in code checker."],
      ["OT50 is rejected on a yearly plan", "OT50 only works on the first payment of a monthly plan; use RESEARCH20 with yearly billing instead."],
    ],
    notes: [
      "Paperguide pricing page (reviewed 2026-12-22): yearly billing save 50%; Plus $8 per seat a month billed $96 annually, Pro $19.50 billed $234, Evidence Teams $39.50 billed $474.",
      "Paperguide official coupons page: RESEARCH20 gives 20% off any paid plan and stays on the subscription at renewal while the plan remains active.",
    ],
    faqs: [
      ["Is there a Paperguide coupon code that works?", "Yes. Paperguide's own coupons page lists RESEARCH20 for 20% off any paid plan, and OT50 for 50% off a trial user's first monthly payment."],
      ["How much does Paperguide yearly billing save?", "The pricing page says yearly billing saves 50%; Plus is $8 per seat a month billed $96 a year and Pro $19.50 billed $234 a year."],
      ["Does Paperguide have a student discount?", "Not a standard one. Paperguide's FAQ says special pricing is reviewed case by case; the yearly Plus price with RESEARCH20 is the practical student route."],
      ["Does the Paperguide discount apply at renewal?", "Paperguide says the RESEARCH20 discount stays on the subscription for every renewal as long as the plan stays active; OT50 is one-time."],
    ],
  },
  {
    slug: "scispace", name: "SciSpace", url: "https://scispace.com/pricing",
    searchTitle: "SciSpace Discount: 41% Off Yearly + 30% Coupon Codes",
    meta: "SciSpace discounts from its official pages: yearly plans save 41% versus monthly, and SciSpace's help center lists 30% coupon codes for yearly plans.",
    intro: "SciSpace's pricing page says yearly billing saves 41% compared with monthly, and its help center publishes two coupon codes worth 30% off yearly plans: SCI30 for customers billed outside India and IND30 for customers billed in Indian rupees.",
    summary: "Pick a yearly plan, apply the code that matches your billing currency at checkout, and use the 24-hour money-back window to confirm the plan suits you.",
    best: "The deepest published SciSpace saving combines yearly billing, which the pricing page says saves 41% against monthly, with a 30% coupon from SciSpace's own help center: SCI30 for non-INR billing or IND30 for INR billing, valid on yearly plans only and one per purchase. SciSpace says these are its only discounts, so check plan usage limits before you commit and before renewal.",
    related: ["elicit", "consensus", "paperguide"],
    profile: { isNew: true, categorySlug: "ai-tools", pricingModel: "Freemium", description: "AI research workspace for literature discovery, paper conversations, extraction and writing, with free access and paid research plans.", features: ["Literature discovery", "Chat with PDF", "Research Agent", "Data extraction", "Research writing tools"] },
    sources: [
      { label: "SciSpace help: discounts on SciSpace plans", url: "https://scispace.com/help/en/articles/14686913-discounts-on-scispace-plans" },
      { label: "SciSpace credits pricing guide", url: "https://scispace.com/guides/credits-pricing-guide" },
    ],
    savings: [
      { type: "Annual billing", saving: "Lower price on yearly plans, with an official coupon on top", terms: "SciSpace's pricing page labels yearly billing save 41% versus monthly. Its help center adds a 30% coupon for yearly plans, described as for students and others: SCI30 for non-INR billing and IND30 for INR billing. Codes cannot be used on monthly plans and only one applies per purchase. Both pages render in the browser.", sourceUrl: "https://scispace.com/help/en/articles/14686913-discounts-on-scispace-plans" },
    ],
    options: [
      ["Premium, billed yearly", "Students and researchers doing regular literature reviews", "Unlimited Lite-model use and Pro model access with rate limits"],
      ["Advanced, billed yearly", "Researchers needing expert models and agent workflows", "Pro and Expert models, citation-verified reports"],
      ["30% coupon code", "Anyone buying a yearly plan", "SCI30 outside INR billing, IND30 for INR; yearly plans only"],
    ],
    sections: [
      ["The two SciSpace savings that stack", "SciSpace keeps its discount list short. The pricing toggle shows yearly billing as save 41% against monthly, and the help center adds a 30% coupon that is applied to the yearly plan price at checkout. SciSpace describes the code as for students and others, which in practice means anyone buying a yearly plan. The help article states plainly that these are the only discounts available and that support cannot add any more."],
      ["Choosing the right code", "The help center lists two codes that differ only by currency. Use IND30 if you are billed in Indian rupees and SCI30 for every other currency. Only one coupon applies per purchase, and neither works on monthly subscriptions, so switch the toggle to yearly before you reach checkout. If the code is rejected, SciSpace asks you to email support@scispace.com rather than trying codes from coupon sites."],
      ["Premium, Advanced or Max", "Premium covers unlimited use of the Lite model with rate-limited Pro model access, deep research, systematic literature reviews and unlimited chat with PDF. Advanced adds Pro and Expert models, citation-verified reports, Word edits by the agent and slide and poster generation. Max adds the Max Thinking model and the largest memory. Prices on the page appear in your local currency, so compare tiers in the browser rather than relying on figures quoted elsewhere."],
      ["The 24-hour refund window", "SciSpace's pricing page says you can cancel anytime and that all plans have a 100% money-back guarantee for 24 hours. That window is short, so test the features you are paying for, such as a systematic review or a long report, on the first day. After that, a yearly plan is a firm commitment until it renews, which is another reason to start on the cheapest tier that covers your workflow."],
      ["Teams, enterprise and renewal", "For labs and institutions, SciSpace Enterprise adds admin-managed access, shared credit pools, SSO and SCIM, consolidated billing and dedicated support, through an application on the pricing page. Individual buyers should note how credits work, since unused monthly credits and add-on credits have their own rollover rules in SciSpace's FAQ. Before a yearly plan renews, check whether the code still applies to the renewal price."],
    ],
    redeem: [
      "Compare Premium, Advanced and Max on the SciSpace pricing page in your own currency.",
      "Switch the billing toggle to yearly, because the published codes do not work on monthly plans.",
      "Enter SCI30 (non-INR billing) or IND30 (INR billing) in the discount field at checkout and confirm the 30% reduction.",
      "Test your key workflow within the 24-hour money-back window, and check the renewal price before the yearly plan renews.",
    ],
    eligibility: [
      ["SCI30", "Customers billed in any currency other than Indian rupees, on yearly plans."],
      ["IND30", "Customers billed in Indian rupees, on yearly plans."],
      ["Limits", "One coupon per purchase; no codes on monthly subscriptions; no other discounts are available from support."],
    ],
    troubleshooting: [
      ["The coupon code is rejected", "Check that yearly billing is selected and the code matches your billing currency, then email support@scispace.com if it still fails."],
      ["Support will not give a bigger discount", "SciSpace's help center states the two codes are its only discounts and that support cannot add more."],
    ],
    notes: [
      "SciSpace pricing page (reviewed 2026-12-22 in the browser): yearly billing is presented as cheaper than monthly, with a short money-back window after purchase.",
      "SciSpace help center: published coupon codes SCI30 (non-INR billing) and IND30 (INR billing) apply to yearly plans only, one per purchase.",
    ],
    faqs: [
      ["Is there a SciSpace coupon code?", "Yes. SciSpace's help center publishes SCI30 for customers billed outside India and IND30 for INR billing, each worth 30% off a yearly plan."],
      ["How much does SciSpace yearly billing save?", "SciSpace's pricing page labels yearly billing as save 41% compared with monthly, before any coupon is applied."],
      ["Does SciSpace have a student discount?", "The 30% codes are described as for students and others and work on any yearly plan; there is no separate student verification program."],
      ["Can I get a SciSpace refund?", "The pricing page offers a 100% money-back guarantee within 24 hours of purchase; after that a yearly plan runs until renewal."],
    ],
  },
  {
    slug: "scholarcy", name: "Scholarcy", url: "https://www.scholarcy.com/pricing",
    searchTitle: "Scholarcy Discount: 25% Off Yearly Plan + Free Trial",
    meta: "Scholarcy pricing checked on its official page: the yearly plan carries a 25% discount at $45 a year versus $4.99 a month, after a free trial.",
    intro: "Scholarcy's pricing page shows one paid plan in two billing periods: $4.99 a month or $45.00 a year, which the page labels a 25% discount. New subscribers get a free first week before billing starts.",
    summary: "Use the free summarizer and the trial week to confirm Scholarcy fits your reading, then pay yearly if you will use it across a full academic year.",
    best: "The only published Scholarcy saving is the yearly plan, which its pricing page labels a 25% discount: Scholarcy Plus costs $45.00 a year instead of $4.99 a month. Paid plans start with a free week, and the free Article Summarizer covers light use with a limit of 10 summaries. No student coupon or code is published, so decide on billing by how many months a year you read papers.",
    related: ["paperpal", "jenni-ai", "consensus"],
    profile: { isNew: true, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Scholarcy helps organize research reading through article summaries, flashcards and paid library features for saving and reviewing documents.", features: ["Article summarization", "Research flashcards", "Saved reading library", "Notes and highlights", "Plan-dependent exports"] },
    sources: [
      { label: "Scholarcy pricing and FAQ", url: "https://www.scholarcy.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Yearly Scholarcy Plus plan costs less than paying monthly", terms: "Scholarcy's pricing page lists Scholarcy Plus at $4.99 a month or $45.00 a year, and labels the yearly price a 25% discount. The prices appear when you switch the billing toggle in the browser.", sourceUrl: "https://www.scholarcy.com/pricing" },
    ],
    options: [
      ["Free Article Summarizer", "Occasional summaries", "Limit of 10 summaries, flashcards exported one at a time"],
      ["Monthly plan", "A single term or short project", "$4.99 a month after the free first week; cancel at any time"],
      ["Yearly plan", "Students and researchers reading all year", "$45.00 a year, labelled a 25% discount"],
    ],
    sections: [
      ["One plan, two prices", "Scholarcy keeps pricing simple. Beyond the free Article Summarizer there is a single paid plan, Scholarcy Plus, sold at $4.99 a month or $45.00 a year. Switching the toggle to yearly shows the 25% discount label. Twelve monthly payments would come to just under $60, so the yearly plan pays off for anyone who expects to use it in at least ten months of the year."],
      ["What the free tier covers", "The free Article Summarizer lets you import a range of file formats and produce summaries up to a limit of 10, with flashcards exported one at a time. The pricing FAQ also mentions a limit of one summary per day on the free summarizer. That is enough to judge summary quality on papers from your own field, but not for a literature review, where unlimited summaries and a saved library are the point of paying."],
      ["Using the free week well", "Paid plans start with a one-week free trial, after which billing begins automatically; Scholarcy says you will not be billed if you cancel during the trial. Use that week on real work: summarise a batch of papers, organise flashcards into collections, build a literature matrix and try the one-click bibliography. If those features do not save you time in a week, the yearly discount will not change that."],
      ["Student pricing and codes", "Scholarcy is used heavily by students, but the pricing page lists no separate student, institutional or nonprofit discount and publishes no coupon code. The low monthly price and the yearly discount are the savings on offer. Treat codes listed on coupon sites with caution; if one is offered, Scholarcy's support address is the place to confirm it is genuine before you pay."],
      ["Cancelling and renewing", "Monthly subscribers can cancel at any time. Scholarcy's FAQ says that if you cancel you keep your summaries, and you can re-subscribe later to continue. That makes monthly billing low-risk for a single semester. A yearly plan renews automatically, so set a reminder before the renewal date and decide whether your next year of study or research still needs unlimited summaries."],
    ],
    redeem: [
      "Try the free Article Summarizer on a few papers from your field.",
      "Start the free trial week and test summaries, flashcards, the literature matrix and bibliographies on real work.",
      "Switch the pricing toggle to yearly if you will read papers most months, and confirm the $45.00 total at checkout.",
      "Set a reminder before the yearly renewal, and cancel or switch to monthly if your reading load drops.",
    ],
    eligibility: [
      ["Yearly discount", "Any subscriber choosing yearly billing for Scholarcy Plus."],
      ["Free trial", "New subscribers; billing starts after the first week unless cancelled."],
      ["Student or institutional discount", "Not listed on Scholarcy's pricing page."],
    ],
    troubleshooting: [
      ["You were charged after the trial", "The trial lasts one week and billing then starts automatically; cancel before it ends if you do not want to continue."],
      ["You worry about losing your summaries", "Scholarcy says cancelling does not delete your summaries, and you can re-subscribe at any time to continue."],
    ],
    notes: [
      "Scholarcy pricing page (reviewed 2026-12-22 in the browser): one paid plan sold monthly or yearly, with the yearly price marked as a discount and a free trial week before billing.",
      "Same page: no student, institutional or nonprofit discount and no coupon code were listed.",
    ],
    faqs: [
      ["Does Scholarcy have a discount?", "Yes, for yearly billing. Scholarcy's pricing page lists Scholarcy Plus at $45.00 a year instead of $4.99 a month and labels it a 25% discount."],
      ["Is there a Scholarcy student discount?", "No separate student discount or coupon code is listed on Scholarcy's pricing page; the yearly plan is the main saving."],
      ["Does Scholarcy have a free trial?", "Yes. Scholarcy's paid plan is free for the first week, and you are not billed if you cancel before the trial ends."],
      ["What happens to my summaries if I cancel Scholarcy?", "Scholarcy says you keep your summaries after cancelling and can re-subscribe at any time; check the renewal date first."],
    ],
  },
  {
    slug: "typingmind", name: "TypingMind", url: "https://www.typingmind.com/", billingModel: "usage",
    searchTitle: "TypingMind Discount: $790 Bulk License for 10 Users",
    meta: "TypingMind pricing from its official docs: one-time licenses from $39, Premium at $198, and a $790 bulk license for up to 10 users, plus API costs.",
    intro: "TypingMind sells one-time licenses rather than subscriptions: Standard $39, Extended $79 and Premium $198, according to its documentation. Small groups can buy a bulk license for $790 that covers up to 10 users on 50 devices, and every plan comes with a 14-day money-back guarantee.",
    summary: "Pick the cheapest license that has the features you use, budget separately for model API usage, and consider the bulk license if several people need Premium features.",
    best: "The best published TypingMind saving for groups is the bulk license: one shared key for up to 10 users on 50 devices with all Premium features for $790 one-time, against $198 for a single Premium license. Individuals choose between Standard ($39), Extended ($79) and Premium ($198), all one-time with no renewal. API usage is billed separately by each AI provider, so your ongoing cost depends on the models you use.",
    related: ["text-blaze", "linguix", "jenni-ai", "chatgpt"],
    profile: { isNew: true, categorySlug: "ai-tools", pricingModel: "Paid", description: "TypingMind is an AI chat client with a one-time license route, multiple model-provider integrations and separately paid model API usage.", features: ["Multi-model chat interface", "Bring-your-own API keys", "Prompt and agent tools", "Conversation organization", "Client license options"] },
    sources: [
      { label: "TypingMind docs: plans and pricing", url: "https://docs.typingmind.com/quickstart/typingmind-license-plans" },
      { label: "TypingMind docs: referral program", url: "https://docs.typingmind.com/support/referral-program" },
    ],
    savings: [
      { type: "Team discount", saving: "Bulk license: $790 one-time for up to 10 users on 50 devices, with all Premium features", terms: "TypingMind's documentation lists a bulk license with one shared key for up to 10 users on 50 devices and all Premium features for $790 one-time, sold at typingmind.com/buy. A single Premium license is $198. API usage is not included and is paid to each AI provider.", sourceUrl: "https://docs.typingmind.com/quickstart/typingmind-license-plans" },
    ],
    options: [
      ["Standard license", "Core chat, agents and voice input", "$39 one-time; no web search, vision or image generation"],
      ["Premium license", "Power users wanting multi-model chats, projects and free updates", "$198 one-time, no renewal"],
      ["Bulk license", "Small groups of up to 10 users", "$790 one-time for 50 devices with Premium features"],
    ],
    sections: [
      ["A license, not a subscription", "TypingMind's documentation describes every personal plan as a one-time purchase: you buy once and use it forever with your own API keys, with no renewal. Standard costs $39, Extended $79 and Premium $198. Only Premium includes free updates, multi-model chats, projects, Artifacts, Canvas and unlimited plugins, MCPs and Skills, so check the feature list before buying the cheapest tier and upgrading later."],
      ["Budgeting for API usage", "The license price does not include model costs. You add API keys for OpenAI, Anthropic, Google, OpenRouter or other providers and each one bills you directly for what you use. That turns TypingMind into an ongoing pay-as-you-go cost rather than a flat monthly fee: light users may spend very little, while people running top models all day can spend more than a chat subscription. The app can show estimated cost per chat, which helps you choose cheaper models for drafts."],
      ["The bulk license for small groups", "For teams, the bulk license is the published saving. One shared license key covers up to 10 users on 50 devices with every Premium feature for $790 one-time, which is far less than buying ten separate Premium licenses. It suits a small agency or research group that is happy to manage its own API keys. Larger organisations that want branding, user management and central model access are pointed to TypingMind for Teams instead."],
      ["TypingMind for Teams is a monthly plan", "TypingMind for Teams is priced differently: the documentation says monthly plans start at $99 a month plus $8 per seat, for a private branded AI workspace with team management. Unlike the personal licenses, that is a recurring subscription, so compare its yearly cost with the bulk license plus your own API spend. Teams makes sense when you need central administration, shared prompts and analytics rather than just shared access."],
      ["Refunds, referrals and limited-time sales", "Every license comes with a 14-day money-back guarantee, so test it with your own API keys inside that window. The referral program gives both you and a friend 0.5 GB of extra cloud storage when they buy a license through your link, up to 10 GB; it adds storage, not a price cut. TypingMind's buy page often runs countdown sales on Premium and the bulk license; those are time-limited and not covered as a standing discount here."],
    ],
    redeem: [
      "List the features you need and compare the Standard, Extended and Premium licenses in TypingMind's plan table.",
      "For a group of up to 10 people, compare the $790 bulk license with individual licenses or the monthly Teams plan.",
      "Buy at typingmind.com/buy, then add your own API keys and turn on estimated cost per chat to control ongoing usage.",
      "Use the 14-day money-back guarantee to test with real work; there is no license renewal, but review API spend each month.",
    ],
    eligibility: [
      ["Personal licenses", "Anyone; one-time purchase with no renewal, upgradable to a higher plan later."],
      ["Bulk license", "Groups of up to 10 users on up to 50 devices sharing one key."],
      ["Referral reward", "Individual accounts only; 0.5 GB of cloud storage per referred purchase, up to 10 GB."],
    ],
    troubleshooting: [
      ["You expected model usage to be included", "Licenses never include API costs; add your own provider keys and check each provider's billing for ongoing charges."],
      ["You bought the wrong tier", "TypingMind lets you upgrade to a higher plan anytime, and every license has a 14-day money-back guarantee."],
    ],
    notes: [
      "TypingMind plans and pricing docs (reviewed 2026-12-22): Standard $39, Extended $79 and Premium $198, each one-time with no renewal; 14-day money-back guarantee.",
      "Same page: bulk license for up to 10 users on 50 devices for $790 one-time; TypingMind for Teams starts at $99 a month plus $8 per seat.",
    ],
    faqs: [
      ["Does TypingMind have a team discount?", "Yes. TypingMind's bulk license gives up to 10 users on 50 devices all Premium features for $790 one-time, versus $198 for one Premium license."],
      ["Is TypingMind a subscription?", "Personal licenses are one-time purchases with no renewal; you pay AI providers separately for API usage. TypingMind for Teams is a monthly plan."],
      ["Is there a TypingMind coupon code?", "TypingMind publishes no standing coupon code. Its buy page runs time-limited sales, and referrals earn extra cloud storage rather than a lower price."],
      ["Can I get a TypingMind refund?", "Yes. Every TypingMind license comes with a 14-day money-back guarantee, according to its documentation."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_14: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
