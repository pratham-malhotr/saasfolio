import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Seventh December batch: a brand approved from the SaaSFolio submission queue,
// with its education, nonprofit and startup programs reviewed on the provider's own
// pages on 2026-12-15. Every percentage, price, limit and verification window in
// the savings options and notes was read on the listed official sources; anything a
// page does not state is described as such rather than estimated.
const REVIEWED_AT = "2026-12-15";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "liite", name: "Liite", url: "https://liite.co/education",
    searchTitle: "Liite Discounts: 60% Off for Students, Nonprofits & Startups",
    meta: "Liite discounts checked on the official pages: 60% off yearly Pro ($28.80 instead of $72) and Business for students, educators, nonprofits and startups.",
    intro: "Liite takes 60% off its yearly Pro and Business plans for students, educators, registered nonprofits and young startups, so Pro costs $28.80 a year instead of $72. Anyone can also start on the Free plan, and Pro has a 14-day free trial.",
    summary: "Build your page on the Free plan first; if you need your own domain or more projects, apply for the 60% program that matches you before paying, because the discount only applies to yearly billing.",
    best: "The best Liite saving is its 60% discount on yearly Pro and Business plans: Pro drops to $28.80 a year instead of $72 and Business to $57.60 a year instead of $144. It is open to students and school staff (verified with a school email), registered nonprofits and charities (checked by hand), and startups founded less than 2 years ago that have raised less than $1M. Monthly plans are not discounted.",
    related: ["webflow", "squarespace", "wix", "framer"],
    profile: { isNew: true, categorySlug: "design", pricingModel: "Freemium", description: "Liite is a page builder for link-in-bio pages, small websites and event pages, and it can also host uploaded HTML, zip or PDF files at a live link.", features: ["Link-in-bio pages and small websites from blocks", "Event pages with RSVP and contact forms", "HTML, zip and PDF upload hosting", "Short links with QR codes", "Cookie-free analytics"], longDescription: "Liite lets you claim a page at liite.co/yourname and build it from blocks or on a free-form canvas, as a link in bio, a portfolio or a multi-page small website. You can also upload an HTML file, a zip or a PDF and get a live link at yourname.liite.site. Every page comes with a QR code, and short links can be redirected after they are printed. The Free plan covers one project, while Pro and Business add more projects, larger uploads, AI credits and your own domain. Students, educators, registered nonprofits and young startups get 60% off yearly Pro and Business." },
    sources: [
      { label: "Liite student and educator discount", url: "https://liite.co/education" },
      { label: "Liite nonprofit and charity discount", url: "https://liite.co/nonprofits" },
      { label: "Liite startup discount", url: "https://liite.co/startups" },
      { label: "Liite plans and pricing", url: "https://liite.co/" },
    ],
    savings: [
      { type: "Education offer", saving: "60% off yearly Pro and Business for students and educators", terms: "Liite's education page states that students, teachers and school staff get 60% off Pro and Business when they pay yearly: Pro is $28.80 a year instead of $72 and Business is $57.60 a year instead of $144. Students at any accredited school, college or university qualify, as do teachers, lecturers and staff there. An email address from the school is needed, and it is confirmed with a code.", sourceUrl: "https://liite.co/education" },
      { type: "Nonprofit discount", saving: "60% off yearly Pro and Business for registered nonprofits", terms: "Liite's nonprofit page states that registered nonprofits get 60% off Pro and Business when they pay yearly: Pro $28.80 a year instead of $72 and Business $57.60 a year instead of $144. Registered nonprofits and charities, NGOs and community organizations with a registration number, and school PTAs qualify. Political parties, religious organizations, government bodies and individuals raising money for themselves are not eligible. Nonprofits are checked by hand, usually within 2 working days.", sourceUrl: "https://liite.co/nonprofits" },
      { type: "Organization offer", saving: "60% off yearly Pro and Business for startups under 2 years old", terms: "Liite's startup page states that startups get 60% off Pro and Business when they pay yearly: Pro $28.80 a year instead of $72 and Business $57.60 a year instead of $144. Companies founded less than 2 years ago that have raised less than $1M in total qualify, including bootstrapped companies of any team size in any country. Every startup is checked by hand, usually within 2 working days.", sourceUrl: "https://liite.co/startups" },
      { type: "Annual billing", saving: "Yearly billing saves 25% on Pro and Business", terms: "Liite's pricing section labels yearly billing as saving 25%. Pro is listed at $6 a month billed yearly ($72) with a 14-day free trial, and Business at $12 a month billed yearly ($144).", sourceUrl: "https://liite.co/" },
    ],
    options: [
      ["Free plan", "One link-in-bio page or small website", "Whether 1 project, 3 MB uploads and 7 days of analytics are enough"],
      ["Education discount", "Students, teachers and school staff", "That you can receive a code at your school email address"],
      ["Nonprofit discount", "Registered charities, NGOs and PTAs", "A registration number, and up to 2 working days for the manual check"],
      ["Startup discount", "Companies under 2 years old with under $1M raised", "That both conditions still hold when you re-verify after a year"],
    ],
    sections: [
      ["What the 60% programs cover", "Liite runs three separate pages for its discount, one each for education, nonprofits and startups, and all three give the same 60% off the yearly Pro and Business plans. In money terms Pro falls from $72 to $28.80 a year and Business from $144 to $57.60 a year. Liite's own FAQ is explicit that monthly plans stay at the normal price, so choose yearly billing at checkout or the discount will not appear."],
      ["How verification differs between programs", "Students, teachers and school staff are verified with a code sent to their school email, which Liite says usually happens at once. Nonprofits and startups are checked by hand from the details and website you provide, usually within 2 working days. Startups must be founded less than 2 years ago and have raised less than $1M in total; bootstrapped companies of any size and country qualify. Political parties, religious organizations, government bodies and individuals raising money for themselves are excluded."],
      ["Free, Pro or Business", "The Free plan is open to everyone and covers one project, 3 MB uploads, 10 short links and 7 days of analytics. Pro, the plan most people will discount, adds 5 projects, 25 MB uploads, 500 AI credits a month, your own domain and removal of the Liite badge. Business moves to 15 projects, 500 MB uploads, 1,500 AI credits, 10 GB of media storage and 2 years of analytics, which matters mostly for agencies and freelancers managing several client pages."],
      ["Renewal and the one-year approval", "An approval lasts 365 days, and Liite emails you a month before it ends to verify again. If a student graduates or a startup turns two or raises past $1M, the plan keeps its discount until the paid year ends and then renews at the normal price unless the account qualifies again. The discount cannot be combined with other offers, and Liite allows one discounted workspace per person or organization."],
      ["When the discount is not worth applying for", "If you only need a single link-in-bio page, the Free plan may be all you need, though the Liite badge and ad-free pages are listed as paid-plan features. The discount starts to pay off when you want your own domain, more than one project or bigger uploads. Pro also has a 14-day free trial, so you can test custom domains and the AI builder before you decide whether to apply and commit to a year."],
    ],
    redeem: [
      "Create a free Liite account, then open Billing and apply for the education, nonprofit or startup discount.",
      "Confirm your school email code, or wait for the manual nonprofit or startup check (usually within 2 working days).",
      "Choose Pro or Business with yearly billing so the 60% applies at checkout.",
      "Re-verify when Liite emails you a month before the 365-day approval ends; otherwise the plan renews at $72 (Pro) or $144 (Business) a year.",
    ],
    eligibility: [
      ["Students and educators", "Students, teachers, lecturers and staff at accredited schools, colleges and universities, with a school email address."],
      ["Nonprofits", "Registered nonprofits and charities, NGOs and community organizations with a registration number, and school PTAs."],
      ["Startups", "Founded less than 2 years ago and less than $1M raised in total; any team size, any country."],
      ["Limits", "Yearly Pro and Business only, one discounted workspace per person or organization, not combinable with other offers."],
    ],
    troubleshooting: [
      ["The discount does not show at checkout", "Switch to yearly billing; Liite does not discount monthly Pro or Business plans."],
      ["Your school email code never arrives", "Check that the address belongs to your school and check spam; students without a school email cannot use the education route."],
    ],
    notes: [
      "Liite's education page (reviewed 2026-12-15) states that students, teachers and school staff get 60% off yearly Pro and Business: Pro $28.80 a year instead of $72, Business $57.60 a year instead of $144.",
      "Liite's nonprofit page (reviewed 2026-12-15) offers the same 60% off to registered nonprofits, which are checked by hand, usually within 2 working days.",
      "Liite's startup page (reviewed 2026-12-15) limits the startup discount to companies founded less than 2 years ago that have raised less than $1M.",
      "Liite's pricing section (reviewed 2026-12-15) says yearly billing saves 25% and lists a 14-day free trial on Pro.",
    ],
    faqs: [
      ["Does Liite have a student discount?", "Yes. Students, teachers and school staff get 60% off yearly Pro and Business, so Pro costs $28.80 a year instead of $72. You verify with a code sent to your school email."],
      ["Does Liite offer a nonprofit discount?", "Yes. Registered nonprofits, charities, NGOs with a registration number and school PTAs get 60% off yearly Pro and Business after a manual check, usually within 2 working days."],
      ["Is Liite's monthly plan discounted?", "No. Liite's FAQ says the 60% discount applies to yearly Pro and Business only; monthly plans stay at the normal price."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_7: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
