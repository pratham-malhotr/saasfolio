import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// December batch 38: well-known brands that had no guide yet, researched on each vendor's
// own pages on 2026-12-28. A working code is named only after our guest cart accepted it.
const REVIEWED_AT = "2026-12-28";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    "slug": "greengeeks",
    "name": "GreenGeeks",
    "url": "https://www.greengeeks.com/pricing",
    "searchTitle": "GreenGeeks Discount: First-Year Price vs Renewal Cost",
    "meta": "GreenGeeks discount guide: the low price covers the first 12 months only. See Lite, Pro and Premium renewal rates and VPS terms before you pay.",
    "intro": "GreenGeeks sells shared, WordPress, VPS and reseller hosting and matches its energy use with 300% renewable energy. The first bill is low and the renewal is much higher, so this guide looks at both.",
    "summary": "Take the 12-month introductory price on the smallest plan that fits, then decide before renewal if the normal rate is worth it.",
    "best": "The best GreenGeeks discount is the introductory price on a 12-month shared hosting plan, because it applies to the whole first year. It suits a new site that needs hosting and a domain at a low starting cost. The renewal is the real price: Lite renews at $14.95 a month, Pro at $19.95 and Premium at $31.95. Set a reminder in month 11 so you can compare hosts before that bill.",
    "related": ["siteground", "hostinger", "bluehost", "namecheap"],
    "profile": {
      "isNew": true,
      "categorySlug": "hosting",
      "pricingModel": "Paid",
      "description": "GreenGeeks is a web host for shared, WordPress, VPS and reseller hosting that matches its energy use with renewable energy.",
      "features": [
        "Shared and WordPress hosting",
        "Self-managed and managed VPS",
        "Reseller hosting with cPanel accounts",
        "Free SSL certificates",
        "300% renewable energy match"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Lower introductory rate when you prepay 12 months of shared hosting",
        "terms": "Applies to the first term only. Lite then renews at $14.95 a month, Pro at $19.95 and Premium at $31.95.",
        "sourceUrl": "https://www.greengeeks.com/pricing"
      },
      {
        "type": "Annual billing",
        "saving": "Self-managed VPS 4GB at $6.49 a month for 24 months",
        "terms": "Listed as a special price against $19.99. It renews at $19.99 a month for the same term, so check the total before you order.",
        "sourceUrl": "https://www.greengeeks.com/pricing"
      }
    ],
    "options": [
      [
        "Lite",
        "One small site, or up to 5 websites in 25 GB",
        "Introductory price for 12 months, then $14.95 a month"
      ],
      [
        "Pro",
        "Many small sites that fit in 50 GB",
        "Introductory price for 12 months, then $19.95 a month"
      ],
      [
        "Premium",
        "Busy sites or stores that need 100 GB",
        "Introductory price for 12 months, then $31.95 a month"
      ],
      [
        "Self-managed VPS 4GB",
        "People who can manage a Linux server",
        "$6.49 a month for 24 months, then $19.99 a month"
      ]
    ],
    "sections": [
      [
        "GreenGeeks pricing: the first year and the second",
        "Shared hosting is prepaid for 12 months at an introductory rate. A seasonal sale was showing on 28 December 2026 and may have ended. The renewal rates matter more. At $14.95 a month, a year of Lite costs $179.40. Pro at $19.95 costs $239.40, and Premium at $31.95 costs $383.40. Add your first-year price to one renewal year to see a fair two-year cost."
      ],
      [
        "Lite, Pro or Premium?",
        "Lite already allows 5 websites and 25 GB of space, which is enough for many blogs. Pro removes the website limit and gives 50 GB. Premium gives 100 GB. The gap between Lite and Pro at renewal is $5 a month, or $60 a year. Buy Pro only if you will run more than 5 sites or need the space."
      ],
      [
        "GreenGeeks VPS pricing over 24 months",
        "The self-managed 4GB VPS is $6.49 a month for 24 months, a total of $155.76. The next 24 months at $19.99 would total $479.76. You get full root access, 1 vCPU and 50 GB of NVMe storage, but you do the server work yourself. If you cannot update Linux, look at the managed VPS or stay on shared hosting."
      ],
      [
        "Student and nonprofit hosting",
        "GreenGeeks has separate pages for students and nonprofits. The student page shows the usual Lite, Pro and Premium plans with first-year prices, not a separate school rate that needs proof. The nonprofit page also shows the standard plans. The renewal figures on the student page differ from the main pricing page, so trust the cart total and compare both pages before you order."
      ],
      [
        "Renewal, cancelling and refunds",
        "Auto-renewal is on by default. GreenGeeks sends renewal emails between 15 and 30 days before the date. Turn auto-renewal off with the Manage button beside each service. Hosting has a 30-day money-back guarantee, but it does not cover renewals, and domain fees are not refunded. The Cancel Now choice ends the account at once, so download your files first."
      ],
      [
        "GreenGeeks vs Hostinger, and the domain cost",
        "GreenGeeks fits people who want the renewable energy match with cPanel hosting. Hostinger is worth comparing if price is your only test. Compare renewal rates, not banners. Also check the domain. GreenGeeks includes a free domain for the first year, and after that you pay for it each year. If you may move host, buying the domain at a separate registrar keeps the two bills apart."
      ]
    ],
    "redeem": [
      "Count your websites and storage, then choose Lite unless you need more than 5 sites.",
      "Open the pricing page and read the renewal line under the plan, not only the large price.",
      "In the cart, remove add-ons you did not ask for and check the 12-month total.",
      "Turn off auto-renewal or set a reminder one month before the renewal date."
    ],
    "eligibility": [
      [
        "Introductory price",
        "New hosting orders for the first term only."
      ],
      [
        "Money-back guarantee",
        "30 days on a new hosting order. Renewals and domain fees are not covered."
      ],
      [
        "Free domain",
        "Included for the first year with shared hosting. Later years are charged."
      ]
    ],
    "troubleshooting": [
      [
        "Your renewal bill is far higher than the first one",
        "This is the normal rate, not an error. Compare it with the renewal line on the pricing page and ask support for options before the date."
      ],
      [
        "You turned off renewal for hosting but got a domain bill",
        "Each service is handled separately. Open the domain in your dashboard, or send a billing ticket to stop its renewal."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists renewal rates of $14.95 for Lite, $19.95 for Pro and $31.95 for Premium a month.",
      "On 2026-12-28, GreenGeeks listed a 30-day money-back guarantee on its shared, VPS and reseller plans."
    ],
    "faqs": [
      [
        "Is there a GreenGeeks coupon code?",
        "We have no tested GreenGeeks code to list on 28 December 2026. The lower first-term price is already shown on the pricing page. Prepaying 12 months is the saving to use, and it does not apply again at renewal."
      ],
      [
        "How much does GreenGeeks cost after the first year?",
        "Lite renews at $14.95 a month, Pro at $19.95 and Premium at $31.95. For a full year, that is $179.40, $239.40 or $383.40 before tax. The introductory price does not return."
      ],
      [
        "Is GreenGeeks good for a small website?",
        "GreenGeeks Lite can hold up to 5 websites with 25 GB of space, which suits blogs and small company sites. The main point to weigh is the renewal price, because it is much higher than the first year."
      ],
      [
        "Does GreenGeeks hosting include a free domain?",
        "Yes, GreenGeeks includes a domain for the first year with shared hosting. You pay for the domain in later years, and domain fees are not refundable, so check the yearly domain price in the cart."
      ]
    ],
    "sources": [
      {
        "label": "GreenGeeks pricing",
        "url": "https://www.greengeeks.com/pricing"
      },
      {
        "label": "GreenGeeks renewal and cancellation options",
        "url": "https://www.greengeeks.com/support/article/getting-started-managing-renewal-and-cancellation-options/"
      },
      {
        "label": "GreenGeeks student hosting",
        "url": "https://www.greengeeks.com/student-hosting/"
      },
      {
        "label": "GreenGeeks shared hosting",
        "url": "https://www.greengeeks.com/shared-hosting/"
      }
    ]
  },
  {
    "slug": "roboform",
    "name": "RoboForm",
    "url": "https://www.roboform.com/pricing-personal",
    "searchTitle": "RoboForm Discount: Student, Military and Family Prices",
    "meta": "RoboForm discount guide: a free Premium year for students, 40% off for military families, and what Premium and Family cost at renewal.",
    "intro": "RoboForm is a password manager and form filler. It has a free plan for one device, and its best offers depend on who you are: student, professor, military family or a friend of a customer.",
    "summary": "Check the student, military and referral offers first. They cannot be used together, so choose the one that saves you most.",
    "best": "The best RoboForm discount is the college offer, which gives students and professors one free year of Premium and then a rate of $12 a year. If you do not study or teach, military families can get 40% off a new Premium subscription. Everyone else should compare the Free plan with Premium, which renews at $29.88 a year. Family covers up to 5 accounts and renews at $47.75 a year.",
    "related": ["bitwarden", "onepassword", "nordpass", "dashlane"],
    "profile": {
      "isNew": true,
      "categorySlug": "security",
      "pricingModel": "Freemium",
      "description": "RoboForm is a password manager that saves logins, fills web forms and stores passkeys for people, families and companies.",
      "features": [
        "Password storage and login",
        "Web form filling",
        "Secure sharing",
        "Data breach monitoring",
        "Emergency access"
      ]
    },
    "savings": [
      {
        "type": "Education offer",
        "saving": "One free year of Premium for students and professors, then $12 a year",
        "terms": "Needs a college email address. The $12 rate lasts while you remain an active student or professor.",
        "sourceUrl": "https://www.roboform.com/promotions/college"
      },
      {
        "type": "Organization offer",
        "saving": "40% off new Premium subscriptions for military members",
        "terms": "For service members, veterans and their families after an ID.me check. It cannot be combined with other codes.",
        "sourceUrl": "https://www.roboform.com/military-discount"
      },
      {
        "type": "Organization offer",
        "saving": "12 extra months of Premium for you and a friend",
        "terms": "The friend must order a new Premium subscription at full price through your referral link. Renewals do not count.",
        "sourceUrl": "https://help.roboform.com/hc/en-us/articles/360003500151-How-does-the-RoboForm-Referral-Program-work"
      },
      {
        "type": "Team discount",
        "saving": "Multi-year discount on RoboForm Business",
        "terms": "Business is $39.95 per user a year at the standard rate. The page says a multi-year discount is available, without a figure.",
        "sourceUrl": "https://www.roboform.com/en/pricing-business"
      }
    ],
    "options": [
      [
        "Free",
        "One person who uses a single device",
        "$0"
      ],
      [
        "Premium",
        "One person with a phone and a computer",
        "$2.49 a month, billed annually at $29.88"
      ],
      [
        "Family",
        "Up to 5 Premium accounts",
        "$3.98 a month, billed annually at $47.75"
      ],
      [
        "Business",
        "Teams that need central control",
        "$3.33 per user a month, billed annually at $39.95"
      ]
    ],
    "sections": [
      [
        "RoboForm Free vs paid",
        "The Free plan stores unlimited passwords, but only on a single device. That is the main reason to pay. Premium works on unlimited devices and adds phone and live chat support on weekdays. If you only save passwords on one laptop, Free may be enough. If you also want them on your phone, the choice is Premium or Family."
      ],
      [
        "RoboForm Premium and Family cost",
        "Premium renews at $29.88 a year. Family renews at $47.75 for up to 5 accounts. Two separate Premium subscriptions would cost $59.76, so Family is already cheaper for two people by $12.01 a year. With 5 people it works out at $9.55 each. RoboForm bills both plans annually, and new users may see a lower price for the first year only."
      ],
      [
        "RoboForm student discount and military discount",
        "Students and professors get one year of Premium free with a college email, then pay $12 a year while they stay active. Military members, veterans and their families get 40% off a new Premium subscription after an ID.me check. On the $29.88 list price that would be about $17.93. We found no nonprofit rate on the pages we read."
      ],
      [
        "RoboForm discount on renewal",
        "Most offers are for new subscriptions. The referral reward does not count for a renewal, and the help page on renewing does not mention a loyalty price. The student rate is the exception. If you are paying full price and still study or teach, check if your college email qualifies. Two people in one home should compare Family before they renew two Premium plans."
      ],
      [
        "Cancelling and refunds",
        "Premium and Family have a 30-day money-back guarantee. Where you cancel depends on where you paid. Apple and Google Play subscriptions are managed in those stores, and PayPal payments are stopped in PayPal. Business is different: RoboForm's licence terms say those licences are not refundable, so use the free trial first. It needs no credit card."
      ],
      [
        "RoboForm vs Bitwarden",
        "Both have a free plan, so test the free versions side by side. RoboForm is a good match if you fill long web forms often, because form filling is a main feature. Bitwarden suits people who prefer open source software. Before you pay, export your old passwords, import them, and check that logins work in the browser and phone you use every day."
      ]
    ],
    "redeem": [
      "Decide which offer fits you: college, military, referral or none.",
      "For the college offer, enter your college email on RoboForm's page and open the confirmation message.",
      "Compare Premium with Family if more than one person at home needs an account.",
      "After payment, note the renewal date and the place you must cancel, such as Apple, Google Play or PayPal."
    ],
    "eligibility": [
      [
        "College offer",
        "Active students and professors with a college email address."
      ],
      [
        "Military offer",
        "Service members, veterans and their families who are verified by ID.me."
      ],
      [
        "Referral reward",
        "New full-price Premium orders of 1, 2 or 3 years through a referral link."
      ]
    ],
    "troubleshooting": [
      [
        "The referral reward does not appear",
        "Check that your friend used the link, paid full price and did not add a discount code. Then contact RoboForm support."
      ],
      [
        "You cannot find the cancel button",
        "Check how you paid. Apple, Google Play and PayPal subscriptions must be stopped inside those accounts."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Premium renewal at $29.88 a year and Family renewal at $47.75 a year.",
      "On 2026-12-28, RoboForm's college page listed one free Premium year, then $12 a year for active students and professors."
    ],
    "faqs": [
      [
        "Is there a RoboForm discount code?",
        "We found no working public code to list on 28 December 2026. The offers to check are the free college year, 40% off for military families and the referral reward. The military offer and a promo code cannot be combined."
      ],
      [
        "Is RoboForm free?",
        "Yes, RoboForm has a Free plan with unlimited passwords on a single device. You need Premium, listed at $29.88 a year, to use your passwords on all of your phones and computers."
      ],
      [
        "Does RoboForm have a student discount?",
        "Yes. University students and professors can get one free year of RoboForm Premium with a college email. After that, the price is $12 a year for as long as they remain active students or professors."
      ],
      [
        "How much is the RoboForm Family plan?",
        "RoboForm Family renews at $47.75 a year and covers up to 5 Premium accounts. That is less than two separate Premium plans, which would cost $59.76 a year at the standard renewal price."
      ]
    ],
    "sources": [
      {
        "label": "RoboForm personal pricing",
        "url": "https://www.roboform.com/pricing-personal"
      },
      {
        "label": "RoboForm college offer",
        "url": "https://www.roboform.com/promotions/college"
      },
      {
        "label": "RoboForm military discount",
        "url": "https://www.roboform.com/military-discount"
      },
      {
        "label": "RoboForm business pricing",
        "url": "https://www.roboform.com/en/pricing-business"
      }
    ]
  },
  {
    "slug": "instantly-ai",
    "name": "Instantly",
    "url": "https://instantly.ai/pricing",
    "searchTitle": "Instantly Discount: Yearly Billing and Bundle Prices",
    "meta": "Instantly discount guide: compare Growth at $47 a month with the $94 Starter bundle, see the yearly saving and learn the no-refund rule.",
    "intro": "Instantly is a cold email and lead tool for sales teams. This guide is about instantly.ai, not the skin care or drink brands with similar names. Outreach and lead credits are separate bills, so the plan you choose matters more than a code.",
    "summary": "Start with the 14-day trial, buy only the Outreach plan if you have your own contacts, and go yearly after your first campaigns work.",
    "best": "The best Instantly discount is yearly billing on an Outreach plan, which Instantly's 2026 guides describe as 20% off, for example Growth at $37.60 instead of $47 a month. It suits teams that already send every month, because fees are not refundable. Start with the 14-day trial, which needs no credit card. Before the annual renewal, check that you still use both Outreach and Credits.",
    "related": ["smartlead", "lemlist", "apollo-io", "hunter-io"],
    "profile": {
      "isNew": false,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "Instantly is a sales outreach platform for sending cold email, warming up inboxes and finding business contacts.",
      "features": [
        "Unlimited email accounts",
        "Unlimited email warm-up",
        "B2B lead database",
        "AI email writer",
        "AI reply agent"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Growth Outreach at $37.60 a month on annual billing, listed as 20% off",
        "terms": "Compared with $47 on monthly billing. The figure is from Instantly's own guide, so confirm the yearly total in the cart.",
        "sourceUrl": "https://instantly.ai/blog/outbound-sales-software-pricing-guide/"
      },
      {
        "type": "Bundle discount",
        "saving": "Save 10% on bundles: Starter $85, Scale $175 or Agency $500 a month",
        "terms": "Shown against $94, $194 and $555 on the pricing page. Check which billing period this lower price needs before you pay.",
        "sourceUrl": "https://instantly.ai/pricing"
      }
    ],
    "options": [
      [
        "Outreach Growth",
        "Small senders who already have contacts",
        "$47 a month for 5000 emails and 1000 uploaded contacts"
      ],
      [
        "Starter bundle",
        "Small teams that need leads too",
        "$94 a month, or $85 with the 10% saving"
      ],
      [
        "Scale bundle",
        "Teams sending up to 100,000 emails a month",
        "$194 a month, or $175 with the 10% saving"
      ],
      [
        "Agency bundle",
        "High-volume senders and agencies",
        "$555 a month, or $500 with the 10% saving"
      ]
    ],
    "sections": [
      [
        "Instantly pricing: Outreach and Credits are separate",
        "Outreach sends the emails. Credits pay for lead data and AI research. Growth Outreach is $47 a month, and Growth Credits are another $47. The Starter bundle at $94 is simply those two together. So the bundle saves nothing at that price. The saving begins with the 10% offer, which brings Starter to $85. If you have your own contact list, buy Outreach only."
      ],
      [
        "Yearly against monthly",
        "Twelve months of Growth at $47 is $564. At $37.60 a month on annual billing, the year is $451.20, so you keep $112.80. You need more than nine months of use before yearly billing wins. Instantly's own articles do not all show the same Growth price, so use the total in your cart as the final figure."
      ],
      [
        "Startup, nonprofit and student prices",
        "We found no startup, nonprofit or student rate on Instantly's pages. There is a Refer-a-Friend program that pays 15% commission for the first 12 months. That is income for the person who shares the link, not a discount for the buyer. The terms also say that a sign-up with a promotional offer does not earn the reward."
      ],
      [
        "Cancelling and the no-refund rule",
        "Instantly's terms say all fees are non-refundable. You cancel in your account settings, and the plan stays active until the paid period ends. An email to support does not count as notice. Each subscription must be cancelled separately, so stopping Outreach may leave Credits running. The free trial is different. It ends by itself after 14 days."
      ],
      [
        "Instantly vs Smartlead",
        "Both are made for teams that send cold email from many inboxes. Instantly adds its own database of 450M+ leads and sells credits for it. Smartlead is worth a look if you already buy data somewhere else. Compare three numbers: emails a month, uploaded contacts and the cost of extra inboxes. Send only to people you may lawfully contact, and honour every opt-out."
      ],
      [
        "How to avoid paying for unused credits",
        "Growth Credits include 1500 credits a month, while Growth Outreach allows only 1000 uploaded contacts. A new sender can easily buy more lead data than it can use. Run one month with your own list first. Then add Credits when you know how many new contacts you need. Email domains and inboxes can be an extra cost, so add them to your budget."
      ]
    ],
    "redeem": [
      "Start the 14-day trial and connect one or two inboxes.",
      "Count your monthly emails and contacts, then choose Outreach only or a bundle.",
      "Compare the monthly and yearly totals in the cart and read the billing period.",
      "Save the renewal date and cancel each subscription in settings before it if you stop."
    ],
    "eligibility": [
      [
        "Free trial",
        "14 days without a credit card. It ends automatically."
      ],
      [
        "Yearly price",
        "Outreach plans paid for the year. Annual plans cannot be paused."
      ],
      [
        "Refund",
        "Fees are non-refundable under Instantly's terms."
      ]
    ],
    "troubleshooting": [
      [
        "You cancelled but another charge arrived",
        "Look for a second subscription. Outreach, Credits and add-ons are listed separately in Billing and Usage."
      ],
      [
        "The price differs from an Instantly article",
        "Some of Instantly's articles show older plan prices. Use the pricing page and the cart total."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists bundles at $94 for Starter, $194 for Scale and $555 for Agency a month.",
      "On 2026-12-28, Instantly's pricing page listed Growth Outreach at $47 a month with 5000 emails and 1000 uploaded contacts."
    ],
    "faqs": [
      [
        "Is there an Instantly promo code?",
        "We have no tested public code to list for instantly.ai on 28 December 2026. Yearly billing is the saving to use. Codes for Instantly Ageless belong to a different company and will not work here."
      ],
      [
        "How much does Instantly AI cost?",
        "Instantly's Growth Outreach plan is $47 a month. The Starter bundle, which adds lead credits, is $94 a month. Scale is $194 and Agency is $555. The pricing page also shows a 10% lower price for the bundles."
      ],
      [
        "Does Instantly have a free trial?",
        "Yes. Instantly offers a 14-day trial and its help centre says no credit card is required. The trial expires automatically, so there is nothing to cancel if you decide not to buy."
      ],
      [
        "Can I get a refund from Instantly?",
        "Do not plan on one. Instantly's terms say fees are non-refundable. If you cancel in the account settings, you can use the paid plan until the end of the billing period, but unused time is not paid back."
      ]
    ],
    "sources": [
      {
        "label": "Instantly pricing",
        "url": "https://instantly.ai/pricing"
      },
      {
        "label": "Instantly terms of service",
        "url": "https://instantly.ai/terms"
      },
      {
        "label": "Instantly free trial",
        "url": "https://help.instantly.ai/en/articles/13941298-instantly-free-trial"
      },
      {
        "label": "Instantly pricing guide 2026",
        "url": "https://instantly.ai/blog/outbound-sales-software-pricing-guide/"
      }
    ]
  },
  {
    "slug": "opus-clip",
    "name": "OpusClip",
    "url": "https://www.opus.pro/pricing",
    "searchTitle": "OpusClip Discount: Pro Yearly Costs Less Than Starter",
    "meta": "OpusClip discount guide: Pro is $174 a year, half the monthly price and less than 12 months of Starter. See trial, credit and refund rules.",
    "intro": "OpusClip turns long videos into short clips with captions. Its price list has a surprise: a year of the bigger Pro plan costs less than a year of the smaller Starter plan.",
    "summary": "Test Pro for 7 days, count the minutes of video you import, and choose Pro yearly if you will make clips for most of the year.",
    "best": "The best OpusClip discount is annual billing on Pro, which costs $174 a year instead of $348 for 12 monthly payments. It is even less than a year of Starter, which totals $180 because Starter is monthly only. It suits creators who post clips all year. Fees are generally not refundable, so use the 7-day Pro trial first and check your renewal date before the second year.",
    "related": ["submagic", "descript", "repurpose-io", "vidiq"],
    "profile": {
      "isNew": false,
      "categorySlug": "ai-tools",
      "pricingModel": "Freemium",
      "description": "OpusClip is an AI video tool that cuts long videos into short clips with captions, reframing and social scheduling.",
      "features": [
        "AI clipping with a virality score",
        "Animated captions",
        "Auto reframe",
        "Social media scheduler",
        "Team workspace"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save up to 50% with annual billing: Pro at $174 a year",
        "terms": "This works out at $14.50 a month instead of $29. Starter has no yearly option, so the saving is for Pro only.",
        "sourceUrl": "https://www.opus.pro/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "60 credits for you and a friend when the friend signs up",
        "terms": "This is the Agent Opus referral reward. An upgrade to Pro adds 50 more credits, and rewards stop at 1,500 credits a month.",
        "sourceUrl": "https://help.opus.pro/agent-opus/article/ao-onboarding-referral-rewards"
      }
    ],
    "options": [
      [
        "Free",
        "Trying the tool with a watermark",
        "$0 with 60 credits a month"
      ],
      [
        "Starter",
        "A creator who needs one or two busy months",
        "$15 a month with 150 credits, monthly only"
      ],
      [
        "Pro monthly",
        "Short projects that need Pro tools",
        "$29 a month"
      ],
      [
        "Pro yearly",
        "People and small teams who post all year",
        "$174 a year with 3600 credits over 12 months"
      ]
    ],
    "sections": [
      [
        "OpusClip pricing: why Pro can cost less than Starter",
        "Starter is $15 a month and has no yearly plan, so 12 months cost $180. Pro is $174 when billed annually. You pay $6 less and get 3600 credits over the year, while Starter gives 150 a month, or 1800. Starter is only the cheaper choice when you need the tool for less than a year."
      ],
      [
        "Pro monthly or yearly?",
        "Pro is $29 a month. Six monthly payments total $174, the same as the full year. So the rule is simple: if you will use Pro for more than six months, choose yearly. If you have one course or event to cut into clips, pay monthly for one or two months and cancel. The yearly total is charged at once."
      ],
      [
        "How many OpusClip credits do you need?",
        "Processing uses 1 credit for each minute of the original video, not of the finished clip. A 30-minute podcast uses 30 credits. The 60 free credits therefore cover about one hour of video a month. Starter covers 150 minutes. On Pro, unused credits roll over for 2 months. Trim long intros before you upload, because they use credits too."
      ],
      [
        "Is OpusClip free to use?",
        "Yes, there is a Free plan with 60 credits a month. Clips have a watermark, there is no editing, and you cannot export them after 3 days. New users can also test Pro for 7 days without a credit card. Prepare two or three real videos before you start the trial, so the week is not wasted."
      ],
      [
        "Student, nonprofit and team routes",
        "We found no student or nonprofit discount on OpusClip's pages. For a team, one Pro pack includes 2 seats. You cannot buy a seat alone. A second pack raises the limit to 4 seats and adds credits. Before you buy it, check if a third person really needs an account or only needs the finished files."
      ],
      [
        "Refunds, cancelling and OpusClip vs Descript",
        "OpusClip has no fixed money-back period. Its help centre says paid fees are non-refundable and requests are reviewed case by case. There is no pause button, so cancel and return later. Deleting your account ends the plan at once without a refund. Descript is a better match if you edit full episodes by text. OpusClip is better for getting many short clips quickly."
      ]
    ],
    "redeem": [
      "Start the 7-day Pro trial with real videos ready to import.",
      "Add up the minutes of source video you process in a month.",
      "Choose Yearly on the pricing page and check that Pro shows $174 billed annually.",
      "To stop renewal, open Subscription in your profile, choose Manage plan and then cancel."
    ],
    "eligibility": [
      [
        "Pro trial",
        "New users, for 7 days without a credit card."
      ],
      [
        "Annual price",
        "Pro only. Starter is sold by the month."
      ],
      [
        "Team seats",
        "2 seats in one Pro pack and up to 4 with a second pack."
      ]
    ],
    "troubleshooting": [
      [
        "Your clips can no longer be exported",
        "On the Free plan, export ends after 3 days. Download clips on the day you make them."
      ],
      [
        "Your subscription is not in the web account",
        "If you paid in the iPhone app, Apple manages the renewal and any refund. Check your Apple subscriptions."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Pro at $29 a month or $174 billed annually, and Starter at $15 a month.",
      "On 2026-12-28, OpusClip's Free plan listed 60 credits a month, a watermark and a 3-day export limit."
    ],
    "faqs": [
      [
        "Is there an OpusClip promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is Pro yearly billing at $174, which is half of 12 monthly payments of $29. Some links online contain partner codes, so check the cart total."
      ],
      [
        "Does OpusClip have a student discount?",
        "We found no student discount on OpusClip's pages. A student can use the Free plan with 60 credits a month, test Pro for 7 days, or pay for one month of Starter at $15 when a project needs it."
      ],
      [
        "How much is OpusClip per month?",
        "OpusClip Starter is $15 a month and Pro is $29 a month. Pro falls to $14.50 a month when you pay $174 for the year. Business has custom prices, and the Free plan costs nothing."
      ],
      [
        "Can I cancel OpusClip and get a refund?",
        "You can cancel in your account, but do not expect money back. OpusClip says paid fees are non-refundable, with no fixed refund window, and it looks at refund requests case by case."
      ]
    ],
    "sources": [
      {
        "label": "OpusClip pricing",
        "url": "https://www.opus.pro/pricing"
      },
      {
        "label": "OpusClip payments and billing",
        "url": "https://help.opus.pro/docs/article/payments-and-billing-info"
      },
      {
        "label": "OpusClip credits",
        "url": "https://help.opus.pro/docs/article/how-are-credits-consumed"
      },
      {
        "label": "OpusClip team management",
        "url": "https://help.opus.pro/docs/article/6219255-team-management"
      }
    ]
  },
  {
    "slug": "socialbee",
    "name": "SocialBee",
    "url": "https://socialbee.com/pricing/",
    "searchTitle": "SocialBee Discount: 50% for Nonprofits and Yearly Price",
    "meta": "SocialBee discount guide: 50% off for nonprofits and schools, 16% off yearly plans, and when extra profiles cost less than an upgrade.",
    "intro": "SocialBee plans and publishes social media posts in content categories. The strongest offer is for registered nonprofits and schools, and it can be added to yearly billing.",
    "summary": "Nonprofits and schools should ask for 50% off before they pay. Everyone else can use the 14-day trial and then yearly billing.",
    "best": "The best SocialBee discount is 50% off any plan for registered nonprofits and educational institutions, and it also applies to annual plans. Other buyers save 16% with yearly billing: Bootstrap is $290 a year, Accelerate is $490 and Pro is $990. The 14-day trial needs no card. The 30-day money-back guarantee covers a first purchase but not a renewal.",
    "related": ["buffer", "metricool", "publer", "socialpilot"],
    "profile": {
      "isNew": false,
      "categorySlug": "marketing",
      "pricingModel": "Free Trial",
      "description": "SocialBee is a social media tool for planning, creating, publishing and measuring posts across several networks.",
      "features": [
        "Content categories",
        "Post scheduling",
        "AI content generation",
        "Post approval",
        "Analytics reports"
      ]
    },
    "savings": [
      {
        "type": "Nonprofit discount",
        "saving": "50% off for registered nonprofits",
        "terms": "Send proof of registration by email. The NGO page limits the offer to the organization's own social accounts.",
        "sourceUrl": "https://socialbee.com/ngo/"
      },
      {
        "type": "Education offer",
        "saving": "50% off for educational institutions",
        "terms": "Covers all tool plans, including annual ones. The institution must contact SocialBee with proof of its status.",
        "sourceUrl": "https://socialbee.com/education/"
      },
      {
        "type": "Annual billing",
        "saving": "16% off with yearly billing",
        "terms": "Bootstrap is $290, Accelerate $490 and Pro $990 a year, paid at once instead of $29, $49 or $99 a month.",
        "sourceUrl": "https://socialbee.com/pricing/"
      }
    ],
    "options": [
      [
        "Bootstrap",
        "One person with up to 5 profiles",
        "$29 a month or $290 a year"
      ],
      [
        "Accelerate",
        "A small business with up to 10 profiles",
        "$49 a month or $490 a year"
      ],
      [
        "Pro",
        "Teams with up to 25 profiles and 5 workspaces",
        "$99 a month or $990 a year"
      ],
      [
        "Agency plans",
        "Agencies that manage 50 to 150 profiles",
        "Check the agency tab on the pricing page"
      ]
    ],
    "sections": [
      [
        "SocialBee pricing in full-year totals",
        "Paying monthly for a year costs $348 on Bootstrap, $588 on Accelerate and $1,188 on Pro. The yearly prices are $290, $490 and $990. So you keep $58, $98 or $198. In each case, 10 monthly payments equal the yearly price. If you expect to stay for more than 10 months, yearly billing costs less."
      ],
      [
        "SocialBee nonprofit pricing",
        "Registered nonprofits and schools can ask for 50% off all tool plans. SocialBee's education page says this works with the 16% yearly saving. Half of a $290 Bootstrap year would be $145, but wait for the confirmed figure. SocialBee's pages give two contact addresses, hello@socialbee.com and success@socialbee.com. Send your registration proof before you buy."
      ],
      [
        "Extra profiles or a bigger plan?",
        "Add-ons can delay an upgrade. The help centre lists 5 extra profiles for $15 a month. Bootstrap plus that add-on is $44, against $49 for Accelerate. The $5 difference also buys longer analytics and post approval, so Accelerate is often the better use of money. An extra user or workspace is $10 a month each. Pro makes sense when you need several of both."
      ],
      [
        "Is SocialBee free?",
        "SocialBee has a 14-day trial with full Pro access and no credit card. We found no permanent free plan. During the trial, note which Pro features you really use. For example, if you never use internal notes or a second workspace, Accelerate or Bootstrap may be enough after day 14."
      ],
      [
        "Refund and cancellation rules",
        "The money-back guarantee is 30 days from the first purchase, on monthly and yearly plans. It does not apply to renewals. Cancel under Billing Settings with the Cancel products option, and the plan runs to the end of the paid cycle. SocialBee gives no partial refund for a cancelled plan, so set a reminder before a yearly renewal."
      ],
      [
        "SocialBee vs Buffer",
        "SocialBee is built around content categories. You fill a category, and the tool can share those posts again on a schedule. That helps if you have many evergreen posts. Buffer is a simpler choice if you write each post once and publish it. Count the profiles you really use, because an old account that nobody reads still takes a place in your plan."
      ]
    ],
    "redeem": [
      "Start the 14-day trial and connect only the profiles you use every week.",
      "If you are a nonprofit or school, email your registration proof and wait for the 50% offer.",
      "Compare the plan with add-ons, then choose Yearly on the pricing page.",
      "Record the renewal date and cancel in Billing Settings before it if you want to stop."
    ],
    "eligibility": [
      [
        "Nonprofits",
        "Proof of registration, and use for the organization's own accounts."
      ],
      [
        "Schools and universities",
        "Proof that you are an educational institution. Individual students are not named in the offer."
      ],
      [
        "Money-back guarantee",
        "First purchase only, within 30 days."
      ]
    ],
    "troubleshooting": [
      [
        "A seasonal SocialBee code is rejected",
        "The seasonal code on the pricing page had a deadline of 1 December. Use yearly billing instead."
      ],
      [
        "You paid before you asked for the nonprofit price",
        "Write to support at once with your registration proof and ask what can be changed within the 30-day guarantee."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists yearly prices of $290 for Bootstrap, $490 for Accelerate and $990 for Pro.",
      "On 2026-12-28, SocialBee offered a 14-day trial with full Pro access and a 30-day money-back guarantee."
    ],
    "faqs": [
      [
        "Is there a SocialBee discount code?",
        "We found no working public code to list on 28 December 2026. Some SocialBee blog posts from 2026 offer 20% off for 3 months by email, so look for that form. Otherwise, yearly billing saves 16%."
      ],
      [
        "How much is SocialBee for nonprofits?",
        "SocialBee offers registered nonprofits 50% off its plans. Bootstrap is normally $29 a month, so ask SocialBee to confirm your reduced total in writing. You need proof that the organization is registered."
      ],
      [
        "Does SocialBee have a free plan?",
        "We found no permanent free plan. SocialBee has a 14-day trial with full Pro access, and no credit card is needed. After that, the lowest plan is Bootstrap at $29 a month or $290 a year."
      ],
      [
        "Is SocialBee better than Buffer?",
        "SocialBee is the better match if you reuse evergreen posts, because its plans are built on content categories. Buffer is worth testing if you want a simple queue. Compare them with your real number of profiles."
      ]
    ],
    "sources": [
      {
        "label": "SocialBee pricing",
        "url": "https://socialbee.com/pricing/"
      },
      {
        "label": "SocialBee for nonprofits",
        "url": "https://socialbee.com/ngo/"
      },
      {
        "label": "SocialBee for education",
        "url": "https://socialbee.com/education/"
      },
      {
        "label": "SocialBee terms of service",
        "url": "https://socialbee.com/terms-of-service/"
      }
    ]
  },
  {
    "slug": "quickbooks",
    "name": "QuickBooks",
    "url": "https://quickbooks.intuit.com/pricing/",
    "searchTitle": "QuickBooks Discount: 3-Month Offer vs 10% Off Yearly",
    "meta": "QuickBooks discount guide: compare 50% off for 3 months with 10% off yearly billing, plus accountant, student and nonprofit prices.",
    "intro": "QuickBooks Online is accounting software from Intuit. New and existing customers have different ways to save, and the biggest number on the page is not always the lowest cost for the year.",
    "summary": "New customers can take the 3-month offer. Existing customers can move to yearly billing or ask an accountant about new subscriptions.",
    "best": "The best QuickBooks discount for most new customers is 50% off the first 3 months, which makes a first year of Simple Start $399 instead of $456. From the second year, annual billing at 10% off is the saving that lasts. A new subscription through a ProAdvisor accountant at 30% off can cost even less. Free trials are not eligible for the 3-month offer, so choose one or the other.",
    "related": ["xero", "wave-invoicing", "gusto", "patriot-software"],
    "profile": {
      "isNew": false,
      "categorySlug": "finance",
      "pricingModel": "Freemium",
      "description": "QuickBooks Online is accounting software from Intuit for invoices, expenses, reports, sales tax and optional payroll.",
      "features": [
        "Invoices and payments",
        "Expense tracking",
        "Bank connections",
        "Profit and loss reports",
        "Optional payroll"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "10% off when you pay annually",
        "terms": "You start on monthly billing and then switch to annual in Subscriptions and billing. Add-ons can have different rules.",
        "sourceUrl": "https://quickbooks.intuit.com/learn-support/en-us/help-article/account-management/manage-billing-payment-subscription-info-online/L6tkYG2Nh_US_en_US"
      },
      {
        "type": "Team discount",
        "saving": "30% off through a ProAdvisor accountant",
        "terms": "Ongoing when the accounting firm pays, or for 12 months when the client pays. New subscriptions only, and not with other offers.",
        "sourceUrl": "https://quickbooks.intuit.com/accountants/proadvisor/pricing/"
      },
      {
        "type": "Education offer",
        "saving": "Free 1-year QuickBooks Online trial for verified students",
        "terms": "For students and educators at accredited US institutions. SheerID may ask for a school document as proof.",
        "sourceUrl": "https://quickbooks.intuit.com/learn-support/en-us/help-article/intuit-subscriptions/register-activate-quickbooks-online-student-trial/L0IldvT7L_US_en_US"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Discounted QuickBooks products through TechSoup",
        "terms": "TechSoup decides if the nonprofit is eligible. Check the plan, the fee and how long the price lasts on its listing.",
        "sourceUrl": "https://quickbooks.intuit.com/industry/non-profits/"
      }
    ],
    "options": [
      [
        "Free",
        "One user with 2 invoices a month and 1 bank",
        "$0"
      ],
      [
        "Simple Start",
        "One user with regular invoices",
        "$38 a month, or $19 for the first 3 months"
      ],
      [
        "Essentials",
        "Up to 3 users",
        "$85 a month, or $42.50 for the first 3 months"
      ],
      [
        "Plus",
        "Up to 5 users with stock or projects",
        "$140 a month, or $70 for the first 3 months"
      ]
    ],
    "sections": [
      [
        "QuickBooks pricing after the first 3 months",
        "The page shows half prices first. Simple Start is $19 and then $38 a month. Essentials is $42.50 and then $85. Plus is $70 and then $140. Advanced is $170 and then $340. Plan your budget with the second number. For Plus, the first year is $1,470: three months at $70 and nine at $140."
      ],
      [
        "3-month offer or 10% off yearly?",
        "For the first year, the 3-month offer wins by a little. Simple Start costs $399 that way. Ten percent off 12 months at $38 gives $410.40. From the second year there is no 3-month offer, so a monthly payer spends $456 and an annual payer about $410.40. Annual billing is not offered at sign-up. You start monthly and switch later. An accountant's 30% rate for 12 months would bring Simple Start to $319.20."
      ],
      [
        "QuickBooks discount for existing customers",
        "The 50% offer is for new customers. If you already pay, first check that you use the plan's limits. Moving from Plus to Essentials saves $55 a month at list price, which is more than any small coupon. Then look at annual billing. An existing subscription moved to an accountant's billing is charged at list price, not at the ProAdvisor rate."
      ],
      [
        "Nonprofits, students and veterans",
        "QuickBooks sends nonprofits to TechSoup for discounted products. Verified students and educators at US institutions can get a free 1-year trial for study. We found no veteran or military price on Intuit's pages, so ask the sales team if this applies to you. Student access is for learning, so a real company should budget for a paid plan."
      ],
      [
        "Several companies and extra costs",
        "Each company needs its own paid QuickBooks Online subscription, although one login can open them all. Two companies on Simple Start would be $76 a month at list price. Payroll is separate too. The 3-month discount covers the base price, not per-employee fees or state filing fees. Ask for the full monthly figure after month 3 before you add payroll."
      ],
      [
        "Cancelling, refunds and QuickBooks vs Xero",
        "Monthly plans have no annual contract and can be cancelled at any time. A cancelled annual plan keeps working until the paid year ends. Intuit's pages differ on refunds for annual plans, so check the current refund rule before you switch. Xero is worth a trial if many people need access. QuickBooks is easier if your accountant already works in it."
      ]
    ],
    "redeem": [
      "Try the Free plan or list the users, invoices and banks you need.",
      "Choose either the 30-day trial or the 3-month offer, because you cannot have both.",
      "Write the full price for month 4 in your budget, including payroll fees.",
      "Near the end of year one, switch to annual billing, change plan or cancel before renewal."
    ],
    "eligibility": [
      [
        "3-month offer",
        "New QuickBooks Online customers on a monthly plan. Free trials do not qualify."
      ],
      [
        "ProAdvisor price",
        "New subscriptions set up through an accountant in the program."
      ],
      [
        "Student access",
        "Students and educators at accredited US institutions after verification."
      ]
    ],
    "troubleshooting": [
      [
        "Your bill doubled in month 4",
        "The 50% offer lasts 3 months. The list price then applies, so change to a smaller plan or annual billing."
      ],
      [
        "You cannot find annual billing at sign-up",
        "Subscribe monthly first. Then open Settings, choose Subscriptions and billing, and look for the annual option."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Simple Start at $38, Essentials at $85, Plus at $140 and Advanced at $340 a month.",
      "On 2026-12-28, QuickBooks listed 50% off for 3 months for new customers and a Free plan with 2 invoices a month."
    ],
    "faqs": [
      [
        "Is there a QuickBooks promo code for 2026?",
        "We have no tested public code to list on 28 December 2026. Intuit says its 50% offer for 3 months needs no coupon code. Codes for checks and tax forms are for Intuit's supplies shop, not for the software."
      ],
      [
        "Is QuickBooks free?",
        "QuickBooks now has a Free plan for one user. It includes 2 invoices a month, 1 bank connection and basic reports, but no accountant access. Simple Start, the first paid plan, is $38 a month after any offer."
      ],
      [
        "Does QuickBooks give a discount for nonprofits?",
        "Yes, through TechSoup. Intuit's nonprofit page says discounted QuickBooks products are offered there. TechSoup checks eligibility, so apply before you start a normal subscription and read how long the price lasts."
      ],
      [
        "Is there a QuickBooks discount for multiple companies?",
        "Not a general one that we found. Each company needs its own QuickBooks Online subscription. Accountants have a separate multi-company offer, so ask a ProAdvisor if your new companies can be set up at a lower rate."
      ]
    ],
    "sources": [
      {
        "label": "QuickBooks Online pricing",
        "url": "https://quickbooks.intuit.com/pricing/"
      },
      {
        "label": "QuickBooks discounts",
        "url": "https://quickbooks.intuit.com/discounts/"
      },
      {
        "label": "ProAdvisor Preferred Pricing",
        "url": "https://quickbooks.intuit.com/accountants/proadvisor/pricing/"
      },
      {
        "label": "QuickBooks for nonprofits",
        "url": "https://quickbooks.intuit.com/industry/non-profits/"
      }
    ]
  },
  {
    "slug": "scalahosting",
    "name": "ScalaHosting",
    "url": "https://www.scalahosting.com/web-hosting-for-small-business.html",
    "searchTitle": "ScalaHosting Discount: Intro Prices and Renewal Cost",
    "meta": "ScalaHosting discount guide: Mini starts at $2.95 a month and renews at $11.95. See VPS renewal prices, the nonprofit offer and refund rules.",
    "intro": "ScalaHosting sells shared web hosting and cloud VPS servers. Its low first-term prices rise at renewal, so the second price matters as much as the first.",
    "summary": "Compare the first bill with the renewal rate, choose SPanel if you do not need cPanel, and ask for the nonprofit offer if your organization qualifies.",
    "best": "The best ScalaHosting discount for a small site is the introductory price on web hosting, which the vendor lists as 75% off the Mini plan at $2.95 a month. It suits one website that needs up to 10GB of storage. The renewal price is $11.95 a month, so plan for that cost from the start. Registered nonprofits should ask sales for a separate offer of up to 80%.",
    "related": ["siteground", "hostinger", "cloudways", "chemicloud"],
    "profile": {
      "isNew": true,
      "categorySlug": "hosting",
      "pricingModel": "Paid",
      "description": "ScalaHosting provides shared web hosting and managed or unmanaged cloud VPS servers with its own SPanel control panel.",
      "features": [
        "Shared web hosting",
        "Managed cloud VPS",
        "SPanel control panel",
        "Free website migration",
        "Automated backups"
      ]
    },
    "savings": [
      {
        "type": "Nonprofit discount",
        "saving": "Up to 80% off hosting for nonprofits",
        "terms": "Contact sales or support, send proof of nonprofit status and describe your hosting needs. The offer is made for each organization, so ask if it also covers renewals.",
        "sourceUrl": "https://www.scalahosting.com/blog/web-hosting-for-nonprofits/"
      }
    ],
    "options": [
      [
        "Mini",
        "One website with up to 10GB of storage",
        "$2.95 a month at first, $11.95 at renewal"
      ],
      [
        "Start",
        "Several websites within 50GB",
        "$5.95 a month at first, $14.95 at renewal"
      ],
      [
        "Advanced",
        "Several websites within 100GB",
        "$9.95 a month at first, $19.95 at renewal"
      ],
      [
        "Managed cloud, Build #1",
        "A growing site that needs its own resources",
        "$23.96 a month at first, $54.95 at renewal"
      ],
      [
        "Unmanaged cloud, Config #1",
        "People who can run a server themselves",
        "$19.95 a month at first, $24.95 at renewal"
      ]
    ],
    "sections": [
      [
        "ScalaHosting pricing for web hosting",
        "Mini hosts one website with 10GB of storage. Start raises this to 50GB and unlimited websites. Advanced gives 100GB. The first-term prices are $2.95, $5.95 and $9.95 a month. At renewal they become $11.95, $14.95 and $19.95. ScalaHosting shows both prices on the plan card, so read the small line under the button too. SSL certificates, backups and website migration are included in the Mini plan."
      ],
      [
        "What the renewal costs over a year",
        "Twelve months of Mini at the renewal rate cost $143.40, against $35.40 at the introductory rate. That is a difference of $108. The plan page has tabs for 36 months, 12 months and 1 month. Open each tab before you order, because the price and the first payment can change with the term."
      ],
      [
        "ScalaHosting VPS pricing",
        "Managed cloud Build #1 is listed at $23.96 a month and renews at $54.95. The unmanaged Config #1 costs $19.95 and renews at $24.95. So the gap between them is small at first and $30 a month later. ScalaHosting's pages show different entry prices for managed servers. The total in your cart decides."
      ],
      [
        "Nonprofit and student discounts",
        "A ScalaHosting blog page offers verified nonprofits up to 80% off. You send registration documents and explain your needs, then sales prepares an offer. We found no student price on the vendor's pages. A student with one project can start on Mini and move up only when storage runs short."
      ],
      [
        "Free trial, refund and cancellation",
        "There is no free VPS trial. New clients can get a full refund in the first 30 days, and later a refund for unused days. This does not cover renewals or orders from existing clients. Domains, SSL certificates and dedicated servers are excluded. Send the request in the client area, not by email."
      ],
      [
        "ScalaHosting vs Cloudways, and the cPanel cost",
        "Cloudways has its own dashboard, while ScalaHosting offers SPanel or cPanel. The panel changes the bill. The managed cPanel server starts at $62.90 a month and renews at $87.90, much more than Build #1. If your team does not depend on cPanel, SPanel avoids that cost. Cloudways may suit developers who already know its dashboard."
      ]
    ],
    "redeem": [
      "Count your websites and check how much storage they use now.",
      "Open the 36, 12 and 1 month tabs and write down the first and renewal prices.",
      "Choose SPanel unless you need cPanel, then check the cart total and any domain cost.",
      "Set a reminder before renewal, because the money-back guarantee does not cover renewals."
    ],
    "eligibility": [
      [
        "Introductory price",
        "The first term only. The renewal rate is shown on the plan card."
      ],
      [
        "Nonprofit offer",
        "Verified nonprofit organizations, after a review of documents."
      ],
      [
        "Money-back guarantee",
        "New clients on web, reseller or VPS hosting. Renewals are excluded."
      ]
    ],
    "troubleshooting": [
      [
        "Your second bill is much higher",
        "The introductory rate has ended. Compare the bill with the renewal price on the plan page, then ask support if a smaller plan fits your site."
      ],
      [
        "Your refund request gets no answer",
        "Send it through the client area. ScalaHosting does not accept cancellations by email, and processing can take up to seven days."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Mini at $2.95, renewing at $11.95 a month, with 10GB of storage.",
      "On 2026-12-28, ScalaHosting listed managed cloud Build #1 at $23.96 a month with a $54.95 renewal."
    ],
    "faqs": [
      [
        "Is there a ScalaHosting coupon code?",
        "We found no working public code to list on 28 December 2026. The introductory price is shown on the plan page. A seasonal sale was showing on 28 December 2026 and may have ended."
      ],
      [
        "Does ScalaHosting have a free trial?",
        "No. ScalaHosting says it has no free VPS trial. New clients can use the money-back guarantee instead: a full refund in the first 30 days, then a refund for unused days."
      ],
      [
        "How much is ScalaHosting VPS pricing at renewal?",
        "The managed Build #1 server renews at $54.95 a month, or $659.40 for twelve months. The unmanaged Config #1 renews at $24.95 a month. Check the cart, because plans can change."
      ],
      [
        "ScalaHosting vs SiteGround: what should I compare?",
        "Compare the renewal price, storage and control panel, not only the first bill. ScalaHosting offers SPanel or cPanel, while SiteGround uses its own Site Tools panel, so moving may mean learning a new panel."
      ]
    ],
    "sources": [
      {
        "label": "ScalaHosting web hosting plans",
        "url": "https://www.scalahosting.com/web-hosting-for-small-business.html"
      },
      {
        "label": "ScalaHosting managed cloud hosting",
        "url": "https://www.scalahosting.com/managed-cloud-hosting.html"
      },
      {
        "label": "ScalaHosting for nonprofits",
        "url": "https://www.scalahosting.com/blog/web-hosting-for-nonprofits/"
      },
      {
        "label": "ScalaHosting trial and refund article",
        "url": "https://www.scalahosting.com/blog/vps-free-trial/"
      }
    ]
  },
  {
    "slug": "mullvad",
    "name": "Mullvad VPN",
    "url": "https://mullvad.net/en/pricing",
    "searchTitle": "Mullvad VPN Discount: 10% Off With Crypto, No Sales",
    "meta": "Mullvad VPN discount guide: the price is a flat €5 a month with no sales. See how to save 10%, how vouchers work and which payments get refunds.",
    "intro": "Mullvad VPN charges the same €5 a month if you pay for one month, one year or ten years. It says it never holds sales, so there are only a few real ways to pay less.",
    "summary": "Pay month by month unless you want fewer payments. The one direct discount is 10% for cryptocurrency, and those payments cannot be refunded.",
    "best": "The best Mullvad VPN discount is 10% off when you pay with an accepted cryptocurrency, which lowers a year from €60 to €54. It suits people who already hold cryptocurrency, because Mullvad does not refund those payments. For everyone else the price is €5 a month, and an annual payment costs the same per month. New accounts have no automatic renewal, so you add time when you need it.",
    "related": ["proton-vpn", "nordvpn", "surfshark", "expressvpn"],
    "profile": {
      "isNew": false,
      "categorySlug": "security",
      "pricingModel": "Paid",
      "description": "Mullvad VPN is a privacy-focused VPN with anonymous numbered accounts and one flat monthly price.",
      "features": [
        "Anonymous account number",
        "Up to 5 devices",
        "No activity logging",
        "Cash payments accepted",
        "Open source apps"
      ]
    },
    "savings": [
      {
        "type": "Organization offer",
        "saving": "10% off when you pay with cryptocurrency",
        "terms": "Open to anyone who pays Mullvad directly in an accepted cryptocurrency. Mullvad does not refund cryptocurrency payments.",
        "sourceUrl": "https://mullvad.net/en/pricing"
      }
    ],
    "options": [
      [
        "One month",
        "Travel, a short project or a first test",
        "€5"
      ],
      [
        "One year",
        "People who prefer one payment",
        "€5 per month, the same rate"
      ],
      [
        "Cryptocurrency payment",
        "Buyers who accept that there is no refund",
        "10% less"
      ],
      [
        "Voucher card from a reseller",
        "Gifts, or keeping the payment apart from the account",
        "Check the store's price"
      ]
    ],
    "sections": [
      [
        "How much is Mullvad VPN per month and per year?",
        "Mullvad costs €5 per month, including VAT. The pricing page gives $5.33 as the dollar equivalent, which moves with the exchange rate. One year is 12 times €5, or €60. There is no cheaper long plan and no higher renewal price. For ten years the monthly rate is still €5. Mullvad says the rate has not changed since it launched in 2009."
      ],
      [
        "Monthly or yearly: which should you choose?",
        "The sum is the same, so a year brings no saving. Monthly payment has one advantage: you stop paying as soon as you stop using it. If you need a VPN for four months a year, you pay €20 and not €60. Pay for a year only if you want to avoid topping up."
      ],
      [
        "The 10% cryptocurrency discount",
        "Mullvad takes 10% off for accepted cryptocurrencies because fees and administration are lower. On €60 that saves €6. Two things reduce the benefit. Your wallet or exchange may charge its own fee, and Mullvad gives no refund for these payments. For a single month the saving is only €0.50, so a normal payment may be simpler."
      ],
      [
        "Mullvad VPN vouchers and resellers",
        "A voucher is prepaid time, not a discount code. Mullvad sells 12-month cards through Amazon in some countries and lists other official resellers. Resellers set their own prices, so compare the card with €60 before you buy. Enter the 16-character code under Redeem voucher in the app. Refunds for a voucher come from the store."
      ],
      [
        "Student, nonprofit and team prices",
        "We found no student, nonprofit or startup price on Mullvad's pages. The flat rate applies to everybody. One account works on up to 5 devices, so a laptop, phone and tablet do not need separate payments. Count your devices first, because a sixth one would need a second account."
      ],
      [
        "Refunds, and Mullvad compared with NordVPN",
        "Direct payments by card or PayPal have a 14-day money-back guarantee. Cash and cryptocurrency do not. Apple handles App Store refunds. NordVPN sells longer terms, so its first price and renewal price need checking. Mullvad is easier to budget for because its rate stays the same, but it has no port forwarding and no free plan."
      ]
    ],
    "redeem": [
      "Generate an account number on the Mullvad site and store it safely.",
      "Decide how many months you need, since the monthly rate never changes.",
      "Pay by card for refund protection, or by cryptocurrency for 10% off.",
      "Note the date your time ends. If you have an old subscription, cancel it on the account page before it renews."
    ],
    "eligibility": [
      [
        "Flat price",
        "Everyone who buys directly, at €5 per month."
      ],
      [
        "Cryptocurrency discount",
        "Anyone who pays Mullvad in an accepted cryptocurrency."
      ],
      [
        "14-day refund",
        "Direct payments such as card or PayPal. Cash and cryptocurrency are excluded."
      ]
    ],
    "troubleshooting": [
      [
        "A voucher code is not accepted",
        "Check that you typed all 16 characters under Redeem voucher. If it still fails, contact the store that sold it."
      ],
      [
        "You see another price in the App Store",
        "Mullvad's terms say App Store and reseller prices may vary. Compare with the price on mullvad.net before you pay."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists €5 per month for one month, one year and one decade.",
      "On 2026-12-28, Mullvad stated a 10% discount for accepted cryptocurrencies and a limit of 5 devices per account."
    ],
    "faqs": [
      [
        "Is there a Mullvad VPN discount code?",
        "We found no working public code to list on 28 December 2026. Mullvad says it never has sales. The saving to use is 10% off for cryptocurrency payments, which needs no code."
      ],
      [
        "Is Mullvad VPN free or paid?",
        "Mullvad VPN is paid, at €5 per month. It says it does not offer a free plan because free services usually have another cost. You can ask for a refund within 14 days on most direct payments. Mullvad Browser is free."
      ],
      [
        "Does Mullvad VPN have a student discount?",
        "No student price appears on Mullvad's pages. A student pays the same €5 per month as everyone else. The useful saving is to buy single months in term time and stop when you do not need it."
      ],
      [
        "How do I redeem a Mullvad VPN voucher code?",
        "Open the Account screen in the app, choose Redeem voucher and type the 16-character code. A message confirms the time added. You can also enter it on the website after you log in with your account number."
      ]
    ],
    "sources": [
      {
        "label": "Mullvad pricing",
        "url": "https://mullvad.net/en/pricing"
      },
      {
        "label": "Mullvad refunds",
        "url": "https://mullvad.net/en/help/refunds"
      },
      {
        "label": "Mullvad resellers",
        "url": "https://mullvad.net/en/help/partnerships-and-resellers"
      },
      {
        "label": "Mullvad on subscriptions",
        "url": "https://mullvad.net/en/blog/were-removing-the-option-to-create-new-subscriptions"
      }
    ]
  },
  {
    "slug": "saleshandy",
    "name": "Saleshandy",
    "url": "https://www.saleshandy.com/pricing",
    "searchTitle": "Saleshandy Discount: Annual Prices and Referral Offer",
    "meta": "Saleshandy discount guide: Starter costs $408 a year or $41 a month. Compare all plans, lead credits, the 10% referral offer and refund rules.",
    "intro": "Saleshandy combines a B2B contact database with cold email and other outreach. The plan price depends on emails, active prospects and lead credits, not on the number of mailboxes.",
    "summary": "Test it in the 7-day trial, pick a plan by monthly emails, and pay for a year only when you know you will use the lead credits.",
    "best": "The best Saleshandy discount that lasts beyond a sale is annual billing: Starter costs $408 a year, while twelve monthly payments of $41 come to $492. It suits teams that send outreach all year. The discount applies when you choose annual billing. At renewal, a refund request must arrive within 5 days and has strict conditions, so decide before the date.",
    "related": ["instantly-ai", "smartlead", "lemlist", "mailivery"],
    "profile": {
      "isNew": false,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "Saleshandy is a sales outreach tool that finds B2B contacts and sends email, call, LinkedIn and WhatsApp sequences.",
      "features": [
        "B2B lead finder",
        "Cold email sequences",
        "Unlimited email accounts",
        "Mailbox warm-up",
        "Unified inbox"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Starter: $408 a year, or $41 a month if paid monthly",
        "terms": "Saleshandy applies the annual discount when you switch to yearly billing. Email infrastructure plans are not included.",
        "sourceUrl": "https://www.saleshandy.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "10% off through a customer's referral link",
        "terms": "For new customers referred by an existing one. It covers the first three months on monthly billing, or is a flat 10% off an annual plan.",
        "sourceUrl": "https://docs.saleshandy.com/en/articles/8989947-spread-the-word-reap-the-rewards-dive-into-our-referral-program"
      }
    ],
    "options": [
      [
        "Starter",
        "One person who sends up to 6,000 emails a month",
        "$41 a month, or $408 a year"
      ],
      [
        "Pro",
        "Teams with up to 30,000 active prospects",
        "$99 a month, or $912 a year"
      ],
      [
        "Scale",
        "High volume and 8,000 lead credits a month",
        "$189 a month, or $1,788 a year"
      ],
      [
        "Free trial",
        "Anyone who wants to test the workflow first",
        "7 days, with no credit card"
      ]
    ],
    "sections": [
      [
        "Saleshandy pricing by plan",
        "Starter costs $41 a month and allows 6,000 emails and 2,000 active prospects. Pro costs $99 and raises active prospects to 30,000. Its email limit starts at 100,000. Scale costs $189. Every plan connects unlimited mailboxes, so adding a sender address does not raise the plan fee. Mailboxes or domains bought from Saleshandy are billed separately."
      ],
      [
        "Annual against monthly billing",
        "Pro costs $912 for a year. Twelve payments of $99 make $1,188, so you save $276. For Scale, $1,788 replaces $2,268 and saves $480. Starter saves $84. These savings only count if you send all year. A team that runs outreach for five months pays $495 for Pro on monthly billing, well below $912."
      ],
      [
        "Lead Finder credits and what they buy",
        "One credit reveals a verified email, and a phone number uses 6. Starter includes 1,500 credits a month, so it covers up to 1,500 emails or 250 phone numbers. On annual billing the full 18,000 credits arrive at once. That helps if you build one large list early, but it also makes it easy to spend them too soon."
      ],
      [
        "Startup, nonprofit and agency discounts",
        "We found no startup, nonprofit or student price on Saleshandy's pages. The referral program is the other published route. A friend who joins through a customer's link gets 10% off. Agencies can ask sales about volume above 600,000 emails a month, where the pricing page says to make contact."
      ],
      [
        "Refund, renewal and pausing",
        "New customers have a 10-day refund guarantee, without transaction charges. For a renewal, the limit is 5 days, and you must not have used the product in that time. Mailboxes follow other rules. If your campaign has only stopped for a while, the help centre says you can pause for 1 to 6 months."
      ],
      [
        "Saleshandy vs Instantly",
        "Saleshandy puts lead data and sending in one plan. Its own comparison says Instantly sells its lead database as a separate subscription. If you need both, compare the two totals. If you already have a clean contact list, the included credits have less value, so compare only email limits, inbox tools and the monthly price. Use the same number of contacts for both tools."
      ]
    ],
    "redeem": [
      "Estimate your monthly emails, active prospects and the contacts you need to find.",
      "Start the 7-day trial and test one small list of people you may lawfully contact.",
      "Compare monthly and annual totals, and use a referral link if a customer gives you one.",
      "Record the renewal date and cancel in billing settings before it if you will not continue."
    ],
    "eligibility": [
      [
        "Annual price",
        "Starter, Pro and Scale. Email infrastructure is excluded."
      ],
      [
        "Referral saving",
        "New customers who join through an existing customer's link."
      ],
      [
        "Refund guarantee",
        "New customers within 10 days. Mailboxes and transaction charges are excluded."
      ]
    ],
    "troubleshooting": [
      [
        "The annual discount is missing on mailboxes",
        "It does not apply to email infrastructure plans. Look at the software plan and the mailbox order as two separate costs."
      ],
      [
        "Your lead credits run out early",
        "Phone numbers use 6 credits each. Reveal emails first and ask for a phone number only for contacts who reply."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $408, Pro at $912 and Scale at $1,788 a year.",
      "On 2026-12-28, the same page gave Starter 1,500 lead credits a month, or all 18,000 upfront on annual billing."
    ],
    "faqs": [
      [
        "Is there a Saleshandy coupon code?",
        "We found no working public code to list on 28 December 2026. The lasting saving is annual billing, which applies without a code. A seasonal sale was showing on 28 December 2026 and may have ended."
      ],
      [
        "Is Saleshandy free?",
        "Saleshandy is a paid tool with a 7-day free trial and no credit card needed at the start. The trial has limited lead credits, so use it to test your sequence and not to build a full list."
      ],
      [
        "How much does Saleshandy cost?",
        "Saleshandy costs $41, $99 or $189 a month on monthly billing. Annual billing lowers this to $34, $76 or $149 a month, paid as one yearly sum. Extra mailboxes and domains from Saleshandy cost more."
      ],
      [
        "How does Saleshandy Lead Finder pricing work?",
        "Lead Finder credits are part of each plan. One credit reveals a verified work email and 6 credits reveal a phone number. Starter has 1,500 credits a month, Pro has 4,000 and Scale has 8,000."
      ]
    ],
    "sources": [
      {
        "label": "Saleshandy pricing",
        "url": "https://www.saleshandy.com/pricing"
      },
      {
        "label": "Saleshandy annual discount",
        "url": "https://www.saleshandy.com/saleshandy-coupon-code"
      },
      {
        "label": "Saleshandy refund policy",
        "url": "https://docs.saleshandy.com/en/articles/6969685-refund-policy"
      },
      {
        "label": "Saleshandy referral program",
        "url": "https://docs.saleshandy.com/en/articles/8989947-spread-the-word-reap-the-rewards-dive-into-our-referral-program"
      }
    ]
  },
  {
    "slug": "ideogram",
    "name": "Ideogram",
    "url": "https://ideogram.ai/pricing/",
    "searchTitle": "Ideogram Discount: Up to 20% Off Yearly Plans",
    "meta": "Ideogram discount guide: Plus drops from $20 to $16 a month with yearly billing. Compare plans with pay as you go credits from $10 before you pay.",
    "intro": "Ideogram creates and edits images from text and is known for putting readable words inside pictures. You can subscribe or buy credits once, and the cheaper choice depends on how often you create.",
    "summary": "Start with $10 in credits if you create now and then. Choose yearly Plus only when you use most of its credits each month.",
    "best": "The best Ideogram discount is yearly billing, which the pricing page describes as up to 20% off: Plus falls from $20 to $16 a month, billed as $192 a year. It suits people who create images every month. Occasional users can buy $10 of credits with no subscription. Ideogram gives no refund after a renewal, so cancel at least 5 days before the date.",
    "related": ["midjourney", "leonardo-ai", "canva", "photoroom"],
    "profile": {
      "isNew": false,
      "categorySlug": "ai-tools",
      "pricingModel": "Paid",
      "description": "Ideogram is an AI image generator and editor that is often used for designs with readable text.",
      "features": [
        "Text to image",
        "Readable text in images",
        "Image editing",
        "Private generation on paid plans",
        "API access"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Up to 20% off with yearly billing",
        "terms": "Plus is $192, Pro is $576 and Max is $1,188 when billed annually. The full year is charged at once and is not refundable.",
        "sourceUrl": "https://ideogram.ai/pricing/"
      },
      {
        "type": "Organization offer",
        "saving": "100 bonus credits through a partner's link",
        "terms": "Added when you subscribe through the link of an Ideogram creator partner. It adds credits and does not lower the plan price.",
        "sourceUrl": "https://ideogram.ai/features/creators-club/"
      }
    ],
    "options": [
      [
        "Pay as you go",
        "Occasional projects and first tests",
        "From $10, at 1¢ a credit"
      ],
      [
        "Plus",
        "One person who creates every week",
        "$20 a month, or $192 a year"
      ],
      [
        "Pro",
        "Designers with regular client work",
        "$60 a month, or $576 a year"
      ],
      [
        "Max",
        "Heavy use across several image models",
        "$125 a month, or $1,188 a year"
      ],
      [
        "Team",
        "Groups that want shared billing",
        "$30 per user a month, or $288 per user a year"
      ]
    ],
    "sections": [
      [
        "Ideogram pricing plans and credits",
        "One credit is worth 1¢. Plus costs $20 a month and includes $24 in credits. Pro costs $60 and includes $75. Max costs $125 and includes $160. These three plans also give unlimited use of Ideogram's own models in a slower queue, called the relaxed queue. Other models, such as GPT Image, use your credits."
      ],
      [
        "Yearly or monthly: the real saving",
        "Twelve months of Plus cost $240, against $192 on yearly billing. You save $48. Pro saves $144 and Max saves $312. If you stop after nine months of Plus, monthly billing would have cost $180, which is less than the yearly price. So choose a year only if you expect to create in at least ten months."
      ],
      [
        "When pay as you go is cheaper",
        "A $10 credit pack has no subscription, and unused credits stay valid for a year. Ideogram estimates about 333 low quality images from its 4.6 model for $10. If that lasts you three months, you spend about $40 a year instead of $192. The subscription becomes better when you need private images or the relaxed queue."
      ],
      [
        "Is Ideogram free now?",
        "Not for new users. Ideogram says accounts created since 26 November 2026 receive no free credits. Older free accounts keep a weekly allowance. Paid plans have no free trial. The smallest way to test the tool is a $10 credit purchase, so older articles about a free plan may be out of date."
      ],
      [
        "Student, nonprofit and company prices",
        "We found no student, teacher, nonprofit or startup discount on Ideogram's pages. Companies can ask about volume discounts for annual commitments under the Enterprise plan. For a small group, Team costs $24 per user a month on yearly billing. Three people would pay $864 for the year. Check if each person really needs a seat first."
      ],
      [
        "Refunds, renewal and Ideogram vs Midjourney",
        "Ideogram does not refund subscriptions, renewals or credits, except a duplicate charge. A downgrade starts at the next renewal. Monthly plan credits do not roll over, but purchased credits last 365 days. Compared with Midjourney, look at how you pay as well as the image style. Ideogram's one-time credits suit people who do not want another subscription."
      ]
    ],
    "redeem": [
      "Buy a $10 credit pack first and note how many credits a normal project uses.",
      "Compare that monthly use with the credits in Plus, Pro or Max.",
      "Switch the pricing page to Yearly and check the full annual charge.",
      "Set a reminder more than 5 days before renewal, then cancel under Manage Billing if you will stop."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "Plus, Pro, Max and Team subscriptions."
      ],
      [
        "Free weekly credits",
        "Older free accounts only. Accounts created since November 26, 2026 have none."
      ],
      [
        "Volume discount",
        "Enterprise customers with an annual commitment."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot find free credits",
        "New accounts no longer receive them. Buy the smallest credit pack or check if you have an older account."
      ],
      [
        "You cancelled but were charged again",
        "The help pages ask for at least 5 days before renewal. For App Store purchases, cancel with Apple and not on the website."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists yearly billing at $192 for Plus, $576 for Pro and $1,188 for Max.",
      "On 2026-12-28, Ideogram sold pay as you go credits from $10 at 1¢ each, valid for a full year."
    ],
    "faqs": [
      [
        "Is there an Ideogram discount code?",
        "We found no working public code to list on 28 December 2026. Ideogram's creator page says it does not run public promo codes. The saving to use is yearly billing, at up to 20% off."
      ],
      [
        "Is Ideogram AI free?",
        "No, not for new accounts. Accounts created since 26 November 2026 get no free credits, while older free accounts keep a weekly allowance. You can start with a $10 credit purchase and no subscription."
      ],
      [
        "Is there an Ideogram student discount?",
        "We found no student discount on Ideogram's pages. A student who creates only a few images can buy $10 in credits, which last a year, and avoid a monthly subscription."
      ],
      [
        "Does Ideogram have a free trial?",
        "No. The pricing page says Ideogram does not offer free trials for subscription plans. A $10 credit pack lets you test quality and cost before you choose a monthly or yearly plan."
      ]
    ],
    "sources": [
      {
        "label": "Ideogram pricing",
        "url": "https://ideogram.ai/pricing/"
      },
      {
        "label": "Ideogram facts and free accounts",
        "url": "https://ideogram.ai/llm-info/"
      },
      {
        "label": "Ideogram refunds",
        "url": "https://docs.ideogram.ai/plans-and-billing/billing-and-subscriptions/refunds"
      },
      {
        "label": "Ideogram cancellation",
        "url": "https://docs.ideogram.ai/plans-and-billing/billing-and-subscriptions/cancelling-your-subscription"
      }
    ]
  },
  {
    "slug": "vista-social",
    "name": "Vista Social",
    "url": "https://vistasocial.com/pricing",
    "searchTitle": "Vista Social Discount: 20% Yearly, 50% for Nonprofits",
    "meta": "Vista Social discount guide: save 20% with yearly billing, get up to 50% off as a registered nonprofit, and learn the 30-day cancellation rule.",
    "intro": "Vista Social schedules posts, collects messages and reports on social accounts. Plans are sold by the number of profiles and users, so count both before you choose.",
    "summary": "Use the 14-day trial, choose the smallest plan that holds your profiles, and send your nonprofit documents early if you qualify.",
    "best": "The best Vista Social discount for a registered nonprofit is up to 50% off the Professional and Advanced plans. Other buyers can save 20% with yearly billing, which makes Professional $950 a year. That suits teams managing up to 15 profiles all year. Yearly plans renew automatically and unused time is not refunded, so cancel at least 30 days before the renewal date.",
    "related": ["socialpilot", "metricool", "sendible", "publer"],
    "profile": {
      "isNew": true,
      "categorySlug": "marketing",
      "pricingModel": "Free Trial",
      "description": "Vista Social is a social media management platform for publishing, inbox work, reviews, listening and reports.",
      "features": [
        "Post scheduling",
        "Shared social inbox",
        "Review management",
        "Approval workflows",
        "Social media reports"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 20% with yearly billing",
        "terms": "Professional is $950, Advanced is $1,910 and Scale is $4,310 when billed yearly. Unused time is not refunded.",
        "sourceUrl": "https://vistasocial.com/pricing"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Up to 50% off for registered nonprofits",
        "terms": "For the Professional and Advanced plans. Send official proof of status with the form. The discount is applied to future payments.",
        "sourceUrl": "https://vistasocial.com/nonprofits/"
      },
      {
        "type": "Organization offer",
        "saving": "10% off the first year through a referral link",
        "terms": "For new customers who sign up through an existing user's referral link. Check the price at checkout before you pay.",
        "sourceUrl": "https://support.vistasocial.com/hc/en-us/articles/43464793839899-Referral-Program"
      }
    ],
    "options": [
      [
        "Professional",
        "Small teams: 15 profiles and 2 users",
        "$99 a month, or $950 a year"
      ],
      [
        "Advanced",
        "Teams that need approvals: 30 profiles and 3 users",
        "$199 a month, or $1,910 a year"
      ],
      [
        "Scale",
        "Agencies: 70 profiles and 4 users",
        "$449 a month, or $4,310 a year"
      ],
      [
        "Enterprise",
        "Unlimited profiles, single sign-on and custom terms",
        "Custom quote"
      ]
    ],
    "sections": [
      [
        "Vista Social pricing: read the yearly switch",
        "The pricing page shows Professional at $80 a month, but that figure belongs to a yearly payment of $950. Vista Social's 2026 articles give $99 for true monthly billing. Advanced is $160 or $199, and Scale is $360 or $449. Check which side of the Monthly and Yearly switch is active before you compare it with another tool."
      ],
      [
        "How much yearly billing saves",
        "Twelve monthly payments for Professional cost $1,188. The yearly price is $950, so you keep $238. Advanced saves $478 and Scale saves $1,078. A seasonal project is different. If you need the tool for six months, Professional costs $594 on monthly billing, and that is less than one year paid in advance."
      ],
      [
        "Vista Social nonprofit pricing",
        "The nonprofit page offers up to 50% off Professional and Advanced. It asks for a 501(c)(3) copy or your country's equivalent. The pricing page mentions organizations in the US, so the two pages differ. If you are outside the US, ask first. The discount covers future payments, so apply before you pay for a year."
      ],
      [
        "Choosing by profiles and users",
        "Each network account is one profile. A business with five locations and three networks already has 15. It fits Professional only if two users are enough. Scale lets you add profiles in sets of 10. Listening across social, web and news starts at $75 a month, so include it if you need brand monitoring. Listening on your own social profiles is free."
      ],
      [
        "Cancellation and refund rules",
        "Yearly plans are charged in advance and renew automatically. The help centre asks you to cancel at least 30 days before the renewal date. You keep access until the term ends, but there is no refund for unused time. Save your reports first, because data is permanently deleted once the account is canceled."
      ],
      [
        "Vista Social vs Metricool, and agency costs",
        "Metricool is worth checking if one person mainly needs scheduling and reports. Vista Social fits better when several people share an inbox, reviews and approvals. Agencies should look at client work too. White label dashboards start on Scale, so do not pay for that plan if your clients only need reports by email."
      ]
    ],
    "redeem": [
      "List every social profile and the people who need their own login.",
      "Start the 14-day trial and connect a few real accounts, with no credit card.",
      "Nonprofits should send their documents before paying. Others should compare the monthly and yearly totals.",
      "Put a reminder 30 days before renewal in your calendar so that you can cancel in time."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "Professional, Advanced and Scale plans billed once a year."
      ],
      [
        "Nonprofit rate",
        "Registered nonprofits with official documents, on Professional or Advanced."
      ],
      [
        "Referral saving",
        "New customers who join through a referral link, for the first year."
      ]
    ],
    "troubleshooting": [
      [
        "The monthly price looks higher than expected",
        "The lower figure is the yearly rate. Use the Monthly and Yearly switch and read the billed amount."
      ],
      [
        "The nonprofit rate is not on your invoice",
        "The discount starts after the documents are received and applies to future payments. Ask support to confirm the date."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Professional at $950, Advanced at $1,910 and Scale at $4,310 billed yearly.",
      "On 2026-12-28, the nonprofit page offered up to 50% off the Professional and Advanced plans."
    ],
    "faqs": [
      [
        "Is there a Vista Social promo code?",
        "We found no working public code to list on 28 December 2026. Yearly billing saves 20% without a code. Codes for Buena Vista Social Club tickets belong to a stage show and have no link with this software."
      ],
      [
        "Is Vista Social free?",
        "Vista Social is a paid tool with a 14-day free trial and no credit card needed. We found no permanent free plan on its pages. Test your main accounts and one report before the trial ends."
      ],
      [
        "How much does Vista Social cost?",
        "Vista Social costs $99, $199 or $449 a month on monthly billing. Yearly billing costs $950, $1,910 or $4,310. Enterprise has a custom price for teams that need unlimited profiles."
      ],
      [
        "Does Vista Social have nonprofit pricing?",
        "Yes. Registered nonprofits can get up to 50% off the Professional and Advanced plans after sending official proof. The pricing page names US organizations, so ask support first if yours is in another country."
      ]
    ],
    "sources": [
      {
        "label": "Vista Social pricing",
        "url": "https://vistasocial.com/pricing"
      },
      {
        "label": "Vista Social for nonprofits",
        "url": "https://vistasocial.com/nonprofits/"
      },
      {
        "label": "Vista Social refund policy",
        "url": "https://support.vistasocial.com/hc/en-us/articles/36711414866331-Refund-policy"
      },
      {
        "label": "Vista Social referral program",
        "url": "https://support.vistasocial.com/hc/en-us/articles/43464793839899-Referral-Program"
      }
    ]
  },
  {
    "slug": "connecteam",
    "name": "Connecteam",
    "url": "https://connecteam.com/pricing/",
    "searchTitle": "Connecteam Discount: Free for 10 Users, 18% Off Yearly",
    "meta": "Connecteam discount guide: free for life with up to 10 users, 18% off with yearly billing, and what each hub and extra user adds to your bill.",
    "intro": "Connecteam is a staff app for time clocks, schedules, chat and training. It sells three separate hubs, and the price of each one grows after 30 users.",
    "summary": "Stay on the free plan while you have 10 users or fewer. Above that, buy only the hub you need and remove unused seats yourself.",
    "best": "The best Connecteam discount for a small team is the Small Business Plan, which is free for life for up to 10 users. Larger teams can save 18% with yearly billing, where Operations Basic costs $29 a month for the first 30 users instead of $35. It suits companies with a steady staff count. An annual plan has a prorated refund only in the first 30 days.",
    "related": ["jobber", "gusto", "monday", "toggl-track"],
    "profile": {
      "isNew": true,
      "categorySlug": "productivity",
      "pricingModel": "Freemium",
      "description": "Connecteam is an employee management app for scheduling, time tracking, team chat, forms and training.",
      "features": [
        "Employee time clock",
        "Job scheduling",
        "Team chat",
        "Forms and checklists",
        "Training courses"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 18% with yearly billing",
        "terms": "The yearly rate for Operations Basic is $29 a month for the first 30 users, against $35 on monthly billing. Each hub is priced separately.",
        "sourceUrl": "https://connecteam.com/pricing/"
      },
      {
        "type": "Organization offer",
        "saving": "25% off your plan once for a referral",
        "terms": "The help centre describes a one-time reward when a new business signs up with your link. Another Connecteam page describes a cash reward, so confirm the terms first.",
        "sourceUrl": "https://help.connecteam.com/en/articles/8357734-refer-a-friend-program"
      }
    ],
    "options": [
      [
        "Small Business Plan",
        "Companies with up to 10 users in total",
        "Free for life"
      ],
      [
        "Operations Basic",
        "Time clock, basic schedules and forms",
        "$35 a month, or $29 a month billed yearly, for 30 users"
      ],
      [
        "Operations Advanced",
        "Repeating shifts and up to 10 geofence sites",
        "$59 a month, or $49 a month billed yearly, for 30 users"
      ],
      [
        "Operations Expert",
        "Automation, API access and unlimited geofence sites",
        "$119 a month, or $99 a month billed yearly, for 30 users"
      ],
      [
        "Enterprise",
        "Single sign-on and a personal success manager",
        "Custom quote"
      ]
    ],
    "sections": [
      [
        "How much does Connecteam cost?",
        "The answer depends on hubs and users. Operations, Communications, and HR and Skills are separate hubs. Basic in the Operations Hub costs $29 a month on yearly billing for the first 30 users. Communications Basic has the same starting price. A 30-person company that takes both would pay $58 a month, not $29."
      ],
      [
        "Yearly against monthly for a team of 45",
        "Take Operations Advanced with 45 users. Yearly billing costs $49 plus 15 extra users at $2.50, which makes $86.50 a month or $1,038 a year. Monthly billing costs $59 plus 15 at $3, which makes $104 a month or $1,248 over a year. The yearly choice saves $210, if your staff number stays stable."
      ],
      [
        "Is Connecteam really free for 10 users?",
        "Yes, the Small Business Plan includes all hubs for up to 10 users. The help centre counts both active and archived users. So eight current workers and three archived ones make 11, and you would need another plan. Check the archived list before you add a new person near the limit."
      ],
      [
        "Connecteam nonprofit and startup pricing",
        "We found no nonprofit, startup or student discount on Connecteam's pages. A small charity can use the free plan if all its staff and volunteers fit within 10 users. A larger one should ask sales for a written price. Explain how many volunteers are active at the same time, because every seat affects the bill."
      ],
      [
        "Cancelling, refunds and unused seats",
        "Monthly plans can be cancelled at any time, but money already paid is not returned. Annual plans have a prorated refund in the first 30 days only. Only the account owner can cancel. Deleting a worker does not lower the bill. You must also remove the seat, or Connecteam continues to charge for it."
      ],
      [
        "Connecteam vs Homebase",
        "Connecteam charges by hub and number of users, while Homebase charges by location. That makes the shape of your business important. One busy shop should compare both totals. A cleaning or building company with many job sites may prefer a price that does not grow with each location. Compare the same features, including payroll, before you decide. Use your real number of users and locations."
      ]
    ],
    "redeem": [
      "Count active and archived users to see if the free plan covers you.",
      "Use the 14-day trial to find out which hub your team really needs.",
      "Work out the yearly and monthly totals with the extra user fee included.",
      "Before renewal, remove unused seats, or ask the account owner to cancel in the billing settings."
    ],
    "eligibility": [
      [
        "Free plan",
        "Accounts with up to 10 users, including archived users."
      ],
      [
        "Yearly saving",
        "Paid hub plans billed once a year, at 18% off."
      ],
      [
        "Referral reward",
        "Customers whose link brings a new business to Connecteam."
      ]
    ],
    "troubleshooting": [
      [
        "The free plan says you have too many users",
        "Archived users count too. Review the full user list and ask support how to bring the account under the limit."
      ],
      [
        "Your bill did not fall after staff left",
        "Archiving a person does not remove the paid seat. Remove the seat in your account as a separate step."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Operations Basic at $29, Advanced at $49 and Expert at $99 a month on yearly billing for the first 30 users.",
      "On 2026-12-28, the same page offered a $0 plan for up to 10 users and an 18% saving on yearly billing."
    ],
    "faqs": [
      [
        "Is there a Connecteam promo code?",
        "We found no working public code to list on 28 December 2026. Small teams can use the free plan for up to 10 users, and larger teams can save 18% with yearly billing. Neither needs a code."
      ],
      [
        "Is Connecteam free?",
        "Yes, for small teams. The Small Business Plan is free for life with up to 10 users. Archived users count towards that limit. Larger teams can start with a 14-day trial and then choose a paid hub."
      ],
      [
        "What is Connecteam pricing per month?",
        "Operations plans cost $35, $59 or $119 a month for the first 30 users on monthly billing. With yearly billing they cost $29, $49 or $99 a month. Extra users and extra hubs raise the total."
      ],
      [
        "Does Connecteam have nonprofit pricing?",
        "We found no published nonprofit price on Connecteam's pages. A small organization with 10 users or fewer can use the free plan. A larger nonprofit should ask sales for a quote before it pays for a year."
      ]
    ],
    "sources": [
      {
        "label": "Connecteam pricing",
        "url": "https://connecteam.com/pricing/"
      },
      {
        "label": "Connecteam small business plan FAQ",
        "url": "https://help.connecteam.com/en/articles/6393056-small-business-plan-frequently-asked-questions"
      },
      {
        "label": "Connecteam seat pricing",
        "url": "https://help.connecteam.com/en/articles/8343725-seat-pricing"
      },
      {
        "label": "Connecteam refer a friend",
        "url": "https://help.connecteam.com/en/articles/8357734-refer-a-friend-program"
      }
    ]
  },
  {
    "slug": "interserver",
    "name": "InterServer",
    "url": "https://www.interserver.net/",
    "searchTitle": "InterServer Discount: $2.50 First Month and Free Student Year",
    "meta": "InterServer discount guide: hosting from $2.50 for the first month, a free first year for students, free nonprofit hosting and VPS from $3 a month.",
    "intro": "InterServer sells web hosting, VPS and dedicated servers. Its lowest prices depend on who you are: a new customer, a student or a registered charity.",
    "summary": "Students and US charities should check the free programs first. Everyone else should ask what standard hosting costs after the $2.50 first month.",
    "best": "The best InterServer discount is free standard web hosting: eligible students get the first year free, and verified 501(c)(3) nonprofits can pay nothing each month. Other new customers can start standard hosting from $2.50 for the first month. That is an opening price, so check the renewal amount in the cart. If you need server control, VPS plans start from $3 a month.",
    "related": ["hostinger", "siteground", "racknerd", "hostwinds"],
    "profile": {
      "isNew": true,
      "categorySlug": "hosting",
      "pricingModel": "Paid",
      "description": "InterServer is a hosting company that sells shared web hosting, VPS, dedicated servers, GPU servers and colocation.",
      "features": [
        "Standard web hosting",
        "Linux and Windows VPS",
        "Dedicated servers",
        "GPU servers",
        "Colocation"
      ]
    },
    "savings": [
      {
        "type": "Education offer",
        "saving": "Free first year of standard web hosting for students",
        "terms": "You sign up with a qualifying school email address. Hosting credits are added after approval, and normal hosting plans apply when the credits run out.",
        "sourceUrl": "https://www.interserver.net/webhosting/student-webhosting.html"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Free standard web hosting for verified 501(c)(3) organizations",
        "terms": "InterServer checks the nonprofit status and requires a text link to InterServer on the site. Domain registration is separate if you do not own a domain.",
        "sourceUrl": "https://www.interserver.net/webhosting/non-profit-hosting.html"
      }
    ],
    "options": [
      [
        "Standard web hosting",
        "One or more normal websites with email",
        "From $2.50 for the first month, check the renewal price"
      ],
      [
        "Student web hosting",
        "Students with a qualifying school email address",
        "Free for the first year"
      ],
      [
        "Nonprofit hosting",
        "Verified 501(c)(3) charities",
        "Free, domain not included"
      ],
      [
        "VPS",
        "People who can manage a server",
        "From $3 a month"
      ],
      [
        "Buy It Now dedicated server",
        "Projects that need a whole machine",
        "From $98 a month in the list we read"
      ]
    ],
    "sections": [
      [
        "InterServer hosting pricing: what $2.50 covers",
        "The home page says standard hosting starts from $2.50 for the first month. The words \"first month\" matter. The pages we read do not show the price for month two. Open the order form, find the recurring amount and write it down. Compare hosts on that number, because you will pay it many more times than the opening price."
      ],
      [
        "InterServer VPS pricing and yearly cost",
        "VPS plans start from $3 a month and are sold in slices, so a bigger server means more slices. At the starting rate, twelve months cost $36. We found no yearly VPS discount on the pages we read. If the order form offers a longer term, compare its total with twelve monthly payments before you choose it."
      ],
      [
        "Free hosting for students",
        "Eligible students get standard hosting free for the first year. You need a qualifying school email address, and InterServer adds hosting credits after approval. The plan can hold class projects, a portfolio or a club site. Before the credits end, InterServer says you can stay on a regular plan, move to a VPS or export the project."
      ],
      [
        "Free hosting for nonprofits",
        "InterServer offers free standard hosting to verified 501(c)(3) organizations. That is a US charity status, so groups in other countries should ask first. A text link to InterServer is required on the site. You may be asked to prove your status again. If you already pay and then move to this program, request any refund within 6 months of the charge."
      ],
      [
        "Dedicated servers: small differences in the list",
        "The Buy It Now page is a changing stock list. When we read it, a Ryzen 5600X server with 64GB of memory and a 500GB SSD was $98 a month, or $1,176 over a year. A Xeon E3-1240v5 with 64GB cost $109. The newer processor was the cheaper one, so sort by price and read each line."
      ],
      [
        "InterServer vs Hostinger, and the cancellation check",
        "Hostinger is a common choice for people who want simple website hosting. InterServer makes more sense if you may later need a VPS, a dedicated server or colocation from the same company. We could not confirm its general refund or cancellation rules. Ask support about both, in writing, before you pay for a long term."
      ]
    ],
    "redeem": [
      "Check if you qualify for the student program or the 501(c)(3) nonprofit program.",
      "If not, choose standard hosting from $2.50 for the first month, or a VPS from $3 a month.",
      "Read the recurring price on the order form, not only the amount due today.",
      "Ask support how to cancel, and set a reminder before the first renewal."
    ],
    "eligibility": [
      [
        "Students",
        "A qualifying school email address is needed, and credits are added after approval."
      ],
      [
        "Nonprofits",
        "Verified 501(c)(3) status and a text link to InterServer."
      ],
      [
        "Other new customers",
        "Standard hosting from $2.50 for the first month."
      ]
    ],
    "troubleshooting": [
      [
        "The second bill is higher than $2.50",
        "The home page gives $2.50 as a first month price. Check the recurring amount in your order and ask support to explain it."
      ],
      [
        "Your charity already paid for hosting",
        "Apply for the nonprofit program, then request a refund within 6 months of the charge."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists standard hosting from $2.50 for the first month and cloud compute from $3 a month.",
      "On 2026-12-28, the Buy It Now page showed dedicated servers at $98, $109 and $150 a month."
    ],
    "faqs": [
      [
        "Is there an InterServer coupon code for 2026?",
        "We found no working public code to list on 28 December 2026. The savings to use are the $2.50 first month on standard hosting, the free student year and the free nonprofit program."
      ],
      [
        "Does InterServer have free hosting?",
        "Yes, for two groups. Students with a qualifying school email can get the first year of standard hosting free. Verified 501(c)(3) nonprofits can get standard hosting at no monthly cost."
      ],
      [
        "How much does an InterServer VPS cost?",
        "VPS plans start from $3 a month. At that rate a full year costs $36. You pay more when you add slices for memory, storage or traffic, so size the server for your real workload."
      ],
      [
        "Is InterServer legit?",
        "InterServer is an established hosting company that sells shared hosting, VPS, dedicated servers and colocation, and lists New York City, Los Angeles and Dallas as locations. Order only on interserver.net and check the recurring price first."
      ]
    ],
    "sources": [
      {
        "label": "InterServer home page",
        "url": "https://www.interserver.net/"
      },
      {
        "label": "InterServer student hosting",
        "url": "https://www.interserver.net/webhosting/student-webhosting.html"
      },
      {
        "label": "InterServer nonprofit hosting",
        "url": "https://www.interserver.net/webhosting/non-profit-hosting.html"
      },
      {
        "label": "InterServer Buy It Now servers",
        "url": "https://www.interserver.net/dedicated/buy-now-servers.html"
      }
    ]
  },
  {
    "slug": "backblaze",
    "name": "Backblaze",
    "url": "https://www.backblaze.com/cloud-backup/pricing",
    "searchTitle": "Backblaze Discount: 2-Year Price, Referrals and B2 Costs",
    "meta": "Backblaze discount guide: compare $9 a month, $99 a year and $189 for two years, see the referral credit, and learn when B2 storage costs less.",
    "intro": "Backblaze sells two different things: unlimited backup for a Mac or PC, and B2 cloud storage priced per terabyte. Choosing the right one saves more than any code.",
    "summary": "For one computer, the two-year plan has the lowest price per year. For files used by apps or servers, look at B2 and its free first 10GB.",
    "best": "The best Backblaze discount for a personal computer is the two-year plan at $189, against $198 for two yearly payments of $99 or $216 for 24 monthly payments of $9. It suits people who will keep the same computer. The price is per computer and includes unlimited data. Plans renew automatically at the list price on that date, so check the reminder email before renewal.",
    "related": ["dropbox", "box", "cloudflare", "digitalocean"],
    "profile": {
      "isNew": true,
      "categorySlug": "security",
      "pricingModel": "Free Trial",
      "description": "Backblaze offers unlimited computer backup for Mac and PC, and B2 cloud object storage for apps, servers and archives.",
      "features": [
        "Unlimited computer backup",
        "External drive backup",
        "One-year version history",
        "Mailed drive restores",
        "S3 compatible B2 storage"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "$99 a year or $189 for two years, against $9 a month",
        "terms": "Prices are per computer for Computer Backup. Taxes are extra, and the plan renews at the list price that applies on the renewal date.",
        "sourceUrl": "https://www.backblaze.com/partners/msp-guide-faq"
      },
      {
        "type": "Organization offer",
        "saving": "Refer a friend: credit equal to one month on your next renewal",
        "terms": "You get it for each new friend who buys Computer Backup. Your account must be paid by credit card. Trial, prepaid and Business Group accounts do not qualify.",
        "sourceUrl": "https://www.backblaze.com/cloud-backup/personal/refer-friends"
      },
      {
        "type": "Organization offer",
        "saving": "Up to $100,000 in B2 credits for accepted startups",
        "terms": "This is the Flamethrower startup program. You must apply and be accepted, and the credits are for B2 Cloud Storage, not for Computer Backup.",
        "sourceUrl": "https://www.backblaze.com/flamethrower"
      },
      {
        "type": "Team discount",
        "saving": "B2 discounts with volume and term commitments",
        "terms": "Annual capacity terms run from 1 to 5 years and are paid at the start of the contract. Backblaze gives the rate by quote, not on the page.",
        "sourceUrl": "https://www.backblaze.com/cloud-storage/pricing"
      }
    ],
    "options": [
      [
        "Personal backup, monthly",
        "A short need or a computer you will replace soon",
        "$9 a month per computer"
      ],
      [
        "Personal backup, yearly",
        "One Mac or PC with a lot of data",
        "$99 a year per computer"
      ],
      [
        "Personal backup, two years",
        "People who will keep the computer",
        "$189 for two years per computer"
      ],
      [
        "Business backup",
        "Teams that want one bill and central control",
        "$99 a year per computer"
      ],
      [
        "B2 Cloud Storage",
        "Apps, servers and archives",
        "From $6.95 per TB a month, first 10GB free"
      ]
    ],
    "sections": [
      [
        "Backblaze pricing for personal backup",
        "Computer Backup is priced per computer, not per gigabyte. One Mac or PC costs $99 a year with unlimited data, and attached external drives are included. Two computers cost $198 a year. Files on an old laptop count as another license, so move them to a drive connected to your main computer before you pay for a second plan."
      ],
      [
        "Monthly, yearly or two years",
        "Twelve monthly payments of $9 make $108, so the $99 yearly plan saves $9. Two yearly payments make $198, so the $189 plan saves another $9 over two years. These are small savings. Do not take the two-year plan only for the price if you expect to change computers or move to another service."
      ],
      [
        "Backblaze B2 pricing per TB",
        "B2 pay as you go starts at $6.95 per TB a month. One TB for a year is $83.40, and two TB is $166.80. The first 10GB is always free. Downloads are free up to three times your average stored data, then cost $0.01 per GB. For one computer with several terabytes, the $99 unlimited plan is usually the cheaper route."
      ],
      [
        "Student, nonprofit and startup discounts",
        "We found no student, military or nonprofit price on the Backblaze pages we read. Startups have a real route: the Flamethrower program gives accepted companies up to $100,000 in B2 credits. Before you apply, work out your monthly storage bill without credits, because the stored data stays after the credits end."
      ],
      [
        "Renewal, refund and cancelling",
        "Plans renew for the same length at the current list price. Backblaze says monthly charges are not refunded, while yearly and two-year plans have a limited refund window. Check the current number of days before you buy. Support cannot cancel for you. Cancelling means deleting the computer and its license, and this erases the backup, so restore your files first."
      ],
      [
        "Backblaze vs Dropbox",
        "Dropbox keeps chosen files in step across devices. Backblaze copies the user data on a computer so that you can restore it after a loss. They solve different problems. If you only share a few folders, you may not need a backup plan with unlimited data. If one disk holds years of photos, sync alone is a weak safety net."
      ]
    ],
    "redeem": [
      "Start the free Computer Backup trial and connect the external drives you want to include.",
      "Count your computers, since each one needs its own license.",
      "Choose monthly, yearly or two years, and use the Offer Code field only if Backblaze gave you a code.",
      "Read the renewal reminder email, and restore your files before you cancel."
    ],
    "eligibility": [
      [
        "Discount codes",
        "New Personal Computer Backup accounts only. They do not work on B2 or Business Backup."
      ],
      [
        "Referral credit",
        "Accounts paid by credit card, for friends who are new customers."
      ],
      [
        "Startup credits",
        "Startups accepted into the Flamethrower program, for B2 only."
      ]
    ],
    "troubleshooting": [
      [
        "The offer code is refused",
        "Check that the account is new and is a Personal Computer Backup account. Accounts made through a friend's referral link cannot add a code."
      ],
      [
        "The B2 bill is higher than expected",
        "Look at downloads above three times your average storage. They cost $0.01 per GB, unless they go through a partner network with free egress."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Personal and Business backup at $99 per computer a year, and B2 from $6.95 per TB a month.",
      "On 2026-12-28, Backblaze's B2 page listed the first 10GB of storage as free and extra downloads at $0.01 per GB."
    ],
    "faqs": [
      [
        "Is there a Backblaze offer code for 2026?",
        "We found no working public code to list on 28 December 2026. The saving to use is the two-year plan at $189. Backblaze says its codes work only for new Personal Computer Backup accounts."
      ],
      [
        "Is there a Backblaze student discount?",
        "We found no student price on Backblaze's own pages. A student with one laptop can compare $9 a month for a short need with $99 for the full year, and can start with the free trial."
      ],
      [
        "Is there a Backblaze renewal discount?",
        "We found no public renewal discount. Plans renew at the list price on that date. A referral credit can help, because each friend who buys gives you the value of one month on your next renewal."
      ],
      [
        "Is Backblaze free?",
        "Computer Backup is not free after its trial. B2 Cloud Storage gives the first 10GB free, which can be enough for small files or a test project. Beyond that, B2 starts at $6.95 per TB a month."
      ]
    ],
    "sources": [
      {
        "label": "Backblaze Computer Backup pricing",
        "url": "https://www.backblaze.com/cloud-backup/pricing"
      },
      {
        "label": "Backblaze B2 pricing",
        "url": "https://www.backblaze.com/cloud-storage/pricing"
      },
      {
        "label": "Backblaze refer a friend",
        "url": "https://www.backblaze.com/cloud-backup/personal/refer-friends"
      },
      {
        "label": "Backblaze payments and refunds",
        "url": "https://www.backblaze.com/company/policy/payments-and-refunds"
      }
    ]
  },
  {
    "slug": "hunter-io",
    "name": "Hunter",
    "url": "https://hunter.io/pricing",
    "searchTitle": "Hunter Discount: 30% Off Yearly and Nonprofit Rate",
    "meta": "Hunter discount guide for the hunter.io email finder: 30% off with yearly billing, 30% off monthly plans for nonprofits, and how credits work.",
    "intro": "This page is about hunter.io, the tool that finds and checks business email addresses. It is not about Hunter boots or other shops with the same name.",
    "summary": "Yearly billing cuts 30% and gives all credits at once. Registered nonprofits can ask for 30% off a monthly plan and avoid the long commitment.",
    "best": "The best Hunter discount for most buyers is yearly billing, which saves 30%: Starter costs $408 a year in place of $588. It suits teams that search for leads all year, because the credits arrive upfront. Registered nonprofits can ask for 30% off a monthly plan. Subscriptions are not refundable, so cancel before the renewal date if you do not want another year.",
    "related": ["apollo-io", "snov-io", "lemlist", "findymail"],
    "profile": {
      "isNew": false,
      "categorySlug": "crm-sales",
      "pricingModel": "Freemium",
      "description": "Hunter finds and verifies business email addresses and sends cold email sequences from connected mailboxes.",
      "features": [
        "Email Finder",
        "Email Verifier",
        "Domain Search",
        "Company search with Discover",
        "Cold email sequences"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 30% with yearly billing",
        "terms": "Starter is $408, Growth is $1,248 and Scale is $2,508 a year. The full year is charged in one payment, and all credits are available at the start.",
        "sourceUrl": "https://hunter.io/pricing"
      },
      {
        "type": "Nonprofit discount",
        "saving": "30% off monthly plans for registered nonprofits",
        "terms": "You must apply with proof of nonprofit status. Yearly and Data Platform plans are excluded, and the discount ends if you change plan or billing period.",
        "sourceUrl": "https://help.hunter.io/en/articles/6731556-do-you-offer-a-nonprofit-discount"
      }
    ],
    "options": [
      [
        "Free",
        "Testing or a few lookups a month",
        "$0 with 50 credits a month"
      ],
      [
        "Starter",
        "One person who does regular outreach",
        "$49 a month, or $408 a year"
      ],
      [
        "Growth",
        "Teams that need 10,000 credits a month",
        "$149 a month, or $1,248 a year"
      ],
      [
        "Scale",
        "High volume and up to 20 email accounts",
        "$299 a month, or $2,508 a year"
      ],
      [
        "Enterprise",
        "Custom credit volume",
        "Quote from sales"
      ]
    ],
    "sections": [
      [
        "Hunter pricing: you pay for credits, not users",
        "Every plan includes unlimited team members. The price rises with credits. Free has 50 a month, Starter 2,000, Growth 10,000 and Scale 25,000. An email that is found costs 1 credit, and a check costs half a credit. A search that finds nothing is free. So 2,000 credits cover up to 2,000 found emails or 4,000 checks."
      ],
      [
        "Yearly against monthly billing",
        "Starter costs $49 a month, or $588 over a year. Yearly billing makes it $408 and saves $180. Growth saves $540 and Scale saves $1,080. There is a second benefit. Monthly credits reset and do not roll over, while a yearly Starter plan gives 24,000 credits at once. That helps if you work in large campaigns."
      ],
      [
        "The nonprofit rate can be the better deal",
        "Registered nonprofits can get 30% off a monthly plan. For Starter, that is about $34.30 a month, almost the same as the $34 yearly rate, but without paying for a full year. Email Hunter with your legal name, website, country and proof of status. Use an official address from your organization, and ask how long the discount lasts."
      ],
      [
        "Students and early startups",
        "Hunter does not publish a student or startup percentage. Its help centre says students and early-stage startups can write to the team, which will help them find the right plan. Send a short message with your monthly number of searches. If you need fewer than 50 credits a month, the Free plan is already enough."
      ],
      [
        "Cancelling, pausing and refunds",
        "Only the team owner can cancel, under Billing and subscription. Paid access stays until the period ends, then the account moves to Free and keeps its leads. Hunter does not refund unused time. On monthly plans you can pause renewal for one, two or three months. Extra email account slots and domains keep renewing, so remove them separately."
      ],
      [
        "Hunter vs Apollo, and the cost of extra credits",
        "Apollo is a wider sales platform, while Hunter stays close to finding, checking and emailing contacts. Choose Hunter if that is the whole job. Watch the extra credit packs. On Starter, a pack of 100 costs $10, or 10 cents a credit. Credits inside the monthly Starter plan cost about 2.5 cents each. If you buy packs often, price the Growth plan."
      ]
    ],
    "redeem": [
      "Use the 50 free credits to check how many of your target contacts Hunter can find.",
      "Estimate monthly credits: 1 for each email found and half for each check.",
      "Choose yearly billing for 30% off, or apply for the nonprofit rate before you pay monthly.",
      "Note the renewal date and cancel before it, because charged periods are not refunded."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "Starter, Growth and Scale, paid once for 12 months."
      ],
      [
        "Nonprofit rate",
        "Registered nonprofits and charities, on monthly outreach plans only."
      ],
      [
        "Free plan",
        "Anyone, with 50 credits a month."
      ]
    ],
    "troubleshooting": [
      [
        "Credits ran out before the month ended",
        "Check if bulk jobs used them. Compare a credit pack with the next plan before you buy, and see if yearly credits fit your work better."
      ],
      [
        "You are charged after cancelling the plan",
        "Look for email account slots or domains. Hunter says these keep renewing after the main plan ends."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $49 a month or $408 a year, Growth at $149 or $1,248, and Scale at $299 or $2,508.",
      "On 2026-12-28, the same page gave the Free plan 50 credits a month and yearly Starter 24,000 credits upfront."
    ],
    "faqs": [
      [
        "Is there a Hunter promo code for hunter.io?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, which takes 30% off. Codes for Hunter boots or clothing are for a different company."
      ],
      [
        "How much does Hunter cost?",
        "Hunter has a Free plan with 50 credits. Starter is $49 a month, Growth is $149 and Scale is $299. With yearly billing they work out at $34, $104 and $209 a month, paid as one yearly sum."
      ],
      [
        "Does Hunter have a student discount code?",
        "No student code or percentage is published on the Hunter pages we read. The help centre invites students to contact the team for help with a plan. The Free plan gives 50 credits a month."
      ],
      [
        "Can I get a refund from Hunter?",
        "Not for unused time. Hunter's help centre says monthly and yearly subscriptions are non-refundable. Cancel the renewal in billing settings, and you keep paid access until the end of the period."
      ]
    ],
    "sources": [
      {
        "label": "Hunter pricing",
        "url": "https://hunter.io/pricing"
      },
      {
        "label": "Hunter nonprofit discount",
        "url": "https://help.hunter.io/en/articles/6731556-do-you-offer-a-nonprofit-discount"
      },
      {
        "label": "Hunter renewal and cancelling",
        "url": "https://help.hunter.io/en/articles/1897850-cancel-your-subscription-s-renewal"
      },
      {
        "label": "Hunter credit packs",
        "url": "https://help.hunter.io/en/articles/11738860-credit-packs-how-to-buy-extra-credits-in-hunter"
      }
    ]
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_38: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
