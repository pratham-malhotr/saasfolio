import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// December batch 41: well-known brands that had no guide yet, researched on each vendor's
// own pages on 2026-12-28. A working code is named only after our guest cart accepted it.
const REVIEWED_AT = "2026-12-28";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    "slug": "writesonic",
    "name": "Writesonic",
    "url": "https://writesonic.com/pricing",
    "searchTitle": "Writesonic Discount: Save 20% Yearly on AI Search Plans",
    "meta": "Writesonic discount guide: yearly billing saves 20%, or $240 on Essentials. Check the 7-day trial, agency prices and refund window first.",
    "intro": "Writesonic began as an AI writer. Its current plans are for tracking and improving how a brand appears in AI search, so check that it is still the product you want.",
    "summary": "Run the 7-day trial with real prompts. Take the yearly price only after you know how many prompts and projects you need.",
    "best": "The best Writesonic discount is annual billing, which saves 20%. Essentials falls from $99 to $79 a month, a saving of $240 a year. Pro saves $600 and Scale saves $1,200. It suits marketing teams that will track AI search results all year. Start with the 7-day trial. Cancellation takes effect at the end of the billing cycle, so act before the yearly renewal.",
    "related": ["promptwatch", "rankscale", "copy-ai", "outrank"],
    "profile": {
      "isNew": false,
      "categorySlug": "ai-tools",
      "pricingModel": "Free Trial",
      "description": "Writesonic is an AI search visibility platform that tracks brand mentions in AI answers and suggests fixes.",
      "features": [
        "AI search tracking",
        "Ranked action list",
        "Sentiment and citation reports",
        "Prompt research",
        "SEO technical audits"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 20% with yearly billing",
        "terms": "The pricing page lists savings of $240 a year on Essentials, $600 on Pro and $1,200 on Scale. The year is billed at once.",
        "sourceUrl": "https://writesonic.com/pricing"
      },
      {
        "type": "Team discount",
        "saving": "Agency plans cost 20% less when paid yearly",
        "terms": "Launch is $150 a month and Studio is $250 a month before the yearly saving. Both can be bought online by agencies.",
        "sourceUrl": "https://writesonic.com/pricing/agencies"
      }
    ],
    "options": [
      [
        "Essentials",
        "One brand in one country",
        "$79 a month billed annually, or $99 monthly"
      ],
      [
        "Pro",
        "Two projects and three countries",
        "$199 a month billed annually"
      ],
      [
        "Scale",
        "Online shops and larger brands",
        "$399 a month billed annually"
      ],
      [
        "Agency Launch",
        "Agencies with a few clients",
        "$150 a month, or 20% less paid yearly"
      ]
    ],
    "sections": [
      [
        "Writesonic pricing in full-year totals",
        "The pricing page shows monthly rates, but annual plans are billed for the year. That means $948 for Essentials, $2,388 for Pro and $4,788 for Scale. Essentials tracks 50 prompts, Pro tracks 150 and Scale tracks 350. Per prompt, a year costs about $18.96, $15.92 and $13.68. The larger plan is only cheaper if you really use the extra prompts."
      ],
      [
        "Yearly or monthly for a first project?",
        "Monthly Essentials costs $99, or $1,188 over a year. The annual plan saves $240 of that. But a one-time check of your AI visibility may need only two or three months. Three monthly payments cost $297, far less than $948. Annual billing becomes cheaper from the tenth month, because ten payments of $99 come to $990."
      ],
      [
        "Student, nonprofit and startup discounts",
        "An old Writesonic blog post mentions a discount for students and nonprofits. It was written before the current plans, so ask sales if it still exists. The startup page describes plans for small teams, but we found no startup price or credit there. Every plan includes unlimited team members. A small organization can therefore share one Essentials account and not pay for more seats."
      ],
      [
        "Trial, cancellation and 7-day refund",
        "The trial lasts 7 days. Writesonic's pages disagree on whether it needs a card, so read the signup form. The pricing page also gives a 7-day refund with no questions asked, and the terms limit it to the first purchase. Agency and enterprise plans bought by order form are not refundable. After that, cancelling stops the next cycle only."
      ],
      [
        "Writesonic vs Jasper",
        "Choose by the job. Jasper is mainly a writing tool for marketing teams that produce a lot of content. Writesonic now sells the answer to another question: does an AI assistant mention my brand, and what should I fix? If you only need blog posts or ad text, the tracking features are an expensive extra. Write down your main task before you compare."
      ],
      [
        "Do not pay for prompts you never read",
        "Group similar questions before you add them. Ten versions of one question use ten of the 50 prompts on Essentials. Start with the questions that buyers ask before a purchase. Pro is worth its price when you need a second project or a second country. Fact-checking and shopping results begin on Scale, so check that need before you upgrade."
      ]
    ],
    "redeem": [
      "List the buyer questions, countries and brands that you need to track.",
      "Start the 7-day trial and read whether a card is required.",
      "Switch the pricing page to Annual and compare the full-year totals.",
      "Pay, test within the 7-day refund window, and note when to cancel before renewal."
    ],
    "eligibility": [
      [
        "Yearly discount",
        "Every self-serve customer who pays for a year."
      ],
      [
        "Agency plans",
        "Agencies with client projects. Partner plans from $500 a month need a call."
      ],
      [
        "Refund",
        "The first self-serve purchase, if you ask within 7 days."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot find the old AI writer plans",
        "The current pricing page sells AI search plans. Ask support which plan includes the writing tool you need."
      ],
      [
        "You are close to the prompt limit",
        "Remove duplicates first. If you still need more than 50, compare Pro with 150 prompts."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Essentials at $79, Pro at $199 and Scale at $399 a month, billed annually.",
      "On 2026-12-28, Writesonic offered a 7-day trial and listed 50 tracked prompts on Essentials and 150 on Pro."
    ],
    "faqs": [
      [
        "Is there a Writesonic promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is annual billing, which takes 20% off. Shared chat pages on the Writesonic site show codes for other products, not for Writesonic."
      ],
      [
        "Is Writesonic free?",
        "Not in the long term. The current pricing page shows a 7-day free trial and paid plans from $79 a month billed annually. Older pages mention a free writing plan, but it is not on the pricing page now."
      ],
      [
        "How much does Writesonic cost per month?",
        "Essentials costs $99 when billed monthly, or $79 a month when billed annually. Pro is $199 and Scale is $399 a month on annual billing. Enterprise has a custom price and is billed yearly."
      ],
      [
        "Can I get a refund from Writesonic?",
        "Yes, within a short time. Writesonic lists a 7-day refund, and its terms apply it to the first self-serve purchase. Agency and enterprise plans bought by order form are not refundable."
      ]
    ],
    "sources": [
      {
        "label": "Writesonic pricing",
        "url": "https://writesonic.com/pricing"
      },
      {
        "label": "Writesonic agency pricing",
        "url": "https://writesonic.com/pricing/agencies"
      },
      {
        "label": "Writesonic terms",
        "url": "https://writesonic.com/legal/terms"
      },
      {
        "label": "Writesonic for startups",
        "url": "https://writesonic.com/startups"
      }
    ]
  },
  {
    "slug": "thrivecart",
    "name": "ThriveCart",
    "url": "https://thrivecart.com/products/pricing/",
    "searchTitle": "ThriveCart Discount: Yearly Price vs $495 Lifetime",
    "meta": "ThriveCart discount guide: compare $47 monthly, $444 yearly and $495 lifetime, use the 30-day trial, and see the special deal for schools.",
    "intro": "ThriveCart is a checkout, funnel and course tool for people who sell online. It now has monthly and yearly plans, while a one-time Standard price is still listed.",
    "summary": "Test with the trial first. Then compare one year at $444 with the $495 lifetime option and the features that lifetime leaves out.",
    "best": "The best ThriveCart discount for a long-term seller is the $495 lifetime Standard plan, because one year of the same plan costs $444. Video hosting and AI tools still need a subscription. For Pro+, annual billing costs $804 a year against $87 a month. Start with the 30-day trial. Subscriptions are not refunded for a started period, so cancel before the renewal date.",
    "related": ["sellfy", "teachable", "samcart", "kajabi"],
    "profile": {
      "isNew": false,
      "categorySlug": "ecommerce",
      "pricingModel": "Free Trial",
      "description": "ThriveCart is a checkout and sales funnel platform for courses, digital products and subscriptions.",
      "features": [
        "High-converting checkouts",
        "Order bumps and upsells",
        "Course hosting",
        "Affiliate management",
        "Subscription billing"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Standard: $444 a year instead of $47 a month",
        "terms": "Pro+ is $804 a year instead of $87 a month. The year is paid at once, and a started period is generally not refunded.",
        "sourceUrl": "https://support.thrivecart.com/help/what-are-the-current-plan-tiers-and-subscription-options/"
      },
      {
        "type": "Education offer",
        "saving": "Special deal for schools and registered charities",
        "terms": "Fill in the form and upload a document that shows your status. ThriveCart does not publish the price on the page.",
        "sourceUrl": "https://pages.thrivecart.com/57307/nonprofit-pricing/"
      }
    ],
    "options": [
      [
        "Standard subscription",
        "New sellers with a few products",
        "$47 a month, or $444 a year"
      ],
      [
        "Standard lifetime",
        "Sellers who will stay for more than a year",
        "$495 once, listed for a limited time"
      ],
      [
        "Pro+",
        "Sellers who need tax tools and several order bumps",
        "$87 a month, or $804 a year"
      ],
      [
        "Enterprise",
        "High-volume sellers who want setup help",
        "Custom quote"
      ]
    ],
    "sections": [
      [
        "ThriveCart pricing: three ways to pay",
        "Standard costs $47 a month, $444 a year or $495 once. Pro+ costs $87 a month or $804 a year. Older ThriveCart articles still describe a one-time Pro upgrade, but the help centre says its sale ended in 2025. Ignore those old totals when you compare. The payment processor, such as Stripe or PayPal, charges its own fees on top of any plan."
      ],
      [
        "Is the $495 lifetime plan the better deal?",
        "Twelve monthly payments for Standard add up to $564. The yearly plan costs $120 less. The lifetime plan costs only $51 more than one year, so it pays for itself early in the second year. There is a limit. ThriveCart says native video hosting and AI features need an ongoing subscription. A course seller should check that point before paying once."
      ],
      [
        "Pro+ for a year: do you need it?",
        "Pro+ on monthly billing costs $1,044 a year, against $804 when paid yearly. That keeps $240. Yet it still costs $360 more than yearly Standard. The homepage lists multiple order bumps, sales tax automation, coupons and tracking under Pro+. Start on Standard if you sell one course. Move up when a missing feature costs you real sales."
      ],
      [
        "Schools, charities and students",
        "ThriveCart has a form for schools and registered charities. You give the organization name and upload proof, and support replies with the deal. No figure is public, so ask for the renewal price too. We found no student or startup discount on its pages. A student with a first product can use the 30-day trial to prepare a sale."
      ],
      [
        "Trial, cancelling and refunds",
        "ThriveCart says monthly plans have a 30-day free trial. You can cancel a subscription at any time to stop future charges, but the current period is not refunded unless the law requires it. Lifetime purchases follow another rule: a refund request must arrive within 7 days and meet other conditions. Read them before you spend $495."
      ],
      [
        "Avoid the 0.5% platform fee, and compare Gumroad",
        "From October 8, 2026, ThriveCart adds 0.5% to sales made through its older Stripe connections. On $10,000 of sales, that is $50. Stripe Connect+ does not have this fee, so use it for a new account. Gumroad works in another way, with fees linked to sales and no big first payment. It can suit a seller who has no regular income yet."
      ]
    ],
    "redeem": [
      "Start the 30-day trial and build one real checkout page.",
      "Connect Stripe through Connect+ to avoid the 0.5% platform fee.",
      "Compare the yearly, lifetime and Pro+ totals with the features you used.",
      "Pay for your choice, save the refund terms, and set a renewal reminder."
    ],
    "eligibility": [
      [
        "Free trial",
        "30 days, described for monthly plans."
      ],
      [
        "School or charity deal",
        "A form and a document that proves your organization's status."
      ],
      [
        "Lifetime plan",
        "Standard only, listed at $495 for a limited time."
      ]
    ],
    "troubleshooting": [
      [
        "You see a 0.5% fee on Stripe sales",
        "Check if your account uses Stripe Legacy or Stripe Enhanced. Ask support about moving to Connect+, including old subscriptions."
      ],
      [
        "You cannot find the lifetime option",
        "It is listed for a limited time. Ask ThriveCart support if it is still sold before you start a yearly plan."
      ]
    ],
    "notes": [
      "The vendor's pages (reviewed 2026-12-28) say Standard costs $47 a month, $444 a year or $495 once, and Pro+ costs $87 a month or $804 a year.",
      "On 2026-12-28, ThriveCart's help centre listed a 0.5% fee on older Stripe connections, in effect since October 8, 2026."
    ],
    "faqs": [
      [
        "Is there a ThriveCart coupon code?",
        "We found no working public code to list on 28 December 2026. A summer code on ThriveCart's blog has expired. The savings to use are the $444 yearly price or the $495 lifetime plan for Standard."
      ],
      [
        "Does ThriveCart have a free trial?",
        "Yes. ThriveCart says its monthly plans come with a 30-day free trial. We did not find a permanent free plan. Check at signup whether a card is needed and on which day the first charge happens."
      ],
      [
        "Is ThriveCart a merchant of record?",
        "An older ThriveCart page says no: you connect your own payment processor. That usually leaves sales tax duties with you, the seller. Ask ThriveCart for the current position and speak to a tax adviser if you are not sure."
      ],
      [
        "How much is ThriveCart Pro+?",
        "Pro+ costs $87 a month or $804 a year. Paying yearly saves $240 over twelve monthly payments. The old one-time Pro upgrade is no longer sold, so ignore articles that still show that price."
      ]
    ],
    "sources": [
      {
        "label": "ThriveCart plan tiers",
        "url": "https://support.thrivecart.com/help/what-are-the-current-plan-tiers-and-subscription-options/"
      },
      {
        "label": "ThriveCart schools and charities",
        "url": "https://pages.thrivecart.com/57307/nonprofit-pricing/"
      },
      {
        "label": "ThriveCart application fees",
        "url": "https://support.thrivecart.com/help/what-are-thrivecart-application-fees/"
      },
      {
        "label": "ThriveCart terms",
        "url": "https://legal.thrivecart.com/platform/terms/"
      }
    ]
  },
  {
    "slug": "uptimerobot",
    "name": "UptimeRobot",
    "url": "https://uptimerobot.com/pricing/",
    "searchTitle": "UptimeRobot Discount: Free Plan, Yearly and Nonprofit",
    "meta": "UptimeRobot discount guide: 50 free monitors, Team at $35 a month on yearly billing, and sponsored plans for charities and open-source projects.",
    "intro": "UptimeRobot checks websites, servers and APIs, and sends an alert when one stops working. Many small sites do not need a paid plan, so start with what is free.",
    "summary": "Stay on Free if a check every 5 minutes is enough. Pay yearly when you need faster checks or team seats.",
    "best": "The best UptimeRobot discount for a nonprofit, charity or open-source project is a sponsored plan, which gives premium features at no cost for a year. Other users save with annual billing: Team costs $420 a year instead of $41 a month. The free plan already covers 50 monitors, even for commercial sites. New subscriptions have a 14-day money-back guarantee, and you can turn off renewal at any time.",
    "related": ["hyperping", "healthchecks-io", "checkly", "instatus"],
    "profile": {
      "isNew": true,
      "categorySlug": "dev-tools",
      "pricingModel": "Freemium",
      "description": "UptimeRobot monitors websites, servers and APIs and sends alerts when they go down.",
      "features": [
        "Website and API checks",
        "Cron job monitoring",
        "Status pages",
        "SSL and domain alerts",
        "Multi-location checks"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Team: $35 a month billed yearly instead of $41",
        "terms": "The yearly bill for Team is $420. Solo starts at $108 a year and Scale starts at $780 a year on the pricing page.",
        "sourceUrl": "https://uptimerobot.com/pricing/"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Sponsored plan at no cost for approved projects",
        "terms": "For nonprofits, charities and open-source projects that need more than Free. It lasts a year, and you can then apply again.",
        "sourceUrl": "https://uptimerobot.com/sponsorship/"
      }
    ],
    "options": [
      [
        "Free",
        "Personal and commercial sites with simple needs",
        "$0 for 50 monitors, checked every 5 minutes"
      ],
      [
        "Solo",
        "One person who needs 60-second checks",
        "From $10 a month, or $108 a year, for 10 monitors"
      ],
      [
        "Team",
        "Small teams with production services",
        "$41 a month, or $420 a year, for 100 monitors"
      ],
      [
        "Scale",
        "Larger setups with 15-second checks",
        "From $77 a month, or $780 a year, for 200 monitors"
      ]
    ],
    "sections": [
      [
        "UptimeRobot free plan against Solo",
        "The free plan has 50 monitors, but the lowest Solo price covers only 10. So the first paid step is not about quantity. You pay for a check every 60 seconds instead of every 5 minutes, and for longer data history. An owner with 30 sites needs the larger Solo tier, which UptimeRobot's calculator lists at $228 a year."
      ],
      [
        "Yearly against monthly for each plan",
        "Solo with 10 monitors costs $120 over twelve monthly payments, or $108 yearly. That saves $12. Team costs $492 against $420, a difference of $72. Scale with 200 monitors costs $924 against $780, so you keep $144. The saving is small on Solo. A freelancer who may lose a client soon could pay monthly without much regret."
      ],
      [
        "Free sponsored plans for charities and open source",
        "UptimeRobot sponsors nonprofits, charities and open-source projects. An approved project gets premium features at no cost for one year, and can then apply again. Explain why the free plan is not enough, for example because you need faster checks for a donation page. We found no student or startup discount. Those users can still run the free plan."
      ],
      [
        "Cancel, refund and what happens next",
        "Turn off auto-renewal to cancel. The paid plan works until the billing period ends, then the account moves to Free. Monitors above the free limit of 50 are paused, so export or note your settings first. A refund is possible within 14 days for a new subscription or an upgrade. After that, prepaid fees are normally not returned."
      ],
      [
        "UptimeRobot vs Uptime Kuma",
        "Uptime Kuma is open-source software that you run on your own server. There is no subscription, but you pay for the server and your time. It also needs to run somewhere else, or it will fail together with the site it watches. UptimeRobot runs the checks for you. If you enjoy managing servers, Kuma is a fair choice for private services."
      ],
      [
        "Pay for fewer monitors, seats and text messages",
        "Many people create a monitor for each page. One check on the homepage and one on the login or payment page often tell you enough. Next, count people. Team includes 3 seats and Scale includes 5. SMS and voice credits do not renew with the plan, so use email or app alerts for small problems and keep text messages for serious ones."
      ]
    ],
    "redeem": [
      "Create a free account and add your most important sites first.",
      "Watch the alerts for two weeks, and note where 5 minutes is too slow.",
      "Apply for sponsorship if you qualify, or compare Annual and Monthly prices.",
      "Check the cart total, then turn off auto-renewal if you need only one term."
    ],
    "eligibility": [
      [
        "Free plan",
        "Personal and commercial projects, with no credit card."
      ],
      [
        "Sponsored plan",
        "Nonprofits, charities and open-source projects, after an application."
      ],
      [
        "Refund",
        "New subscriptions and upgrades, within 14 days of payment."
      ]
    ],
    "troubleshooting": [
      [
        "Solo allows fewer monitors than your free account",
        "The lowest Solo tier has 10 monitors. Select the 50-monitor tier and check its yearly price before you upgrade."
      ],
      [
        "Some monitors stopped after a plan ended",
        "The account is on Free again and only 50 monitors can run. Delete old checks or choose a paid tier."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists yearly prices from $108 for Solo, $420 for Team and from $780 for Scale.",
      "On 2026-12-28, UptimeRobot's free plan included 50 monitors with a 5-minute interval, for personal and commercial projects."
    ],
    "faqs": [
      [
        "Is there an UptimeRobot coupon code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, which brings Team to $420 instead of $492 for twelve monthly payments. Charities can apply for a sponsored plan."
      ],
      [
        "Is UptimeRobot free for commercial use?",
        "Yes. The pricing page says the free plan is good for personal and commercial projects. It includes 50 monitors with a check every 5 minutes, and no credit card is needed to register."
      ],
      [
        "How much does UptimeRobot cost?",
        "Solo starts at $10 a month or $108 a year. Team is $41 a month or $420 a year. Scale starts at $77 a month or $780 a year. Prices at checkout may differ by region."
      ],
      [
        "Does UptimeRobot give a discount for referrals?",
        "No price reduction is listed. Its referral program gives prizes such as merchandise when the people you invite buy a paid plan. Choose yearly billing or the free plan if your aim is a lower bill."
      ]
    ],
    "sources": [
      {
        "label": "UptimeRobot pricing",
        "url": "https://uptimerobot.com/pricing/"
      },
      {
        "label": "UptimeRobot sponsorship",
        "url": "https://uptimerobot.com/sponsorship/"
      },
      {
        "label": "UptimeRobot cost calculator",
        "url": "https://uptimerobot.com/free-tools/self-hosting-cost-calculator/"
      },
      {
        "label": "UptimeRobot referral program",
        "url": "https://uptimerobot.com/referral/"
      }
    ]
  },
  {
    "slug": "sync-com",
    "name": "Sync.com",
    "url": "https://www.sync.com/pricing-individual/",
    "searchTitle": "Sync.com Discount: Yearly Prices and the Renewal Cost",
    "meta": "Sync.com discount guide: compare yearly and monthly storage prices, see what a first-year offer costs at renewal, and avoid losing files when you cancel.",
    "intro": "Sync.com is end-to-end encrypted cloud storage for one person or a team. The first bill can be much lower than the second, so this guide shows both.",
    "summary": "Pick yearly billing only for the storage you need, write down the regular price, and copy your files before you cancel.",
    "best": "The best Sync.com discount for a team is annual billing, which cuts Teams 1TB from $8 to $6 per user each month. For one person, Personal 2TB is regularly $8 a month on annual billing or $10 on monthly billing. New buyers may also see a lower first-year price. That price ends after the first year, and the plan then renews at the regular rate.",
    "related": ["dropbox", "box", "google-workspace", "microsoft-365"],
    "profile": {
      "isNew": true,
      "categorySlug": "security",
      "pricingModel": "Freemium",
      "description": "Sync.com is end-to-end encrypted cloud storage for backing up, syncing and sharing files.",
      "features": [
        "End-to-end encryption",
        "File history and recovery",
        "Password protected sharing",
        "Team shared folders",
        "Desktop and mobile apps"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Teams 1TB: $6 per user a month yearly, or $8 monthly",
        "terms": "Billed for the full year at once. Teams plans need at least 3 users, and taxes may be added.",
        "sourceUrl": "https://www.sync.com/pricing/"
      },
      {
        "type": "Annual billing",
        "saving": "Personal 2TB: regular price $8 a month yearly, or $10 monthly",
        "terms": "These are the regular prices, before any first-year offer. The yearly plan is paid in one payment.",
        "sourceUrl": "https://www.sync.com/pricing-individual/"
      }
    ],
    "options": [
      [
        "Free account",
        "Testing encryption and sharing with a few files",
        "$0 with 5 GB"
      ],
      [
        "Personal 2TB",
        "One person with documents and photos",
        "Regular price $8 a month yearly or $10 monthly"
      ],
      [
        "Personal 6TB",
        "Large photo or project folders",
        "Regular price $20 a month yearly or $24 monthly"
      ],
      [
        "Personal Unlimited",
        "One person with a very large archive",
        "Regular price $540 a year or $54 monthly"
      ],
      [
        "Teams 1TB",
        "Small teams of 3 or more",
        "$6 per user a month yearly or $8 monthly"
      ]
    ],
    "sections": [
      [
        "Sync.com pricing for one person",
        "The regular yearly price of Personal 2TB is $8 a month, so $96 a year. Personal 6TB is $20 a month, or $240 a year. On 28 December 2026 new buyers were shown $72 and $180 for the first year. Personal Unlimited was $270 for the first year and $540 after it. These first-year offers may change, so plan with the regular price."
      ],
      [
        "Yearly or monthly for a team",
        "Teams plans need 3 users. Three people on Teams 1TB pay $216 a year on annual billing. The same three pay $24 a month on monthly billing, or $288 over a year. The difference is $72. If only two people need storage, compare two Personal plans first, because the third team seat is still charged."
      ],
      [
        "Student, school and nonprofit prices",
        "Sync.com has a page about storage for education, but it shows no student or school price. We found no nonprofit price either. The old refer-a-friend program has ended, so a referral link no longer adds free storage. A school or charity with many users can ask the sales team, as the Enterprise plan starts at 100 users."
      ],
      [
        "Cancelling can delete your files",
        "Sync.com no longer has a simple switch for automatic renewal. To stop the next payment you submit an account cancellation. It takes effect at the end of the paid term, and closing the account permanently deletes the stored files. Download everything first. The 30-day refund covers new plan purchases. It does not cover renewals or upgrades."
      ],
      [
        "Sync.com vs Dropbox",
        "Choose Sync.com if private, end-to-end encrypted storage is the main reason you are paying. Dropbox may fit better if your daily work depends on many connected apps. Test your real files in the free Sync.com account before you move. Free accounts have no Office previews and do not stream video, so do not judge those features there."
      ],
      [
        "Do you need the unlimited plan?",
        "Unlimited has no storage cap, but Sync.com says upload speed may be managed above 10 TB. If you store under 6 TB, the $240 regular yearly price of Personal 6TB is $300 lower than Unlimited at $540. Check your current folder size before choosing. You can upgrade later, and upgrades are pro-rated."
      ]
    ],
    "redeem": [
      "Check the size of your folders and choose 2 TB, 6 TB or unlimited storage.",
      "Open the individual or team pricing page and select annual billing.",
      "Read both numbers at checkout: today's charge and the regular renewal price.",
      "Set a reminder before renewal, and download your files before you cancel the account."
    ],
    "eligibility": [
      [
        "Free account",
        "Anyone can start with 5 GB."
      ],
      [
        "Teams plans",
        "At least 3 users are charged."
      ],
      [
        "First-year offers",
        "Shown for the first year only. They cannot be combined with other offers."
      ],
      [
        "Money-back guarantee",
        "30 days on new plan purchases, not on renewals."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot find the auto-renew switch",
        "It was removed. Go to Settings, Account & billing, then Manage Subscription and choose Cancel Subscription. Save your files first."
      ],
      [
        "The second bill is higher",
        "A first-year price has ended. Move to a smaller plan before the next term, as downgrades apply at the end of the current one."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Teams 1TB at $6 per user a month yearly or $8 monthly, with a 3 user minimum.",
      "On 2026-12-28, Sync.com listed regular Personal 2TB prices of $8 a month yearly and $10 monthly, with a lower first-year price."
    ],
    "faqs": [
      [
        "Is there a Sync.com coupon or promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, and new buyers should also check the individual pricing page for a first-year price."
      ],
      [
        "Is Sync.com free?",
        "Yes, there is a free account with 5 GB. It allows up to three share links and three team shared folders. Office previews and video streaming are not included, so heavy users need a paid plan."
      ],
      [
        "What happens to the Sync.com price after the first year?",
        "The plan renews at the regular price unless you cancel. For example, Personal Unlimited was shown at $270 for the first year, and its regular yearly price is $540. Budget for the second figure."
      ],
      [
        "Can I get a refund from Sync.com?",
        "Yes, for a new plan purchase within 30 days. Renewals, upgrades and reactivated accounts are not covered. After a renewal, a cancelled plan runs to the end of its term without money back."
      ]
    ],
    "sources": [
      {
        "label": "Sync.com individual pricing",
        "url": "https://www.sync.com/pricing-individual/"
      },
      {
        "label": "Sync.com team pricing",
        "url": "https://www.sync.com/pricing/"
      },
      {
        "label": "Sync.com refund policy",
        "url": "https://help.sync.com/hc/en-us/articles/47074633278483-What-is-your-refund-policy"
      },
      {
        "label": "Sync.com auto-renewal help",
        "url": "https://help.sync.com/hc/en-us/articles/43747290110099-Navigating-Changes-to-Auto-Renewal-Settings"
      }
    ]
  },
  {
    "slug": "close-crm",
    "name": "Close",
    "url": "https://close.com/pricing",
    "searchTitle": "Close CRM Discount: Annual Savings and Nonprofit Offer",
    "meta": "Close CRM discount guide: annual billing saves up to $168 per user a year. See the nonprofit route, call charges and refund rule before you add seats.",
    "intro": "Close is a sales CRM with calling, email and SMS inside it. This page is about the software at close.com, not a shop or a tire store with a similar name.",
    "summary": "Start with the 14-day trial, choose the lowest plan with the dialer you need, and add call charges to your budget.",
    "best": "The best Close discount for most teams is annual billing on Essentials, which costs $35 per user a month and not $49, a saving of $168 per user each year. One person can take Solo at $9 a month on the annual plan. Nonprofits should ask sales about a 30% discount. The 30-day refund is for new customers only and does not cover a renewal.",
    "related": ["pipedrive", "hubspot", "zoho-crm", "streak"],
    "profile": {
      "isNew": false,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "Close is a sales CRM with built-in calling, email, SMS and AI agents for small sales teams.",
      "features": [
        "Built-in calling",
        "Email and SMS",
        "Power and predictive dialers",
        "Automated follow-up",
        "AI sales assistant"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save $168 per user a year on Essentials with annual billing",
        "terms": "Essentials is $35 per user a month billed annually, or $49 billed monthly. Solo, Growth and Scale each save $120 a year.",
        "sourceUrl": "https://close.com/pricing"
      },
      {
        "type": "Nonprofit discount",
        "saving": "30% off for nonprofits, through the sales team",
        "terms": "Stated on Close's own blog, not on the pricing page. Ask sales to confirm the rate, the plans and the renewal price in writing.",
        "sourceUrl": "https://close.com/blog/crm-for-nonprofits"
      },
      {
        "type": "Organization offer",
        "saving": "20% off the first month for Visa Small Business card members",
        "terms": "You need to email the Close partner team to qualify. The page shows no end date, so ask if it is still open.",
        "sourceUrl": "https://close.com/visa-small-business"
      }
    ],
    "options": [
      [
        "Solo",
        "One independent seller with up to 10,000 leads",
        "$9 a month yearly or $19 monthly"
      ],
      [
        "Essentials",
        "Teams that share leads and tasks",
        "$35 per user a month yearly or $49 monthly"
      ],
      [
        "Growth",
        "Teams that need the Power Dialer and automation",
        "$99 per user a month yearly or $109 monthly"
      ],
      [
        "Scale",
        "High-volume calling with live coaching",
        "$139 per user a month yearly or $149 monthly"
      ]
    ],
    "sections": [
      [
        "Close CRM pricing in yearly totals",
        "Paid annually, Solo costs $108 a year. Essentials is $420 per user, Growth is $1,188 and Scale is $1,668. The large step is from Essentials to Growth. Three users on Essentials pay $1,260 a year, while three on Growth pay $3,564. Move up only if your team will use the Power Dialer or automated follow-up every week."
      ],
      [
        "Annual or monthly: where the saving is real",
        "The annual saving is not equal on each plan. Solo drops from $228 to $108 a year, which is more than half. Essentials drops from $588 to $420. Growth drops only from $1,308 to $1,188 per user. A growing team on Growth may prefer to pay monthly first, then change to annual when the number of seats is stable."
      ],
      [
        "Nonprofit, startup and card offers",
        "Close's blog says nonprofits can get 30% off through the sales team. The pricing page does not repeat this, so get it in writing. Visa Small Business card members can ask for 20% off the first month. We found no student or startup price. Small startups should compare the Solo and Essentials plans before asking for a special deal."
      ],
      [
        "Calls, numbers and AI cost extra",
        "Calling and SMS are not part of the seat price. Close gives about $0.02 a minute for most outbound calls, and about $1 a month for a phone number. At that rate, 2,000 minutes would cost around $40. The Call Assistant is $50 a month plus $0.02 per recorded minute. Unused monthly AI credits do not roll over."
      ],
      [
        "Refunds, unused seats and cancelling",
        "New customers can ask for a refund of the first subscription payment within 30 days. The terms of service say fees are non-refundable, so contact support early and mention the guarantee. If you remove a user, the seat stays open until the next billing cycle. An admin can cancel in the billing settings, and access continues to the end of the period."
      ],
      [
        "Close vs Pipedrive",
        "Close suits a team that spends most of the day on calls, because the dialer, SMS and email are in the CRM. Pipedrive may suit a team that mainly tracks deals on a visual board and calls less often. To compare fairly, add the price of any calling tool you would need beside the other CRM."
      ]
    ],
    "redeem": [
      "Start the 14-day trial, which does not need a credit card.",
      "Count the people who will really sell in Close, and estimate monthly call minutes.",
      "Contact sales first if you are a nonprofit, because current accounts have no coupon field.",
      "Choose annual billing, then set a reminder before renewal to remove seats or cancel."
    ],
    "eligibility": [
      [
        "Solo plan",
        "1 user only, with up to 10,000 leads."
      ],
      [
        "Nonprofit rate",
        "Through sales. The blog states 30%, without a code."
      ],
      [
        "Refund",
        "New customers only, within 30 days. Usage charges are excluded."
      ]
    ],
    "troubleshooting": [
      [
        "There is no place to enter a coupon",
        "Close says coupons are usually for new sign-ups. If you already have an account, ask its Success team."
      ],
      [
        "You removed a user but got no credit",
        "The seat stays open until the next billing cycle, so another person can use it. No refund is sent automatically."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Solo at $9, Essentials at $35, Growth at $99 and Scale at $139 a month, billed annually.",
      "On 2026-12-28, Close offered a 14-day trial without a credit card and a 30-day guarantee for new customers."
    ],
    "faqs": [
      [
        "Is there a Close CRM promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, which takes $168 per user off a year of Essentials. Existing accounts must ask support about any coupon."
      ],
      [
        "How much does Close CRM cost?",
        "Close costs $9 a month for Solo and $35 per user a month for Essentials when billed annually. Growth is $99 and Scale is $139 per user. Calls and SMS are charged separately by use."
      ],
      [
        "Does Close offer a nonprofit discount?",
        "Yes, according to Close's own blog, which says nonprofits can get 30% off. It gives no code. Speak to the sales team, show your nonprofit status and ask if the rate continues at renewal."
      ],
      [
        "Does Close have a free plan?",
        "We found no free plan on the pricing page. There is a 14-day trial with no credit card. After it, the lowest price is Solo at $9 a month billed annually, for one user."
      ]
    ],
    "sources": [
      {
        "label": "Close pricing",
        "url": "https://close.com/pricing"
      },
      {
        "label": "Close plans and billing help",
        "url": "https://help.close.com/docs/plans-and-billing"
      },
      {
        "label": "Close users and cancellation help",
        "url": "https://help.close.com/docs/adding-and-removing-users"
      },
      {
        "label": "Close on CRMs for nonprofits",
        "url": "https://close.com/blog/crm-for-nonprofits"
      }
    ]
  },
  {
    "slug": "powtoon",
    "name": "Powtoon",
    "url": "https://www.powtoon.com/premium/",
    "searchTitle": "Powtoon Discount: $8 Education Plan and Yearly Prices",
    "meta": "Powtoon discount guide: students and teachers pay $8 a month billed yearly. Compare Lite and Professional, AI credits and the 14-day refund conditions.",
    "intro": "Powtoon makes animated videos and presentations from templates, documents and AI tools. The cheapest route depends on who you are and how many videos you export.",
    "summary": "Students and teachers should check the Education plan first. Others should count monthly exports and AI credits before choosing yearly billing.",
    "best": "The best Powtoon discount for a student or teacher is the Education plan at $8 a month, billed yearly. For other people, Lite at $15 a month on yearly billing is the lowest paid price, but only 5 exports a month are free of the watermark. Paid plans renew automatically. Cancel before the renewal date, because a refund depends on how you used the account.",
    "related": ["videoscribe", "canva", "synthesia", "animaker"],
    "profile": {
      "isNew": true,
      "categorySlug": "design",
      "pricingModel": "Freemium",
      "description": "Powtoon is an online video maker for animated explainers, presentations and AI-assisted business videos.",
      "features": [
        "Animated templates",
        "Document to video",
        "Screen and webcam recording",
        "AI avatars and voices",
        "MP4 downloads"
      ]
    },
    "savings": [
      {
        "type": "Education offer",
        "saving": "Education plan at $8 a month, billed yearly",
        "terms": "For one student or one teacher per account. It includes 10 GB of storage and Full HD video. Schools and districts speak to sales.",
        "sourceUrl": "https://www.powtoon.com/premium/"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Nonprofits and NGOs can ask support for a price",
        "terms": "Powtoon's support article invites these groups to discuss pricing options. It gives no percentage and no fixed eligibility list.",
        "sourceUrl": "https://powtoonsupport.powtoon.com/hc/en-gb/articles/11777918096017-Are-There-Discounts-for-Non-Profits-NGOs-and-Startups"
      },
      {
        "type": "Organization offer",
        "saving": "Startups can ask support for a price",
        "terms": "The same support article covers startups. No public rate is given, so ask for the yearly total and the renewal price.",
        "sourceUrl": "https://powtoonsupport.powtoon.com/hc/en-gb/articles/11777918096017-Are-There-Discounts-for-Non-Profits-NGOs-and-Startups"
      }
    ],
    "options": [
      [
        "Free",
        "Trying the editor with short videos",
        "$0, up to 3 minutes, with a watermark"
      ],
      [
        "Education",
        "One student or one teacher",
        "$8 a month billed yearly"
      ],
      [
        "Lite",
        "Up to 5 watermark-free exports a month",
        "$15 a month billed yearly"
      ],
      [
        "Professional",
        "Regular video work without an export limit",
        "$40 a month billed yearly on 28 December 2026"
      ],
      [
        "Advanced",
        "Agencies that need custom characters and resale rights",
        "$125 a month billed yearly"
      ]
    ],
    "sections": [
      [
        "Powtoon pricing plans as yearly payments",
        "The monthly figures hide a yearly bill. Lite at $15 a month means $180 for the year. Professional at $40 means $480, and Advanced at $125 means $1,500. Professional was shown beside a higher price of $70 a month, marked 43% off. We could not confirm how long that lasts, so ask what you will pay at renewal."
      ],
      [
        "Yearly billing gives fewer AI credits",
        "This is easy to miss. Lite on monthly billing includes 150 AI credits each month, or 1,800 over 12 months. Lite on yearly billing includes 300 credits for the whole year. Professional gives 350 a month on monthly billing, but 500 for the year on yearly billing. Heavy AI users should compare both options at checkout."
      ],
      [
        "Powtoon student discount and teacher price",
        "The Education plan is $8 a month billed yearly, which is $96 a year. That is $84 less than a year of Lite. It is meant for one student or one teacher per account. A school that needs shared access should ask the sales team, as class and district plans are not a normal self-service purchase."
      ],
      [
        "Nonprofits, NGOs and startups",
        "Powtoon has a support article for these groups. It asks them to contact the customer support team to talk about prices. No figure is published. Before you write, decide how many people will edit and how long your videos are. Ask if the lower price applies only to the first year or also to later renewals."
      ],
      [
        "Refund and renewal rules",
        "Powtoon describes a 14-day money-back guarantee with strict conditions. You can lose it if you export or publish a video, make one longer than 3 minutes, or use 5 or more AI generations. Its support pages are less clear about renewals. Cancel under Account Info before the renewal date and you keep paid features until the period ends."
      ],
      [
        "Powtoon vs Canva, and extra credits",
        "Powtoon is made for animated explainers with characters and scenes. Canva is a better first choice if most of your work is images, slides and simple clips. If you stay with Powtoon, watch the credit packs. The smallest is 125 credits for $49, and packs are non-refundable. Finish your script before you generate AI clips."
      ]
    ],
    "redeem": [
      "Open a free account and make a short test video in the style you need.",
      "Count your exports and AI clips for one month, then match them to a plan.",
      "Choose Education if you study or teach, or write to support as a nonprofit or startup.",
      "Check the yearly total, and set a reminder to cancel before the renewal date."
    ],
    "eligibility": [
      [
        "Education plan",
        "One student or one teacher for each account."
      ],
      [
        "Nonprofits and startups",
        "By contacting customer support. No public rate."
      ],
      [
        "Refund",
        "Within 14 days, only if your use meets the conditions."
      ]
    ],
    "troubleshooting": [
      [
        "A watermark appears on a Lite video",
        "Lite removes it from 5 exports a month. Wait for the next month or compare the Professional plan."
      ],
      [
        "Your refund request is refused",
        "Check if you exported, published or used 5 or more AI generations. Support decides for each account."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Education at $8, Lite at $15, Professional at $40 and Advanced at $125 a month, billed yearly.",
      "On 2026-12-28, Powtoon sold extra AI credits at $49 for 125, $99 for 300 and $149 for 450."
    ],
    "faqs": [
      [
        "Is there a Powtoon coupon code or discount code?",
        "We found no working public code to list on 28 December 2026. Students and teachers can use the $8 Education plan. Nonprofits and startups can ask Powtoon support for a price."
      ],
      [
        "Is Powtoon free for students and teachers?",
        "There is a free plan for everyone, with a watermark, 720p video and a limit of 3 minutes. The Education plan costs $8 a month billed yearly and adds Full HD downloads and 10 GB of storage."
      ],
      [
        "Does Powtoon have a free trial?",
        "A Powtoon support article says new free accounts receive 7 days of Pro features as a gift. Check that it appears in your account. The free plan stays available for short videos after that."
      ],
      [
        "Can I get a refund from Powtoon?",
        "Yes, sometimes. Powtoon describes a 14-day guarantee, but exporting a video, making one over 3 minutes or using 5 AI generations can end your right to it. AI credit packs are not refunded."
      ]
    ],
    "sources": [
      {
        "label": "Powtoon plans and pricing",
        "url": "https://www.powtoon.com/premium/"
      },
      {
        "label": "Powtoon refund article",
        "url": "https://powtoonsupport.powtoon.com/hc/en-gb/articles/11725059926161-Receiving-a-Refund"
      },
      {
        "label": "Powtoon educational plans",
        "url": "https://powtoonsupport.powtoon.com/hc/en-gb/articles/11771849147409-What-Are-Powtoon-s-Educational-Plans"
      },
      {
        "label": "Powtoon nonprofit and startup prices",
        "url": "https://powtoonsupport.powtoon.com/hc/en-gb/articles/11777918096017-Are-There-Discounts-for-Non-Profits-NGOs-and-Startups"
      }
    ]
  },
  {
    "slug": "metricool",
    "name": "Metricool",
    "url": "https://metricool.com/pricing/",
    "searchTitle": "Metricool Discount: Yearly Saving and Nonprofit Offer",
    "meta": "Metricool discount guide: save up to 24% with annual billing, ask for the nonprofit price, and see what the X add-on really adds to your bill.",
    "intro": "Metricool plans, publishes and measures social media posts. Its price depends on the number of brands you manage, so counting brands correctly is the first saving.",
    "summary": "Stay on Free with one brand and 20 posts a month. If you need more, compare the brand bands and pay yearly.",
    "best": "The best Metricool discount is annual billing, which the pricing page says saves up to 24%. Starter for 5 brands is $20 a month when paid yearly, or $25 on monthly billing. Nonprofits can also ask for a special price by email. If you manage one brand, the Free plan may be enough. Automatic renewals are not refunded, so cancel before the new period starts.",
    "related": ["publer", "socialpilot", "later-app", "socialbee"],
    "profile": {
      "isNew": false,
      "categorySlug": "marketing",
      "pricingModel": "Freemium",
      "description": "Metricool is a social media tool for planning posts, reading analytics and reporting on several brands.",
      "features": [
        "Post scheduling",
        "Social media analytics",
        "Competitor tracking",
        "Client reports",
        "Link-in-bio pages"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save up to 24% with annual billing",
        "terms": "The exact saving depends on the number of brands. Starter for 5 brands is $20 a month yearly, or $25 monthly.",
        "sourceUrl": "https://metricool.com/pricing/"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Special discount for eligible nonprofits",
        "terms": "Metricool's nonprofit page gives no percentage. Contact the team by email and ask which documents are needed.",
        "sourceUrl": "https://metricool.com/social-media-marketing-for-nonprofits/"
      }
    ],
    "options": [
      [
        "Free",
        "One brand with up to 20 posts a month",
        "$0, without LinkedIn or X"
      ],
      [
        "Starter, 5 brands",
        "Freelancers and small companies",
        "$20 a month yearly or $25 monthly"
      ],
      [
        "Starter, 10 brands",
        "Freelancers with several clients",
        "$36 a month yearly or $45 monthly"
      ],
      [
        "Advanced, 15 brands",
        "Teams that need roles and post approval",
        "$53 a month yearly or $67 monthly"
      ],
      [
        "Advanced, 50 brands",
        "Agencies with many clients",
        "$159 a month yearly or $210 monthly"
      ]
    ],
    "sections": [
      [
        "Metricool pricing per month and per year",
        "Starter for 5 brands costs $240 a year on annual billing. On monthly billing it is $300 over 12 months, so you keep $60. Advanced for 15 brands is $636 a year against $804, a difference of $168. The largest saving is on 50 brands, where the yearly total is $1,908 and not $2,520."
      ],
      [
        "Count brands before you choose a band",
        "A brand is one set of social profiles, such as one client. The price moves in steps. A sixth brand takes Starter from $20 to $36 a month on yearly billing. That is $192 more a year. Before you pay for the next band, remove old clients and test projects that nobody posts to."
      ],
      [
        "Metricool nonprofit and student discount",
        "Metricool says eligible nonprofits get a special discount, but it does not publish the rate on its nonprofit page. Charities and NGOs should email the team and ask about documents and renewal. We found no student discount on Metricool's pages. A student with one project can use the Free plan, which allows 20 posts a month."
      ],
      [
        "The X add-on can cancel your saving",
        "X, formerly Twitter, is a paid extra. Metricool's help centre lists it at $10 a month or $120 a year for each X account. With yearly Starter at $240, one X account brings the total to $360. The Advanced Analytics add-on starts at $12 a month on Starter. Add these only for clients who need them."
      ],
      [
        "Refund, renewal and cancelling",
        "The refund period is 15 calendar days after your first paid purchase. It does not apply to automatic renewals, and an annual plan stopped halfway is not refunded for the unused months. Deleting your account does not cancel the subscription. Cancel the plan first, under Plan & billing. If you paid in a mobile app, Apple or Google handles the refund."
      ],
      [
        "Metricool vs Publer",
        "Metricool is a good fit if you need analytics, competitor data and client reports beside the calendar. Publer is worth comparing if scheduling is your main job. List your networks before you decide. LinkedIn is not in Metricool's Free plan, and X is an extra, so a simple plan price does not show the full cost."
      ]
    ],
    "redeem": [
      "Use the Free plan first and count the brands and networks you need.",
      "If you are a nonprofit, email Metricool about its special price before you pay.",
      "On the website, open Plan & billing, choose the annual plan and add any code you were given.",
      "Check add-ons in the total, and set a reminder to cancel before renewal."
    ],
    "eligibility": [
      [
        "Free plan",
        "1 brand, up to 20 posts a month and 30 days of analytics."
      ],
      [
        "Nonprofit price",
        "Eligible organizations, by contacting Metricool. No public rate."
      ],
      [
        "Promotional codes",
        "Website only. Some are just for new users, and each account can use a code once."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot add a discount code in the app",
        "Codes do not work on subscriptions bought in the mobile app. Subscribe on the website if you have a valid code."
      ],
      [
        "You were charged after deleting your account",
        "Deleting the account does not stop the subscription. Contact support, and next time cancel the plan first."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter from $20 a month and Advanced from $53 a month on annual billing.",
      "On 2026-12-28, Metricool's Free plan covered 1 brand, 20 scheduled posts a month and 5 competitor profiles."
    ],
    "faqs": [
      [
        "Is there a Metricool discount code for 2026?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, at up to 24%. If you receive a code from Metricool, enter it on the website and not in the app."
      ],
      [
        "Does Metricool have a nonprofit discount?",
        "Yes. Metricool says eligible nonprofits get a special discount, but its nonprofit page shows no percentage. Email the team, ask which documents are needed and check if the lower price also applies at renewal."
      ],
      [
        "Is Metricool free to use?",
        "Yes, for one brand. The Free plan lets you schedule up to 20 posts a month and see 30 days of analytics. LinkedIn and X are not included, so you need a paid plan for those networks."
      ],
      [
        "Can I cancel a Metricool annual plan early?",
        "You can cancel at any time and keep access until the year ends. There is no refund for unused months. Only the first purchase of a paid plan has the 15-day refund period."
      ]
    ],
    "sources": [
      {
        "label": "Metricool pricing",
        "url": "https://metricool.com/pricing/"
      },
      {
        "label": "Metricool refund policy",
        "url": "https://help.metricool.com/metricool-refund-policy-0lrpo"
      },
      {
        "label": "Metricool add-ons and billing",
        "url": "https://help.metricool.com/metricool-add-ons-whats-available-and-how-theyre-billed-jscss"
      },
      {
        "label": "Metricool for nonprofits",
        "url": "https://metricool.com/social-media-marketing-for-nonprofits/"
      }
    ]
  },
  {
    "slug": "honeybook",
    "name": "HoneyBook",
    "url": "https://www.honeybook.com/pricing",
    "searchTitle": "HoneyBook Discount: 30% Referral Offer and Yearly Price",
    "meta": "HoneyBook discount guide: a referral link gives new members 30% off the first year. Compare it with yearly billing, payment fees and the renewal price.",
    "intro": "HoneyBook handles proposals, contracts, invoices and payments for people who sell services. Its pages show several prices, so the renewal amount needs a careful look.",
    "summary": "Compare a member's referral link with the public yearly price, use one, and save the renewal price before you pay.",
    "best": "The best HoneyBook discount to check first is yearly billing, listed at up to 35% off, with Essentials at $38 a month and not $59. A referral link from a member is the other route, with 30% off the first year for new members. Compare both totals at checkout. A first-year offer does not continue, so ask for the exact renewal price of your plan.",
    "related": ["bonsai", "plutio", "calendly", "dubsado"],
    "profile": {
      "isNew": true,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "HoneyBook is a client management tool for service businesses, with proposals, contracts, invoices and payments.",
      "features": [
        "Proposals and contracts",
        "Invoices and online payments",
        "Client portal",
        "Scheduling",
        "Workflow automations"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save up to 35% with yearly billing",
        "terms": "Essentials is $38 a month billed annually, against $59 on monthly billing. The help centre shows higher yearly prices, so confirm the renewal rate.",
        "sourceUrl": "https://www.honeybook.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "30% off the first year with a member's referral link",
        "terms": "For new members on an annual plan. On a monthly plan it covers the first two months. It does not extend to renewals.",
        "sourceUrl": "https://help.honeybook.com/en/articles/2209188-how-the-honeybook-referral-program-works-and-what-you-can-earn"
      }
    ],
    "options": [
      [
        "Starter",
        "One person who needs contracts, invoices and payments",
        "$30 a month yearly or $36 monthly"
      ],
      [
        "Essentials",
        "Businesses that need the scheduler and automations",
        "$38 a month yearly or $59 monthly"
      ],
      [
        "Premium",
        "Larger teams with several companies",
        "$83 a month yearly or $129 monthly"
      ]
    ],
    "sections": [
      [
        "How much does HoneyBook cost?",
        "On the pricing page, yearly billing makes Starter $30 a month, Essentials $38 and Premium $83. That is $360, $456 and $996 for the year. Starter has no scheduler or automations. For $96 more a year, Essentials adds both, plus QuickBooks Online and up to 2 team members. Choose Starter only if you do not need them."
      ],
      [
        "HoneyBook annual pricing against monthly",
        "Essentials on monthly billing is $59, or $708 over 12 months. The yearly price of $456 is $252 lower. Starter saves less: $432 on monthly billing against $360. If your work is seasonal, monthly billing for a few months can still cost less than a full year. Five months of Essentials would be $295."
      ],
      [
        "Check the renewal price carefully",
        "HoneyBook's pages do not agree. The help centre lists yearly Essentials at $49 a month and yearly Premium at $109. The pricing page shows $38 and $83. The lower figures may be for a limited time. At $49, a year of Essentials is $588, not $456. The cart total decides today's price, so ask support for the next one."
      ],
      [
        "Student, military and nonprofit discounts",
        "We found no student, military or nonprofit price on HoneyBook's pages. The open route is the referral program. A current member sends you a link, and you get 30% off the first year of an annual plan. Some partner companies also have offers for their own customers. Each has its own rules, and several have already ended."
      ],
      [
        "What percentage does HoneyBook take?",
        "HoneyBook's help centre lists 2.9% plus $0.25 for Visa and Mastercard, and 1.5% for ACH bank payments. On a $2,000 invoice that is $58.25 by card or $30 by bank transfer. Instant deposits add 1%, with a $5 minimum. If clients often pay large invoices, asking for bank payment can save more than a plan discount."
      ],
      [
        "Refunds, cancelling and HoneyBook vs Bonsai",
        "The 60-day guarantee starts on the day your membership starts. Renewals after that are not refunded. Cancel under Company Settings, in the Membership tab. HoneyBook suits event and creative businesses that want one client portal. Bonsai is a fair alternative for freelancers to compare. Test one real proposal and one invoice in each before you move clients."
      ]
    ],
    "redeem": [
      "Start the free trial and send yourself a test proposal and invoice.",
      "Ask a current member for a referral link and compare it with the public yearly price.",
      "Enter any valid offer when you pick a plan, and check the total before paying.",
      "Save the renewal date and price, then cancel in the Membership tab if you will not continue."
    ],
    "eligibility": [
      [
        "Referral offer",
        "New members who join through a member's link."
      ],
      [
        "Free trial",
        "All plans have one. HoneyBook pages show different lengths, so check at sign-up."
      ],
      [
        "Money-back guarantee",
        "60 days from the membership start date."
      ],
      [
        "Essentials seats",
        "Up to 2 team members. Premium has no team limit."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot see Cancel Plan",
        "You may have subscribed through Apple or Google Play, so cancel there. Only the account owner can see membership settings."
      ],
      [
        "The renewal is higher than the first bill",
        "A first-year offer has probably ended. Ask support for the current rate, and compare plans before the next cycle."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $30, Essentials at $38 and Premium at $83 a month, billed annually.",
      "On 2026-12-28, HoneyBook's help centre listed different yearly prices: $29 for Starter, $49 for Essentials and $109 for Premium a month."
    ],
    "faqs": [
      [
        "Is there a HoneyBook promo code for Essentials?",
        "We found no general public code to list on 28 December 2026. Use yearly billing or a member's referral link. If a partner gives you an offer, you can enter it when you pick a plan and subscribe."
      ],
      [
        "Is HoneyBook free?",
        "No, HoneyBook is a paid tool with a free trial on every plan. The lowest price on the pricing page is Starter at $30 a month billed yearly. Payment fees are charged separately on client payments."
      ],
      [
        "Does the HoneyBook referral discount apply every year?",
        "No. It gives new members 30% off the first year of an annual plan, or the first two months of a monthly plan. Later renewals are at the regular price, so plan for a higher second bill."
      ],
      [
        "Is HoneyBook a CRM?",
        "Yes. HoneyBook describes itself as a CRM for small businesses. It tracks clients and projects through a pipeline, and adds contracts, invoices and payments. It is made for service work and not for large sales teams."
      ]
    ],
    "sources": [
      {
        "label": "HoneyBook pricing",
        "url": "https://www.honeybook.com/pricing"
      },
      {
        "label": "HoneyBook membership plans help",
        "url": "https://help.honeybook.com/en/articles/2418282-what-s-included-in-each-honeybook-membership-plan"
      },
      {
        "label": "HoneyBook referral program",
        "url": "https://help.honeybook.com/en/articles/2209188-how-the-honeybook-referral-program-works-and-what-you-can-earn"
      },
      {
        "label": "HoneyBook cancellation help",
        "url": "https://help.honeybook.com/en/articles/2584102-cancel-your-honeybook-membership-or-free-trial"
      }
    ]
  },
  {
    "slug": "stackable",
    "name": "Stackable",
    "url": "https://wpstackable.com/premium/",
    "searchTitle": "Stackable Discount: WordPress Plugin Prices and Lifetime",
    "meta": "Stackable discount guide for the WordPress block plugin: free version, Premium at $49 a year, the lifetime option, and what stops when a license ends.",
    "intro": "Stackable is a block plugin for the WordPress editor, sold at wpstackable.com. This page is not about stackable coupons for shops, or about washers and dryers.",
    "summary": "Build with the free plugin first. If you need Premium, choose the right number of sites and compare yearly with lifetime.",
    "best": "The best Stackable discount is often not to buy at once, because the free WordPress plugin costs $0 forever and Premium is $49 a year for 1 site. If you will use Premium for several years, compare the lifetime license. Premium features keep working after a license ends, so you can also stop the renewal and lose only updates and support.",
    "related": ["spectra", "kadence", "generatepress", "beaver-builder"],
    "profile": {
      "isNew": true,
      "categorySlug": "design",
      "pricingModel": "Freemium",
      "description": "Stackable is a WordPress plugin that adds page building blocks and design controls to the block editor.",
      "features": [
        "Page builder blocks",
        "Design library patterns",
        "Global design system",
        "Motion effects",
        "Dynamic content"
      ]
    },
    "options": [
      [
        "Stackable Free",
        "Simple pages and testing the blocks",
        "$0 forever"
      ],
      [
        "Stackable Premium, yearly",
        "One site that needs the full design library",
        "$49 a year for 1 site"
      ],
      [
        "All Access Pass",
        "Sites that also need the maker's other premium plugins",
        "$89 a year for 1 site, annual only"
      ],
      [
        "Stackable Premium, lifetime",
        "Long-term sites",
        "One payment. Check the price for your number of sites"
      ]
    ],
    "sections": [
      [
        "Stackable pricing for one site",
        "Premium costs $49 a year for one website. The All Access Pass costs $89 a year for one website and is linked to two more premium plugins, Interactions and Cimo. The difference is $40 a year. Choose the pass only if you would use those plugins. Read the feature list on each price card, as some items appear on more than one."
      ],
      [
        "Yearly or lifetime license?",
        "Stackable sells yearly and lifetime licenses, but no monthly plan was shown. Its late 2026 offer page gave a regular lifetime price of $189 for Premium. The number of sites was not clear to us, so check it. If it is for one site, four yearly payments of $49 come to $196. Lifetime would then cost less from the fourth year."
      ],
      [
        "10 sites, unlimited sites and agencies",
        "The pricing page has a selector for 1, 10 or unlimited websites. The $49 and $89 prices are for one site. Change the selector before you compare anything. For scale, ten single licenses would be $490 a year, so a freelancer should see how the 10-site price compares. Agree with clients who will pay for later renewals."
      ],
      [
        "Student and nonprofit prices",
        "We found no student, teacher or nonprofit price on Stackable's pages. The free plugin is the practical choice for a class project or a small charity site. If a feature is missing, ask the team before you pay. Seasonal sales do happen, and Stackable says yearly plans bought in a sale renew at the regular rate."
      ],
      [
        "What happens if you do not renew",
        "Your Premium features keep working after the license expires. The renewal pays for further premium updates and email support. That does not mean you should ignore updates for long, since WordPress itself changes. To stop the payment, open Renewals & Billing in your account, select the purchase and choose Cancel Auto-Renew. Stackable will consider a full refund within 30 days."
      ],
      [
        "Stackable vs Spectra and Kadence",
        "All three add blocks to the WordPress editor, so you rarely need two of them. Choose by building the same page in each free version. Stackable lists 375 design patterns and 40 full-page templates for its library. If your theme already includes similar blocks, use those first. An extra block plugin is one more thing to update."
      ]
    ],
    "redeem": [
      "Install the free plugin and build one real page with it.",
      "Write down the Premium features you miss and the number of sites you run.",
      "On the pricing page, set the site number and compare yearly with lifetime.",
      "After buying, open Renewals & Billing and decide if you want to cancel automatic renewal."
    ],
    "eligibility": [
      [
        "Free plugin",
        "Any WordPress site owner, with no end date."
      ],
      [
        "All Access Pass",
        "Sold as an annual license only."
      ],
      [
        "Refund",
        "Considered within 30 days if you are unhappy or an issue cannot be solved."
      ]
    ],
    "troubleshooting": [
      [
        "A code from the Stackable deals page fails here",
        "Those offers are for partner companies such as hosting providers. They do not lower the price of Stackable itself."
      ],
      [
        "You bought too few sites",
        "You can change plans at any time. Stackable says the price is prorated for the unused days in your current plan."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Stackable Premium at $49 a year and the All Access Pass at $89 a year, each for 1 site.",
      "On 2026-12-28, Stackable described a design library with 375 patterns and 40 full-page templates."
    ],
    "faqs": [
      [
        "Is there a Stackable coupon code for the WordPress plugin?",
        "We found no working public code for Stackable Premium to list on 28 December 2026. The codes on its deals page are for partner companies. The free plugin or a lifetime license are the savings to compare."
      ],
      [
        "Is Stackable free?",
        "Yes. The basic plugin is listed at $0 forever. Premium starts at $49 a year for one site and adds more design patterns, motion effects and dynamic content, with a year of updates and support."
      ],
      [
        "Does Stackable have a lifetime plan?",
        "Yes, the pricing page has a lifetime option for Stackable Premium. The All Access Pass is annual only. Check the lifetime price for your number of sites, then compare it with $49 for each year."
      ],
      [
        "Will my site break if I do not renew Stackable?",
        "Stackable says Premium features continue to work after the license expires. You lose premium updates and email support. Keep a backup, and test your pages after each large WordPress update."
      ]
    ],
    "sources": [
      {
        "label": "Stackable pricing",
        "url": "https://wpstackable.com/premium/"
      },
      {
        "label": "Stackable cancel auto-renewal",
        "url": "https://docs.wpstackable.com/pricing-and-licensing/license/can-i-cancel-my-auto-renewal"
      },
      {
        "label": "Stackable pre-sale questions",
        "url": "https://docs.wpstackable.com/article/289-i-have-a-pre-sale-question"
      },
      {
        "label": "Stackable license upgrades",
        "url": "https://docs.wpstackable.com/article/412-can-i-upgrade-my-current-license-after-purchasing-one"
      }
    ]
  },
  {
    "slug": "eset",
    "name": "ESET",
    "url": "https://www.eset.com/us/home-store/",
    "searchTitle": "ESET Discount: 25% for Students, Military and Teachers",
    "meta": "ESET discount guide: 25% off for verified students, teachers and military, 15% off 2-year plans, US list prices and how to check renewal.",
    "intro": "ESET sells antivirus and home security by number of devices and years. This page uses US store prices, and other countries have their own prices and refund rules.",
    "summary": "Compare the group discount with the open store price, count your devices, and turn off auto-renewal if you want to choose again next year.",
    "best": "The best ESET discount for a verified student, teacher, nurse, first responder or military member is 25% off selected consumer products in the US store. Other buyers can look at the 15% saving on a 2-year plan. ESET says a displayed price can be for the first term only, so check the renewal amount in your account. The group offer cannot be combined with other deals, so compare both totals.",
    "related": ["norton", "nordvpn", "bitwarden", "nordpass"],
    "profile": {
      "isNew": true,
      "categorySlug": "security",
      "pricingModel": "Free Trial",
      "description": "ESET makes antivirus and internet security software for home devices, small offices and larger companies.",
      "features": [
        "Real-time antivirus",
        "Phishing protection",
        "Ransomware protection",
        "VPN in higher plans",
        "Small office plans"
      ]
    },
    "savings": [
      {
        "type": "Education offer",
        "saving": "25% off for verified US students and teachers",
        "terms": "Verify with ID.me first. The offer covers named consumer products and cannot be applied to past orders.",
        "sourceUrl": "https://www.eset.com/us/group-discounts/students/"
      },
      {
        "type": "Organization offer",
        "saving": "25% off for the US military community and first responders",
        "terms": "Requires ID.me verification. It covers named consumer products and may not be combined with other deals.",
        "sourceUrl": "https://www.eset.com/us/group-discounts/military/"
      },
      {
        "type": "Annual billing",
        "saving": "Save 15% with 2 years",
        "terms": "Shown in the US store beside ESET HOME Security Essential and Premium. You pay for both years at the start.",
        "sourceUrl": "https://www.eset.com/us/home-store/"
      },
      {
        "type": "Team discount",
        "saving": "15% off ESET PROTECT Core with code CORE15",
        "terms": "For the business plan, not home antivirus. In our US guest cart on 28 December 2026, 5 devices for 1 year fell from $274.50 to $233.32. Check the renewal price.",
        "sourceUrl": "https://www.eset.com/us/"
      }
    ],
    "options": [
      [
        "NOD32 Antivirus",
        "One computer that needs antivirus only",
        "$39.99 list price for 1 device and 1 year"
      ],
      [
        "HOME Security Essential",
        "A home with up to 3 devices",
        "$59.99 list price for 3 devices and 1 year"
      ],
      [
        "HOME Security Premium",
        "Buyers who also want VPN and file encryption",
        "$89.99 list price for 3 devices and 1 year"
      ],
      [
        "HOME Security Ultimate",
        "Larger homes that need the top plan",
        "$179.99 list price for 5 devices and 1 year"
      ]
    ],
    "sections": [
      [
        "ESET antivirus pricing by device",
        "The US store lists NOD32 Antivirus at $39.99 for 1 device and 1 year. Essential is $59.99 and Premium is $89.99, both for 3 devices. Ultimate is $179.99 for 5. For three computers, three NOD32 licences would cost $119.97 at list price, so Essential is cheaper. A seasonal sale was showing on 28 December 2026 and may have ended."
      ],
      [
        "One year or two years",
        "Essential for two separate years is $119.98 at list price. If the 15% saving applies to that sum, a 2-year purchase would be about $102. The cart total decides, because sale prices change the comparison. Two years also means paying more today. Choose it only if you expect to keep the same number of devices."
      ],
      [
        "ESET student discount and military discount",
        "Both give 25% off and both use ID.me. The group list also has teachers, nurses, doctors and first responders. Read the product list carefully. It names NOD32 Antivirus, Internet Security and Smart Security Premium, not the newer ESET HOME Security plan names. On NOD32, 25% off $39.99 is about $30. We found no nonprofit price for home products."
      ],
      [
        "ESET renewal discount, refunds and cancelling",
        "We found no fixed renewal discount in ESET's US policy pages. The US return policy gives 30 days for a full refund. Auto-renewal stays on by default. If you turn it off, your current protection continues until it expires. The cancellation form is different, because it ends protection as soon as it is processed."
      ],
      [
        "ESET vs Norton",
        "ESET lets you buy plain antivirus for one computer, which suits a person who already has a VPN and a password manager. Norton is worth comparing if you prefer one large package with several services. Compare the same number of devices, and compare the second-year price as well as the first."
      ],
      [
        "Avoid paying for empty seats",
        "Ultimate cannot be bought for a single device. Its minimum is 5 seats, so a person with one laptop would pay for four unused places. Start with the 30-day free trial, which needs no credit card. Refer-a-friend is unclear: the store advertises it, while a thread on ESET's own forum says it ended. Ask support before you count on it."
      ]
    ],
    "redeem": [
      "Count your devices and pick the smallest ESET plan that covers them.",
      "If you are in an eligible group, open the group discounts page and verify with ID.me.",
      "Paste the personal code from your account into the promo field and compare the total with the open store price.",
      "After paying, open your ESET account and decide if auto-renewal should stay on or be cancelled."
    ],
    "eligibility": [
      [
        "Students and teachers",
        "25% off named consumer products after ID.me verification in the US."
      ],
      [
        "Military, nurses and first responders",
        "The same 25% rate, also checked through ID.me."
      ],
      [
        "Free trial",
        "30 days, with no credit card required."
      ],
      [
        "Refund",
        "30 days under the US return policy. Other countries can differ."
      ]
    ],
    "troubleshooting": [
      [
        "The group code is refused",
        "Check that the product is on the offer's list. Newer plan names may not be covered, and the code cannot join another deal."
      ],
      [
        "The renewal costs more than the first year",
        "The displayed price can be for the first term only. Turn off auto-renewal and compare the store price before the end date."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists NOD32 Antivirus at $39.99 for 1 device and Essential at $59.99 for 3 devices, each for 1 year.",
      "On 2026-12-28, ESET's US group pages offered 25% off named consumer products after ID.me verification."
    ],
    "faqs": [
      [
        "Is there an ESET promo code for 2026?",
        "For home antivirus we found no working public code on 28 December 2026. For business, CORE15 cut ESET PROTECT Core for 5 devices from $274.50 to $233.32 a year in our guest cart. Students, teachers and military members get a personal 25% code."
      ],
      [
        "Does ESET have a student discount?",
        "Yes. ESET's US site gives verified students 25% off named consumer products. You prove your status with ID.me, then use the code in the cart. It cannot be applied to an order you have already placed."
      ],
      [
        "Does ESET give a renewal discount?",
        "ESET's US policy pages do not promise a fixed renewal discount. The company says the displayed price can cover the first term only and that it sends an email before a price change. Compare that amount with the store price."
      ],
      [
        "How much does ESET NOD32 cost?",
        "ESET NOD32 Antivirus has a US list price of $39.99 for 1 device and 1 year. If you have three devices, HOME Security Essential at $59.99 costs less than three separate NOD32 licences."
      ]
    ],
    "sources": [
      {
        "label": "ESET US home store",
        "url": "https://www.eset.com/us/home-store/"
      },
      {
        "label": "ESET student discount",
        "url": "https://www.eset.com/us/group-discounts/students/"
      },
      {
        "label": "ESET group discounts",
        "url": "https://www.eset.com/us/group-discounts/"
      },
      {
        "label": "ESET US home page",
        "url": "https://www.eset.com/us/"
      }
    ]
  },
  {
    "slug": "streak",
    "name": "Streak",
    "url": "https://www.streak.com/pricing",
    "searchTitle": "Streak Discount: Gmail CRM Yearly and Nonprofit Prices",
    "meta": "Streak discount guide for the Gmail CRM: Pro from $49 per user a month with yearly billing, a nonprofit offer, and what the free plan leaves out.",
    "intro": "This page is about Streak, the CRM that works inside Gmail. It does not cover the Gentler Streak fitness app, Zerodha Streak or streak offers in games.",
    "summary": "Pay yearly only for people who work in pipelines every day. Use the 14-day Pro+ trial to find out if you need automations.",
    "best": "The best Streak discount is annual billing, which Streak advertises as 20% off and which brings Pro to $49 per user a month instead of $59. It suits a team that already runs its sales or hiring in Gmail. Nonprofits should also ask about the 25% offer described on Streak's blog. A yearly plan is a commitment, since Streak does not refund removed users, so confirm your seat count before renewal.",
    "related": ["pipedrive", "hubspot", "close-crm", "zoho-crm"],
    "profile": {
      "isNew": false,
      "categorySlug": "crm-sales",
      "pricingModel": "Freemium",
      "description": "Streak is a CRM that runs inside Gmail, with pipelines, email tracking, mail merge and shared contacts.",
      "features": [
        "Pipelines inside Gmail",
        "Email and link tracking",
        "Mail merge",
        "Shared contacts",
        "AI credits"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 20% when you pay for a year up front",
        "terms": "Yearly prices are $49 for Pro, $69 for Pro+ and $129 for Enterprise, per user per month, billed annually.",
        "sourceUrl": "https://www.streak.com/pricing"
      },
      {
        "type": "Nonprofit discount",
        "saving": "25% discount for nonprofit organizations",
        "terms": "Described in a Streak blog comparison, not on the pricing page. Ask Streak to confirm it before you pay.",
        "sourceUrl": "https://www.streak.com/post/best-crm-for-nonprofits"
      }
    ],
    "options": [
      [
        "Free",
        "Gmail users who need tracking and small mail merges",
        "$0, without CRM pipelines"
      ],
      [
        "Pro",
        "Teams that want a full CRM in Gmail",
        "$49 per user a month billed yearly, or $59 monthly"
      ],
      [
        "Pro+",
        "Teams that need automations and advanced reports",
        "$69 per user a month billed yearly, or $89 monthly"
      ],
      [
        "Enterprise",
        "Teams with custom roles and data rules",
        "$129 per user a month billed yearly, or $159 monthly"
      ]
    ],
    "sections": [
      [
        "Streak CRM pricing for a real team",
        "Streak charges for each user. With yearly billing, three people on Pro cost $147 a month, or $1,764 for the year. The same three people on Pro+ cost $2,484. That $720 gap pays for automations, integrations and advanced reports. If nobody on the team will build an automation, stay on Pro and review the choice next year."
      ],
      [
        "Monthly against yearly in Streak",
        "Pro costs $708 for 12 monthly payments and $588 on the yearly price, so you keep $120 per user. Pro+ costs $1,068 against $828, a gap of $240. Streak rounds the saving to 20%, but on Pro the real difference is nearer 17%. On Pro+ it is a little over 22%."
      ],
      [
        "Nonprofit, student and startup prices",
        "A Streak blog post says nonprofits get 25% off. The pricing page does not repeat it, so write to support with proof of your status and ask if it joins yearly billing. We found no student or startup price on Streak's pages. The referral program gives extra mail merge sends on the free plan, not money off a paid seat."
      ],
      [
        "Cancelling Streak and asking for money back",
        "Cancel in the Plan section of the Billing and Teams page. You keep the plan until the billing cycle ends, then the account moves to Free and your pipelines become view-only. The terms make refunds a decision for Streak. They ask for requests within 14 days of a monthly invoice or 30 days of a yearly one."
      ],
      [
        "Streak vs Pipedrive",
        "Streak lives in the Gmail inbox, so there is no second app to open. That is its main reason to exist. Pipedrive is a separate sales tool, which can suit a team that uses Outlook or does not want its CRM tied to Google. If half of your team is not on Gmail, Streak is a poor fit at any price."
      ],
      [
        "Do not pay for people who only send email",
        "The free plan has email and link tracking, snippets and 50 mail merge sends a day. A colleague who never opens a pipeline may need nothing more. Check this before you add seats, because Streak gives no refund when you remove a user from a yearly or monthly plan."
      ]
    ],
    "redeem": [
      "List the people who will edit pipelines, and leave email-only users on the free plan.",
      "Start the 14-day Pro+ trial and note which automations you really use.",
      "Choose Annually at checkout, or ask support about the nonprofit rate first.",
      "Put the renewal date in your calendar and review seats before it, since removed users are not refunded."
    ],
    "eligibility": [
      [
        "Yearly price",
        "Open to any Pro, Pro+ or Enterprise buyer who pays for a year up front."
      ],
      [
        "Nonprofit offer",
        "25% according to Streak's blog. Confirm with support."
      ],
      [
        "Free plan",
        "Email tools for Gmail users, with 50 mail merge sends per day and no pipelines."
      ]
    ],
    "troubleshooting": [
      [
        "You were charged after the trial",
        "Streak charges for Pro+ at the end of the trial if a payment method is saved. Cancel before the trial's end date."
      ],
      [
        "Your pipelines are read-only",
        "The account has moved to the free plan. Data stays visible, but editing pipelines needs a paid plan."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Pro at $49, Pro+ at $69 and Enterprise at $129 per user a month, billed annually.",
      "On 2026-12-28, Streak's free plan included 50 mail merge sends per day but no CRM pipelines."
    ],
    "faqs": [
      [
        "Is there a Streak promo code?",
        "We found no working public code to list on 28 December 2026 for the Streak Gmail CRM. The saving to use is yearly billing, which lowers Pro from $59 to $49 per user a month. Codes for Gentler Streak or game streaks are for other companies."
      ],
      [
        "How much does Streak CRM cost?",
        "Streak costs $49 per user a month on Pro, $69 on Pro+ and $129 on Enterprise with yearly billing. Paying monthly raises those prices to $59, $89 and $159 for each user."
      ],
      [
        "Is Streak free with Gmail?",
        "Partly. Streak has a free plan with email tracking, link tracking, snippets and 50 mail merge sends a day. It does not include CRM pipelines, so a team that wants to track deals needs Pro or higher."
      ],
      [
        "Can I get a refund from Streak?",
        "It depends on Streak's decision. The terms ask yearly customers to request a refund within 30 days of the invoice and monthly customers within 14 days. Downgrades and removed users are never refunded."
      ]
    ],
    "sources": [
      {
        "label": "Streak pricing",
        "url": "https://www.streak.com/pricing"
      },
      {
        "label": "Streak terms of service",
        "url": "https://www.streak.com/terms"
      },
      {
        "label": "Canceling your Streak plan",
        "url": "https://support.streak.com/en/articles/2466485-canceling-your-plan"
      },
      {
        "label": "Streak on nonprofit CRMs",
        "url": "https://www.streak.com/post/best-crm-for-nonprofits"
      }
    ]
  },
  {
    "slug": "speechify",
    "name": "Speechify",
    "url": "https://speechify.com/pricing/",
    "searchTitle": "Speechify Discount: Student Offer and $139 Yearly Plan",
    "meta": "Speechify discount guide: Premium is $139 a year or $29 a month. See the 25% student offer, free K-12 access in the US and trial rules.",
    "intro": "Speechify reads documents, books and web pages aloud. This page covers the reading app and its Premium plan, not Speechify Studio or the developer API.",
    "summary": "Students should check the student routes first. Everyone else should compare five months of monthly billing with one yearly payment.",
    "best": "The best Speechify discount for most people is annual billing at $139 a year, because Speechify gives the monthly price as $29. Verified students can do better, with 25% off Premium through UNiDAYS according to Speechify's blog, and the company advertises free Premium for US K-12 students. Under the terms, a promotion normally covers the first period only, and renewal is charged at the rate in effect then.",
    "related": ["elevenreader", "murf-ai", "blinkist", "descript"],
    "profile": {
      "isNew": false,
      "categorySlug": "ai-tools",
      "pricingModel": "Freemium",
      "description": "Speechify is a text to speech app that reads PDFs, books, documents and web pages aloud with AI voices.",
      "features": [
        "Reads PDFs and web pages",
        "400+ AI voices in Premium",
        "Voice typing",
        "Mobile, desktop and web",
        "AI quizzes and podcasts"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "$139 a year, about 60% less than paying monthly",
        "terms": "Speechify shows this as $11.58 a month. The full $139 is charged once, and app store prices can differ from the website.",
        "sourceUrl": "https://speechify.com/blog/how-much-does-speechify-cost/"
      },
      {
        "type": "Education offer",
        "saving": "25% off Premium for verified students",
        "terms": "Speechify's blog says this runs through UNiDAYS, with similar offers on Student Beans. Verify first and check the final price.",
        "sourceUrl": "https://speechify.com/blog/is-speechify-free-for-students/"
      },
      {
        "type": "Education offer",
        "saving": "Free Premium for US K-12 students",
        "terms": "Advertised on Speechify's student site. Read the conditions on that page and confirm who qualifies before you sign up.",
        "sourceUrl": "https://students.speechify.com/"
      }
    ],
    "options": [
      [
        "Free",
        "Light listening with standard voices",
        "$0, up to 1.5x speed and up to 5 files"
      ],
      [
        "Premium yearly",
        "Regular listeners who study or read for work",
        "$139 a year, shown as $11.58 a month"
      ],
      [
        "Premium monthly",
        "A single exam period or project",
        "$29 a month according to Speechify's blog"
      ],
      [
        "Schools and teams",
        "Education groups that need many accounts",
        "Custom quote after a demo request"
      ]
    ],
    "sections": [
      [
        "Speechify pricing: free against Premium",
        "The free plan has 10 standard voices, speeds up to 1.5x and uploads of up to 5 files. Premium costs $139 for the year and adds 400+ voices in 60+ languages, speeds up to 4.5x and unlimited voice typing. The $11.58 on the page is only the yearly price divided by 12. You do not pay it month by month."
      ],
      [
        "Is the yearly plan worth it?",
        "At $29 a month, twelve payments come to $348, which is $209 more than the yearly plan. Four monthly payments cost $116 and five cost $145. So the yearly plan is cheaper once you need Speechify for five months or more. For one semester of four months, monthly billing costs less, if you remember to cancel."
      ],
      [
        "Speechify discount for teachers and students",
        "Speechify's blog describes 25% off through UNiDAYS. Taken from $139, that would be about $104. School pupils in the US should look at the K-12 page before paying anything. We found no separate teacher or military price. A teacher can ask the school to request an education quote, which covers a whole group of users."
      ],
      [
        "Renewal, cancelling and refunds",
        "Cancel where you bought. That means account settings for a website purchase, or the App Store or Google Play for an app purchase. Premium then stays active until the paid period ends. Speechify's pages do not agree on refund timing, so check the current refund rule before you buy. App store purchases follow different rules."
      ],
      [
        "Speechify vs ElevenReader",
        "Both apps read text aloud, so voice quality is a personal choice. Load the same chapter into each free version and listen for ten minutes. Speechify is a stronger candidate if you want voice typing and quizzes in the same app. If you only want to hear news articles, a simpler reader may be enough."
      ],
      [
        "Avoid the wrong Speechify product",
        "Speechify also sells tools for creators and a paid API. A reading subscription is a different purchase, so check the product name at checkout. Test your longest PDF on the free plan as well. If 1.5x speed and standard voices are fine for you, there is no reason to pay for Premium."
      ]
    ],
    "redeem": [
      "Read one long document on the free plan to see if the voices and speed limit are enough.",
      "If you study, check the K-12 page or verify through UNiDAYS before opening the normal checkout.",
      "Compare the website price with the price in your phone's app store.",
      "Note the trial length on the checkout page and set a reminder to cancel before it ends."
    ],
    "eligibility": [
      [
        "College students",
        "25% off after student verification, according to Speechify's blog."
      ],
      [
        "US K-12 students",
        "Free Premium is advertised on the student site."
      ],
      [
        "Free trial",
        "3 or 7 days. The checkout page shows which one you get."
      ],
      [
        "Teachers and military",
        "We found no separate price on Speechify's pages."
      ]
    ],
    "troubleshooting": [
      [
        "The app shows a higher price than the website",
        "App store prices can differ. Compare both before subscribing, and buy in only one place."
      ],
      [
        "You cannot find the cancel button",
        "Check where you paid. For an iPhone or iPad trial, cancel through Apple at least 24 hours before it ends."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Premium at $11.58 a month with a total of $139, and a free plan limited to 1.5x speed.",
      "On 2026-12-28, Speechify's site advertised a new member offer of 60% off, which matches its stated gap between yearly and monthly billing."
    ],
    "faqs": [
      [
        "Is there a Speechify promo code for students?",
        "We found no working public code to list on 28 December 2026. Speechify's blog says verified students get 25% off through UNiDAYS, so any student code comes from there after you prove your status."
      ],
      [
        "Is Speechify free?",
        "Yes, there is a free plan with no time limit and no credit card. It has 10 standard voices, speeds up to 1.5x and uploads of up to 5 files. More voices and higher speeds need Premium."
      ],
      [
        "How does the Speechify free trial work?",
        "The Premium trial lasts 3 or 7 days, and checkout shows the length and price first. It becomes a paid subscription unless you cancel. The free plan is separate and does not expire."
      ],
      [
        "What is the Speechify 60% discount?",
        "It appears to be the gap between monthly and yearly billing. Twelve payments of $29 are $348, while the yearly plan is $139, about 60% less. Check the checkout total before you treat it as an extra discount."
      ]
    ],
    "sources": [
      {
        "label": "Speechify pricing",
        "url": "https://speechify.com/pricing/"
      },
      {
        "label": "How much Speechify costs",
        "url": "https://speechify.com/blog/how-much-does-speechify-cost/"
      },
      {
        "label": "Speechify for students",
        "url": "https://students.speechify.com/"
      },
      {
        "label": "Speechify terms",
        "url": "https://speechify.com/terms/"
      }
    ]
  },
  {
    "slug": "later-app",
    "name": "Later",
    "url": "https://later.com/pricing/",
    "searchTitle": "Later Discount: 25% Off Yearly, 50% Off for Nonprofits",
    "meta": "Later discount guide for the social media scheduler: 25% off with yearly billing, 50% off annual Growth for nonprofits, and the real plan totals.",
    "intro": "Later plans and publishes social media posts. This page is about the later.com scheduler, not pay-later services or phone cases.",
    "summary": "Count your social sets and users first. Then compare Growth with add-ons against Scale, because the two can cost the same.",
    "best": "The best Later discount for most buyers is 25% off with annual billing, which Later also describes as 3 months free. Qualified nonprofits get a bigger saving, 50% off the annual Growth plan. Yearly billing suits a brand that posts all year. Later says its plans are non-refundable, so finish the 14-day trial and check your renewal date before you pay for a year.",
    "related": ["buffer", "hootsuite", "metricool", "socialbee"],
    "profile": {
      "isNew": false,
      "categorySlug": "marketing",
      "pricingModel": "Free Trial",
      "description": "Later is a social media planner for scheduling posts, checking analytics and managing a link in bio page.",
      "features": [
        "Visual content calendar",
        "Auto publishing",
        "Link in Bio",
        "Social analytics",
        "AI caption tools"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 25% with an annual subscription",
        "terms": "Applies to Starter, Growth and Scale. The monthly figures on the page are billed once a year, and tax is extra.",
        "sourceUrl": "https://later.com/pricing/"
      },
      {
        "type": "Nonprofit discount",
        "saving": "50% off the annual Growth plan",
        "terms": "For qualified nonprofits that apply by form. It excludes add-ons and iOS purchases, and cannot join other codes.",
        "sourceUrl": "https://help.later.com/en/articles/14688833"
      },
      {
        "type": "Organization offer",
        "saving": "$20 off the first month through a referral",
        "terms": "For new customers on Growth or Scale who receive a code from an invited subscriber. Starter does not qualify.",
        "sourceUrl": "https://later.com/refer-later/"
      }
    ],
    "options": [
      [
        "Starter",
        "One person with one brand",
        "$18.75 a month billed yearly, 1 social set and 1 user"
      ],
      [
        "Growth",
        "Small teams that approve posts together",
        "$37.50 a month billed yearly, 2 social sets and 2 users"
      ],
      [
        "Scale",
        "Agencies and brands with several accounts",
        "$82.50 a month billed yearly, 6 social sets and 4 users"
      ],
      [
        "14-day trial",
        "Anyone comparing the plans",
        "Free on all three plans"
      ]
    ],
    "sections": [
      [
        "Later pricing plans and what a social set is",
        "A social set holds one profile from each network that Later supports, up to 8 profiles. Starter includes 1 set, Growth has 2 and Scale has 6. Two Instagram accounts therefore need two sets, even if you use no other network. This is the number to count first, because Starter cannot buy an extra set."
      ],
      [
        "Later yearly billing worked out",
        "Starter at $18.75 a month is $225 for the year. Growth is $450 and Scale is $990. Because the yearly price is 25% off, the matching monthly rates work out at $25, $50 and $110. Over 12 months, yearly billing saves $75 on Starter, $150 on Growth and $330 on Scale, before tax."
      ],
      [
        "Nonprofit, student and agency routes",
        "Nonprofits start a Growth trial on a computer and send the application form. The 50% covers the plan, not extra users or social sets. We found no student price. Agencies have no separate public rate, but an invited Growth or Scale customer can share a code for $20 off a new customer's first month."
      ],
      [
        "Cancelling Later and the refund rule",
        "On the web, cancel in Settings under Subscription. You keep paid features until the billing cycle ends. The help centre says plans are non-refundable, although the terms allow some requests to be reviewed case by case. If you started the trial on an iPhone, cancel it there. Apple handles refunds for those purchases."
      ],
      [
        "Later vs Buffer",
        "Later is built around a visual calendar, so it fits brands that plan Instagram and TikTok by how the feed looks. It also groups accounts into sets. Buffer is a good alternative to price if you have only a few channels on different networks. Write down your exact accounts, then ask each tool for that total."
      ],
      [
        "When Growth with add-ons costs the same as Scale",
        "On yearly billing, an extra social set is $11.25 a month. Growth plus four more sets is $37.50 plus $45, which equals $82.50. That is exactly the Scale price for 6 sets, and Scale also has 4 users and unlimited posts. If you need six sets, skip the add-ons and choose Scale. If you need three, Growth with one extra set is $48.75 and stays cheaper."
      ]
    ],
    "redeem": [
      "Count your profiles and group them into social sets.",
      "Start the 14-day trial on a computer, since coupons and the nonprofit offer do not work in the iOS app.",
      "Select yearly billing, or send the nonprofit form before you pay for Growth.",
      "Save the renewal date and cancel in Settings before it if you no longer need the plan."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "25% for anyone who chooses an annual plan."
      ],
      [
        "Nonprofits",
        "50% off annual Growth after Later approves the application."
      ],
      [
        "Referral",
        "New customers on Growth or Scale only, for the first monthly charge."
      ],
      [
        "Coupons",
        "Desktop only, and codes are case-sensitive."
      ]
    ],
    "troubleshooting": [
      [
        "A coupon does not work in the app",
        "Later accepts coupons on desktop only. Sign in at later.com and type the code with the same capital letters."
      ],
      [
        "You need one more social set on Starter",
        "Starter does not sell add-ons. Move to Growth, which has 2 sets and allows more."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $18.75, Growth at $37.50 and Scale at $82.50 a month, billed yearly.",
      "On 2026-12-28, Later listed extra social sets at $11.25 and extra users at $3.75 a month each on Growth and Scale."
    ],
    "faqs": [
      [
        "Is there a Later app coupon code?",
        "Later does publish codes for some promotions, but we have not confirmed a working one to list on 28 December 2026. The sure saving is 25% off with yearly billing. Coupons work on desktop only, not in the iOS app."
      ],
      [
        "How much does Later cost?",
        "Later costs $18.75 a month for Starter, $37.50 for Growth and $82.50 for Scale when billed yearly. That means one payment of $225, $450 or $990, with tax added where it applies."
      ],
      [
        "Does Later have a nonprofit discount?",
        "Yes. Qualified nonprofits can get 50% off the annual Growth plan. Start a Growth trial, complete the form and wait for the decision. The offer does not cover add-ons or purchases made in the iOS app."
      ],
      [
        "Is Later free to use?",
        "Later offers a 14-day free trial, and its pricing page shows three paid plans after that. Cancel before the trial ends and you are not charged. We saw no permanent free plan on the pricing page."
      ]
    ],
    "sources": [
      {
        "label": "Later pricing",
        "url": "https://later.com/pricing/"
      },
      {
        "label": "Later nonprofit discount",
        "url": "https://help.later.com/en/articles/14688833"
      },
      {
        "label": "Later referral program",
        "url": "https://later.com/refer-later/"
      },
      {
        "label": "Later refund policy",
        "url": "https://help.later.com/hc/en-us/articles/360042991873-Later-s-Refund-Policy"
      }
    ]
  },
  {
    "slug": "dubsado",
    "name": "Dubsado",
    "url": "https://www.dubsado.com/pricing",
    "searchTitle": "Dubsado Discount: Yearly Savings and 20% Referral Offer",
    "meta": "Dubsado discount guide: Starter is $335 a year, Premier is $525, and a referral link takes 20% off your first payment. See the refund limit.",
    "intro": "Dubsado helps small service businesses manage clients, contracts, forms and invoices. There are two paid plans, and the right choice depends mostly on scheduling and automation.",
    "summary": "Use the full 21-day trial, decide if you need workflows, then combine a referral link with a yearly plan on your first payment.",
    "best": "The best Dubsado discount for a new customer is a referral link, which takes 20% off the first month or first year of a paid plan. Used on annual billing, it lowers the first Premier payment from $525 to $420. It suits a business that has finished the 21-day trial and is ready to commit. The referral saving does not repeat, so expect the normal price at renewal.",
    "related": ["bonsai", "plutio", "paperbell", "calendly"],
    "profile": {
      "isNew": true,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "Dubsado is a client management tool for service businesses, with forms, contracts, invoices, scheduling and workflows.",
      "features": [
        "Client portals",
        "Invoices and payment plans",
        "Contracts and forms",
        "Scheduling in Premier",
        "Automated workflows in Premier"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Choose annual and get 2 months worth of savings",
        "terms": "Starter is $335 a year or $35 a month. Premier is $525 a year or $55 a month. All prices are in USD.",
        "sourceUrl": "https://www.dubsado.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "20% off the first month or first year by referral",
        "terms": "One referral discount per account, on the first paid subscription only. The link stays active for 90 days after the click.",
        "sourceUrl": "https://help.dubsado.com/en/articles/17684028-join-the-dubsado-affiliate-program"
      }
    ],
    "options": [
      [
        "Starter",
        "New businesses that need invoices, forms and client portals",
        "$335 a year or $35 a month"
      ],
      [
        "Premier",
        "Busy businesses that need scheduling and workflows",
        "$525 a year or $55 a month"
      ],
      [
        "Extra brand",
        "Owners who run more than one business",
        "$10 a month per additional brand"
      ],
      [
        "Extra users",
        "Teams with more than 3 additional people",
        "First 3 free, then $25 a month for 4 to 10 users"
      ]
    ],
    "sections": [
      [
        "Dubsado pricing per month and per year",
        "Starter is $35 a month or $335 a year. Premier is $55 a month or $525 a year. Both have unlimited projects and clients. The $190 yearly gap buys scheduling, automated workflows, public proposals, bookkeeping links and Zapier. Starter also allows only 1 active lead capture form, while Premier has no limit."
      ],
      [
        "What yearly billing really saves",
        "Twelve monthly Starter payments are $420, so the yearly plan saves $85. For Premier, $660 falls to $525, a saving of $135. Dubsado calls this 2 months of savings, and the sum is slightly better than that. Yearly billing makes sense after you have moved real clients into the system, not before."
      ],
      [
        "Referral, student and nonprofit discounts",
        "Dubsado users can share a referral link that gives 20% off your first payment. On yearly Starter that means $268 instead of $335. Ask a colleague or your designer if they have one. Some invited partners can offer more. We found no student or nonprofit price on Dubsado's pages, so contact support if you need one."
      ],
      [
        "Dubsado cancellation and refund limits",
        "Cancel in Settings under Billing. Dubsado does not accept cancellation by email or phone. A yearly plan can be refunded in full only if you cancel and ask within 14 days of the last annual charge. After that there is no partial refund. Monthly refunds never cover more than the latest month."
      ],
      [
        "Dubsado vs HoneyBook and Bonsai",
        "People often compare these tools because all three serve independent businesses. Dubsado is attractive when you want detailed workflows and your own forms. That takes time to set up. A person who mainly needs a contract and an invoice could look at Bonsai first. Build one real client project in each trial and see which you finish."
      ],
      [
        "Extra charges to check before you upgrade",
        "Additional brands cost $10 a month each, so two extra brands add $240 a year. You get 3 additional users for free. The next level, for 4 to 10 users, is $25 a month, or $300 a year. Remove old team members before you cross that line. Notetaker is listed as free while it is in Labs, so its price may change."
      ]
    ],
    "redeem": [
      "Start the 21-day trial and build one complete client process, from form to paid invoice.",
      "Decide if you need Premier's scheduling and workflows or if Starter is enough.",
      "Open a referral link from someone you know before subscribing, because it cannot be added after purchase.",
      "Pick yearly or monthly, then mark the 14-day refund limit and the renewal date."
    ],
    "eligibility": [
      [
        "Referral saving",
        "Once per account, on the first paid subscription only."
      ],
      [
        "Free trial",
        "21 days with Premier features and no credit card."
      ],
      [
        "Trial extension",
        "One 7-day extension per workspace, which you can request yourself."
      ],
      [
        "Yearly refund",
        "Within 14 days of the last annual charge."
      ]
    ],
    "troubleshooting": [
      [
        "The coupon field is missing",
        "It appears only when you subscribe your primary workspace, and it closes after one code. A referral link may have already applied its discount."
      ],
      [
        "Clients cannot pay after the trial",
        "An expired trial blocks invoices, contracts and the portal. Your data remains, so subscribe or ask for the 7-day extension."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $335 a year and Premier at $525 a year, in USD.",
      "On 2026-12-28, Dubsado included 3 additional users for free and charged $25 a month for 4 to 10 users."
    ],
    "faqs": [
      [
        "Is there a Dubsado promo code for 2026?",
        "We found no working public code to list on 28 December 2026. Dubsado's codes mostly belong to individual referrers. A referral link from a user gives 20% off your first month or first year, and it applies by itself."
      ],
      [
        "Is Dubsado free?",
        "No, not after the trial. New accounts get 21 days with Premier features and no credit card. Dubsado does not charge you automatically at the end, but clients cannot pay invoices or sign contracts until you subscribe."
      ],
      [
        "How much is Dubsado per month?",
        "Dubsado Starter is $35 a month and Premier is $55 a month. Paid yearly, they cost $335 and $525, which works out at about $27.92 and $43.75 a month."
      ],
      [
        "Is Dubsado or HoneyBook better?",
        "Dubsado is the better fit if you want to design your own workflows and forms and have time to set them up. Compare it with HoneyBook by building the same client project in both, then compare the full yearly cost with your number of users."
      ]
    ],
    "sources": [
      {
        "label": "Dubsado pricing",
        "url": "https://www.dubsado.com/pricing"
      },
      {
        "label": "Dubsado paid plan sign-up",
        "url": "https://help.dubsado.com/en/articles/15920478-sign-up-for-a-paid-plan"
      },
      {
        "label": "Cancel a Dubsado subscription",
        "url": "https://help.dubsado.com/en/articles/15920721-cancel-your-subscription"
      },
      {
        "label": "Dubsado free trial",
        "url": "https://help.dubsado.com/en/articles/13473237-start-your-free-trial"
      }
    ]
  },
  {
    "slug": "firelight",
    "name": "Firelight",
    "url": "https://firelightwp.com/pro-lightbox/pricing/",
    "searchTitle": "Firelight Discount Code PRO20: 20% Off, Cart Tested",
    "meta": "Firelight discount code PRO20 cut the Pro+ lightbox licence from $59 to $47.20 in our guest cart. See site limits, the free trial and renewal advice.",
    "intro": "Firelight is a WordPress lightbox plugin that was called Easy FancyBox. It opens images, videos and PDFs in a window over the page. This guide is not about games, festivals or plants with the same name.",
    "summary": "Try the free plugin first. If you need Pro, compare the site limits and look at the pay-once choice before the trial ends.",
    "best": "The best Firelight discount code is PRO20, which takes 20% off. In our guest cart on 28 December 2026 it cut the annual Pro+ licence from $59 to $47.20 and Lite from $39 to $31.20. Both start with a 7-day trial and no charge that day. With several websites, compare the 5 and 25 site licences as well. The checkout also offers a pay-once licence if you do not want a renewal.",
    "related": ["nextgen-gallery", "soliloquy", "popup-maker", "imagify"],
    "profile": {
      "isNew": true,
      "categorySlug": "dev-tools",
      "pricingModel": "Freemium",
      "description": "Firelight is a WordPress lightbox plugin, formerly Easy FancyBox, for opening images, videos and PDFs over a page.",
      "features": [
        "Image and gallery lightbox",
        "Video and PDF support",
        "Popups and modals",
        "Slideshow in Pro",
        "Social sharing in Pro"
      ]
    },
    "savings": [
      {
        "type": "Bundle discount",
        "saving": "Pro+ for 25 sites at $129, against $59 for one site",
        "terms": "The Pro+ licence is also sold for 5 sites at $69. Choose the size at checkout and confirm how the licence renews.",
        "sourceUrl": "https://firelightwp.com/pro-lightbox/pricing/"
      }
    ],
    "options": [
      [
        "Free plugin",
        "Sites that need a simple image or video lightbox",
        "$0"
      ],
      [
        "Lite",
        "Owners who want the lowest Pro price",
        "$39 for 1 site, $49 for 5, $99 for 25"
      ],
      [
        "Pro+",
        "The plan marked most popular",
        "$59 for 1 site, $69 for 5, $129 for 25"
      ],
      [
        "Enterprise",
        "Agencies with many websites",
        "$199 for unlimited sites"
      ]
    ],
    "sections": [
      [
        "Firelight Pro lightbox prices",
        "Lite starts at $39 and Pro+ starts at $59, each for one site. Enterprise is $199 for unlimited sites. The pricing page does not print a billing period beside these numbers. It mentions a separate pay-once choice, so treat the others as renewing until checkout tells you more. Read that line before you enter a card, and save a copy of the order page with the renewal terms."
      ],
      [
        "One site, five sites or twenty-five",
        "The second size is the clear bargain. Pro+ for 5 sites costs $69, only $10 more than one site, or $13.80 for each. With 25 sites the price is $129, about $5.16 each. Enterprise costs $70 more than that, so it makes sense only when you manage more than 25 websites."
      ],
      [
        "Yearly renewal or a lifetime plan",
        "Firelight says lifetime plans appear after you click Try It Free, under Pay Once. No lifetime price is shown on the pricing page. To compare, divide the pay-once price by the renewing price. If the answer is 3, you need more than three years of use before it wins. Nothing is saved if you rebuild the site next year."
      ],
      [
        "Trial, cancelling and refunds",
        "Every Pro plan starts with a 7-day trial, and Firelight says you are not charged if you cancel in that time. We found no refund period on its pages. The contact form accepts refund questions, so ask before the trial ends. We also found no student, nonprofit or startup price."
      ],
      [
        "Firelight vs NextGEN Gallery",
        "These plugins solve different problems. Firelight adds a viewing window to images that you already have in your WordPress pages. NextGEN Gallery is made for organising and showing galleries. If your theme already displays your pictures well, a lightbox may be all you need. If you want to manage many albums, compare gallery plugins instead."
      ],
      [
        "Is the free lightbox enough?",
        "The free plugin finds images and galleries by itself and can open YouTube, Vimeo and PDF files. Many small sites need nothing else. Pro adds options such as image zooming, a slideshow, social sharing and comments. Write down the one Pro option you need. If you cannot name it, keep the free version."
      ]
    ],
    "redeem": [
      "Install the free Firelight plugin and check your galleries on a phone and a computer.",
      "Count your websites, then open the pricing page and choose a licence size.",
      "Open Have a promotional code at checkout, enter PRO20 and check that the total falls.",
      "Test Pro during the 7 days and cancel before the trial ends if you do not need it."
    ],
    "eligibility": [
      [
        "Free plugin",
        "Any WordPress site owner can install it without a licence."
      ],
      [
        "Pro trial",
        "7 days on all Pro plans."
      ],
      [
        "Older customers",
        "Buyers from before June 12, 2024 with an active licence use the old account area."
      ]
    ],
    "troubleshooting": [
      [
        "Your old Easy FancyBox Pro licence has expired",
        "Firelight says old licences cannot be renewed in the old system. Buy a new licence as a new customer."
      ],
      [
        "You cannot find your licence",
        "The pricing page links to an old and a new account area. Use the old one if you bought before June 12, 2024."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Lite at $39, Pro+ at $59 and Enterprise at $199, with a 7-day trial on each.",
      "On 2026-12-28, a Pro+ licence for 5 sites was $69, while the licence for 1 site was $59."
    ],
    "faqs": [
      [
        "Is there a Firelight coupon code?",
        "Yes. The code is PRO20, printed on Firelight's own pricing page. In our guest cart on 28 December 2026 it took 20% off, so Pro+ fell from $59 to $47.20. Type it in the box under Have a promotional code."
      ],
      [
        "Is Firelight free?",
        "Firelight has a free WordPress plugin that opens images, galleries, videos and PDFs. The Pro plans add more options and start at $39 for one site, with a 7-day trial before the first charge."
      ],
      [
        "Is Firelight the same as Easy FancyBox?",
        "Yes. Firelight Lightbox is the new name of the Easy FancyBox plugin for WordPress. If you bought Easy FancyBox Pro and the licence has expired, you need to buy a new Firelight licence."
      ],
      [
        "Does Firelight have a lifetime licence?",
        "Yes, the pricing page says lifetime plans are available. Click Try It Free and look for the Pay Once option. The price is not printed on the pricing page, so check it at checkout before you decide."
      ]
    ],
    "sources": [
      {
        "label": "Firelight Pro pricing",
        "url": "https://firelightwp.com/pro-lightbox/pricing/"
      },
      {
        "label": "Firelight free lightbox",
        "url": "https://firelightwp.com/free-lightbox/"
      },
      {
        "label": "Firelight ownership and licence news",
        "url": "https://firelightwp.com/big-news-new-ownership-website-pro-plugin/"
      }
    ]
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_41: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
