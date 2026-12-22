import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Tenth December batch: student, education, nonprofit and yearly-billing savings from
// brands that Search Console already shows SaaSFolio for (their old directory stubs
// still collect impressions for "<brand> discount", "student discount" and "promo
// code" searches). Each offer was read on the provider's own pages on 2026-12-22.
// Where a provider publishes a program without a figure (some nonprofit and
// education discounts), the guide says so instead of estimating one.
const REVIEWED_AT = "2026-12-22";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "obsidian", name: "Obsidian", url: "https://obsidian.md/pricing",
    searchTitle: "Obsidian Student Discount: 40% Off Sync & Publish",
    meta: "Obsidian discounts checked on the official page: students, faculty and nonprofit employees get 40% off Obsidian Sync and Publish. The app itself is free.",
    intro: "Obsidian is free to use, and its pricing page says students, faculty members and nonprofit employees are eligible for a 40% discount on the paid Obsidian Sync and Publish add-ons. Obsidian states it offers no other discounts or promotions.",
    summary: "Decide whether you need Sync or Publish at all before applying, since the app is free without limits; if you do, apply for the 40% discount first and then choose yearly billing.",
    best: "The best published Obsidian saving is the education and nonprofit discount: 40% off Obsidian Sync and Publish for students, faculty members and nonprofit employees. Everyone can also pay less by choosing yearly billing: Sync is $4 per user per month billed annually versus $5 monthly, and Publish is $8 per site per month billed annually versus $10 monthly. Obsidian says it does not offer any other discounts or promotions.",
    related: ["notion", "affine", "notesnook", "mymind"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Obsidian is a free, local-first notes app built on plain Markdown files, with optional paid add-ons to sync notes across devices and publish them to the web.", features: ["Local Markdown notes", "Linked notes and graph view", "Community plugins and themes", "Optional encrypted Sync", "Optional Publish for websites"], longDescription: "Obsidian stores notes as plain Markdown files in a folder on your own device, with backlinks, a graph view and thousands of community plugins. The app is free for personal and commercial use. Obsidian Sync adds end-to-end encrypted syncing and version history, and Obsidian Publish turns notes into a website, both billed monthly or yearly. Students, faculty and nonprofit employees get 40% off Sync and Publish." },
    sources: [
      { label: "Obsidian pricing", url: "https://obsidian.md/pricing" },
      { label: "Obsidian education and non-profit discount help page", url: "https://obsidian.md/help/discounts" },
    ],
    savings: [
      { type: "Education offer", saving: "40% off Sync and Publish for students and faculty", terms: "Obsidian's pricing FAQ states that students and faculty members are eligible for a 40% discount on Obsidian Sync and Publish. The application steps are on Obsidian's discount help page, which renders in the browser and was not readable in this review.", sourceUrl: "https://obsidian.md/pricing" },
      { type: "Nonprofit discount", saving: "40% off Sync and Publish for nonprofit employees", terms: "The same FAQ extends the 40% discount on Obsidian Sync and Publish to nonprofit employees and says Obsidian does not offer any other discounts or promotions.", sourceUrl: "https://obsidian.md/pricing" },
      { type: "Annual billing", saving: "Sync from $4 and Publish from $8 per month on yearly billing", terms: "Obsidian's pricing page lists Sync at $4 per user per month billed annually or $5 billed monthly, and Publish at $8 per site per month billed annually or $10 billed monthly.", sourceUrl: "https://obsidian.md/pricing" },
    ],
    options: [
      ["Free app only", "Anyone happy to sync with their own tools", "Whether a third-party sync method is reliable enough for you"],
      ["Sync with the 40% discount", "Students, faculty and nonprofit staff on several devices", "Eligibility proof required by Obsidian's discount process"],
      ["Publish with the 40% discount", "Educators or nonprofits publishing notes as a site", "Per-site pricing if you run more than one site"],
      ["Catalyst or Commercial licence", "People who want to support development", "Neither is required, even for work use"],
    ],
    sections: [
      ["You may not need to pay at all", "Obsidian's pricing page opens with free without limits, no sign-up required. Notes are files on your device, so the app costs nothing for personal or work use, and Obsidian's FAQ says a commercial licence is not required. Spending only enters the picture if you want Obsidian's own Sync service or a published website, which is where the 40% discount applies."],
      ["What the 40% discount covers", "The discount applies to Obsidian Sync and Obsidian Publish, the two paid services. It does not apply to the optional Catalyst licence ($25 one-time) or the Commercial licence ($50 per user per year), which exist to support development and add early access or a featured listing rather than features you need."],
      ["Who qualifies", "Obsidian names three groups: students, faculty members and nonprofit employees. The process for proving status sits on its discount help page, which loads in the browser and could not be read in this review, so have a school or nonprofit email address and proof of status ready when you apply."],
      ["Stack the discount with yearly billing", "Yearly billing already lowers Sync from $5 to $4 per user per month and Publish from $10 to $8 per site per month. Check at checkout whether the 40% discount is applied to the yearly price, then pay for the year; the renewal will bill the full year again, so confirm your status is still valid before then."],
      ["Ignore promo codes from other sites", "Obsidian states plainly that it does not offer any other discounts or promotions. Codes on coupon sites for Obsidian are not something Obsidian publishes, so the education or nonprofit discount and yearly billing are the only real ways to pay less."],
      ["Catalyst and Commercial licences are optional", "Obsidian describes itself as 100% user-supported. The Catalyst licence is a one-time payment that gives early access to beta versions, community badges and exclusive channels, and the Commercial licence supports development and can list your organisation as featured. Neither is needed to use Obsidian at work, so budget-conscious users can skip them."],
    ],
    redeem: [
      "Confirm you are a student, faculty member or nonprofit employee.",
      "Open Obsidian's education and non-profit discount help page from the pricing FAQ and follow its application steps.",
      "Once the discount is on your account, choose Sync or Publish and select yearly billing.",
      "Before renewal, confirm your status is still current and decide whether to keep the add-on, since yearly plans renew for a full year.",
    ],
    eligibility: [
      ["Students and faculty", "Eligible for 40% off Sync and Publish."],
      ["Nonprofit employees", "Eligible for 40% off Sync and Publish."],
      ["Other discounts", "Obsidian says it offers no other discounts or promotions."],
    ],
    troubleshooting: [
      ["A promo code from another site fails", "Obsidian publishes no promo codes; apply for the education or nonprofit discount instead."],
      ["The discount does not appear at checkout", "Complete the application on Obsidian's discount help page first, then return to Sync or Publish checkout."],
    ],
    notes: [
      "Obsidian pricing (reviewed 2026-12-22): students, faculty members, and nonprofit employees are eligible for a 40% discount on Obsidian Sync and Publish.",
      "Sync is listed at $4 per user per month billed annually and Publish at $8 per site per month billed annually.",
    ],
    faqs: [
      ["Does Obsidian have a student discount?", "Yes. Students and faculty members get 40% off Obsidian Sync and Publish; the Obsidian app itself is free."],
      ["Does Obsidian offer a nonprofit discount?", "Yes. Nonprofit employees are eligible for the same 40% discount on Sync and Publish."],
      ["Is there an Obsidian promo code?", "No. Obsidian says it does not offer any discounts or promotions beyond the education and nonprofit discount."],
    ],
  },
  {
    slug: "cleanshot-x", name: "CleanShot X", url: "https://cleanshot.com/discounts",
    searchTitle: "CleanShot X Student Discount: 30% Off with a University Email",
    meta: "CleanShot X discounts checked on the official page: 30% off for students with a university-issued email and 20% off for existing PixelSnap 2 users.",
    intro: "CleanShot X gives students 30% off with a university-issued email address, and existing PixelSnap 2 customers get 20% off. CleanShot is also included in a Setapp subscription.",
    summary: "Decide between the one-time Basic licence and the Pro subscription first, then claim the student or PixelSnap discount from CleanShot's discounts page before you buy.",
    best: "The best published CleanShot X saving is the student discount: 30% off with a university-issued email address. Existing PixelSnap 2 users get 20% off instead. CleanShot Basic is a one-time $35 purchase with one year of updates and optional renewal at $19 per year, and every purchase has a 30-day money-back guarantee.",
    related: ["loom", "canva", "descript", "sketch"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Paid", description: "CleanShot X is a Mac screenshot and screen recording app with annotation, scrolling capture, a video editor and optional cloud sharing.", features: ["Screenshots and scrolling capture", "Screen recording with smart zooms", "Annotation tools", "Cloud upload and sharing", "Team management with SSO on Pro"], longDescription: "CleanShot X replaces the macOS screenshot tool with area, window and scrolling capture, annotation, screen recording and a video editor with smart zooms. Captures can be uploaded to CleanShot Cloud for quick sharing. It is sold as a one-time Basic licence or a Pro subscription with unlimited cloud storage and team features. Students get 30% off, and PixelSnap 2 users get 20% off." },
    sources: [
      { label: "CleanShot X discounts", url: "https://cleanshot.com/discounts" },
      { label: "CleanShot X pricing", url: "https://cleanshot.com/pricing" },
    ],
    savings: [
      { type: "Education offer", saving: "30% off for students", terms: "CleanShot's discounts page offers 30% off with a university-issued email address; the pricing FAQ says students enter their edu-issued email on the discount page to receive it.", sourceUrl: "https://cleanshot.com/discounts" },
      { type: "Bundle discount", saving: "20% off for existing PixelSnap 2 users", terms: "The discounts page offers existing PixelSnap customers 20% off CleanShot. CleanShot is also available as part of a Setapp subscription, alongside other Mac apps.", sourceUrl: "https://cleanshot.com/discounts" },
      { type: "Annual billing", saving: "CleanShot Pro yearly: 17% off monthly", terms: "CleanShot's pricing page shows CleanShot Pro at $10 per user per month billed annually, marked -17% against monthly billing.", sourceUrl: "https://cleanshot.com/pricing" },
    ],
    options: [
      ["CleanShot Basic with the student discount", "Students who want to own the app", "One year of updates, then optional renewal"],
      ["CleanShot Pro, yearly", "Teams sharing captures through the cloud", "Per-user cost and the need for SSO or branding"],
      ["Setapp", "People already paying for Setapp", "Whether you use enough other Setapp apps"],
      ["PixelSnap 2 upgrade discount", "Existing PixelSnap customers", "That you bought PixelSnap 2, not an older version"],
    ],
    sections: [
      ["Basic or Pro before any discount", "Both plans include the full Mac app. Basic is a one-time $35 purchase with one year of updates and 1 GB of cloud storage; updates after that are an optional renewal at $19 per year. Pro is a subscription with the app always up to date, unlimited cloud storage, custom domains and branding, and team management with SSO and SCIM. Most individuals and students only need Basic."],
      ["Claiming the student discount", "CleanShot's FAQ says it offers a 30% educational discount: you enter your edu-issued email on the discount page and get the discount from there. The discounts page itself says university-issued email address, so a personal address with student ID will not work through this flow."],
      ["PixelSnap owners and Setapp users", "CleanShot comes from the same company as PixelSnap, and PixelSnap 2 users get 20% off. If you already pay for Setapp, CleanShot is included in that subscription, which can be cheaper than buying it outright as long as you keep Setapp."],
      ["What you keep if you stop paying", "With Basic you keep the version you bought after the year of updates ends; renewing at $19 per year is optional. With Pro, stopping the subscription ends the always-up-to-date access and unlimited cloud. That difference matters more than the discount for anyone on a tight budget."],
      ["Refunds and requirements", "Every purchase comes with a 30-day money-back guarantee. CleanShot requires macOS 13.0 or newer, so check your Mac's version first, and note that cloud plans are subject to CleanShot's fair use policy."],
      ["Cloud storage on Basic versus Pro", "Basic includes 1 GB of CleanShot Cloud storage for quick links, while Pro has unlimited storage with custom domains and advanced sharing and security. If you share many screen recordings with clients, 1 GB fills quickly, and that, rather than the app features, is often what pushes people to Pro. Students who mostly capture and annotate locally are well served by Basic at the discounted price."],
    ],
    redeem: [
      "Check that your Mac runs macOS 13.0 or newer.",
      "Choose Basic (one-time) or Pro (subscription).",
      "Open CleanShot's discounts page and claim the student offer with your university-issued email, or the PixelSnap 2 offer.",
      "Complete the purchase; use the 30-day money-back guarantee if it does not fit, and decide later whether to renew Basic updates at $19 per year.",
    ],
    eligibility: [
      ["Students", "30% off with a university-issued email address."],
      ["PixelSnap 2 users", "20% off CleanShot."],
      ["System", "macOS 13.0 or newer."],
    ],
    troubleshooting: [
      ["Your student email is not accepted", "The discount needs a university-issued address; a personal email will not work through the discount page."],
      ["You expected the discount on a Pro subscription renewal", "Check the terms shown at checkout; the discounts page does not say whether the student discount applies to renewals."],
    ],
    notes: [
      "CleanShot X discounts page (reviewed 2026-12-22): 30% off with a university-issued email address; 20% off for existing PixelSnap 2 users.",
    ],
    faqs: [
      ["Does CleanShot X have a student discount?", "Yes. Students get 30% off CleanShot X with a university-issued email address."],
      ["Is there a CleanShot X discount for PixelSnap users?", "Yes. Existing PixelSnap 2 customers get 20% off CleanShot."],
      ["Is CleanShot X a one-time purchase?", "Partly. CleanShot Basic is a one-time $35 purchase with one year of updates; CleanShot Pro is a subscription."],
    ],
  },
  {
    slug: "proton-pass", name: "Proton Pass", url: "https://proton.me/pass/pricing",
    searchTitle: "Proton Pass Discount: 60% Off for Students, 40% Off Yearly",
    meta: "Proton Pass discounts checked on the official pages: 40% off Pass Plus on a 12-month plan, and 60% off for verified students in the first year.",
    intro: "Proton Pass Plus costs $2.99 a month on a 12-month plan instead of $4.99, which Proton labels 40% off. Verified students can get 60% off Pass Plus for the first 12 months through UNiDAYS or Student Beans.",
    summary: "Students should verify through UNiDAYS or Student Beans before checkout; everyone else should pick the 12-month plan, keeping in mind that the student price applies to the first year only.",
    best: "For students, the best published Proton Pass saving is 60% off Pass Plus at $1.99 a month, billed at $23.88 for the first 12 months and renewing at $35.88 every 12 months. For everyone else, the 12-month plan takes Pass Plus from $4.99 to $2.99 a month (40% off), billed at $35.88 every 12 months, and Pass Family is 29% off. Every plan has a 30-day money-back guarantee.",
    related: ["onepassword", "tailscale", "auth0", "google-workspace"],
    profile: { isNew: false, categorySlug: "security", pricingModel: "Freemium", description: "Proton Pass is an end-to-end encrypted password manager from Proton with passkeys, hide-my-email aliases, a built-in authenticator and secure sharing.", features: ["End-to-end encrypted vaults", "Passkeys on all devices", "Hide-my-email aliases", "Built-in 2FA authenticator", "Dark Web Monitoring"], longDescription: "Proton Pass stores passwords, passkeys, notes and cards in end-to-end encrypted vaults across browser, mobile and desktop apps. Paid plans add unlimited email aliases, a built-in authenticator, secure link sharing, Dark Web Monitoring and emergency access. It is sold alone or within Proton bundles, with lower monthly prices on 12-month plans. Verified students can get a larger first-year discount." },
    sources: [
      { label: "Proton Pass pricing", url: "https://proton.me/pass/pricing" },
      { label: "Proton student discounts", url: "https://proton.me/student" },
    ],
    savings: [
      { type: "Annual billing", saving: "Lower Pass Plus and Pass Family prices on 12-month plans", terms: "Proton's Pass pricing page lists Pass Plus at $2.99 per month instead of $4.99 (40% off), billed at $35.88 every 12 months, and Pass Family at $4.99 per month instead of $6.99 (29% off), billed at $59.88 every 12 months, each with a 30-day money-back guarantee.", sourceUrl: "https://proton.me/pass/pricing" },
      { type: "Education offer", saving: "Pass Plus for students: $23.88 for the first 12 months", terms: "Proton's student page offers verified students 60% off Pass Plus at $1.99 per month, billed at $23.88 for the first 12 months, then renewing at $35.88 every 12 months. Students verify through UNiDAYS or Student Beans and the saving applies automatically at checkout.", sourceUrl: "https://proton.me/student" },
    ],
    options: [
      ["Student offer via UNiDAYS or Student Beans", "Verified students", "The renewal price after the first 12 months"],
      ["Pass Plus, 12-month plan", "Individuals", "That you pay $35.88 up front each year"],
      ["Pass Family, 12-month plan", "Households sharing a plan", "How many family members will use it"],
      ["Free plan", "Basic password storage", "Whether you need aliases, 2FA or monitoring"],
    ],
    sections: [
      ["How the student price works", "Proton's student page sends you through UNiDAYS or Student Beans to verify, and the saving applies automatically once you return to checkout. Pass Plus is $1.99 a month for the first 12 months, billed as $23.88. After that year it renews at $35.88 every 12 months, which is the same as the regular 12-month price, so the student discount is a first-year saving."],
      ["The regular 12-month discount", "For everyone else the pricing page shows Pass Plus at $2.99 a month on the 12-month plan instead of the $4.99 headline monthly price, which Proton labels 40% off and bills as $35.88 every 12 months. Pass Family drops from $6.99 to $4.99 a month (29% off), billed at $59.88."],
      ["Pass alone or a Proton bundle", "The same page lists Proton Unlimited, with Pass, Mail, VPN, Drive and more, at $9.99 a month on a yearly plan, and Duo and Family bundles. If you would pay for Proton VPN or Mail anyway, compare the bundle with buying Pass Plus alone; the student page also has separate offers on VPN Plus, Mail Plus and Unlimited."],
      ["What Plus adds over Free", "The free plan already stores unlimited passwords on unlimited devices with passkeys. Pass Plus adds unlimited hide-my-email aliases, a built-in 2FA authenticator, secure vault and link sharing, Dark Web Monitoring, file attachments and emergency access. If you only need password storage, Free may be enough."],
      ["Pass Family for households", "Pass Family is the household option on the pricing page, with an admin panel for the family and its own 12-month price. For two or more people who would each buy Pass Plus, Family is usually cheaper. Proton also lists Duo and Family bundles that add its other apps. Count how many people need premium features before choosing; the free plan still works for anyone who only needs basic password storage."],
    ],
    redeem: [
      "Students: open Proton's student page, choose Pass Plus and verify through UNiDAYS or Student Beans.",
      "Everyone else: choose the 12-month Pass Plus or Pass Family plan on the Pass pricing page.",
      "Check the billed amount at checkout ($23.88 for the student first year, $35.88 for Pass Plus yearly).",
      "Use the 30-day money-back guarantee if needed, and expect the student plan to renew at $35.88 every 12 months.",
    ],
    eligibility: [
      ["Student offer", "Verified through UNiDAYS or Student Beans."],
      ["Duration", "Student price for the first 12 months only."],
      ["Refunds", "30-day money-back guarantee on paid plans."],
    ],
    troubleshooting: [
      ["The renewal charge is higher than the first year", "The student price lasts 12 months and then renews at $35.88 every 12 months."],
      ["The student price does not appear", "Start from Proton's student page and finish verification with UNiDAYS or Student Beans before checkout."],
    ],
    notes: [
      "Proton's student page (reviewed 2026-12-22): Pass Plus for verified students is billed at $23.88 for the first 12 months, then renews at $35.88 every 12 months.",
      "The Pass pricing page shows a lower monthly Pass Plus price on the 12-month plan inside an interactive plan selector; the exact amounts are quoted in this guide from the page as viewed in a browser on the review date.",
    ],
    faqs: [
      ["Does Proton Pass have a student discount?", "Yes. Verified students get 60% off Pass Plus at $1.99 a month for the first 12 months through UNiDAYS or Student Beans."],
      ["How much is Proton Pass Plus per year?", "Proton lists Pass Plus at $2.99 a month on the 12-month plan, billed at $35.88 every 12 months."],
      ["Is there a Proton Pass coupon code?", "No public coupon code is published; the savings come from the 12-month plan and the student offer."],
    ],
  },
  {
    slug: "scribe", name: "Scribe", url: "https://scribe.com/pricing",
    searchTitle: "Scribe Discount: Nonprofit & Education Pricing, Save 20% Yearly",
    meta: "Scribe discounts checked on the official page: yearly billing saves 20%, plus Pro discounts for 501(c)(3) nonprofits and schools with .edu emails.",
    intro: "Scribe's pricing page shows a 20% saving for yearly billing and confirms Pro discounts for nonprofits with 501(c)(3) or equivalent status and for schools and universities with a .edu email. The size of those discounts is not published.",
    summary: "Nonprofits and schools should fill in Scribe's discount form before buying Pro; everyone else should compare yearly billing, which Scribe shows at 20% off monthly.",
    best: "The published Scribe savings are yearly billing, which the pricing page shows as saving 20% (Pro Personal is $25 per seat per month yearly versus $35 monthly), and Pro discounts for 501(c)(3) nonprofits, equivalent international organisations, and schools or universities with .edu email addresses. Scribe does not publish the nonprofit or education percentage; you request it through a form.",
    related: ["loom", "notion", "confluence", "clueso"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Scribe captures a process as you do it and turns it into a step-by-step guide with screenshots, for training, SOPs and support documentation.", features: ["Automatic step-by-step guides", "Screenshot editing and redaction", "Company branding", "Export to PDF, HTML and Markdown", "Desktop app capture on Pro"], longDescription: "Scribe records clicks and keystrokes in the browser or desktop and produces a written how-to guide with annotated screenshots, which can be edited, shared by link or embedded. Teams use it for onboarding, standard operating procedures and customer support. A free Basic plan covers browser capture, and Pro and Enterprise plans add desktop capture, branding and exports. Yearly billing saves 20%, and nonprofits and schools can request a Pro discount." },
    sources: [
      { label: "Scribe pricing and FAQ", url: "https://scribe.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 20% with yearly billing", terms: "Scribe's pricing page shows Save 20% for yearly billing, with Pro Personal at $25 per seat per month on yearly billing against $35 monthly.", sourceUrl: "https://scribe.com/pricing" },
      { type: "Nonprofit discount", saving: "Pro discount for 501(c)(3) nonprofits", terms: "Scribe's FAQ says it offers a Pro discount for organisations with 501(c)(3) status or an equivalent international designation, requested through a form, and that it will ask for proof of status. The discount amount is not stated.", sourceUrl: "https://scribe.com/pricing" },
      { type: "Education offer", saving: "Pro discount for schools with a .edu email", terms: "The FAQ says Scribe offers a Pro discount for schools and universities; applicants with a .edu email address fill out a form for details. The discount amount is not stated.", sourceUrl: "https://scribe.com/pricing" },
    ],
    options: [
      ["Basic (free)", "Trying Scribe in the browser", "The limit of 10 guides and no desktop capture"],
      ["Pro, yearly billing", "Teams documenting processes regularly", "Seat count for the year; all team members share one tier"],
      ["Nonprofit Pro discount", "501(c)(3) or equivalent organisations", "Proof of status for the form"],
      ["Education Pro discount", "Schools and universities", "A .edu email address"],
    ],
    sections: [
      ["Free Basic versus Pro", "Scribe Basic is free and works with any web app, but limits you to creating and sharing up to 10 guides and runs in the browser only. Scribe's FAQ says the desktop application is a Pro and Enterprise feature, so documenting desktop software requires Pro regardless of any discount. Pro also adds branding, screenshot editing and redaction, and PDF, HTML and Markdown export."],
      ["Requesting the nonprofit discount", "Scribe's FAQ answers yes to a Pro discount for nonprofits: organisations with 501(c)(3) status fill in a form, and the discount is also open to organisations with equivalent international designations. Scribe says it will request proof, so have your determination letter or local charity registration ready. The percentage is not published, so compare the quote with yearly billing."],
      ["Requesting the education discount", "Schools and universities can also get a Pro discount. The FAQ asks applicants with a .edu email address to use a form for more information. Institutions outside the US without a .edu domain should contact Scribe through the same route and ask whether their domain qualifies."],
      ["Team tier rules", "Scribe's plans sit at the team level, so everyone on a team must be on the same tier. You cannot mix Basic and Pro seats to save money. Count the people who will actually create guides before choosing yearly billing, because viewers can read shared guides without a paid seat."],
      ["Choosing between Pro Personal and team plans", "Pro Personal is aimed at solo consultants who produce guides for specific processes, while Scribe's team tiers suit groups of three or more documenting shared workflows. The pricing page shows different yearly savings by tier, including Save 25+% on one of them, so compare the yearly price of the tier you actually need rather than assuming every plan saves the same 20%."],
      ["Viewers do not need seats", "Scribe guides can be shared by link or embedded, so the people following a guide do not need a paid seat of their own. Budget only for the people who create and edit guides, which keeps the yearly bill, and any nonprofit or education quote, in proportion to how your team actually works."],
    ],
    redeem: [
      "Start on Scribe Basic to confirm it captures your workflows.",
      "Nonprofits and schools: submit the discount form linked from Scribe's pricing FAQ with proof of status or a .edu email.",
      "Everyone else: choose Pro with yearly billing to get the 20% saving.",
      "Before renewal, recount creator seats, since all team members must be on the same tier and yearly plans renew for a full year.",
    ],
    eligibility: [
      ["Nonprofits", "501(c)(3) or equivalent international designation, with proof."],
      ["Education", "Schools and universities with a .edu email address."],
      ["Team tier", "All team members must be on the same plan."],
    ],
    troubleshooting: [
      ["You cannot capture desktop apps", "Desktop capture is a Pro and Enterprise feature; Basic works in the browser only."],
      ["No discount figure is shown for your nonprofit", "Scribe does not publish the percentage; it is quoted after the form and proof of status."],
    ],
    notes: [
      "Scribe pricing (reviewed 2026-12-22) shows Save 20% for yearly billing; Pro Personal is $25 per seat per month yearly versus $35 monthly.",
      "The pricing FAQ confirms Pro discounts for 501(c)(3) nonprofits and for schools and universities with a .edu email, without stating the amount.",
    ],
    faqs: [
      ["Does Scribe have a nonprofit discount?", "Yes. Scribe offers a Pro discount to 501(c)(3) organisations and international equivalents; the amount is not published and proof of status is required."],
      ["Does Scribe offer an education discount?", "Yes. Schools and universities with a .edu email address can request a Pro discount through Scribe's form."],
      ["Is there a Scribe promo code?", "No public promo code is published. The published savings are 20% for yearly billing and the nonprofit and education discounts."],
    ],
  },
  {
    slug: "senja", name: "Senja", url: "https://senja.io/pricing",
    searchTitle: "Senja Discount: 2 Months Free Yearly & Nonprofit Pricing",
    meta: "Senja discounts checked on the official page: yearly billing gives 2 months free, registered nonprofits get a discount, and there is no student discount.",
    intro: "Senja's pricing page says yearly billing gets you 2 months free and registered nonprofits and charities get a discount. Senja also says there is no student discount and that codes from coupon sites are not its own and won't work.",
    summary: "Start on Senja's free plan to collect your first testimonials, then switch to yearly billing for 2 months free; nonprofits should ask about their discount before upgrading.",
    best: "The best published Senja savings are yearly billing, which gives 2 months free, and a discount for registered nonprofits and charities. Senja's FAQ says there is no student discount, that it runs the occasional seasonal deal, and that codes from coupon sites are not Senja's and won't work.",
    related: ["famewall", "trustmary", "typeform", "beehiiv"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Freemium", description: "Senja collects text and video testimonials from customers and lets you display them on websites, in widgets and as social images.", features: ["Testimonial collection forms", "Video testimonials", "Embeddable widgets and walls of love", "Import from review sites", "Testimonial analytics"], longDescription: "Senja helps businesses gather testimonials through shareable forms, import existing reviews, and publish them as embeddable widgets, walls of love and social images. Every plan includes exports, with HD video downloads on paid plans. There is a free plan, with Starter and Pro plans billed monthly or yearly. Yearly billing gives 2 months free, and registered nonprofits get a discount." },
    sources: [
      { label: "Senja pricing and FAQ", url: "https://senja.io/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "2 months free with yearly billing", terms: "Senja's pricing FAQ states that yearly billing gets you 2 months free. Switching from monthly to annual is prorated by Stripe, with unused time on the monthly plan credited toward the annual one.", sourceUrl: "https://senja.io/pricing" },
      { type: "Nonprofit discount", saving: "Discount for registered nonprofits and charities", terms: "The FAQ says registered nonprofits and charities get a discount and links to a separate page with details. The amount is not stated on the pricing page.", sourceUrl: "https://senja.io/pricing" },
    ],
    options: [
      ["Free plan", "Collecting your first testimonials", "SD video downloads and plan limits"],
      ["Starter or Pro, yearly", "Businesses displaying testimonials on their site", "2 months free versus monthly flexibility"],
      ["Nonprofit discount", "Registered nonprofits and charities", "The discount details on Senja's nonprofit page"],
    ],
    sections: [
      ["What Senja says about codes", "Senja is unusually direct: its FAQ says codes from coupon sites aren't Senja's and won't work, there is no student discount, and the published discounts are yearly billing and the nonprofit discount, plus an occasional seasonal deal. Anyone searching for a Senja promo code can stop there; the real savings are on the pricing page."],
      ["How yearly billing is credited", "Yearly billing gives 2 months free. If you start monthly, Senja says Stripe prorates the switch, crediting the unused time on your monthly plan toward the annual plan. That makes starting monthly low-risk: test Senja for a month, then move to yearly without losing what you paid."],
      ["Free plan first", "Senja has a free plan, and its FAQ notes that every plan includes exports, with video downloads in SD on Free and HD on Starter and Pro. Testimonials are yours to use anywhere. A small business can collect testimonials on Free and upgrade only when it needs paid features such as HD video or more widgets."],
      ["Nonprofit eligibility", "The discount is for registered nonprofits and charities. Senja links to a separate page with the details, which did not load in this review, so the amount and proof required are not summarised here. Ask Senja support before upgrading so the discount is applied from the first invoice."],
      ["Seasonal deals versus the standing discounts", "Senja says it runs the occasional seasonal deal. Those are time-limited and are not covered in this guide. For most buyers, the dependable savings are the standing ones: 2 months free on yearly billing, plus the nonprofit discount for registered organisations. If you are close to buying anyway, yearly billing now is usually better than waiting for a promotion that may not apply to your plan."],
      ["Exports and ownership", "Senja's FAQ says your testimonials are yours and every plan includes exports. That lowers the risk of paying yearly: if you leave, you can take your collected testimonials with you and use them on your website or in ads."],
    ],
    redeem: [
      "Sign up for Senja's free plan and collect a few testimonials.",
      "Registered nonprofits: contact Senja through its nonprofit discount page before upgrading.",
      "Upgrade to Starter or Pro and choose yearly billing for 2 months free; a monthly plan can be switched later with proration.",
      "Before the yearly renewal, check whether you still need the paid plan, since it renews for a full year.",
    ],
    eligibility: [
      ["Yearly saving", "Any customer; 2 months free."],
      ["Nonprofits", "Registered nonprofits and charities."],
      ["Students", "No student discount, per Senja's FAQ."],
    ],
    troubleshooting: [
      ["A coupon-site code fails", "Senja says those codes are not its own and won't work; use yearly billing or the nonprofit discount."],
      ["You paid monthly and want yearly", "Switch in billing; Stripe credits unused monthly time toward the annual plan."],
    ],
    notes: [
      "Senja pricing FAQ (reviewed 2026-12-22): yearly billing gets you 2 months free, and registered nonprofits get a discount.",
      "The same FAQ says there is no student discount and that codes from coupon sites are not Senja's.",
    ],
    faqs: [
      ["Does Senja have a nonprofit discount?", "Yes. Registered nonprofits and charities get a discount; the amount is on Senja's separate nonprofit page."],
      ["Does Senja offer a student discount?", "No. Senja's FAQ says there is no student discount; the published savings are 2 months free on yearly billing and a separate nonprofit discount."],
      ["Do Senja coupon codes work?", "No. Senja says codes from coupon sites are not its own and won't work; yearly billing gives 2 months free instead."],
    ],
  },
  {
    slug: "jitter-video", name: "Jitter", url: "https://help.jitter.video/en/articles/6545337-apply-for-jitter-for-education",
    searchTitle: "Jitter Student Discount: Free Education Plan & 15% Off Yearly",
    meta: "Jitter discounts checked on the official pages: free Education plan exports for students and educators, and 15% off with annual billing.",
    intro: "Jitter's Education plan gives students and educators its advanced export features for free, including 4K 120 fps, ProRes and Lottie exports without a watermark. Everyone else can save 15% by paying annually.",
    summary: "Sign up with your institutional email and send Jitter your student or educator proof through the help widget; keep education work in your personal Drafts, because the plan does not cover workspace files.",
    best: "For students and educators the best published Jitter saving is the Education plan: free access to advanced exports (GIF, video, ProRes, WebM and Lottie, 4K 120 fps, transparent exports and no watermark) on files in personal Drafts. It does not include upgraded AI credits. For other customers, annual billing saves 15%.",
    related: ["figma", "canva", "framer", "sketch"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Freemium", description: "Jitter is a browser-based motion design tool for animating interfaces, social graphics and product videos, with video, GIF and Lottie export.", features: ["Browser-based motion design", "Templates and presets", "Video, GIF and Lottie export", "Figma import", "Team workspaces"], longDescription: "Jitter lets designers animate UI mockups, social posts and product visuals in the browser, with templates, keyframe controls and imports from Figma. Exports range from GIF and MP4 to ProRes, WebM and Lottie, with resolution and frame rate depending on plan. There is a free plan and paid Pro, Max and Ultra tiers billed per editor. Students and educators can get advanced exports free on the Education plan." },
    sources: [
      { label: "Apply for Jitter for Education", url: "https://help.jitter.video/en/articles/6545337-apply-for-jitter-for-education" },
      { label: "Jitter pricing", url: "https://jitter.video/pricing/" },
    ],
    savings: [
      { type: "Education offer", saving: "Free advanced exports for students and educators", terms: "Jitter's help centre says students and educators get its paid plans' advanced export features free on the Education plan: GIF, video, ProRes, WebM and Lottie export, frame-by-frame 4K and 120 fps exports, transparent exports and no watermark. Benefits apply only to files in personal Drafts, not workspace files, and do not include upgraded AI credits. Applicants verify with a current student or educator ID, school letter or contract.", sourceUrl: "https://help.jitter.video/en/articles/6545337-apply-for-jitter-for-education" },
      { type: "Annual billing", saving: "Save 15% with annual billing", terms: "Jitter's pricing page shows Save 15% when paying annually instead of monthly for its per-editor plans.", sourceUrl: "https://jitter.video/pricing/" },
    ],
    options: [
      ["Education plan", "Students and educators in structured learning", "That your work lives in personal Drafts"],
      ["Pro, annual billing", "Freelancers needing unlimited files and HD export", "Whether 1080p, 60 fps is enough"],
      ["Max, annual billing", "Teams needing 4K, transparent export and brand kits", "Per-editor cost for a full year"],
      ["Free plan", "Trying motion design", "720p, 30 fps exports and 3 workspace files"],
    ],
    sections: [
      ["What the Education plan unlocks", "Jitter says the Education plan gives access to the advanced export features of its paid plans: GIF, video, ProRes, WebM and Lottie, frame-by-frame 4K and 120 fps exports, transparent exports and no watermark. On the pricing page, 4K 120 fps and transparent export belong to the Max tier, so the education plan covers export quality well beyond the free plan's 720p, 30 fps."],
      ["The Drafts limitation", "The benefits apply only to files stored in your personal Drafts and do not extend to workspace files. If a class collaborates in a shared workspace, exports from those files follow the workspace's plan. Jitter's troubleshooting notes say the same thing: if 4K is missing, check the file is in Drafts."],
      ["No extra AI credits", "Jitter states that EDU plans do not include upgraded AI credits. Students who rely on AI features such as image-to-video need a paid plan for higher credit limits; the education plan is about export quality, not AI usage."],
      ["How to apply", "Both students and educators can apply, and Jitter describes eligibility as anyone in a classroom or structured learning environment, plus institutions focused on learning, skills or research. You send a valid student or educator ID, school letter, school contract or similar with current-year dates through the help widget, ideally from an account registered with your institutional email for faster approval."],
      ["Free plan, Pro and Max compared", "Jitter's free plan includes unlimited drafts, 3 workspace files and video, GIF and Lottie export at 720p and 30 fps with limited AI credits. Pro adds unlimited files and folders, 1080p at 60 fps, ProRes and WebM export and standard AI credits. Max adds brand kits, transparent and frame-by-frame export, 4K at 120 fps and double the Pro AI credits. Students on the EDU plan get the export side of that without paying."],
    ],
    redeem: [
      "Create a Jitter account, ideally with your institutional (.edu) email.",
      "Open the help widget (the ? icon) and request the EDU plan, attaching a current student or educator ID, school letter or contract.",
      "Once approved, check your account page shows the EDU plan, and keep education projects in personal Drafts.",
      "If you later need workspace collaboration or more AI credits, compare Pro or Max on annual billing at 15% off, and cancel before renewal if you stop using it.",
    ],
    eligibility: [
      ["Who", "Students and educators in a classroom or structured learning environment."],
      ["Proof", "Student or educator ID, school letter, contract or similar with current-year dates."],
      ["Scope", "Personal Drafts only; no upgraded AI credits."],
    ],
    troubleshooting: [
      ["4K export is unavailable on the EDU plan", "Move the file into your personal Drafts; EDU benefits do not apply to workspace files."],
      ["The plan went to the wrong account", "The EDU plan is applied to the account whose email you used to apply; request a transfer through the help widget."],
    ],
    notes: [
      "Jitter help centre (reviewed 2026-12-22): students and educators get advanced exports free on the Education plan, limited to personal Drafts and without upgraded AI credits.",
      "Jitter's pricing page shows Save 15% for annual billing.",
    ],
    faqs: [
      ["Does Jitter have a student discount?", "Yes. Students and educators can get Jitter's advanced export features free on the Education plan, for files in personal Drafts."],
      ["Does Jitter offer an annual discount?", "Yes. Jitter's pricing page shows a 15% saving for annual billing."],
      ["Is there a Jitter promo code?", "No public promo code is published; the savings are the Education plan and annual billing."],
    ],
  },
  {
    slug: "harvest", name: "Harvest", url: "https://www.getharvest.com/pricing",
    searchTitle: "Harvest Discount: 20% Off Annual Plans & Free Plan",
    meta: "Harvest discounts checked on the official page: paying for the year up front gives a 20% discount, plus a free plan and a 30-day free trial.",
    intro: "Harvest gives a 20% discount when you pay for the year up front, applied automatically to your account. There is also a free plan for one seat and two projects, and paid plans start with a 30-day free trial.",
    summary: "Use the 30-day trial to confirm your seat count, then switch the toggle to annual, because Harvest's 20% discount is applied automatically to yearly payment.",
    best: "The best published Harvest saving is annual billing: Harvest's FAQ says paying for the year up front gives a 20% discount that is applied automatically. The Teams plan is listed from $9 per seat per month billed annually ($108 per seat per year) versus from $11 monthly. Freelancers with one seat and two projects can use the free plan instead.",
    related: ["toggl-track", "xero", "clickup", "asana"],
    profile: { isNew: false, categorySlug: "finance", pricingModel: "Freemium", description: "Harvest is time tracking and invoicing software for freelancers and teams, with expense tracking, capacity reporting and accounting integrations.", features: ["Time tracking on web, desktop and mobile", "Invoicing from tracked time", "Expense tracking", "Team capacity reports", "Accounting and payment integrations"], longDescription: "Harvest records time against clients and projects, turns billable hours into invoices and tracks expenses. Team plans add reporting on capacity and project budgets, plus integrations with accounting and payment tools. A free plan covers one seat and two projects, and paid plans are priced per seat with a 30-day free trial. Paying annually gives a 20% discount." },
    sources: [
      { label: "Harvest pricing", url: "https://www.getharvest.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "20% off when you pay for the year up front", terms: "Harvest's pricing FAQ says that paying for the year up front gives a 20% discount that is automatically applied to your account. The Teams plan is listed from $9 per seat per month, $108 per seat billed annually, versus from $11 per seat per month on monthly billing.", sourceUrl: "https://www.getharvest.com/pricing" },
    ],
    options: [
      ["Free plan", "Freelancers with one seat and two projects", "Whether two projects are enough"],
      ["Teams, annual", "Teams tracking and invoicing time", "Seat count for the whole year"],
      ["Teams, monthly", "Teams with changing headcount", "The higher monthly per-seat rate"],
    ],
    sections: [
      ["How the annual discount is applied", "Harvest does not use a code. Its FAQ says that when you pay for the year up front you get a 20% discount that is automatically applied to your account. On the pricing page, the Teams plan shows from $9 per seat per month on annual billing, $108 per seat for the year, compared with from $11 on monthly billing."],
      ["Free plan for solo work", "The free plan is built for individual freelancers: 1 seat and 2 projects, with time tracking, invoicing, expense tracking and the Mac and iOS apps. Data carries over if you upgrade. A freelancer with only a couple of ongoing clients may never need to pay; Harvest notes that some features can involve fees, detailed in its help centre."],
      ["Trial before committing to a year", "Every paid plan starts with a 30-day free trial with no credit card required. Use it to see how many people actually log time, since annual billing is per seat for twelve months. Adding seats mid-year on an annual plan is billed separately, so overestimating is a smaller risk than underestimating only if headcount is stable."],
      ["Other discounts", "Harvest's FAQ mentions only the annual discount and points to support for more information. No student, nonprofit or startup program is published on the pricing page, so ask support directly if your organisation hopes for one rather than relying on third-party coupon claims."],
      ["Integrations and invoicing", "The Teams plan includes invoicing alongside accounting and payment integrations, and team reporting with capacity tracking. If your team already invoices from accounting software, check that the Harvest integration fits that workflow before paying annually. Agencies that bill hourly often get more value from Harvest's time-to-invoice flow than from the discount itself."],
      ["Monthly when headcount changes", "If you expect to hire contractors for short projects or your team size swings during the year, monthly billing at the higher per-seat rate can still cost less than paying annually for seats that sit empty."],
    ],
    redeem: [
      "Start the 30-day free trial on the Teams plan, or use the free plan for one seat.",
      "Count the seats that need to track time over the next year.",
      "Choose annual billing at checkout; the 20% discount is applied automatically.",
      "Before the annual renewal, review seats and projects and decide whether to renew yearly, move to monthly or drop to the free plan.",
    ],
    eligibility: [
      ["Annual discount", "Any customer paying for the year up front."],
      ["Free plan", "1 seat and 2 projects."],
      ["Trial", "30 days on paid plans, no credit card required."],
    ],
    troubleshooting: [
      ["You do not see the 20% discount", "It applies only to annual payment; switch the billing toggle from monthly to annual."],
      ["You need more than two projects on the free plan", "Upgrade to Teams; the free plan is limited to 2 projects."],
    ],
    notes: [
      "Harvest pricing (reviewed 2026-12-22): paying for the year up front gives a 20% discount applied automatically; Teams is from $9 per seat per month billed annually.",
      "Paid plans start with a 30-day free trial, no credit card required.",
    ],
    faqs: [
      ["Does Harvest offer a discount?", "Yes. Harvest gives a 20% discount when you pay for the year up front, applied automatically."],
      ["Is Harvest free?", "Partly. The free plan covers 1 seat and 2 projects; paid plans have a 30-day free trial."],
      ["Is there a Harvest coupon code?", "No public coupon code is published; the published saving is the 20% annual discount."],
    ],
  },
  {
    slug: "deepl-pro", name: "DeepL Pro", url: "https://www.deepl.com/en/pro",
    searchTitle: "DeepL Pro Discount: Save 16% Annually & 30-Day Free Trial",
    meta: "DeepL Pro discounts checked on the official page: annual billing saves 16%, and Individual and Team plans include a 30-day free trial.",
    intro: "DeepL's pricing page shows a 16% saving when DeepL Pro is billed annually instead of monthly, and its Individual and Team plans can be tried free for 30 days.",
    summary: "Use the 30-day free trial to check your monthly character and file volume, then choose annual billing for the 16% saving on the plan that fits.",
    best: "The best published DeepL Pro saving is annual billing, which DeepL says saves 16% compared with monthly. Individual and Team plans include a 30-day free trial that can be cancelled anytime. Prices on the page are shown in local currency for your region.",
    related: ["grammarly", "chatgpt", "claude-ai", "linguix"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Free Trial", description: "DeepL Pro is the paid version of the DeepL translator, with higher character limits, document translation, glossaries and data protection for individuals and teams.", features: ["Text and document translation", "Glossaries and style rules", "No training on your data", "Team administration and SSO", "DeepL Voice and Write Pro add-ons"], longDescription: "DeepL Pro extends the free DeepL translator with monthly character allowances, whole-file translation, glossaries and saved translations, and a commitment not to train on customer data. Team plans add administration, analytics and single sign-on, and DeepL also sells an API and DeepL Voice. Plans are billed monthly or annually in local currency. Annual billing saves 16%, and Individual and Team plans start with a 30-day free trial." },
    sources: [
      { label: "DeepL Pro pricing", url: "https://www.deepl.com/en/pro" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 16% with annual billing", terms: "DeepL's pricing page states Save 16% with annual billing compared with monthly billing. Individual and Team plans can be tried free for 30 days and cancelled anytime. Prices are shown in the local currency for the visitor's region.", sourceUrl: "https://www.deepl.com/en/pro" },
    ],
    options: [
      ["Individual, annual", "Single users translating regularly", "Monthly character and file-translation limits"],
      ["Team, annual", "Teams needing shared glossaries and SSO", "Per-user cost and admin needs"],
      ["Free DeepL", "Occasional translation", "That free use lacks Pro's data protections"],
    ],
    sections: [
      ["How much annual billing saves", "DeepL's pricing page has an Annual and Monthly toggle and says annual billing saves 16%. Because DeepL shows prices in your local currency, the exact amounts vary by country; the percentage is the figure to compare. In this review the page showed prices for Germany in euros."],
      ["Choosing the right plan size", "In the version reviewed, the Individual plan listed 300,000 characters and 3 file translations per month, and the Team plan listed 1,000,000 characters per user and 20 file translations per month with team administration, analytics and SSO. Limits can differ by region, so check the plan card you see before paying for a year."],
      ["Using the free trial properly", "Individual and Team plans are free for 30 days and can be cancelled anytime. Translate a typical month's documents during the trial and watch the character counter. If you stay well under the Individual limit, there is no reason to pay for Team on an annual plan."],
      ["Why Pro instead of free", "DeepL lists no data training as part of Pro, alongside glossaries, saved translations and full-page translation. For work documents that matter, that data commitment is often the deciding factor rather than the price."],
      ["Add-ons are priced separately", "DeepL's plan cards list Write Pro as an available add-on and include 30 minutes of DeepL Voice per user per month on the plans reviewed. If you need more voice translation or Write Pro for every user, price those add-ons before choosing annual billing, since the 16% saving applies to the plan you commit to for the year. Teams should also check whether single sign-on, which the Team plan includes, is required by their IT policy."],
      ["API and translator plans are separate", "DeepL's pricing page has separate tabs for the Translator, the API and Voice. Developers who want to call DeepL from their own software need an API plan rather than a Translator subscription, and the annual saving described here applies to the Translator plans reviewed."],
    ],
    redeem: [
      "Start the 30-day free trial on the Individual or Team plan.",
      "Track your character use and file translations during the trial.",
      "Switch the pricing toggle to Annual for the 16% saving and subscribe to the plan that fits.",
      "Before the annual renewal, compare actual usage with the plan limits and downgrade or cancel if needed.",
    ],
    eligibility: [
      ["Annual saving", "Any customer choosing annual billing."],
      ["Trial", "30 days on Individual and Team plans."],
      ["Currency", "Prices shown in local currency by region."],
    ],
    troubleshooting: [
      ["Prices differ from what a colleague sees", "DeepL shows prices in local currency by region; compare the 16% saving instead of absolute amounts."],
      ["You hit the character limit", "Check whether Team's higher per-user allowance or an add-on is cheaper than buying extra Individual plans."],
    ],
    notes: [
      "DeepL Pro pricing (reviewed 2026-12-22): Save 16% with annual billing; Individual and Team plans are free for 30 days.",
    ],
    faqs: [
      ["Does DeepL Pro offer an annual discount?", "Yes. DeepL's pricing page says annual billing saves 16% compared with monthly."],
      ["Does DeepL Pro have a free trial?", "Yes. Individual and Team plans can be tried free for 30 days and cancelled anytime."],
      ["Is there a DeepL coupon code?", "No public coupon code is published on DeepL's pricing page; the published saving is annual billing."],
    ],
  },
  {
    slug: "se-ranking", name: "SE Ranking", url: "https://seranking.com/subscription.html",
    searchTitle: "SE Ranking Discount: Save 20% Annually & Free Migration",
    meta: "SE Ranking discounts checked on the official page: annual billing saves 20%, includes free migration, and every plan has a 14-day free trial.",
    intro: "SE Ranking's pricing page shows a 20% saving on annual subscriptions, with free migration included, and a 14-day free trial with no credit card required on its plans.",
    summary: "Run the 14-day trial with your real projects and keywords, then pay annually for the 20% saving once you know whether Core or Growth fits.",
    best: "The best published SE Ranking saving is annual billing: the pricing page says Save 20% and includes free migration with an annual subscription. For example, Core is listed at $103.20 a month billed annually versus $129.00 monthly, and Growth at $223.20 versus $279.00. Plans start with a 14-day free trial and no credit card.",
    related: ["semrush", "ahrefs", "serpstat", "ranktracker"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Free Trial", description: "SE Ranking is an SEO platform for rank tracking, keyword and backlink research, site audits and AI visibility tracking for agencies and in-house teams.", features: ["Daily rank tracking", "Keyword, competitor and backlink research", "Website and on-page audit", "AI visibility tracking", "Integrations with GSC and GA"], longDescription: "SE Ranking combines rank tracking across major search engines with keyword, competitor and backlink research, site audits, local and content marketing tools, and tracking of brand visibility in AI answer engines. Plans are sized by projects, tracked keywords and audit pages, with API credits on higher tiers. Each plan has a 14-day free trial. Annual billing saves 20% and includes free migration." },
    sources: [
      { label: "SE Ranking pricing", url: "https://seranking.com/subscription.html" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 20% annually, with free migration", terms: "SE Ranking's pricing page shows Save 20% for annual billing and Free migration with an annual subscription. Core is listed at $103.20 per month billed annually against $129.00 monthly, and Growth at $223.20 against $279.00. Plans include a 14-day free trial with no credit card required.", sourceUrl: "https://seranking.com/subscription.html" },
    ],
    options: [
      ["Core, annual", "Focused SEO work on up to 10 projects", "2k tracked keywords and 1 manager seat"],
      ["Growth, annual", "Agencies scaling delivery", "30 projects, 5k keywords and 3 manager seats"],
      ["Monthly billing", "Short projects or testing", "The 20% premium over annual"],
    ],
    sections: [
      ["The annual saving in numbers", "SE Ranking's toggle shows Save 20% on annual plans. Core drops from $129.00 to $103.20 per month and Growth from $279.00 to $223.20 per month when billed annually. Over a year, that difference is roughly two and a half months of Core at the monthly rate."],
      ["Free migration is part of the annual deal", "The pricing page says free migration comes with an annual subscription. For an agency moving rank-tracking history and projects from another SEO tool, that removes a real cost in setup time; ask for it when you buy annually rather than after."],
      ["Sizing the plan before you commit", "Core includes 10 projects and 1 manager seat, 2k keywords tracked daily and 250k audit pages per month; Growth includes 30 projects, 3 manager seats, 5k keywords and 2M audit pages. Use the 14-day free trial to load your real keyword lists, because overrunning tracked keywords is the usual reason to upgrade mid-year."],
      ["AI visibility tracking", "Plans now include tracking of brand mentions in AI answer engines (Core lists 25 prompts daily across 5 AI engines). If that matters to your reporting, test it in the trial, since it is one of the features that separates SE Ranking from older rank trackers."],
      ["Seats, API credits and add-ons", "Core includes 1 manager seat and 25K API credits with MCP access, and Growth includes 3 manager seats and 100K API credits. Agencies with several account managers often need Growth for the seats alone. SE Ranking also mentions options for extra capacity when you need it, so check whether an add-on on Core is cheaper than moving everyone to Growth. Higher tiers add historical data and more automation, listed on the pricing page beyond Growth."],
      ["Monthly for short engagements", "For a one-off audit or a short client project, monthly billing avoids paying for a year you will not use, even at the higher rate. The annual saving only pays off when you track rankings continuously."],
    ],
    redeem: [
      "Start the 14-day free trial (no credit card required).",
      "Add your projects and keyword lists to see whether Core or Growth fits.",
      "Choose annual billing for the 20% saving and request free migration from your old tool.",
      "Before renewal, review tracked keywords and seats and decide whether to renew annually or change plans.",
    ],
    eligibility: [
      ["Annual saving", "Any customer paying annually; 20%."],
      ["Free migration", "Included with an annual subscription."],
      ["Trial", "14 days, no credit card."],
    ],
    troubleshooting: [
      ["The price is higher than expected", "Make sure the toggle is on Annually; the listed saving is 20% versus monthly."],
      ["You run out of tracked keywords", "Compare the next plan's limits on annual billing before buying add-ons."],
    ],
    notes: [
      "SE Ranking pricing (reviewed 2026-12-22): Save 20% with annual billing and free migration with an annual subscription.",
      "Core is listed at $103.20 per month billed annually versus $129.00 monthly; plans include a 14-day free trial.",
    ],
    faqs: [
      ["Does SE Ranking offer an annual discount?", "Yes. SE Ranking's pricing page shows a 20% saving on annual billing, plus free migration."],
      ["Does SE Ranking have a free trial?", "Yes. Plans include a 14-day free trial with no credit card required."],
      ["Is there an SE Ranking coupon code?", "No public coupon code is published on SE Ranking's pricing page; the published saving is annual billing."],
    ],
  },
  {
    slug: "acuity-scheduling", name: "Acuity Scheduling", url: "https://acuityscheduling.com/pricing",
    searchTitle: "Acuity Scheduling Discount: Save 20% Annually & 7-Day Trial",
    meta: "Acuity Scheduling discounts checked on the official page: paying annually saves 20%, and a 7-day free trial needs no credit card.",
    intro: "Acuity Scheduling's pricing page shows a 20% saving when you pay annually, with the Starter plan at $16 a month billed annually instead of $20 monthly. A 7-day free trial needs no credit card.",
    summary: "Set up your services and calendars during the 7-day trial, then pay annually for the 20% saving once you know how many calendars you need.",
    best: "The best published Acuity Scheduling saving is annual billing, which the pricing page shows as Save 20%; Starter is $16 a month billed annually versus $20 monthly. Every plan can be tried free for 7 days without a credit card. Prices exclude applicable taxes.",
    related: ["calendly", "cal-com", "zoom", "jotform"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Free Trial", description: "Acuity Scheduling is online appointment booking software from Squarespace for service businesses, with payments, intake forms, reminders and packages.", features: ["Online booking pages", "Payments via Stripe, Square and PayPal", "Custom intake forms", "Automated email reminders", "Time zone conversion"], longDescription: "Acuity Scheduling lets service businesses such as salons, coaches, clinics and tutors publish booking pages, collect payments and intake forms, and send automatic confirmations and reminders. Plans are priced by the number of calendars, from Starter for a single calendar upward. Pricing is in USD and excludes taxes. Paying annually saves 20%, and there is a 7-day free trial." },
    sources: [
      { label: "Acuity Scheduling pricing", url: "https://acuityscheduling.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 20% when you pay annually", terms: "Acuity's pricing page shows Pay annually Save 20%, with the Starter plan at $16 per month billed annually versus $20 per month billed monthly. Prices are in USD and exclude applicable taxes. A 7-day free trial requires no credit card.", sourceUrl: "https://acuityscheduling.com/pricing" },
    ],
    options: [
      ["Starter, annual", "Solo practitioners with one calendar", "That one calendar is enough"],
      ["Higher tiers, annual", "Businesses with several staff or locations", "Calendar count per employee or location"],
      ["Monthly billing", "Seasonal businesses", "The 20% premium over annual"],
    ],
    sections: [
      ["Annual versus monthly", "Acuity's pricing toggle shows Save 20% for paying annually. On Starter that is $16 a month instead of $20, and the same switch applies to the other tiers. Prices are listed in USD and exclude applicable taxes, so the invoice will be higher where sales tax or VAT applies."],
      ["Calendars decide the plan", "Starter includes 1 calendar, and Acuity explains calendars can be used per employee or per location. A business with two practitioners needs a higher tier, so count calendars before committing to a year; switching tiers later changes the annual amount."],
      ["What every plan includes", "The pricing page lists payments through Stripe, Square, PayPal and Venmo, automated email reminders, custom client intake forms and automatic time zone conversion even on Starter. For many solo businesses, Starter on annual billing covers the core booking workflow."],
      ["Using the trial well", "The 7-day free trial needs no credit card. Seven days is short, so prepare your services, availability and intake forms before starting, and send a test booking to yourself to check reminders and payment flows."],
      ["Payments and fees", "Acuity integrates with Stripe, Square, PayPal and Venmo so clients can pay or leave deposits when booking. Those processors charge their own transaction fees, which are not part of Acuity's subscription price, so include them when comparing Acuity with a booking tool that bundles payments. Requiring deposits for no-show-prone services can save more than the annual discount."],
      ["Squarespace connection", "Acuity is owned by Squarespace. If you also run, or plan to build, a Squarespace website, check how Acuity booking connects to it before buying a separate website builder elsewhere, so you are not paying twice for overlapping features. Acuity's own pricing page lists the standalone plans reviewed here, with prices in USD that exclude applicable taxes."],
      ["Reminders and intake forms reduce no-shows", "Every Acuity plan, including Starter, includes automated email reminders and custom intake forms. Setting both up during the trial is worthwhile: fewer missed appointments and less back-and-forth with clients usually save more than the difference between monthly and annual billing."],
    ],
    redeem: [
      "Prepare your services, prices and availability, then start the 7-day free trial.",
      "Count the calendars you need (per employee or location).",
      "Choose annual billing on the matching plan for the 20% saving.",
      "Before the annual renewal, review calendars and features and decide whether to renew or change tiers.",
    ],
    eligibility: [
      ["Annual saving", "Any customer paying annually."],
      ["Trial", "7 days, no credit card needed."],
      ["Taxes", "Prices exclude applicable taxes."],
    ],
    troubleshooting: [
      ["The invoice is higher than the listed price", "Acuity's prices exclude applicable taxes."],
      ["You need a second calendar", "Starter includes 1 calendar; compare the next tier on annual billing."],
    ],
    notes: [
      "Acuity Scheduling pricing (reviewed 2026-12-22): Pay annually Save 20%; Starter $16 per month billed annually versus $20 monthly.",
      "Acuity offers a 7-day trial with no credit card needed.",
    ],
    faqs: [
      ["Does Acuity Scheduling offer an annual discount?", "Yes. Paying annually saves 20%; Starter is $16 a month billed annually versus $20 monthly."],
      ["Does Acuity Scheduling have a free trial?", "Yes. There is a 7-day free trial with no credit card needed."],
      ["Is there an Acuity Scheduling promo code?", "No public promo code is published on Acuity's pricing page; the published saving is annual billing."],
    ],
  },
  {
    slug: "brand24", name: "Brand24", url: "https://brand24.com/prices/",
    searchTitle: "Brand24 Discount: Up to 3 Months Free on Annual Plans",
    meta: "Brand24 discounts checked on the official page: annual billing gives up to 3 months free, and every plan starts with a free 14-day trial.",
    intro: "Brand24's pricing page says annual billing gives up to 3 months free; Individual drops from $249 to $199 a month billed annually. All plans start with a free 14-day trial.",
    summary: "Track your real brand keywords during the 14-day trial to see how many mentions you get, then choose the smallest annual plan whose mention limit fits.",
    best: "The best published Brand24 saving is annual billing, which the pricing page describes as up to 3 months free. Individual is $199 a month billed annually versus $249 monthly, Team $299 versus $349, Pro $399 versus $499, and Business $599 versus $699. There is a free 14-day trial.",
    related: ["hootsuite", "sprout-social", "buffer", "semrush"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Free Trial", description: "Brand24 is a media monitoring tool that tracks mentions of a brand or keyword across social media, news, blogs, forums and reviews, with AI sentiment analysis.", features: ["Social and web mention tracking", "AI sentiment analysis", "Real-time alerts", "AI insights and topics", "Reports and exports"], longDescription: "Brand24 monitors chosen keywords across social networks, news sites, blogs, forums, podcasts and review sites, and scores mentions with AI sentiment analysis. Higher plans add faster updates, AI insights, event detection and more tracked keywords and mentions. Plans are priced monthly or annually and start with a free 14-day trial. Annual billing gives up to 3 months free." },
    sources: [
      { label: "Brand24 pricing", url: "https://brand24.com/prices/" },
    ],
    savings: [
      { type: "Annual billing", saving: "Up to 3 months free on annual plans", terms: "Brand24's pricing page shows Up to 3 months free for annual billing: Individual $199 per month billed annually versus $249 monthly, Team $299 versus $349, Pro $399 versus $499, and Business $599 versus $699. Every plan starts with a free 14-day trial.", sourceUrl: "https://brand24.com/prices/" },
    ],
    options: [
      ["Individual, annual", "Tracking one small brand", "3 keywords and 2K mentions a month"],
      ["Team, annual", "Startups and small businesses", "7 keywords, 10k mentions and hourly updates"],
      ["Pro, annual", "Growing businesses and small agencies", "12 keywords, 40K mentions and realtime updates"],
      ["Business, annual", "Agencies with many brands", "25 keywords and 100K mentions"],
    ],
    sections: [
      ["Where the up to 3 months comes from", "Brand24 describes the annual saving as up to 3 months free. The exact saving differs by plan: $50 a month on Individual and Team, and $100 a month on Pro and Business, so the largest relative saving is on the higher tiers. Compare the annual total for the plan you need, not the headline."],
      ["Mentions are the real limit", "Each plan caps tracked keywords and monthly mentions: Individual 3 keywords and 2K mentions, Team 7 and 10k, Pro 12 and 40K, Business 25 and 100K. A brand with a common name can burn through mentions quickly, which is why the trial matters more than the discount."],
      ["Update speed and AI features", "Individual updates every 12 hours, Team every hour and Pro in real time with priority support. Pro adds AI events detection, an AI brand assistant, AI insights and topics. If you need to react quickly to a PR issue, the update frequency is the feature to pay for."],
      ["Trial first", "Brand24 offers a free 14-day trial on its plans. Set up the exact keywords and exclusions you plan to monitor and see how many mentions arrive in two weeks; double that for a monthly estimate before choosing an annual plan."],
      ["Choosing the smallest plan that works", "Brand24's plan differences are mostly about volume and speed. Individual suits a single brand checked twice a day, Team adds unlimited users and hourly updates for small businesses, Pro adds real-time updates and AI analysis for agencies, and Business scales keyword and mention limits for established agencies. Start from the mention volume you saw in the trial and the speed you need, then apply the annual saving to that plan rather than buying a larger plan because the discount looks bigger."],
      ["Enterprise needs", "Brand24 also offers an Enterprise plan through its sales team for larger volumes and custom needs. Pricing for that plan is not published on the pricing page, so any annual saving there is a matter for negotiation rather than the up to 3 months free shown on the standard plans."],
    ],
    redeem: [
      "Start the free 14-day trial and add the keywords you want to monitor.",
      "Estimate monthly mentions from the trial and pick the plan whose limits fit.",
      "Choose annual billing for up to 3 months free.",
      "Before renewal, compare actual mentions with the plan cap and decide whether to renew, change plan or cancel.",
    ],
    eligibility: [
      ["Annual saving", "Any customer choosing annual billing."],
      ["Trial", "Free 14-day trial."],
      ["Users", "Team and higher list unlimited users."],
    ],
    troubleshooting: [
      ["You hit the mention cap mid-month", "Tighten keyword exclusions or compare the next plan's annual price."],
      ["The saving is smaller than 3 months", "Brand24 says up to 3 months free; the saving depends on the plan."],
    ],
    notes: [
      "Brand24 pricing (reviewed 2026-12-22): annual billing gives up to 3 months free; Individual is $199 per month billed annually versus $249 monthly.",
      "Brand24 offers a free 14-day trial.",
    ],
    faqs: [
      ["Does Brand24 offer a discount?", "Yes. Annual billing gives up to 3 months free; Individual is $199 a month billed annually versus $249 monthly."],
      ["Does Brand24 have a free trial?", "Yes. Brand24 offers a free 14-day trial, so you can test mention tracking on your own keywords before choosing a plan or annual billing."],
      ["Is there a Brand24 coupon code?", "No public coupon code is published on Brand24's pricing page; the published saving is annual billing."],
    ],
  },
  {
    slug: "mighty-networks", name: "Mighty Networks", url: "https://www.onmighty.com/pricing",
    searchTitle: "Mighty Networks Discount: 2 Months Free Yearly + 1 Extra Month",
    meta: "Mighty Networks discounts checked on the official page: annual billing gives 2 months free, and buying during the free trial adds an extra month free.",
    intro: "Mighty's pricing FAQ says paying annually gets you 2 months free, and buying during your free trial adds an extra month free. Mighty also offers free migration on every plan.",
    summary: "Build your community during the free trial and buy the annual plan before the trial ends, because that is when Mighty adds the extra free month.",
    best: "The best published Mighty Networks saving is annual billing bought during the free trial: the pricing FAQ says annual billing gives 2 months free, and buying during the trial adds an extra month free. Mighty also says it will move your community to Mighty on every plan.",
    related: ["systeme-io", "beehiiv", "ghost", "slack"],
    profile: { isNew: false, categorySlug: "crm-sales", pricingModel: "Free Trial", description: "Mighty Networks is a community platform for creators and brands to run memberships, courses, events and paid communities under their own brand.", features: ["Community spaces and feeds", "Courses and events", "Paid memberships", "Branded mobile apps", "AI tools and analytics"], longDescription: "Mighty Networks lets creators and businesses host a community with discussion spaces, courses, live events and paid memberships, with options for branded apps. The site at mightynetworks.com now redirects to onmighty.com, where plans are listed. Each plan starts with a free trial, and Mighty offers free migration from other platforms. Annual billing gives 2 months free, plus an extra month when bought during the trial." },
    sources: [
      { label: "Mighty pricing and FAQ", url: "https://www.onmighty.com/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "2 months free yearly, plus 1 extra month during the trial", terms: "Mighty's pricing FAQ says: pay annually and get 2 months free; buy during your free trial and get an extra month free. Upgrades start right away, and downgrades start on the next billing date.", sourceUrl: "https://www.onmighty.com/pricing" },
    ],
    options: [
      ["Annual plan bought during the trial", "Creators ready to commit", "That you buy before the trial ends"],
      ["Annual plan after the trial", "Communities deciding later", "You still get 2 months free, but not the extra month"],
      ["Monthly plan", "Testing paid membership demand", "The higher effective monthly price"],
    ],
    sections: [
      ["Timing the purchase", "Mighty publishes two savings that stack: 2 months free for annual billing, and an extra month free when you buy during the free trial. The trial-time bonus is lost once the trial ends, so if you already know you will stay, buy the annual plan before the trial finishes."],
      ["Changing plans later", "Mighty's FAQ says you can change plan anytime in the admin billing settings. Upgrades start immediately, while downgrades take effect on the next billing date, so you keep the higher plan's features until then. On an annual plan, that next billing date may be months away."],
      ["Free migration", "Mighty says it will move your community to Mighty on every plan. For a creator leaving another community or course platform, migration help can be worth more than the billing discount, since moving members and content by hand takes time."],
      ["The rebrand", "mightynetworks.com now redirects to onmighty.com, and the pricing page refers to the product as Mighty. Plans, trial and annual billing are managed on the new domain, so bookmark that address for billing and support."],
      ["Plan features to check before paying", "Mighty's FAQ mentions that higher plans unlock features such as advanced workflows, affiliate programs, advanced leaderboards and AI summaries. Use the free trial to test the features you would actually rely on, because the right plan is the one that covers your community's needs, not the largest discount. When the trial ends, Mighty asks you to pick the plan that fits; that is the moment to decide between monthly and annual billing."],
      ["Payments from members", "If you charge members for access, courses or events, read how Mighty handles member payments and any transaction fees on the plan you choose. What you keep from each membership matters more for a paid community than the annual saving on Mighty's own subscription, and those terms were not part of the pricing FAQ reviewed here."],
    ],
    redeem: [
      "Start Mighty's free trial and set up your community.",
      "If you plan to stay, choose annual billing before the trial ends to get 2 months free plus the extra month.",
      "Ask Mighty to migrate your existing community if you are moving from another platform.",
      "Before the annual renewal, review plan features and member numbers; upgrades apply immediately, downgrades on the next billing date.",
    ],
    eligibility: [
      ["Annual saving", "2 months free on annual billing."],
      ["Trial bonus", "An extra month free when buying during the free trial."],
      ["Migration", "Free on every plan."],
    ],
    troubleshooting: [
      ["The extra free month is missing", "It applies only when you buy during the free trial."],
      ["A downgrade has not taken effect", "Downgrades start on your next billing date."],
    ],
    notes: [
      "Mighty pricing FAQ (reviewed 2026-12-22): pay annually and get 2 months free; buy during your free trial and get an extra month free.",
    ],
    faqs: [
      ["Does Mighty Networks offer an annual discount?", "Yes. Paying annually gets 2 months free, and buying during the free trial adds an extra month free."],
      ["Does Mighty Networks offer free migration?", "Yes. Mighty says it will move your community to Mighty on every plan."],
      ["Is there a Mighty Networks promo code?", "No public promo code is published; the published savings are annual billing and the trial-time extra month."],
    ],
  },
  {
    slug: "plausible", name: "Plausible Analytics", url: "https://plausible.io/#pricing",
    searchTitle: "Plausible Analytics Discount: 2 Months Free Yearly & 30-Day Trial",
    meta: "Plausible Analytics discounts checked on the official page: yearly billing gives 2 months free, and a 30-day free trial needs no credit card.",
    intro: "Plausible Analytics gives 2 months free when you pay yearly, and you can try it for 30 days without a credit card. Plans are priced by monthly pageviews.",
    summary: "Run the 30-day trial to see your real monthly pageviews, then pick the matching tier on yearly billing for 2 months free.",
    best: "The best published Plausible Analytics saving is yearly billing, which the pricing section labels 2 months free. A 30-day free trial requires no credit card. Plans are tiered by monthly pageviews, so the trial tells you which tier to buy.",
    related: ["posthog", "mixpanel", "amplitude", "monsterinsights"],
    profile: { isNew: false, categorySlug: "analytics", pricingModel: "Free Trial", description: "Plausible Analytics is a lightweight, privacy-friendly website analytics tool that works without cookies and shows key traffic metrics on one dashboard.", features: ["Cookie-free website analytics", "Goals and custom events", "Google Analytics import", "Email and Slack reports", "Shared and embedded dashboards"], longDescription: "Plausible is an open-source, privacy-focused alternative to Google Analytics with a single-page dashboard, a small script and no cookies. It tracks pageviews, sources, goals and custom events, and can import historical Google Analytics data. Paid plans are priced by monthly pageviews, with higher tiers adding more sites and team members. Yearly billing gives 2 months free after a 30-day free trial." },
    sources: [
      { label: "Plausible pricing", url: "https://plausible.io/#pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "2 months free with yearly billing", terms: "Plausible's pricing section shows 2 months free on yearly billing compared with monthly, across pageview tiers. You can sign up for a 30-day free trial with no credit card required.", sourceUrl: "https://plausible.io/#pricing" },
    ],
    options: [
      ["Starter, yearly", "One site with modest traffic", "Monthly pageviews against the tier"],
      ["Growth, yearly", "Up to 3 sites and team members", "Whether you need shared links and embedded dashboards"],
      ["Monthly billing", "Traffic that is hard to predict", "Paying for 12 months instead of 10"],
    ],
    sections: [
      ["Pageviews set the price", "Plausible prices plans by monthly pageviews, with a slider from 10k upward. The pricing section shows Starter covering one site and Growth up to 3 sites with up to 3 team members. Because the tier is chosen by traffic, the cheapest option is the lowest tier your real traffic fits, then yearly billing on top."],
      ["Two months free on yearly", "Switching the toggle to yearly gives 2 months free, so a year costs the same as ten months. For a site with steady traffic that is a simple saving; for a site expecting a launch spike, monthly billing may avoid paying a year for the wrong tier."],
      ["Trial without a card", "The 30-day free trial needs no credit card. Install the script, let it run for the full month and read the pageview total before choosing a tier. Plausible's Google Analytics import can bring older data in during the trial."],
      ["No coupon needed", "Plausible does not publish coupon codes on its pricing section. The levers are the right pageview tier and yearly billing."],
      ["What every plan includes", "The Starter tier already includes no retention limit for your data, the full dashboard, email and Slack reports, Google Analytics import, goals and custom events, saved segments, annotations and an AI integration. Growth adds team management, shared links, embedded dashboards and shared segments across up to 3 sites. Most single-site owners can stay on Starter and simply choose yearly billing."],
      ["Self-hosting is an alternative", "Plausible is open-source, and its Community Edition can be self-hosted on your own server instead of paying for the cloud service. That shifts the cost to hosting and maintenance rather than removing it, and it is not covered by the cloud trial or the yearly saving. For most sites, the managed service on yearly billing is simpler."],
      ["Checking pageviews against the slider", "The pricing slider runs from 10k monthly pageviews up to 10M and beyond, with custom pricing at the top. If your traffic is seasonal, size the plan for your busy months rather than your average, because a yearly plan locks in a tier for twelve months. Plausible's dashboard shows monthly totals, so the trial gives you the number you need."],
    ],
    redeem: [
      "Sign up for the 30-day free trial and install the Plausible script.",
      "After the trial, check your monthly pageviews and number of sites.",
      "Choose the matching tier with yearly billing for 2 months free.",
      "Before renewal, compare traffic with your tier and adjust or cancel.",
    ],
    eligibility: [
      ["Yearly saving", "Any customer; 2 months free."],
      ["Trial", "30 days, no credit card required."],
      ["Self-hosting", "The open-source Community Edition can run on your own server instead of the paid cloud plans."],
    ],
    troubleshooting: [
      ["Traffic grew past your tier", "Move to the next pageview tier; compare its yearly price before renewal."],
      ["You need more sites or teammates", "Growth allows up to 3 sites and 3 team members; higher needs require a larger plan."],
    ],
    notes: [
      "Plausible pricing (reviewed 2026-12-22): 2 months free on yearly billing, with a 30-day free trial and no credit card required.",
    ],
    faqs: [
      ["Does Plausible offer an annual discount?", "Yes. Yearly billing gives 2 months free compared with monthly."],
      ["Does Plausible have a free trial?", "Yes. Plausible offers a 30-day free trial with no credit card required."],
      ["Is there a Plausible discount code?", "No public discount code is published; the published saving is 2 months free on yearly billing."],
    ],
  },
  {
    slug: "murf-ai", name: "Murf AI", url: "https://murf.ai/pricing",
    searchTitle: "Murf AI Discount: Save 33% Yearly & $10 Free API Credits",
    meta: "Murf AI discounts checked on the official page: yearly billing saves 33% on Studio plans, there is a free plan, and API sign-ups get $10 in free credits.",
    intro: "Murf AI's pricing page shows a 33% saving for yearly billing on its Studio plans, a free plan with 10 minutes of voice generation, and $10 of free credits when you sign up for the Murf API.",
    summary: "Try the free plan or the $10 API credits first, then buy a Studio plan on yearly billing for the 33% saving once you know how many hours of voice you need.",
    best: "The best published Murf AI saving is yearly billing on Studio plans, which the pricing page shows as Save 33%: Creator is $19 a month billed as $228 a year, and Business is $66 a month billed as $792 a year. Developers get $10 worth of free API credits on sign-up, then pay as they go.",
    related: ["elevenlabs", "synthesia", "descript", "heygen"],
    profile: { isNew: false, categorySlug: "ai-tools", pricingModel: "Freemium", description: "Murf AI is an AI voice generator with a studio for voiceovers, an API for text-to-speech and a dubbing product, offering 200+ voices.", features: ["200+ AI voices and styles", "Voiceover studio", "Text-to-speech API", "AI dubbing", "Canva integration"], longDescription: "Murf AI creates voiceovers from text using more than 200 voices, styles and accents, edited in a browser studio with timing and emphasis controls. Developers can use the Murf API for text-to-speech, and Murf also offers AI dubbing. Studio plans are priced monthly or yearly, with a free plan for testing. Yearly billing saves 33%, and API sign-ups receive $10 in free credits." },
    sources: [
      { label: "Murf AI pricing", url: "https://murf.ai/pricing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 33% with yearly Studio billing", terms: "Murf's pricing page shows Save 33% for yearly billing on Studio plans: Creator is $19 per month billed as $228 annually, and Business is $66 per month billed as $792 annually. The free plan includes 10 minutes of voice generation without downloads or commercial rights.", sourceUrl: "https://murf.ai/pricing" },
      { type: "Organization offer", saving: "$10 in free Murf API credits on sign-up", terms: "Murf's pricing FAQ says every new API user receives $10 in free credits upon signup to explore the Murf APIs, after which usage is charged on a pay-as-you-go basis.", sourceUrl: "https://murf.ai/pricing" },
    ],
    options: [
      ["Free Studio plan", "Testing voices", "No downloads and no commercial rights"],
      ["Creator, yearly", "Individuals and freelancers", "24 hrs a year of voice generation"],
      ["Business, yearly", "Teams with higher volume", "Annual cost of $792 per plan"],
      ["Murf API", "Developers adding text-to-speech", "Pay-as-you-go rates after the $10 credit"],
    ],
    sections: [
      ["Yearly billing in practice", "Murf's toggle shows Save 33% for yearly Studio billing. Creator works out at $19 a month but is charged as $228 up front, and Business at $66 a month charged as $792. That is a meaningful saving if you produce voiceovers every month, but a large up-front commitment for occasional use."],
      ["What the free plan does not include", "The free Studio plan gives 10 projects and 10 minutes of voice generation with one editor, but no downloads and no commercial rights. It is useful for testing voices, not for publishing. Creator adds unlimited downloads and commercial rights, which is the real threshold for paid use."],
      ["The API credit for developers", "Murf's FAQ says every new API user gets $10 in free credits on sign-up to explore the APIs, then pays as they go. That is separate from the Studio plans, so a developer integrating text-to-speech can test without buying a Studio subscription at all."],
      ["Volume decides the plan", "Creator lists 24 hrs a year of voice generation. Estimate your annual voiceover minutes before choosing, since running out mid-year on a yearly plan means upgrading early, and the 33% saving is only worthwhile on a plan you fully use."],
      ["Studio, API and Dub are priced separately", "Murf's pricing page has separate tabs for Studio, the API and Dub. The yearly saving and the plan prices quoted here are for Studio plans used by people making voiceovers in the browser. Developers using the API pay per use after the free $10 credit, and dubbing has its own pricing, so check the tab that matches how you will use Murf before comparing costs."],
      ["Voices and integrations", "Paid Studio plans list all 200+ voices, styles and tonalities, multi-native voices, unlimited downloads, a Canva integration and commercial rights. Teams that produce training or marketing videos inside Canva may find the integration saves more time than the yearly discount saves money."],
    ],
    redeem: [
      "Test voices on the free Studio plan or with the $10 API credit.",
      "Estimate your yearly voice generation and whether you need commercial rights.",
      "Buy Creator or Business with yearly billing for the 33% saving.",
      "Before the yearly renewal, compare hours used with the plan allowance and decide whether to renew or switch plans.",
    ],
    eligibility: [
      ["Yearly saving", "Studio plans billed yearly; 33%."],
      ["API credit", "$10 for new API users."],
      ["Free plan", "No downloads or commercial rights."],
    ],
    troubleshooting: [
      ["You cannot download audio on the free plan", "Downloads and commercial rights start on the Creator plan."],
      ["API calls are being charged", "The $10 sign-up credit has been used; usage is then pay-as-you-go."],
    ],
    notes: [
      "Murf AI pricing (reviewed 2026-12-22): Save 33% with yearly billing; Creator is $19 per month billed as $228 annually.",
      "New API users receive $10 in free credits upon signup.",
    ],
    faqs: [
      ["Does Murf AI offer a discount?", "Yes. Yearly billing on Studio plans saves 33%; Creator is $19 a month billed as $228 a year."],
      ["Does Murf AI have a free plan?", "Yes. The free Studio plan includes 10 minutes of voice generation, without downloads or commercial rights."],
      ["Are there free Murf API credits?", "Yes. Every new API user gets $10 in free credits on sign-up, then pays as they go."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_10: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
