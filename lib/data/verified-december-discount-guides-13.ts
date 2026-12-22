import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// Thirteenth December batch: refreshed guides for established brands whose earlier
// entries lost automated source verification (figures no longer re-found, or the
// cited page refused the source checker). Each guide was re-researched on the
// provider's own pricing, nonprofit, startup, education and help pages on
// 2026-12-22. Figures stated in savings and source notes were re-checked against
// the server-rendered text the source verifier reads; figures that only appear in
// script-rendered or collapsed content are attributed in prose instead. Seasonal
// and limited-time promotions are excluded.
const REVIEWED_AT = "2026-12-22";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    slug: "jira", name: "Jira", url: "https://www.atlassian.com/software/jira/pricing",
    searchTitle: "Jira Discount: Up to 17% Off Annual + Free Nonprofit Seats",
    meta: "Jira savings checked on Atlassian's pages: up to 17% off annual billing, free Jira for nonprofits up to 25 users, and $0 startup Premium for 12 months.",
    intro: "Atlassian's Jira pricing page marks annual billing as saving up to 17%. Beyond that, eligible nonprofits and social enterprises can get Jira Standard or Premium at 100% off for up to 25 users, and qualifying startups can run Jira Premium for $0 for 12 months for up to 50 users.",
    summary: "Work out whether your organisation fits one of Atlassian's programs before you pay list price: a nonprofit or social enterprise should apply for the Social Impact License, an early-stage funded startup should check Atlassian for Startups, and everyone else should compare monthly and annual billing for the user tier they actually need.",
    best: "For most paying teams, the best published Jira saving is annual billing, which the pricing page says saves up to 17% versus paying monthly (Standard is listed at $8.48 per user a month on monthly billing). Nonprofits and social enterprises can apply for 100% off Jira Standard or Premium for up to 25 users, and eligible startups get Premium for $0 for 12 months for up to 50 users.",
    related: ["confluence", "linear", "asana", "trello"],
    profile: { isNew: true, categorySlug: "project-management", pricingModel: "Freemium", description: "Jira provides work tracking, planning and configurable project workflows for software delivery and other business teams.", features: ["Work item tracking", "Project planning", "Configurable workflows", "Team reporting", "Marketplace integrations"], longDescription: "Jira helps teams plan and track work through configurable projects and workflows. Evaluate a real delivery cycle, including intake, ownership, status changes and reporting, before selecting a cloud package. User access and required Marketplace apps affect the full subscription, while annual tiering and monthly billing need equivalent comparisons. Atlassian offers separate nonprofit and academic licensing routes for eligible organizations. The savings guide addresses those programs and the ongoing cost of the actual Jira configuration." },
    sources: [
      { label: "Jira pricing", url: "https://www.atlassian.com/software/jira/pricing" },
      { label: "Atlassian for Nonprofits", url: "https://www.atlassian.com/teams/nonprofits" },
      { label: "Atlassian for Startups", url: "https://www.atlassian.com/software/startups" },
      { label: "Atlassian announcement: 100% off Teamwork Collection for social impact teams", url: "https://www.atlassian.com/blog/announcements/new-nonprofit-discounts" },
      { label: "Atlassian purchasing and licensing FAQ", url: "https://www.atlassian.com/licensing/purchase-licensing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 17% with annual billing", terms: "The Jira pricing page has a Monthly / Annually toggle labelled SAVE UP TO 17%. Enterprise is sold on annual billing only. The exact saving depends on your plan and user tier, so compare both billing periods for your real team size before switching.", sourceUrl: "https://www.atlassian.com/software/jira/pricing" },
      { type: "Nonprofit discount", saving: "100% off Jira Standard or Premium for up to 25 users", terms: "Atlassian for Nonprofits advertises 100% off Loom, Jira and Confluence for up to 25 users, and 50-100% off Atlassian apps for eligible nonprofits and social enterprises, through the Social Impact License. Eligibility is checked by Atlassian's verification partner before the license is issued.", sourceUrl: "https://www.atlassian.com/teams/nonprofits" },
      { type: "Organization offer", saving: "Jira Premium for $0 for 12 months for up to 50 users (Atlassian for Startups)", terms: "Atlassian for Startups gives eligible startups the Premium edition of included Atlassian products for $0 for 12 months for up to 50 users. Conditions apply; see the program page for eligibility and what happens when the period ends.", sourceUrl: "https://www.atlassian.com/software/startups" },
    ],
    options: [
      ["Annual billing", "Paying teams that will keep Jira for a year", "Compare the annual quote for your user tier with 12 monthly payments"],
      ["Social Impact License", "Registered nonprofits and social enterprises", "Verification by Atlassian's partner; free tier covers up to 25 users"],
      ["Atlassian for Startups", "Funded early-stage companies new to paid Atlassian", "One 12-month enrolment; up to 50 users on Jira Premium"],
    ],
    sections: [
      ["How the annual saving works", "Jira's pricing page lets you switch between monthly and annual billing, and labels the annual option as saving up to 17%. Monthly billing charges per user each month, while annual subscriptions are quoted for a user tier, so the real saving depends on how close your headcount sits to the top of a tier. Price both options at your actual user count, and remember that the Free plan already covers up to 10 users if your team is small enough."],
      ["Free Jira for nonprofits and social enterprises", "Atlassian renamed its Community License to the Social Impact License. Its February 25, 2026 announcement says eligible nonprofits and social enterprises can get Jira Standard or Premium at 100% off for up to 25 users, alongside Confluence, Loom and the Teamwork Collection. The same announcement adds a Global Access discount of 85% off for organisations registered in low or lower-middle income countries, instead of the standard 75% off that applies above the free allowance."],
      ["Who qualifies for the Social Impact License", "According to Atlassian's purchasing FAQ, applications are vetted by Goodstack, which checks that the organisation is a recognised nonprofit in its country of registration or a valid social enterprise. Organisations must be non-governmental and non-political, and Goodstack also screens out groups that discriminate or campaign for political parties. Existing license holders can be re-reviewed, so keep registration documents current rather than treating approval as permanent."],
      ["Atlassian for Startups in detail", "The startups program FAQ lists Jira Premium among the included products, up to 50 seats, with Atlassian Marketplace apps excluded. To qualify, a company must not already be a paid Atlassian customer, must be VC funded or tied to a partner accelerator or incubator, and must have raised no more than US$10 million. Each startup can enrol for one 12-month period, and before it ends you choose whether to renew on paid plans or cancel the products you use."],
      ["Academic, classroom and open-source pricing", "Atlassian's purchasing FAQ also lists academic pricing at 50% off Jira cloud subscriptions for eligible schools, universities and affiliated research institutes, and Classroom licenses at 75% off for collegiate students and teachers using Jira for learning. Qualifying open-source projects can get Jira Standard at 100% off list price. These details sit in collapsed FAQ answers, so confirm the current terms with Atlassian before budgeting around them."],
      ["Renewals and usage-based billing", "The pricing page notes that usage-based billing starts December 3, 2026, so review the included automation and Rovo allowances for your plan before committing to a year. Monthly subscriptions renew automatically by default; annual renewals are quoted ahead of expiry under Atlassian's billing process. If you join through a program, diarise the end of the free period so the first paid renewal is a decision rather than a surprise."],
    ],
    redeem: [
      "Check whether your organisation fits the Social Impact License, Atlassian for Startups or academic pricing before buying.",
      "Apply through the matching Atlassian program page and wait for verification before inviting your full team.",
      "If no program applies, set your user count on the Jira pricing page and compare monthly with annual billing.",
      "Before the free period or annual term ends, review the renewal quote and remove inactive users from billing.",
    ],
    eligibility: [
      ["Annual billing", "Any paying cloud customer; Enterprise is annual only."],
      ["Social Impact License", "Recognised nonprofits and social enterprises that are non-governmental and non-political, verified by Goodstack."],
      ["Atlassian for Startups", "Not an existing paid Atlassian customer, VC funded or partner-affiliated, and no more than US$10 million raised."],
    ],
    troubleshooting: [
      ["Your nonprofit application is pending or rejected", "Atlassian may ask for more information during Goodstack verification; reply with registration documents rather than starting a paid plan."],
      ["You need more than 50 users during the startup year", "The startup FAQ says growing past the cap means moving those apps to a paid tier, quoted for the new user band."],
    ],
    notes: [
      "Jira pricing page (reviewed 2026-12-22): Monthly / Annually toggle marked SAVE UP TO 17%; Standard $8.48 and Premium $15.56 per user per month on monthly billing; Free covers up to 10 users.",
      "Atlassian for Nonprofits page: 100% off Loom, Jira and Confluence for up to 25 users; 50-100% off Atlassian apps for eligible nonprofits.",
      "Atlassian for Startups page: eligible startups get Premium editions for $0 for 12 months for up to 50 users.",
      "Atlassian announcement (February 25, 2026): Global Access discount of 85% off Standard and Premium instead of the standard 75% off, for organisations in low or lower-middle income countries.",
    ],
    faqs: [
      ["Does Jira have a discount?", "Yes. Atlassian's pricing page says annual billing saves up to 17%, nonprofits can get 100% off Jira for up to 25 users, and eligible startups get Jira Premium for $0 for 12 months."],
      ["Is Jira free for nonprofits?", "For up to 25 users, yes: Atlassian's Social Impact License gives eligible nonprofits and social enterprises 100% off Jira Standard or Premium. Larger teams pay a discounted rate above that allowance."],
      ["Is there a Jira coupon code?", "Atlassian does not publish a public Jira coupon. Savings come from annual billing or from approved program licenses for nonprofits, startups, academic institutions and open-source projects."],
    ],
  },
  {
    slug: "confluence", name: "Confluence", url: "https://www.atlassian.com/software/confluence/pricing",
    searchTitle: "Confluence Discount: Up to 17% Off Annual + Nonprofit Plans",
    meta: "Confluence savings checked on Atlassian's pages: up to 17% off annual billing, 100% off for nonprofits up to 25 users, and $0 Premium for startups.",
    intro: "Atlassian's Confluence pricing page labels annual billing as saving up to 17%. Eligible nonprofits and social enterprises can also get Confluence Standard or Premium at 100% off for up to 25 users, and startups accepted into Atlassian for Startups run Confluence Premium for $0 for 12 months.",
    summary: "Decide how many people actually write and maintain pages, check whether your organisation qualifies for a Social Impact, academic or startup license, and only then compare monthly with annual billing for the remaining paid seats.",
    best: "The best published Confluence saving for ordinary teams is annual billing, which Atlassian says saves up to 17%; Standard is listed at $5.78 per user a month on monthly billing. Nonprofits can apply for 100% off Confluence for up to 25 users, and eligible startups get Confluence Premium for $0 for 12 months for up to 50 users.",
    related: ["jira", "notion", "google-workspace", "loom"],
    profile: { isNew: true, categorySlug: "productivity", pricingModel: "Freemium", description: "Confluence is a shared knowledge and collaboration workspace for creating, organizing and discussing team documentation.", features: ["Collaborative pages", "Knowledge spaces", "Content permissions", "Team documentation", "Atlassian integrations"], longDescription: "Confluence gives teams a shared location for documentation, decisions and reference material. Evaluate a real document lifecycle, from authorship and review to retrieval by the people relying on it. Permissions, workspace administration and required extensions should guide the plan comparison. The subscription's user model and the organization's other Atlassian purchases can affect the complete budget. Its discount guide addresses separate eligible nonprofit and academic cloud routes, along with the need to check renewal and app licensing." },
    sources: [
      { label: "Confluence pricing", url: "https://www.atlassian.com/software/confluence/pricing" },
      { label: "Atlassian for Nonprofits", url: "https://www.atlassian.com/teams/nonprofits" },
      { label: "Atlassian for Startups", url: "https://www.atlassian.com/software/startups" },
      { label: "Atlassian announcement: expanded social impact discounts", url: "https://www.atlassian.com/blog/announcements/new-nonprofit-discounts" },
      { label: "Atlassian purchasing and licensing FAQ", url: "https://www.atlassian.com/licensing/purchase-licensing" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 17% with annual billing", terms: "Confluence's pricing page offers a Monthly / Annually toggle marked SAVE UP TO 17%. Enterprise pricing is only shown on annual billing. Annual plans are quoted for a user tier, so check the quote at your real headcount.", sourceUrl: "https://www.atlassian.com/software/confluence/pricing" },
      { type: "Nonprofit discount", saving: "100% off Confluence Standard or Premium for up to 25 users", terms: "Atlassian for Nonprofits lists 100% off Loom, Jira and Confluence for up to 25 users, and 50-100% off Atlassian apps more broadly, through the Social Impact License for eligible nonprofits and social enterprises.", sourceUrl: "https://www.atlassian.com/teams/nonprofits" },
      { type: "Organization offer", saving: "Confluence Premium for $0 for 12 months for up to 50 users (startups)", terms: "Atlassian for Startups gives accepted startups Premium editions, including Confluence Premium, for $0 for 12 months for up to 50 users. Conditions apply and each startup can enrol once.", sourceUrl: "https://www.atlassian.com/software/startups" },
    ],
    options: [
      ["Annual Standard or Premium", "Paying teams with a stable number of page editors", "Compare the user-tier annual quote with monthly billing"],
      ["Social Impact License", "Nonprofits and social enterprises", "Free for up to 25 users after Goodstack verification"],
      ["Academic license", "Schools, universities and affiliated research bodies", "Atlassian's FAQ lists a larger academic discount for Confluence than for Jira"],
    ],
    sections: [
      ["Where the 17% applies", "The Confluence pricing page toggles between monthly and annual billing and tags the annual choice with SAVE UP TO 17%. In the default monthly view, Standard is $5.78 and Premium $11.16 per user per month. Annual plans are priced by user band rather than per head, so a team just over a band boundary may save less than the headline. The Free plan covers up to 10 users and 2 GB of storage, which is enough to pilot a small knowledge base first."],
      ["Social Impact License for documentation-heavy nonprofits", "Charities often use Confluence as their policy library, grant archive and volunteer handbook. Atlassian's February 25, 2026 announcement says eligible nonprofits and social enterprises can now use Confluence Standard or Premium at 100% off for up to 25 users. Organisations registered in low or lower-middle income countries get a Global Access rate of 85% off instead of the standard 75% off when they need more than the free allowance or other Atlassian apps."],
      ["Academic pricing is stronger for Confluence", "In Atlassian's purchasing FAQ, academic institutions receive 75% off Confluence Standard, Premium and Enterprise, compared with 50% off most other cloud apps such as Jira. Eligible bodies include schools from pre-primary to higher education, boards of education, and research institutes or teaching hospitals affiliated with an accredited university. Students and teachers using Confluence for coursework can instead ask about Classroom licenses, which the FAQ lists at 75% off."],
      ["Startup program and the end of the free year", "Atlassian for Startups includes Confluence Premium, with startup templates, for up to 50 seats. Eligible companies are VC funded or affiliated with a partner accelerator or incubator, have raised no more than US$10 million and are not already paying Atlassian. When the 12 months end you decide whether to renew on a paid plan or cancel, and adding more than 50 users earlier means receiving an annual quote for a larger user band."],
      ["Keeping the bill down after you subscribe", "Confluence charges for licensed users, so remove people who left the organisation and use free guest access on paid plans for occasional external reviewers rather than full seats. Check the automation allowance and whiteboard limits per plan before upgrading, since Premium's headline value comes from unlimited whiteboards, admin insights and higher automation limits that many small teams never use. Review this before every renewal rather than letting the plan roll over."],
    ],
    redeem: [
      "Confirm whether a Social Impact, academic, Classroom or startup license fits your organisation.",
      "Submit the matching Atlassian application and wait for approval before migrating your pages.",
      "Otherwise choose Standard or Premium on the Confluence pricing page and compare monthly with annual billing.",
      "Ahead of each renewal, trim inactive users and check the quote for the next user band.",
    ],
    eligibility: [
      ["Annual billing", "Any paying Confluence Cloud customer."],
      ["Social Impact License", "Recognised nonprofits and social enterprises, non-governmental and non-political, verified by Goodstack."],
      ["Startup offer", "New to paid Atlassian, VC funded or partner-affiliated, with no more than US$10 million raised."],
    ],
    troubleshooting: [
      ["Your Confluence site is already on a paid plan", "Contact Atlassian about switching to the approved program license rather than cancelling, so pages and permissions stay intact."],
      ["The annual price is higher than expected", "Annual plans are priced by user band; check whether a few inactive users are pushing you into the next band."],
    ],
    notes: [
      "Confluence pricing page (reviewed 2026-12-22): Monthly / Annually toggle marked SAVE UP TO 17%; Standard $5.78 and Premium $11.16 per user per month on monthly billing.",
      "Atlassian for Nonprofits page: 100% off Loom, Jira and Confluence for up to 25 users.",
      "Atlassian for Startups page: Premium editions for $0 for 12 months for up to 50 users.",
      "Atlassian announcement (February 25, 2026): Global Access rate of 85% off, replacing the standard 75% off, for nonprofits in low or lower-middle income countries.",
    ],
    faqs: [
      ["Does Confluence offer an annual discount?", "Yes. Atlassian's Confluence pricing page says annual billing saves up to 17% compared with monthly billing; the exact saving depends on your user band."],
      ["Is Confluence free for nonprofits?", "Eligible nonprofits and social enterprises can get Confluence Standard or Premium at 100% off for up to 25 users through Atlassian's Social Impact License."],
      ["Do universities get Confluence cheaper?", "Atlassian's purchasing FAQ lists academic pricing of 75% off Confluence cloud plans for eligible institutions, a larger cut than the 50% applied to most other Atlassian apps."],
    ],
  },
  {
    slug: "microsoft-365", name: "Microsoft 365", url: "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits",
    searchTitle: "Microsoft 365 Discount: Nonprofit Plans From $5.50 a User",
    meta: "Microsoft 365 savings from Microsoft's pages: Business Premium at $5.50 per user for nonprofits, free Business Basic, and 50% off Personal for students.",
    intro: "Microsoft's nonprofit offers page lists Microsoft 365 Business Premium at $5.50 per user per month, paid yearly, for eligible nonprofits, and Business Basic free for up to 300 users. On the education side, Office 365 A1 is free for eligible students and educators, and college students can save 50% on Microsoft 365 Personal.",
    summary: "Start by confirming your organisation type: charities should check Microsoft's nonprofit eligibility rules, schools and students should use the education offers, and commercial buyers should compare business plans directly, since none of these discounts carries across to an ordinary company.",
    best: "For eligible nonprofits, the best Microsoft 365 value is Business Basic donated free for up to 300 users, with Business Premium at a discounted $5.50 per user a month, paid yearly, when staff need desktop apps and stronger security. Students and teachers should check the free Office 365 A1 plan first; college students can also save 50% on a Microsoft 365 Personal subscription.",
    related: ["google-workspace", "box", "adobe-creative-cloud", "zoom"],
    profile: { isNew: true, categorySlug: "productivity", pricingModel: "Paid", description: "Microsoft 365 combines productivity applications, organizational collaboration and plan-dependent email, administration, identity and security capabilities.", features: ["Productivity applications", "Organizational email", "Shared documents", "Plan-dependent Teams", "Administration and security"], longDescription: "Microsoft 365 offers several organizational subscriptions with different application and administrative scope. Buyers should distinguish desktop application needs from browser collaboration, security requirements and any Teams or Copilot components. License term, payment schedule and the people receiving access affect the full cost. Official nonprofit offers have their own approval and permitted-user rules. The savings guide explains those differences without presenting historical grants, AI add-ons or one edition's discount as an entitlement across the entire suite." },
    sources: [
      { label: "Microsoft nonprofit offers", url: "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits" },
      { label: "Microsoft Office 365 Education plans", url: "https://www.microsoft.com/en-us/education/products/office" },
      { label: "Microsoft nonprofit eligibility", url: "https://www.microsoft.com/en-us/nonprofits/eligibility" },
    ],
    savings: [
      { type: "Nonprofit discount", saving: "Microsoft 365 Business Premium at $5.50 per user per month, paid yearly", terms: "Microsoft's nonprofit offers page lists Business Premium for eligible nonprofits at $5.50 (USD) per user per month, paid yearly, and Business Basic free for up to 300 users. Microsoft 365 E3 is listed at $9.75 and E5 at $24 per user per month, paid yearly, for nonprofits that need enterprise plans.", sourceUrl: "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits" },
      { type: "Education offer", saving: "Students save 50% on Microsoft 365 Personal; Office 365 A1 free", terms: "Microsoft's Office 365 Education page offers Office 365 A1 free to students and educators with an eligible school email address, and a college student offer that saves 50% on Microsoft 365 Personal. Office 365 A3 and A5 are paid institutional plans sold through partners.", sourceUrl: "https://www.microsoft.com/en-us/education/products/office" },
    ],
    options: [
      ["Business Basic grant", "Nonprofits that mainly use email, Teams and web apps", "Free for up to 300 users after nonprofit verification"],
      ["Discounted Business Premium", "Nonprofits needing desktop apps and device security", "$5.50 per user per month, paid yearly"],
      ["Office 365 A1 or student Personal offer", "Students and educators", "A1 needs an eligible school email; the Personal offer is for college students"],
    ],
    sections: [
      ["Two nonprofit routes: donated and discounted", "Microsoft splits its nonprofit offers into a donated tier and a discounted tier. Business Basic, with web and mobile Office apps, Teams, Copilot Chat and 1 TB of storage per user, is free for up to 300 users. Business Premium adds desktop apps and enterprise-grade security and access management at a discounted price per user, paid yearly. Many charities mix the two, giving Premium only to staff who handle sensitive data or need the desktop applications."],
      ["Enterprise plans and add-ons at nonprofit prices", "Larger nonprofits can buy Microsoft 365 E3 and E5 at discounted yearly prices, and frontline workers can use F3 at a lower per-user rate. The offers page also lists discounted security add-ons for Business Premium, including the Defender Suite, Purview Suite and Entra Suite, plus Microsoft 365 Copilot Business at a nonprofit rate. Price the add-ons separately, because they are charged on top of the base licenses rather than included in them."],
      ["Strict eligibility rules for nonprofits", "Microsoft's eligibility page requires recognised charitable status in your country, such as 501(c)(3) in the United States, or specific categories like public libraries and museums. It excludes hospitals and health systems apart from listed rural facilities, government bodies, schools and universities, financial institutions, trade associations, political organisations and groups focused on influencing public policy. Schools are pointed to academic licensing instead of the nonprofit program."],
      ["Keeping your grant in good standing", "The eligibility page says grantees must regularly complete an attestation to Microsoft's donor rules, and that Microsoft can reduce or remove access for program abuse, including sharing licenses with ineligible organisations or not keeping at least 85% active usage of granted licenses. Review assignments at least once a year and before each renewal, removing departed staff and volunteers so unused donated seats do not put the whole grant at risk."],
      ["Education offers for students and schools", "Microsoft's education page says students and educators with an eligible school email can get Office 365 A1 free, with web versions of Word, Excel, PowerPoint, Outlook and OneNote. The plan lasts while you work at or are enrolled in a qualified institution, and when it lapses the apps drop to reduced functionality until you re-verify or move to a personal plan. College students who want desktop apps on their own devices can take the student offer on Microsoft 365 Personal instead."],
      ["No public coupon for business plans", "Microsoft does not publish a coupon for Microsoft 365 business subscriptions. Consumer plans sometimes carry limited-time introductory prices on the product pages, which this guide excludes because they expire quickly and typically renew at the regular price. A commercial company without nonprofit or academic status should compare Business Basic, Standard and Premium on Microsoft's business pricing page and choose the smallest plan that covers its real needs."],
    ],
    redeem: [
      "Check Microsoft's nonprofit eligibility page, or the education page if you are a school, student or educator.",
      "Register your organisation in Microsoft's nonprofit program, or sign up for Office 365 A1 with your school email.",
      "Activate the Business Basic grant and buy discounted Business Premium seats only for the staff who need them.",
      "Complete the annual attestation and review license usage before each renewal so the grant stays active.",
    ],
    eligibility: [
      ["Nonprofit offers", "Organisations with recognised charitable status, plus listed library, museum and rural hospital types; many sectors are excluded."],
      ["Office 365 A1", "Students and educators with an eligible education email address at a qualified institution."],
      ["Student Personal offer", "Eligible college students buying Microsoft 365 Personal for themselves."],
    ],
    troubleshooting: [
      ["Your hospital or school was refused nonprofit pricing", "Microsoft excludes most hospitals and all schools from nonprofit offers; schools should use academic licensing instead."],
      ["Office 365 A1 stopped letting you edit", "The education plan lapses when eligibility ends; re-verify your status or move to a personal plan."],
    ],
    notes: [
      "Microsoft nonprofit offers page (reviewed 2026-12-22): Business Basic free for up to 300 users; Business Premium $5.50 per user per month, paid yearly; E3 $9.75 and E5 $24 per user per month, paid yearly; Copilot Business $18 per user per month, paid yearly.",
      "Microsoft Office 365 Education page: Office 365 A1 free for eligible students and educators; students save 50% on Microsoft 365 Personal.",
      "Microsoft nonprofit eligibility page: access can be reduced for failing to maintain at least 85% active usage of granted licenses.",
    ],
    faqs: [
      ["Does Microsoft 365 have a nonprofit discount?", "Yes. Microsoft lists Business Basic free for up to 300 users and Business Premium at $5.50 per user per month, paid yearly, for eligible nonprofits."],
      ["Is Microsoft 365 free for students?", "Students and educators with an eligible school email can get Office 365 A1 free; college students can also save 50% on Microsoft 365 Personal."],
      ["Can schools use Microsoft's nonprofit offers?", "No. Microsoft's eligibility page excludes schools, colleges and universities from nonprofit offers and points them to academic licensing instead."],
    ],
  },
  {
    slug: "adobe-creative-cloud", name: "Adobe Creative Cloud", url: "https://www.adobe.com/education/students/creativecloud.html",
    searchTitle: "Adobe Creative Cloud Discount: Student & Nonprofit Pricing",
    meta: "Adobe Creative Cloud savings checked on Adobe's pages: a first-year student and teacher price on Creative Cloud Pro and discounted plans for nonprofits.",
    intro: "Adobe runs two official discount routes for Creative Cloud: a student and teacher price on Creative Cloud Pro, and Adobe for Nonprofits, which offers discounted one-year Creative Cloud memberships to eligible nonprofit staff. Adobe does not publish a general coupon for commercial buyers.",
    summary: "Check whether you qualify as a student, teacher or nonprofit staff member before buying, because those routes have their own verification and the student price changes after the first year. Commercial buyers should compare single apps with Creative Cloud Pro instead of looking for codes.",
    best: "The best Adobe Creative Cloud saving for students and teachers is the education price on Creative Cloud Pro: Adobe shows a discounted price for the first year on the annual, billed monthly plan, then a higher student rate after that. Nonprofit staff can get discounted one-year Creative Cloud memberships after verification, with an unlimited number of Creative Cloud Pro licenses at the nonprofit rate.",
    related: ["canva", "figma", "microsoft-365"],
    profile: { isNew: true, categorySlug: "design", pricingModel: "Free Trial", description: "Adobe Creative Cloud offers subscriptions to creative applications for image editing, design, illustration, video and related production workflows.", features: ["Image editing applications", "Illustration and design", "Video production applications", "Creative application bundles", "Plan-dependent generative tools"], longDescription: "Adobe Creative Cloud provides individual applications and creative subscription bundles. Evaluate the tools needed for an actual design or production workflow before comparing a bundle with a smaller purchase. Storage, generative allowances and related services should be checked against the selected local package. The student and teacher route requires current eligibility and has a defined contractual term. Its discount guide explains verification, the distinction between monthly payments and annual commitment, and the need to budget for the renewal rate." },
    sources: [
      { label: "Adobe Creative Cloud Pro for students and teachers", url: "https://www.adobe.com/education/students/creativecloud.html" },
      { label: "Adobe for Nonprofits", url: "https://www.adobe.com/nonprofits.html" },
      { label: "Adobe Creative Cloud plans", url: "https://www.adobe.com/creativecloud/plans.html" },
    ],
    savings: [
      { type: "Education offer", saving: "Discounted first-year Creative Cloud Pro price for students and teachers", terms: "Adobe's student page offers Creative Cloud Pro to eligible students and teachers at a discounted price for the first year on the annual plan billed monthly, for new subscribers only, then a higher regular student price. Prices load in your local currency in the browser, so they are not restated here.", sourceUrl: "https://www.adobe.com/education/students/creativecloud.html" },
      { type: "Nonprofit discount", saving: "Discounted one-year Creative Cloud memberships for nonprofit staff", terms: "Adobe for Nonprofits says eligible nonprofits can get Creative Cloud individual one-year memberships at a discount, administered through TechSoup, along with discounted one-year Acrobat Pro subscriptions and Adobe Express at no charge. Offers are individual licenses and each requires validation.", sourceUrl: "https://www.adobe.com/nonprofits.html" },
    ],
    options: [
      ["Student and teacher Creative Cloud Pro", "Students and teachers at eligible institutions", "The first-year price rises at renewal; check the terms link"],
      ["Adobe for Nonprofits", "Staff of registered nonprofits and public libraries", "Validation per product; individual licenses only"],
      ["Single-app plan", "Commercial users who only need one or two apps", "Compare the app's price with Creative Cloud Pro before buying"],
    ],
    sections: [
      ["How the student price is structured", "When this guide was researched, Adobe's student page showed Creative Cloud Pro at a reduced price for the first year on the annual plan billed monthly, available to new subscribers only, followed by a higher regular student price from the second year. The page also displayed the regular non-student price for comparison. Because the figures load by script in each visitor's local currency, check the exact amounts on the page and read the linked terms before you subscribe."],
      ["What students and teachers get", "The education plan includes more than 20 apps such as Photoshop, Illustrator, Premiere and Acrobat Pro, plus Firefly generative AI features, Adobe Fonts, Adobe Express Premium and cloud storage. Adobe's student page also says the Substance 3D collection is free for eligible students and teachers, separate from Creative Cloud Pro. Students also get a discount on Adobe Certified Professional certifications, which is useful if you plan to put the qualification on a CV."],
      ["Adobe for Nonprofits", "Adobe's nonprofit page says eligible organisations can get one-year Acrobat Pro subscriptions at a substantial discount, Adobe Express for no charge, and Creative Cloud individual one-year memberships at a discount. An organisation can take up to 50 Adobe Express Premium licenses and up to 10 Acrobat Pro licenses, while Creative Cloud Pro licenses at the nonprofit rate are unlimited. Creative Cloud access is administered through TechSoup, where the per-product cost is shown."],
      ["Who counts as an eligible nonprofit", "In the United States, Adobe requires IRS-recognised 501(c)(3) status or a public library listed with valid nonprofit status or in the IMLS database; elsewhere, recognised charitable status in the country of registration. Only nonprofit staff qualify, not beneficiaries, members or donors. Each person validates separately with an organisation email address, and Adobe says validation takes one to three business days. Teams that need shared licensing are pointed to discounted Education Teams plans under the VIP buying program."],
      ["Annual commitment and renewal", "Most Creative Cloud plans, including the education offer, are annual commitments even when paid monthly. Adobe's help pages on cancellation terms were not readable in this review, so this guide does not summarise cancellation fees; read the terms link at checkout before you subscribe. Put the renewal date in your calendar, because the student price and the nonprofit membership both run for a fixed term and then renew at whatever rate applies at that point."],
    ],
    redeem: [
      "Choose the route that fits you: the student and teacher page, Adobe for Nonprofits, or the standard plans page.",
      "Complete eligibility checks: school details for education, or organisation email and validation for nonprofits.",
      "Buy the plan and confirm the first-year price, billing frequency and commitment shown at checkout.",
      "Note the renewal date, since the student price rises after year one and nonprofit memberships run for one year.",
    ],
    eligibility: [
      ["Education offer", "Students and teachers at eligible institutions; new subscribers only for the first-year price."],
      ["Nonprofit discount", "Staff of recognised charities or nonprofits, such as US 501(c)(3) organisations and qualifying public libraries."],
      ["Nonprofit license limits", "Up to 50 Adobe Express Premium and 10 Acrobat Pro licenses; Creative Cloud Pro licenses unlimited."],
    ],
    troubleshooting: [
      ["The student price disappears at renewal", "Adobe's student offer discounts the first year for new subscribers; the regular student rate applies afterwards."],
      ["A volunteer was refused the nonprofit offer", "Adobe for Nonprofits covers staff only; beneficiaries, members and donors are not eligible."],
    ],
    notes: [
      "Adobe for Nonprofits page (reviewed 2026-12-22): discounted one-year Acrobat Pro subscriptions, Adobe Express at no charge, and discounted one-year Creative Cloud individual memberships for eligible nonprofits.",
      "Adobe student page: Creative Cloud Pro offered to students and teachers at an education price for the first year; prices load in local currency in the browser.",
    ],
    faqs: [
      ["Does Adobe Creative Cloud have a student discount?", "Yes. Adobe sells Creative Cloud Pro to eligible students and teachers at a discounted first-year price on the annual plan billed monthly, then a higher student rate."],
      ["Does Adobe offer Creative Cloud discounts to nonprofits?", "Yes. Adobe for Nonprofits offers discounted one-year Creative Cloud memberships to eligible nonprofit staff, administered through TechSoup."],
      ["Is there an Adobe Creative Cloud coupon code?", "Adobe does not publish a general coupon. Savings come from the student and teacher offer, nonprofit pricing, or choosing a smaller single-app plan."],
    ],
  },
  {
    slug: "airtable", name: "Airtable", url: "https://airtable.com/pricing",
    searchTitle: "Airtable Discount: Team $20 a Seat Yearly & Nonprofit Plans",
    meta: "Airtable pricing checked on the official page: Team $20 and Business $45 per seat a month billed annually, plus nonprofit, education and student plans.",
    intro: "Airtable's pricing page lists the Team plan at $20 per user per month and Business at $45 per user per month, both billed annually. Airtable also runs application-based plans for nonprofits, educational institutions and students, described in its support documentation.",
    summary: "Count only the people who need edit access, because Airtable bills every editor while read-only collaborators and form submitters are free, then check whether a nonprofit, education or student plan fits before choosing annual billing.",
    best: "For most teams, the best published Airtable saving is annual billing: Team costs $20 per user a month and Business $45 per user a month when billed annually. Nonprofits and accredited schools can apply for a discounted Team plan, and college students for a free student plan, but Airtable's documentation says the nonprofit discount does not stack with the annual rate.",
    related: ["baserow", "nocodb", "smartsuite", "smartsheet"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Airtable connects structured data, interfaces and automations for teams building shared operational workflows and internal applications.", features: ["Connected records", "Workflow interfaces", "Forms and views", "Automations", "Workspace collaboration"], longDescription: "Airtable gives teams a configurable way to organize structured information and build operational interfaces around it. Evaluate linked records, access roles, forms and automations against a real process before choosing a paid workspace. Collaborator billing, required capacity and additional capabilities can change the total. Its official discount documentation has specific rules for Team nonprofit access and separate institutional or student routes. The guide explains the monthly-rate basis and the restriction on combining nonprofit and ordinary annual reductions." },
    sources: [
      { label: "Airtable pricing and billing FAQ", url: "https://airtable.com/pricing" },
      { label: "Airtable support: nonprofit, education and student plans", url: "https://support.airtable.com/articles/4920135568-applying-for-non-profit-education-and-student-airtable-plans" },
    ],
    savings: [
      { type: "Annual billing", saving: "Team $20 and Business $45 per user a month, billed annually", terms: "Airtable's pricing FAQ lists Team at $20/user/month and Business at $45/user/month when billed annually; Enterprise Scale is custom-priced. Plans are charged per seat for users with edit permissions, and read-only collaborators, form submissions and share links are not charged.", sourceUrl: "https://airtable.com/pricing" },
      { type: "Nonprofit discount", saving: "Discounted Team plan for approved nonprofits", terms: "The pricing page links to special plans for nonprofits. Airtable's support documentation describes a discounted Team plan for eligible nonprofits, applied to the monthly per-user rate and not combinable with the annual discount; Business and Enterprise Scale are not discounted this way.", sourceUrl: "https://airtable.com/pricing" },
      { type: "Education offer", saving: "Discounted education Team plan and a free student plan, by application", terms: "Airtable's pricing page links to special education plans. Its support documentation describes a discounted Team plan for staff of accredited, not-for-profit educational institutions and a free plan for qualifying college and university students, both by application.", sourceUrl: "https://airtable.com/pricing" },
    ],
    options: [
      ["Annual Team plan", "Small teams that edit bases every week", "Every editor is a paid seat at $20 a month billed annually"],
      ["Nonprofit Team plan", "Registered nonprofits", "Discount is on monthly billing and does not stack with annual"],
      ["Student plan", "College and university students", "Free for a period tied to expected graduation"],
    ],
    sections: [
      ["Pay for editors, not viewers", "Airtable charges Team and Business workspaces for every user with edit permission on at least one base. Read-only collaborators, people submitting forms and anyone opening a share link cost nothing, and editors added mid-cycle are prorated. Before choosing between monthly and annual, audit who genuinely needs to edit: converting stakeholders who only read dashboards into read-only collaborators often saves more than the billing-period discount."],
      ["The nonprofit Team discount", "Airtable's support article says eligible nonprofits get a 50% discount per user on the Team plan, calculated from the monthly rate, which works out at $12 per user per month, or $144 per year, against a $24 monthly list price. The annual plan discount does not stack with it, and Business and Enterprise Scale are not discounted through the form. Most US applicants need an IRS 501(c)(3) determination letter, and government offices, churches, hospitals and private foundations are excluded."],
      ["Education and student plans", "The same documentation offers the 50% Team discount to employees of accredited, not-for-profit educational institutions, usually certified by the institution's administrator. Educators who sign up with a .edu address get a 120-day Team trial straight away while their application is reviewed. College and university students can apply for a free student plan that lasts 6 to 24 months depending on expected graduation, and Airtable says it typically responds within two business days."],
      ["Renewal and keeping the discount", "According to Airtable, approved nonprofit and education Team plans renew automatically with the discount still applied, and no annual reapplication is needed. The catch is downgrades: if the workspace drops to Free, manually or after a failed card payment, the discount must be reactivated by support before you upgrade again. Discounted Team plans must be paid by credit card, so keep the card on file current ahead of each renewal."],
      ["When Business is worth it", "Business costs more than twice as much per seat as Team, so upgrade only for the features you will use, such as larger record limits, admin controls or more automation runs. Airtable's FAQ says that if you hit record or attachment limits your data stays intact and you simply cannot add more until you upgrade, while automation and API usage are capped at the plan limit. Hitting one limit is not always a reason to move every editor up a tier."],
    ],
    redeem: [
      "Audit your workspace and convert anyone who only reads data into a free read-only collaborator.",
      "If you are a nonprofit, school or student, create an Airtable account and submit the matching application form.",
      "Otherwise choose Team or Business on the pricing page and select annual billing for the lowest per-seat rate.",
      "Before each renewal, remove departed editors and keep the payment card current so a discounted plan is not downgraded.",
    ],
    eligibility: [
      ["Annual billing", "Any Team or Business customer paying for a year upfront."],
      ["Nonprofit Team plan", "Registered nonprofits; government offices, churches, hospitals, health insurers and private foundations are excluded."],
      ["Education and student plans", "Staff of accredited not-for-profit institutions, and qualifying college or university students."],
    ],
    troubleshooting: [
      ["Your nonprofit discount vanished after a failed payment", "A downgrade to Free removes the discount; contact Airtable support to reactivate it before upgrading again."],
      ["You expected the nonprofit and annual discounts together", "Airtable's documentation says the nonprofit discount is based on the monthly rate and does not stack with annual billing."],
    ],
    notes: [
      "Airtable pricing page FAQ (reviewed 2026-12-22): Team $20/user/month and Business $45/user/month when billed annually; Enterprise Scale custom-priced.",
      "Airtable pricing page: links to special plans for nonprofits and education; read-only collaborators, form submissions and share links are not charged on Team or Business.",
    ],
    faqs: [
      ["Does Airtable have a nonprofit discount?", "Yes. Airtable offers a discounted Team plan to approved nonprofits through an application form; its documentation says the discount is based on monthly billing and does not stack with annual pricing."],
      ["Is Airtable free for students?", "Qualifying college and university students can apply for a free student plan, which Airtable's documentation says lasts 6 to 24 months depending on graduation date."],
      ["How much does Airtable cost per user?", "Airtable's pricing page lists Team at $20 per user per month and Business at $45 per user per month, billed annually; only users with edit access are charged."],
    ],
  },
  {
    slug: "typeform", name: "Typeform", url: "https://www.typeform.com/pricing",
    searchTitle: "Typeform Discount: Save 30% Yearly + Student & NGO Coupons",
    meta: "Typeform savings checked on official pages: 30% off with yearly billing, plus coupon-based discounts for students, educators, NGOs and seed-stage startups.",
    intro: "Typeform's pricing page labels yearly billing as saving 30%, and its FAQ says you can save up to 30% with annual billing. Typeform's help center adds coupon-based discounts for students, educators and NGOs, and a startup discount on the Business plan for a year.",
    summary: "Choose monthly or yearly billing first, because Typeform's student, educator and NGO coupons only apply to the billing period they were issued for, then request the matching coupon from support before you upgrade.",
    best: "The best published Typeform saving for most buyers is yearly billing, which the pricing page marks as Save 30% across Basic, Plus and Business. Students, educators and NGOs can request coupons that are larger on yearly plans than monthly ones, and seed-stage startups can apply for a discount on the Business plan, available on yearly billing only.",
    related: ["jotform", "hubspot", "intercom", "airtable"],
    profile: { isNew: false, categorySlug: "marketing", pricingModel: "Freemium", description: "Typeform builds interactive forms, surveys and data-collection workflows with plan-dependent response capacity, collaboration and integrations.", features: ["Interactive forms", "Surveys and intake", "Response workflows", "Integrations", "Team collaboration"], longDescription: "Typeform supports structured data collection through interactive forms and related workflows. Evaluate a representative survey or intake process from respondent completion to the downstream action taken by the team. Response capacity, required integrations and collaboration should guide the package comparison. Official help provides separate application-based startup, student and educator or NGO offers. The savings guide explains their billing-period and duration boundaries and how to apply an approved coupon without treating one program as universal pricing." },
    sources: [
      { label: "Typeform pricing and FAQ", url: "https://www.typeform.com/pricing" },
      { label: "Typeform help: non-profit, NGO and student discounts", url: "https://help.typeform.com/hc/en-us/articles/360039728951-Non-profit-NGO-and-student-discounts-at-Typeform" },
      { label: "Typeform help: startup discount", url: "https://help.typeform.com/hc/en-us/articles/360045878891-Startup-discount-at-Typeform" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 30% with yearly billing", terms: "Typeform's pricing page has a Monthly / Yearly (Save 30%) toggle, and its FAQ says you can save up to 30% with annual billing, with exact savings varying by plan. Compare the monthly and yearly prices for the plan you choose.", sourceUrl: "https://www.typeform.com/pricing" },
      { type: "Education offer", saving: "Student coupon on monthly or yearly plans, by request", terms: "Typeform's pricing FAQ confirms discounts for students and links to its help center, which lists separate student discounts for monthly and yearly plans. A yearly coupon only works on a yearly plan and a monthly coupon only on a monthly plan; you request it through a support form.", sourceUrl: "https://www.typeform.com/pricing" },
      { type: "Nonprofit discount", saving: "Ongoing educator and NGO coupon, by request", terms: "The pricing FAQ confirms discounts for nonprofits and NGOs. Typeform's help center describes educator and NGO coupons that continue for as long as the subscription runs, with a larger discount on yearly plans than monthly plans.", sourceUrl: "https://www.typeform.com/pricing" },
      { type: "Organization offer", saving: "Startup discount on the Business plan for a year (yearly billing only)", terms: "Typeform's help center offers seed-stage startups a discount on the Business plan for their first year, on yearly billing only, for companies that are not existing Typeform customers and meet funding and revenue limits.", sourceUrl: "https://help.typeform.com/hc/en-us/articles/360045878891-Startup-discount-at-Typeform" },
    ],
    options: [
      ["Yearly billing", "Teams collecting responses all year", "That the plan's monthly response allowance fits your volume"],
      ["Student, educator or NGO coupon", "Students, teachers and nonprofit staff", "Request the coupon matching your billing period before paying"],
      ["Startup Business discount", "Seed-stage startups new to Typeform", "Yearly billing only; funding and revenue limits apply"],
    ],
    sections: [
      ["Yearly billing and response limits", "Typeform's pricing page labels yearly billing as Save 30%, and the FAQ adds that exact savings vary by plan. Plans are sized by monthly responses: the FAQ lists maximums of 750 on Basic, 2,500 on Plus and 50,000 on Business with add-ons or auto-upgrade, and unused responses do not roll over. Work out your busiest month before you commit to a year, since forms switch to Private mode when you reach your limit until the next month or an upgrade."],
      ["Student discounts in detail", "Typeform's help article lists two student coupons: 40% off for 12 months on a monthly plan, or 50% off for one year on a yearly plan. The note on that page is easy to miss: a yearly coupon only works on a yearly plan, and a monthly coupon only on a monthly plan. Decide which billing period you want first, then fill in the support form to ask for the coupon, rather than upgrading and trying to apply a discount afterwards."],
      ["Educator and NGO coupons last as long as you subscribe", "For educators and NGOs, the help center describes a 25% discount on monthly plans and a 40% discount on yearly plans, both listed as lasting forever rather than for a fixed term. Unlike the student coupons, which expire after their first 12 months or first year, these keep applying to each renewal. Keep the subscription active, because the help page does not say whether a cancelled and restarted plan keeps the same coupon."],
      ["The startup Business plan offer", "Typeform's startup article offers 75% off the Business plan for a year, available only on yearly billing. Eligibility is narrow: the company must be seed stage, have raised less than $1 million and earned less than $1 million in lifetime revenue, and must not already be a Typeform customer. Apply through the link in the article and read Typeform's full terms and conditions before accepting, because the help page does not spell out what the Business plan costs when the discounted year is over and the subscription comes up for renewal."],
      ["Cancellation, downgrades and refunds", "The pricing FAQ says you can cancel at any time and the cancellation takes effect at the end of your prepaid period, with no refunds for the remaining time. Forms and responses are kept, but forms using paid features go into trial mode and cannot be published. Downgrades also apply at the end of the period. Subscriptions cannot be paused, so Typeform suggests downgrading in quiet seasons instead of cancelling and losing a recurring discount."],
    ],
    redeem: [
      "Pick the plan and billing period you need on Typeform's pricing page, noting that yearly billing saves 30%.",
      "If you are a student, educator, NGO or seed-stage startup, submit the matching request form in Typeform's help center.",
      "Apply the coupon you receive at checkout on a plan with the same billing period it was issued for.",
      "Before the next renewal, check whether your discount is time-limited, as the student and startup offers are.",
    ],
    eligibility: [
      ["Yearly billing", "Any customer on Basic, Plus or Business who pays annually."],
      ["Student, educator and NGO coupons", "Students, educators and non-profit or NGO staff, by request through Typeform support."],
      ["Startup discount", "Seed-stage startups with under $1 million in funding and lifetime revenue that are not existing Typeform customers."],
    ],
    troubleshooting: [
      ["Your coupon will not apply at checkout", "Typeform's yearly coupons only work on yearly plans and monthly coupons on monthly plans; switch the billing period or request the other coupon."],
      ["Your forms went private mid-month", "You reached the plan's response limit; add responses, turn on auto-upgrade or wait for the monthly reset."],
    ],
    notes: [
      "Typeform pricing page (reviewed 2026-12-22): Monthly / Yearly (Save 30%) toggle; FAQ says you can save up to 30% with annual billing.",
      "Typeform pricing FAQ: cancellation takes effect at the end of the prepaid period with no refunds for remaining time; discounts exist for nonprofits, NGOs and students.",
    ],
    faqs: [
      ["Does Typeform have a student discount?", "Yes. Typeform's help center lists student coupons for both monthly and yearly plans, with a larger discount on yearly billing; you request the coupon from support."],
      ["Does Typeform offer a nonprofit discount?", "Yes. Educators and NGOs can request an ongoing coupon from Typeform support, with a bigger discount on yearly plans than on monthly ones."],
      ["How much do you save with Typeform yearly billing?", "Typeform's pricing page marks yearly billing as Save 30%, and its FAQ says savings of up to 30% vary by plan."],
    ],
  },
  {
    slug: "clickup", name: "ClickUp", url: "https://clickup.com/pricing",
    searchTitle: "ClickUp Discount: Save Up to 33% Yearly + $3,000 for Startups",
    meta: "ClickUp savings checked on official pages: up to 33% off yearly billing, Business at $17 per user billed yearly, and $3,000 in credit for startups.",
    intro: "ClickUp's pricing page says you save up to 33% with yearly billing, listing Business at $17 per user per month billed yearly against a regular price of $25. Qualifying startups can apply for $3,000 in ClickUp credit with an upgraded Enterprise workspace.",
    summary: "Decide which plan your workspace needs, remembering that ClickUp bills every member of a paid workspace, then switch to yearly billing; startups should check the ClickUp for Startups program and nonprofits should ask support about custom pricing first.",
    best: "The best published ClickUp saving for most teams is yearly billing, which the pricing page says saves up to 33%: Core is $9 and Business $17 per user a month billed yearly, against regular prices of $12 and $25. Funded startups can apply for $3,000 in ClickUp credit, and nonprofits and educators can ask support for custom pricing.",
    related: ["notion", "miro", "asana", "monday"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Unify project tracking, sprint management, documentation, whiteboard brainstorming, and time logging in one configurable platform.", features: ["Customizable workspace views", "ClickUp AI in docs and tasks", "Native time tracking", "Collaborative Docs", "Automations and dashboards"], longDescription: "ClickUp combines tasks, docs, chat, whiteboards, dashboards and time tracking in one workspace, with more than 15 views such as List, Board, Gantt and Calendar. Paid plans add unlimited storage, automations, AI credits and admin controls, and are billed per workspace member. ClickUp's pricing page lists savings of up to 33% on yearly billing, and its startup program offers credit to qualifying funded startups." },
    sources: [
      { label: "ClickUp pricing", url: "https://clickup.com/pricing" },
      { label: "ClickUp for Startups", url: "https://clickup.com/startups" },
      { label: "ClickUp help: nonprofit and education discounts", url: "https://help.clickup.com/hc/en-us/articles/7250693443607-Is-there-a-discount-for-non-profit-or-educational-companies" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 33% with yearly billing (Business $17 per user, regular $25)", terms: "ClickUp's pricing page says Save up to 33% with yearly, and lists Core at $9 and Business at $17 per user per month billed yearly, shown against regular prices of $12 and $25. Enterprise is custom-priced.", sourceUrl: "https://clickup.com/pricing" },
      { type: "Organization offer", saving: "$3,000 in ClickUp credit with an Enterprise workspace for startups", terms: "ClickUp for Startups gives qualifying startups $3,000 in ClickUp credit with an upgraded Enterprise workspace and onboarding resources. Startups must be affiliated with an approved funding partner, have raised no more than a Series B, be incorporated less than 5 years ago and be new to ClickUp or on Free Forever.", sourceUrl: "https://clickup.com/startups" },
      { type: "Nonprofit discount", saving: "Custom pricing for some nonprofits and educators, by request", terms: "ClickUp's help center says it sometimes offers discounts to certain non-profit organizations and educators, and asks them to contact support about customised pricing. No amount is published.", sourceUrl: "https://help.clickup.com/hc/en-us/articles/7250693443607-Is-there-a-discount-for-non-profit-or-educational-companies" },
    ],
    options: [
      ["Yearly Core or Business", "Teams settled on ClickUp for the year", "Every workspace member is billed, so count seats carefully"],
      ["ClickUp for Startups", "Funded startups under five years old", "Must come through an approved funding partner"],
      ["Nonprofit or educator request", "Charities and educators on a tight budget", "No published amount; contact support before buying"],
    ],
    sections: [
      ["Reading the yearly saving", "ClickUp's pricing page defaults to yearly billing and shows each plan's yearly per-user price beside a regular price: Core at $9 against $12, and Business at $17 against $25. That is where the up to 33% figure comes from, with Business giving the larger cut. Enterprise is quoted by sales. Because the yearly figure is per user per month paid upfront for the year, multiply it by your full member count and twelve to see the real commitment."],
      ["Every member counts toward the bill", "ClickUp charges paid plans per member across the whole workspace, so adding a person mid-year adds a seat to the bill. The pricing FAQ explains how added paid users are billed and what happens with multiple workspaces, so check those answers for your setup. Before upgrading, clean out former staff and decide which outside collaborators really need membership, because trimming seats often saves more than the billing discount."],
      ["ClickUp for Startups", "The startup program offers $3,000 in ClickUp credit, an Enterprise workspace and onboarding resources. Eligibility is specific: your company must be affiliated with one of ClickUp's approved funding partners, have raised at most a Series B, have been incorporated less than five years ago, and be new to ClickUp or still on Free Forever. Accelerators and VCs can apply to become funding partners. Read the program's terms to see how the credit is applied and what renews afterwards."],
      ["Nonprofits and educators", "ClickUp has no published nonprofit price list. Its help center says it sometimes offers discounts to certain non-profit organisations and educators and asks them to contact support to discuss customised pricing. Make that request before paying for a yearly plan, and ask for any agreed discount in writing, including whether it applies to future invoices at renewal or only the first term. Students can start on Free Forever, which ClickUp describes as needing no credit card."],
      ["Money-back guarantee and AI add-ons", "The pricing page advertises a 100% money-back guarantee, though the refund conditions sit in a collapsed FAQ, so check them before relying on it for a yearly purchase. Paid plans include monthly AI credit allowances that differ by tier, pooled across the workspace. Compare the included credits with how much your team will actually use AI before choosing Business purely for its larger allowance, since the upgrade raises every seat."],
    ],
    redeem: [
      "Choose Core or Business on ClickUp's pricing page and keep the toggle on yearly billing.",
      "Startups: apply through an approved funding partner for the ClickUp for Startups credit before upgrading.",
      "Nonprofits and educators: contact ClickUp support to ask about customised pricing before paying.",
      "Before renewal, remove inactive members so the next invoice only covers active seats.",
    ],
    eligibility: [
      ["Yearly billing", "Any customer on Core or Business who pays annually."],
      ["Startup credit", "Approved funding partner affiliation, no later than Series B, incorporated under five years, new to ClickUp or on Free Forever."],
      ["Nonprofit or educator pricing", "Selected nonprofits and educators at ClickUp's discretion, by contacting support."],
    ],
    troubleshooting: [
      ["Your startup application stalls", "ClickUp requires affiliation with an approved funding partner; ask your accelerator or VC whether they are in the program."],
      ["Your bill rose after inviting colleagues", "Paid plans bill each workspace member; review membership and remove people who no longer need access before the next invoice."],
    ],
    notes: [
      "ClickUp pricing page (reviewed 2026-12-22): Save up to 33% with yearly; Core $9 and Business $17 per user per month billed yearly, shown against regular prices of $12 and $25; 100% Money-back Guarantee banner.",
      "ClickUp for Startups page: qualifying startups receive $3,000 in ClickUp credit with an upgraded Enterprise workspace.",
    ],
    faqs: [
      ["Does ClickUp offer an annual discount?", "Yes. ClickUp's pricing page says you save up to 33% with yearly billing; Business is listed at $17 per user a month billed yearly against a regular $25."],
      ["Does ClickUp have a nonprofit discount?", "ClickUp says it sometimes offers discounts to certain nonprofits and educators and asks them to contact support for customised pricing; no fixed amount is published."],
      ["Is there a ClickUp startup program?", "Yes. ClickUp for Startups offers qualifying funded startups $3,000 in ClickUp credit with an upgraded Enterprise workspace."],
    ],
  },
  {
    slug: "miro", name: "Miro", url: "https://miro.com/pricing/",
    searchTitle: "Miro Discount: 20% Off Yearly, 30% for Nonprofits",
    meta: "Miro savings checked on official pages: 20% off yearly billing, 30% off for nonprofits, 3 months free Business for startups and free education plans.",
    intro: "Miro's pricing page says annual billing saves 20% over monthly, with Starter at $8 and Business at $20 per member per month billed yearly. Nonprofits get a 30% discount on paid plans, startups can get Miro Business and Miro AI free for 3 months, and students and educators can use Miro free.",
    summary: "Check the program routes first, since nonprofits, startups, students and educators all have their own Miro offers, then pick the smallest paid plan your team needs and pay yearly.",
    best: "For most paying teams, the best published Miro saving is yearly billing, which saves 20%: Starter is $8 and Business $20 per member a month billed yearly. Nonprofits can add a 30% discount on top, which Miro says gives about 50% off combined, and eligible startups get Business plus Miro AI free for 3 months, or up to 6 months through a partner.",
    related: ["figma", "clickup", "slack", "notion"],
    profile: { isNew: false, categorySlug: "productivity", pricingModel: "Freemium", description: "Infinite collaborative visual canvas for sprint retrospectives, system architecture diagrams, user journey maps, product roadmaps, and wireframing.", features: ["Infinite collaborative canvas", "Technical diagramming shape packs", "Miro AI for mind maps and summaries", "Voting, timers and workshop tools", "Jira, Confluence and Figma integrations"], longDescription: "Miro is a visual collaboration platform built around an infinite whiteboard for brainstorming, diagramming, workshops and planning, with templates, data tables, prototypes and AI features. A free plan covers three editable boards, and Starter, Business and Enterprise plans add unlimited boards, guests, security and AI credits. Miro's pricing page lists 20% off for annual billing, and it runs separate programs for nonprofits, startups and education." },
    sources: [
      { label: "Miro pricing and FAQ", url: "https://miro.com/pricing/" },
      { label: "Miro for Nonprofit Organizations", url: "https://miro.com/npo/" },
      { label: "Miro Startup Program", url: "https://miro.com/startups/" },
      { label: "Miro for education", url: "https://miro.com/education-whiteboard/" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save 20% with yearly billing (Starter $8, Business $20 per member a month)", terms: "Miro's pricing page shows a Yearly (save 20%) toggle and its FAQ says annual billing saves 20% over monthly. Starter is $8 and Business $20 per member per month billed yearly; Enterprise is custom-priced from 30 members.", sourceUrl: "https://miro.com/pricing/" },
      { type: "Nonprofit discount", saving: "30% off any paid Miro plan for nonprofits", terms: "Miro for NPOs gives eligible nonprofits a 30% discount on any paid plan, which Miro says can be combined with the 20% annual discount for about 50% off. You send documentation proving eligibility and receive a promo code; approval takes up to 10 days.", sourceUrl: "https://miro.com/npo/" },
      { type: "Organization offer", saving: "Miro Business and Miro AI free for 3 months for startups", terms: "Miro's startup program gives eligible startups Business plus Miro AI free for 3 months, applied for through a partner, and up to 25% off Miro Enterprise for venture-backed startups with at least 10 licenses. Eligible startups are not paying Miro customers and have fewer than 100 employees.", sourceUrl: "https://miro.com/startups/" },
      { type: "Education offer", saving: "Free Student plan for 2 years and free Educator plan", terms: "Miro's education page offers students a free plan for 10 team members for 2 years, and educators a free plan for 100 team members that is free forever, by application.", sourceUrl: "https://miro.com/education-whiteboard/" },
    ],
    options: [
      ["Yearly Starter or Business", "Teams using Miro every week", "20% saving needs a year of seats paid upfront"],
      ["Nonprofit promo code", "Registered nonprofit organisations", "30% off, stackable with annual billing"],
      ["Startup or education plan", "Startups through partners, students and educators", "Startup offer is time-limited; Student plan lasts 2 years"],
    ],
    sections: [
      ["Yearly billing and the 14-day trial", "Miro's pricing page says annual billing saves 20% over monthly, with Starter at $8 and Business at $20 per member per month billed yearly. If you are unsure which plan fits, Miro lets you try Business free for 14 days before deciding. Members consume paid seats, while guests and visitors have more limited access depending on plan. Plans auto-renew, so cancel before the renewal date if you do not want the next period charged."],
      ["Nonprofits can stack two discounts", "Miro's nonprofit page offers a 30% discount on any paid plan to eligible nonprofit organisations, and says it may be combined with the standard 20% annual discount for about 50% off in total. You apply by sending documentation proving eligibility, and Miro replies with a promo code; applications are approved within 10 days. The discount can continue indefinitely while the account stays active, though Miro may ask you to re-verify nonprofit credentials at any time."],
      ["The startup program", "Miro's startup page offers Business plus Miro AI free, worth up to $12,000, to startups that are not paying Miro customers, have fewer than 100 employees and have a business website and company-domain email. You get it through a partner accelerator, VC or startup community: find your partner, ask for its application link and prove the affiliation. The pricing FAQ adds that partner routes can extend the free period to up to 6 months, with up to 100 licenses."],
      ["Enterprise discount for growing startups", "For venture-backed startups ready for Miro Enterprise, the startup page lists up to 25% off, with a minimum of 10 licenses, arranged by contacting Miro. Enterprise brings SSO, SCIM provisioning, data residency and admin controls for AI, and is otherwise custom-priced from 30 members. Ask how the discount applies at renewal, because the page does not say whether it continues past the first contract term."],
      ["Free plans for students and educators", "Miro's education page lets students apply for a free Student plan with 10 team members for 2 years, and educators a free Educator plan with 100 team members that stays free. Both include unlimited boards and Miro AI credits per team. Institutions can ask about a campus-wide plan with SSO and advanced administration. These are applications rather than coupons, so apply with your school details instead of signing up for a paid plan first."],
    ],
    redeem: [
      "Check whether you qualify for Miro's nonprofit, startup or education offers before buying a plan.",
      "Apply through the relevant page: documentation for nonprofits, a partner link for startups, or the education form.",
      "Otherwise choose Starter or Business on the pricing page with yearly billing, using the 14-day Business trial if unsure.",
      "Plans auto-renew, so review seats before each renewal and cancel ahead of the date if you will not continue.",
    ],
    eligibility: [
      ["Nonprofit discount", "Eligible nonprofit organisations with documentation; Miro decides eligibility and may re-verify."],
      ["Startup offer", "Not a paying Miro customer, fewer than 100 employees, business website and company email, via a partner."],
      ["Education plans", "Students, educators and accredited institutions, by application."],
    ],
    troubleshooting: [
      ["You applied for the nonprofit discount but have no code yet", "Miro says applications are approved within 10 days and the promo code is sent by email."],
      ["Your startup application was declined", "The free offer is distributed through partners; check that your accelerator or VC is in Miro's partner list."],
    ],
    notes: [
      "Miro pricing page (reviewed 2026-12-22): Yearly (save 20%); Starter $8 and Business $20 per member per month billed yearly; Business free for 14 days; startup offer of 3 months free, up to 6 months through a partner.",
      "Miro for NPOs page: 30% discount on any paid plan, combinable with the 20% annual discount for about 50% off; approval within 10 days.",
      "Miro Startup Program page: up to 25% off Miro Enterprise for venture-backed startups; free Business plus Miro AI worth up to $12,000.",
      "Miro education page: Student plan free for 2 years; Educator plan free.",
    ],
    faqs: [
      ["Does Miro have a nonprofit discount?", "Yes. Miro gives eligible nonprofits 30% off any paid plan, and says it can be combined with the 20% annual discount for about 50% off in total."],
      ["Is Miro free for students?", "Yes. Students can apply for a free Miro Student plan for 2 years, and educators for a free Educator plan, on Miro's education page."],
      ["Does Miro offer a startup discount?", "Eligible startups can get Miro Business and Miro AI free for 3 months through a partner, and venture-backed startups can get up to 25% off Enterprise."],
    ],
  },
  {
    slug: "webflow", name: "Webflow", url: "https://webflow.com/pricing",
    searchTitle: "Webflow Discount: Save Up to 40% on Yearly Site Plans",
    meta: "Webflow pricing checked on the official page: save up to 40% with yearly billing, with Basic at $15 and Premium at $25 a month, plus a nonprofit offer.",
    intro: "Webflow's pricing page says yearly billing saves up to 40%, with the Basic site plan at $15 and the Premium site plan at $25 a month billed yearly. Its help center also describes a nonprofit promo code for a new annual Premium Site plan.",
    summary: "Design on the free Starter plan, buy a site plan billed yearly only when the site goes live, and if you run a nonprofit, request the promo code before purchasing so you are not stuck with a full-price plan.",
    best: "The best published Webflow saving for most site owners is yearly billing, which Webflow says saves up to 40%: Basic costs $15 and Premium $25 a month billed yearly. Eligible nonprofits can request a promo code for a new annual Premium Site plan; it works only on new plans, so apply before buying rather than after.",
    related: ["framer", "squarespace", "wix", "netlify"],
    profile: { isNew: false, categorySlug: "design", pricingModel: "Freemium", description: "Webflow is a visual website builder with CMS, hosting and design tools, with a free Starter workspace and paid site plans.", features: ["Visual site designer", "Webflow CMS", "Managed hosting", "Interactions and animations", "AI site building"], longDescription: "Webflow lets designers and marketers build production websites visually, with a CMS, hosting, animations and collaboration tools. Site plans are priced per site and cost less with yearly billing, while workspace plans cover team seats. A free Starter workspace lets you design before paying, and eligible nonprofits can get a discount on a Premium Site plan." },
    sources: [
      { label: "Webflow pricing", url: "https://webflow.com/pricing" },
      { label: "Webflow help: Nonprofit Organization (NPO) discount", url: "https://help.webflow.com/hc/en-us/articles/33961230168467-Nonprofit-Organization-NPO-discount" },
      { label: "Webflow help: Webflow for startups discount", url: "https://help.webflow.com/hc/en-us/articles/33961217659923-How-to-redeem-your-Webflow-for-startups-discount" },
    ],
    savings: [
      { type: "Annual billing", saving: "Save up to 40% with yearly billing (Basic $15, Premium $25 a month)", terms: "Webflow's pricing page toggles to Yearly (Save up to 40%) and lists the Basic site plan at $15 and the Premium site plan at $25 per month billed yearly, in USD per site. Ecommerce and workspace plans are also cheaper per month when billed yearly.", sourceUrl: "https://webflow.com/pricing" },
    ],
    options: [
      ["Free Starter plan", "Designing and testing before launch", "webflow.io domain only, with page and bandwidth limits"],
      ["Yearly Basic or Premium site plan", "Live sites on a custom domain", "Basic has no CMS; Premium adds the CMS and more bandwidth"],
      ["Nonprofit Premium Site promo code", "Organisations with proof of nonprofit status", "New annual Premium Site plans only; apply before buying"],
    ],
    sections: [
      ["What the yearly saving covers", "Webflow's pricing page lists Basic at $15 a month and Premium at $25 a month when billed yearly, and says yearly billing saves up to 40%. Basic suits simple sites without a CMS, with up to 300 static pages and 10 GB of bandwidth, while Premium adds the Webflow CMS, site search and higher bandwidth tiers. Prices are per site, so an agency running several client sites pays for each one separately."],
      ["The nonprofit Premium Site discount", "Webflow's help center says eligible nonprofits can get 50% off a new Premium Site plan billed yearly, for 12 months from the day the promo code is used. It does not apply to other site plans, platform, ecommerce or workspace plans, or add-ons, and is limited to one discount per workspace per 12 months. You apply with an official document such as an IRS determination letter or charity registration certificate, and Webflow says it decides within one business day."],
      ["Do not cancel a live site in a hurry", "The nonprofit code only works when buying a new annual Premium Site plan, and support cannot add it to an existing plan. If your site already has a paid plan, the help article warns that cancelling forfeits unused time without credit and takes the site offline until the new plan is bought and the domain reconnected. Its advice is to wait until the current plan is about to renew, then apply and buy the discounted plan."],
      ["What happens when the 12 months end", "According to Webflow's help article, the discounted Premium Site plan renews automatically after 12 months at full price, without the nonprofit discount. To keep saving, you must cancel before renewal, submit a new application and buy a new annual plan with a fresh code, which again means the site goes offline briefly. Plan that changeover for a quiet period and have your verification document ready in advance."],
      ["Startups and workspace seats", "Webflow's help center says its Webflow for Startups program closed to new applicants on June 30, 2026; existing participants keep their committed terms and then move to standard plans. Separately, Webflow charges workspace seats apart from site plans, with full seats priced per month billed yearly. A freelancer or small team often needs only one site plan and the free workspace, so add paid seats only when several people must edit at once."],
    ],
    redeem: [
      "Build and test the site on Webflow's free Starter plan before paying anything.",
      "Nonprofits: submit the nonprofit discount request form with proof of status and wait for the promo code.",
      "Buy the site plan with yearly billing, adding the nonprofit promo code at checkout if you have one.",
      "Diarise the renewal, as the nonprofit discount ends after 12 months and the plan then renews at full price.",
    ],
    eligibility: [
      ["Yearly billing", "Any customer buying a site, ecommerce or workspace plan billed yearly."],
      ["Nonprofit discount", "Organisations engaged in charitable, religious, educational, scientific or similar work, with an official verification document."],
      ["Nonprofit plan limits", "New annual Premium Site plans only; one discount per workspace per 12 months."],
    ],
    troubleshooting: [
      ["The nonprofit promo code will not apply", "It only works on a new annual Premium Site plan at checkout; support cannot add it to an existing plan."],
      ["You want the startup program", "Webflow closed its startup program to new applications on June 30, 2026; use the free Starter plan and yearly billing instead."],
    ],
    notes: [
      "Webflow pricing page (reviewed 2026-12-22): Yearly (Save up to 40%); Basic $15 and Premium $25 per month billed yearly, per site, in USD.",
      "Webflow pricing page: ecommerce plans from $29 a month billed yearly; full workspace seats $39 per month billed yearly.",
    ],
    faqs: [
      ["Does Webflow have an annual discount?", "Yes. Webflow's pricing page says yearly billing saves up to 40%, listing Basic at $15 and Premium at $25 a month billed yearly."],
      ["Does Webflow offer a nonprofit discount?", "Yes. Webflow's help center describes a promo code for eligible nonprofits on a new annual Premium Site plan, valid for 12 months and then renewing at full price."],
      ["Is there a Webflow startup program?", "Not for new applicants. Webflow's help center says the Webflow for Startups program closed on June 30, 2026, and existing participants keep their committed terms."],
    ],
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_13: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
