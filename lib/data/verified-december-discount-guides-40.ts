import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// December batch 40: well-known brands that had no guide yet, researched on each vendor's
// own pages on 2026-12-28. A working code is named only after our guest cart accepted it.
const REVIEWED_AT = "2026-12-28";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    "slug": "ionos",
    "name": "IONOS",
    "url": "https://www.ionos.com/websites/website-builder",
    "searchTitle": "IONOS Discount: First-Year Prices and What Renewal Costs",
    "meta": "IONOS discount guide: website builder plans from $1 a month in year one, the $20 renewal price, the startup program and the 30-day refund rule.",
    "intro": "IONOS sells domains, web hosting, website builders and servers. Its discounts are large in the first year and end after it, so this guide puts the first bill beside the renewal bill.",
    "summary": "Pick the plan by its renewal price, not its first-year price. Decide before the first year ends if you want to stay.",
    "best": "The best IONOS discount we found is the Plus website builder at $1 a month for a 1-year term, down from a listed $24. After that year it costs $20 a month. It suits a new site that needs more than the Starter features. Judge the plan by the renewal price, because the second year of Plus costs $240 against $12 for the first. The page also lists a 30-day money-back guarantee.",
    "related": ["hostinger", "namecheap", "bluehost", "greengeeks"],
    "profile": {
      "isNew": true,
      "categorySlug": "hosting",
      "pricingModel": "Paid",
      "description": "IONOS is a hosting company that sells domains, web hosting, website builders, email and cloud servers.",
      "features": [
        "Website builder",
        "Web and WordPress hosting",
        "Domain registration",
        "VPS and cloud servers",
        "Professional email"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Plus website builder: $1 a month for the first year",
        "terms": "Needs a 1-year term. The listed price before the discount is $24 a month, and the plan costs $20 a month after the first term.",
        "sourceUrl": "https://www.ionos.com/websites/website-builder"
      },
      {
        "type": "Annual billing",
        "saving": "Starter website builder: $6 a month for the first year",
        "terms": "Needs a 1-year term. The listed price before the discount is $18 a month, and the plan costs $14 a month after the first term.",
        "sourceUrl": "https://www.ionos.com/websites/website-builder"
      },
      {
        "type": "Organization offer",
        "saving": "IONOS CLOUD Startup Program: up to $100,000 for your cloud",
        "terms": "For startups that apply and are accepted. It covers the IONOS cloud platform, not the website builder or shared hosting plans.",
        "sourceUrl": "https://cloud.ionos.com/prices"
      }
    ],
    "options": [
      [
        "Website builder Starter",
        "A simple site with the basic features",
        "$6 a month for 1 year, then $14"
      ],
      [
        "Website builder Plus",
        "A site that needs AI text and image tools",
        "$1 a month for 1 year, then $20"
      ],
      [
        "Website builder, top plan",
        "Large sites that need unlimited storage and subpages",
        "$17 a month for 1 year. Check the renewal price in the cart"
      ],
      [
        "VPS S+",
        "Developers who want a small server",
        "Listed at $6 a month. Check the current price"
      ]
    ],
    "sections": [
      [
        "IONOS pricing: the first bill and the second",
        "The website builder page shows two prices for each plan. Starter is $6 a month in year one, which makes $72, then $14 a month, or $168 a year. Plus is $1 a month in year one, which makes $12, then $20 a month, or $240 a year. So Plus is the cheaper plan in the first year and the dearer one in every later year."
      ],
      [
        "Which plan is cheaper over two years?",
        "Add both years before you choose. Two years of Starter cost $72 plus $168, which is $240. Two years of Plus cost $12 plus $240, which is $252. The gap is only $12, so Plus is good value for a two-year project if you will use its AI tools. For a site you plan to keep for many years, Starter saves $72 a year from the second year."
      ],
      [
        "IONOS domain discount and domain renewal",
        "A .com domain is advertised at $1 for the first year. IONOS pages differ on the later price: one shows $15 a year and the price table shows $20. The cart total decides. Website builder plans include a custom domain, so do not buy one separately before you check the plan. Transferring a domain to another company is also possible if the renewal price does not suit you."
      ],
      [
        "Student, charity and startup discounts",
        "We found no fixed student or charity price on the IONOS pages we read. The startup route is real but narrow. It is for young companies that build on IONOS CLOUD, and you must apply. New customers can also look at the referral program, which pays the person who recommends IONOS. It does not lower the new customer's price."
      ],
      [
        "Renewal, cancellation and refund",
        "Domain renewal is switched on by default. IONOS says you can turn it off up to 72 hours before the term ends. The general terms describe thirty days' notice to end a contract. The 30-day money-back guarantee covers products where it is offered. Domain fees are not refunded. If you receive a price change letter, read the date in it, because IONOS adjusted some prices in 2026."
      ],
      [
        "IONOS or Hostinger for a small site?",
        "Both use a low first price and a higher renewal price. IONOS sells a 1-year term on its builder, so you commit for a shorter time than with a long prepaid contract. Compare the total for the same number of years, with the domain and email included. If you only need a domain, a registrar such as Namecheap is a simpler comparison."
      ]
    ],
    "redeem": [
      "Open the website builder or hosting page and write down both the first-year price and the later price.",
      "Add the plan to the cart and remove any extra that you did not choose.",
      "Check the term, the domain and the total before you pay.",
      "Set a reminder 45 days before the term ends, so that you can cancel or accept the renewal price in time."
    ],
    "eligibility": [
      [
        "First-year price",
        "Needs a 1-year term on the website builder plans."
      ],
      [
        "Startup program",
        "Startups that apply for IONOS CLOUD and are accepted."
      ],
      [
        "Refund",
        "30 days where the guarantee is offered. Domain fees are not refunded."
      ],
      [
        "Domain renewal",
        "Turn it off at least 72 hours before the term ends."
      ]
    ],
    "troubleshooting": [
      [
        "Your price rose after the first year",
        "The first-year price has ended. Compare the renewal price with the other plans in your account, and contact support before the next term starts."
      ],
      [
        "You found an IONOS Watch code",
        "Check the seller first. A code for a watch or clothing shop is not for the hosting company at ionos.com."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists the website builder at $6, $1 and $17 a month for a 1-year term, with later prices of $14 for Starter and $20 for Plus.",
      "On 2026-12-28 the website builder page showed a 30-day money-back guarantee and a free custom domain with all plans."
    ],
    "faqs": [
      [
        "Is there an IONOS promo code for 2026?",
        "We found no working public code to list on 28 December 2026. The lower first-year prices are already shown on the plan pages, for example $1 a month for the Plus website builder with a 1-year term."
      ],
      [
        "Is there an IONOS domain renewal promo code?",
        "We found none. Discounts on IONOS domains are for the first year. To pay less later, check the renewal price before you register, or move the domain before the next term begins."
      ],
      [
        "Does IONOS have a student discount?",
        "We found no fixed student price for hosting or websites on the IONOS pages we read. A student can use the same first-year prices as other customers, but should plan for the higher price in year two."
      ],
      [
        "Is IONOS a good domain registrar?",
        "IONOS is an established company that sells domains together with hosting and email. It suits people who want one account for everything. Compare the renewal price, because its $1 first-year offer for .com does not repeat."
      ]
    ],
    "sources": [
      {
        "label": "IONOS website builder prices",
        "url": "https://www.ionos.com/websites/website-builder"
      },
      {
        "label": "IONOS domain prices",
        "url": "https://www.ionos.com/domains/domain-name-prices"
      },
      {
        "label": "IONOS terms and conditions",
        "url": "https://www.ionos.com/terms-gtc/general-terms-and-conditions/"
      },
      {
        "label": "IONOS 2026 price adjustment",
        "url": "https://www.ionos.com/help/2026/information-on-the-2026-ionos-price-adjustment/"
      }
    ]
  },
  {
    "slug": "emailoctopus",
    "name": "EmailOctopus",
    "url": "https://emailoctopus.com/pricing",
    "searchTitle": "EmailOctopus Discount: 20% Nonprofit and Yearly Saving",
    "meta": "EmailOctopus discount guide: nonprofits get 20% off for life, yearly billing saves 10%, and the free plan covers 2,500 subscribers.",
    "intro": "EmailOctopus sends newsletters and automated emails. Its price follows your number of subscribers, and its free plan is large enough for many small lists.",
    "summary": "Stay on the free plan until you need Pro features or pass 2,500 subscribers. Then use yearly billing, and ask for the nonprofit rate if you qualify.",
    "best": "The best EmailOctopus discount is the 20% lifetime reduction for nonprofits, and for everyone else it is yearly billing, which saves 10%. Pro starts at $9 a month billed yearly, or $10 month to month. Lists of up to 2,500 subscribers can stay on the free plan with no time limit. A yearly plan renews unless you turn off auto-renewal before the next billing period.",
    "related": ["mailerlite", "sender", "brevo", "mailchimp"],
    "profile": {
      "isNew": false,
      "categorySlug": "marketing",
      "pricingModel": "Freemium",
      "description": "EmailOctopus is an email marketing tool for newsletters, automations, forms and landing pages.",
      "features": [
        "Drag and drop email editor",
        "Automations",
        "Forms and landing pages",
        "Unlimited users on Pro",
        "Developer API"
      ]
    },
    "savings": [
      {
        "type": "Nonprofit discount",
        "saving": "20% lifetime discount for nonprofits",
        "terms": "For charities and nonprofits on a paid plan. Contact EmailOctopus with the details of your organisation to request it.",
        "sourceUrl": "https://emailoctopus.com/pricing"
      },
      {
        "type": "Annual billing",
        "saving": "Save 10% with yearly billing",
        "terms": "Applies to the Pro plan. The smallest Pro tier costs $9 a month when you pay for the year, and the page shows a $12 saving.",
        "sourceUrl": "https://emailoctopus.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "$15 off the first bill through a customer's referral link",
        "terms": "For a new paying customer who joins with an existing customer's link. The person who refers you receives the same credit.",
        "sourceUrl": "https://emailoctopus.com/help-us/referral"
      }
    ],
    "options": [
      [
        "Starter",
        "Small lists that accept EmailOctopus branding",
        "Free for 2,500 subscribers and 10,000 emails a month"
      ],
      [
        "Pro, up to 500 subscribers",
        "Small lists that need Pro features",
        "$9 a month billed yearly, or $10 monthly"
      ],
      [
        "Pro, up to 5,000 subscribers",
        "Growing newsletters",
        "$28 a month billed yearly"
      ],
      [
        "Pro, up to 10,000 subscribers",
        "Larger lists and businesses",
        "$40 a month billed yearly, or $44.50 monthly"
      ],
      [
        "Custom plan",
        "More than 500,000 subscribers",
        "Ask for a quote"
      ]
    ],
    "sections": [
      [
        "EmailOctopus pricing plans by list size",
        "Pro is one plan with a price that grows with your list. Billed yearly, it costs $9 a month for 500 subscribers, $18 for 2,500, $28 for 5,000 and $40 for 10,000. The price at 50,000 is $160. Only subscribed contacts count. People who unsubscribed, or whose address bounced, do not fill your limit."
      ],
      [
        "Monthly or yearly: the sum",
        "At 500 subscribers, twelve monthly payments of $10 make $120, against $108 for the year. At 10,000 subscribers, monthly billing makes $534 and yearly billing makes $480, so you keep $54. The saving is modest. If your list is seasonal or you may leave soon, paying monthly can be the safer choice."
      ],
      [
        "Is EmailOctopus free?",
        "Yes, the Starter plan is free without a time limit or a credit card. It covers 2,500 subscribers and 10,000 emails a month. That is four emails to a full list. You also accept EmailOctopus branding, 30 days of reports, one landing page, one form and one user. A Pro plan for the same 2,500 people costs $18 a month on yearly billing, or $216 a year."
      ],
      [
        "The EmailOctopus nonprofit discount",
        "All nonprofits get 20% off for life, according to the pricing page. Send the team your organisation's details to request it. If the discount is taken from the yearly price for 10,000 subscribers, $480 becomes $384. Ask support to confirm how it combines with yearly billing before you pay. We found no separate student or startup price."
      ],
      [
        "Automatic upgrades, renewal and refund",
        "When your list passes the plan limit, EmailOctopus moves you to the next tier and sends an email. Clean out inactive contacts before a big import, not after it. You can cancel in the billing section at any time. The terms treat consumers and businesses differently, and a business generally gets no refund for a year it leaves early."
      ],
      [
        "EmailOctopus vs MailerLite, Kit and Brevo",
        "EmailOctopus is a focused newsletter tool with a large free subscriber limit. MailerLite is a natural comparison if you also want a website builder. Kit is aimed at creators who sell to their audience. Brevo is worth checking if you have many contacts but email them rarely. Compare them at your real list size and with four sends a month."
      ]
    ],
    "redeem": [
      "Start on the free plan and import only people who agreed to receive your emails.",
      "Count your subscribed contacts and find the matching Pro tier.",
      "Ask for the nonprofit rate, or join through a customer's referral link, before the first payment.",
      "Choose yearly billing if you will stay, and turn off auto-renewal in the billing section if you decide to cancel."
    ],
    "eligibility": [
      [
        "Nonprofit rate",
        "Charities and nonprofits on a paid plan, after they contact the team."
      ],
      [
        "Yearly saving",
        "Pro plans that are paid once a year."
      ],
      [
        "Referral credit",
        "New paying customers who use an existing customer's link."
      ],
      [
        "Free plan",
        "Up to 2,500 subscribers and 10,000 emails a month."
      ]
    ],
    "troubleshooting": [
      [
        "Your bill moved to a higher tier",
        "Your list passed the plan limit. Remove or unsubscribe inactive contacts, then ask support when a lower tier can start."
      ],
      [
        "You cannot find a free trial",
        "EmailOctopus does not offer one. It suggests the free plan, which has no time limit."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists a free plan for 2,500 subscribers and 10,000 emails a month, and Pro from $9 a month billed yearly.",
      "On 2026-12-28 the same page showed a 10% yearly saving and a 20% lifetime discount for nonprofits."
    ],
    "faqs": [
      [
        "Is there an EmailOctopus coupon code?",
        "We found no working public code to list on 28 December 2026. The savings to use are 10% with yearly billing, 20% for nonprofits, and a $15 credit when you join through a customer's referral link."
      ],
      [
        "How do I get the EmailOctopus nonprofit discount?",
        "Contact EmailOctopus and send the details of your organisation. The pricing page says all nonprofits get a 20% lifetime discount. Ask about it before you pay, so that the first invoice is correct."
      ],
      [
        "Is EmailOctopus free?",
        "EmailOctopus has a free Starter plan for up to 2,500 subscribers and 10,000 emails a month. No credit card is needed. Your emails carry its branding, and reports stay available for 30 days."
      ],
      [
        "Is EmailOctopus cheaper than Mailchimp?",
        "It depends on your list size and how often you send. EmailOctopus Pro costs $480 a year for 10,000 subscribers. Compare that with the Mailchimp plan that has the features you need, at the same list size."
      ]
    ],
    "sources": [
      {
        "label": "EmailOctopus pricing",
        "url": "https://emailoctopus.com/pricing"
      },
      {
        "label": "EmailOctopus facts and price table",
        "url": "https://emailoctopus.com/the-facts"
      },
      {
        "label": "EmailOctopus nonprofit discount",
        "url": "https://help.emailoctopus.com/article/18-charity-non-profit-discounts"
      },
      {
        "label": "EmailOctopus referral program",
        "url": "https://emailoctopus.com/help-us/referral"
      }
    ]
  },
  {
    "slug": "helpcrunch",
    "name": "HelpCrunch",
    "url": "https://helpcrunch.com/pricing.html",
    "searchTitle": "HelpCrunch Discount: 20% Off Annual Plans and Seat Costs",
    "meta": "HelpCrunch discount guide: annual billing saves 20%, Basic is $15 a month per team member, and AI Agents start on Pro. See what your team would pay.",
    "intro": "HelpCrunch joins live chat, a shared inbox, a knowledge base, popups and email. The bill depends on three things: the plan, the number of team members and the emails you send.",
    "summary": "Annual billing is the lasting saving. Count your seats and monthly emails first, because both change the price.",
    "best": "The best HelpCrunch discount is annual billing, which saves 20% on the monthly price. Basic is listed at $15 a month for one team member, so a 20% cut brings a year from $180 to about $144. It suits a team that has already finished the 14-day trial. Ask for the renewal price in writing, because an offer on the first payment does not have to repeat in the second year.",
    "related": ["tidio", "help-scout", "intercom", "livechat-inc"],
    "profile": {
      "isNew": true,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "HelpCrunch is a customer service platform with live chat, a shared inbox, a knowledge base, popups and AI Agents.",
      "features": [
        "Live chat widget",
        "Shared team inbox",
        "Knowledge base",
        "Popups and auto messages",
        "Chatbot and AI Agents on Pro"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 20% with annual billing",
        "terms": "The pricing page shows a 20% annual discount, billed once a year. Seats and monthly emails still change the total price.",
        "sourceUrl": "https://helpcrunch.com/pricing.html"
      }
    ],
    "options": [
      [
        "14-day trial",
        "Teams that want to test chat on a real site",
        "Free, with no card needed at the start"
      ],
      [
        "Basic",
        "Small teams that need chat and a knowledge base",
        "$15 a month per team member"
      ],
      [
        "Pro",
        "Teams that need WhatsApp, a chatbot or AI Agents",
        "Listed from $25 a month per team member"
      ],
      [
        "Unlimited",
        "Large support teams",
        "Listed at $620 a month, or $495 a month billed annually"
      ]
    ],
    "sections": [
      [
        "HelpCrunch pricing: seats plus emails",
        "The calculator on the pricing page starts with one team member and no emails. Basic is then $15 a month. The seat menu goes up to 20 people and the email menu goes up to 200,000 emails. Manual replies by email, newsletters and automated campaigns all count. A small team that sends large newsletters can therefore pay more than a bigger team that only chats."
      ],
      [
        "Monthly against annual cost",
        "One Basic seat at $15 costs $180 over twelve months. With 20% off, that is $144. HelpCrunch's own articles list Pro from $25 for each team member. Ten Pro seats would cost $250 a month, or $3,000 a year, and about $2,400 with the annual discount. Email volume is extra, so use the calculator for your exact total."
      ],
      [
        "When the Unlimited plan makes sense",
        "HelpCrunch lists Unlimited at $620 a month, or $495 a month on annual billing. That is $5,940 for the year. At $25 for each Pro seat, 25 people cost $625 a month, so the monthly plans meet at about 25 seats. Large email volumes can move that point lower. Below it, Pro is normally the cheaper choice."
      ],
      [
        "AI Agents: the cost to watch",
        "Basic has no AI Agents, no chatbot and no WhatsApp channel. These start on Pro. A HelpCrunch article says Pro includes 50 AI conversations and that extra ones start at $29 for 100. If you expect 250 AI conversations a month, that is 200 extra, or up to $58. Limit the agent to simple questions first, then buy a larger pack if it works."
      ],
      [
        "Startup and nonprofit discounts",
        "We found no startup, nonprofit or student price on HelpCrunch's pages. Free migration is included, which can save setup work if you leave another help desk. Ask the sales team about a custom total if you have many seats. Give them your current bill, team size and email count, so they can answer with a real figure."
      ],
      [
        "Cancellation, renewal and an Intercom comparison",
        "Adding billing details during the trial means that you are charged when it ends. Export your chats before you cancel, because the help page says the account is disabled after that. Check the current refund rule before you pay for a year. Intercom is the usual comparison. HelpCrunch suits teams that want chat, email and popups in one simple bill."
      ]
    ],
    "redeem": [
      "Start the 14-day trial and install the chat widget on one site.",
      "Count the team members who answer customers and the emails you send each month.",
      "Set both numbers in the pricing calculator and compare monthly with annual billing.",
      "Ask for the renewal price, and export your data before you cancel the account."
    ],
    "eligibility": [
      [
        "Annual discount",
        "Any customer who pays for 12 months at once."
      ],
      [
        "AI Agents and chatbot",
        "Pro plan and higher. They are not in Basic."
      ],
      [
        "Free trial",
        "New accounts, for 14 days."
      ]
    ],
    "troubleshooting": [
      [
        "The price is higher than $15",
        "Check the seat and email menus on the pricing page. Each added team member or email tier raises the total."
      ],
      [
        "You were charged after the trial",
        "Billing details were probably added during the trial. Contact support by chat and ask which plan was started."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Basic at $15 a month for one team member before discounts, with a 20% saving for annual billing.",
      "On 2026-12-28 the Basic plan showed 1 widget, 15 messenger channels and 20 AI Editor requests, without AI Agents."
    ],
    "faqs": [
      [
        "Is there a HelpCrunch promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is annual billing, which takes 20% off. A first payment offer was also showing on the pricing page and may end."
      ],
      [
        "How much does HelpCrunch cost?",
        "HelpCrunch Basic costs $15 a month for one team member before discounts. Its articles list Pro from $25 for each team member. The number of emails you send each month can raise both prices."
      ],
      [
        "Is HelpCrunch free?",
        "HelpCrunch has a 14-day free trial, and no card is needed at the start. We found no permanent free plan on the pricing page. If you add billing details, the paid plan starts when the trial ends."
      ],
      [
        "Does HelpCrunch Basic include AI Agents?",
        "No. The pricing page says AI Agents, the chatbot and the WhatsApp channel start on the Pro plan. Basic includes 20 AI Editor requests, which help your team write replies."
      ]
    ],
    "sources": [
      {
        "label": "HelpCrunch pricing",
        "url": "https://helpcrunch.com/pricing.html"
      },
      {
        "label": "HelpCrunch FAQ",
        "url": "https://helpcrunch.com/company/faq.html"
      },
      {
        "label": "HelpCrunch subscription help",
        "url": "https://docs.helpcrunch.com/en/getting-started/how-to-start-or-change-your-helpcrunch-subscription"
      },
      {
        "label": "HelpCrunch plan prices article",
        "url": "https://helpcrunch.com/blog/groovehq-alternatives/"
      }
    ]
  },
  {
    "slug": "format",
    "name": "Format",
    "url": "https://www.format.com/pricing-portfolio",
    "searchTitle": "Format Discount: Student Free Year and Annual Plan Prices",
    "meta": "Format discount guide for portfolio websites: a free first year for eligible students, annual prices from $120, and what Pro costs after year one.",
    "intro": "Format builds portfolio websites for photographers, designers and artists. This page is about format.com, not Form activewear or the Format Finder app, which have similar names.",
    "summary": "Students should apply for the free year first. Other buyers should compare the first-year price with the normal yearly price before they choose Pro.",
    "best": "The best Format discount is the free first year of the Pro Plus annual plan for eligible full-time students aged 18 or older. Other new customers can get Pro at $144 for the first year, against a usual yearly price of $204. That first-year price is a limited offer. The plan renews automatically, so budget for the normal price in year two or cancel before the renewal date.",
    "related": ["squarespace", "pixpa", "wix", "zenfolio"],
    "profile": {
      "isNew": true,
      "categorySlug": "design",
      "pricingModel": "Free Trial",
      "description": "Format is a website builder for creative portfolios, with client galleries, file transfers and an online store.",
      "features": [
        "Portfolio templates",
        "Client galleries",
        "File transfers",
        "Commission-free store on Pro",
        "Lightroom integration"
      ]
    },
    "savings": [
      {
        "type": "Education offer",
        "saving": "Students: first year of Pro Plus at $0",
        "terms": "For full-time students aged 18 or older in a creative subject. Format checks the school email and then sends a personal code. The free domain is not included.",
        "sourceUrl": "https://www.format.com/education"
      },
      {
        "type": "Annual billing",
        "saving": "Pro costs $204 a year, or $24 a month on monthly billing",
        "terms": "These are the normal prices in Format's help centre. New customers may see a lower first-year price on the pricing page.",
        "sourceUrl": "https://help.format.com/hc/en-us/articles/40988178214035-Format-Portfolio-plans-and-add-ons"
      },
      {
        "type": "Annual billing",
        "saving": "Basic costs $10 a month billed annually, or $14 monthly",
        "terms": "Basic is $120 for the year. It has 70 high-resolution images and does not include an online store or a free custom domain.",
        "sourceUrl": "https://www.format.com/pricing-portfolio"
      }
    ],
    "options": [
      [
        "Basic",
        "A first portfolio with up to 70 images",
        "$120 a year, or $14 a month"
      ],
      [
        "Pro",
        "Working creatives who need a store and more images",
        "$144 first year, usually $204 a year, or $24 a month"
      ],
      [
        "Pro Plus",
        "Photographers with large image libraries and video",
        "$180 first year, usually $312 a year, or $36 a month"
      ],
      [
        "Student year",
        "Eligible full-time students",
        "$0 for the first year of Pro Plus"
      ]
    ],
    "sections": [
      [
        "Format website pricing in year one and year two",
        "The pricing page puts the first-year price in large type. Pro is $144 for the first year and Pro Plus is $180. The help centre lists the normal yearly prices as $204 and $312. So a Pro customer should plan for $60 more in year two, and a Pro Plus customer for $132 more. Basic has no first-year cut on the page and costs $120 a year."
      ],
      [
        "Annual or monthly billing",
        "Twelve months of Basic at $14 make $168, against $120 for the year, a difference of $48. Pro at $24 a month makes $288, against the usual $204. Monthly billing still makes sense for a short need, such as one season of job or school applications. Three months of Basic cost $42, which is much less than a full year."
      ],
      [
        "Format student discount",
        "Format's education page offers a free year of the Pro Plus annual plan. You must be a full-time student, 18 or older, in photography, art, design or another subject that needs a portfolio. Fill in the form with your school email and wait for the check. Then start a trial with the same email and enter the code you receive. Ask what the plan costs after the free year."
      ],
      [
        "Extras that raise the bill",
        "Pro and Pro Plus yearly plans include a custom domain for the first year. After that, Format lists domain hosting at $30 a year. A branded email inbox costs $100 a year. A Pro site with both would cost $334 in a normal year. You can save by keeping your present domain and email if they already work well."
      ],
      [
        "Trial, refund and renewal",
        "The trial lasts 14 days and needs no credit card. Format's FAQ says a yearly plan can get a full refund if you cancel within the first 30 days. Another help article says cancelling brings no refund. Because the pages differ, ask support to confirm the rule before you pay. Cancelling stops the next renewal, and the site stays live until the paid period ends."
      ],
      [
        "Format or Squarespace for a portfolio?",
        "Format is made for showing work. Client galleries, file transfers and image protection are part of its plans. Squarespace is a broader website builder for shops, blogs and bookings. Choose Format if your main job is to send work to clients. Before you pick Basic, check the page limit, because Format's own page shows both 4 and 10."
      ]
    ],
    "redeem": [
      "Start the 14-day trial and upload your real images to see which plan fits.",
      "Students should send the education form with a school email before paying.",
      "At checkout, compare the first-year price with the normal yearly price.",
      "Save the renewal date, and cancel before it if you no longer need the site."
    ],
    "eligibility": [
      [
        "Student year",
        "Full-time students aged 18 or older in a creative subject, after a check by Format."
      ],
      [
        "First-year price",
        "New Pro and Pro Plus annual plans only."
      ],
      [
        "Free domain",
        "First year of a Pro or Pro Plus yearly plan. Not part of the student offer."
      ]
    ],
    "troubleshooting": [
      [
        "The renewal is higher than your first bill",
        "The first-year price has ended. Compare Basic with Pro, and check if you still need the store and the larger image limit."
      ],
      [
        "Your student request has no answer",
        "Check that you wrote from your school email. Then contact Format support before the trial ends."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Basic at $120 a year, Pro at $144 for the first year and Pro Plus at $180 for the first year.",
      "On 2026-12-28 the same page listed normal monthly prices of $24 for Pro and $36 for Pro Plus, and a 14-day free trial."
    ],
    "faqs": [
      [
        "Is there a Format promo code?",
        "We have no confirmed working code to list on 28 December 2026. The pricing page already shows a first-year price of $144 for Pro and $180 for Pro Plus. Check that the same amount appears at checkout."
      ],
      [
        "Is Format free?",
        "Format has a 14-day free trial without a credit card, but we found no permanent free plan. Eligible full-time students can get the first year of Pro Plus for $0 after Format checks their school email."
      ],
      [
        "How much does Format cost?",
        "Format Basic costs $120 a year or $14 a month. Pro is usually $204 a year or $24 a month, and Pro Plus is $312 or $36. New annual customers can see lower prices for the first year."
      ],
      [
        "Is Format a good website builder?",
        "Format suits photographers, designers and artists who need galleries, file transfers and a clean portfolio. It is less suited to a large shop or a content site. The 14-day trial is enough to test your own images."
      ]
    ],
    "sources": [
      {
        "label": "Format pricing",
        "url": "https://www.format.com/pricing-portfolio"
      },
      {
        "label": "Format education program",
        "url": "https://www.format.com/education"
      },
      {
        "label": "Format plans and add-ons",
        "url": "https://help.format.com/hc/en-us/articles/40988178214035-Format-Portfolio-plans-and-add-ons"
      },
      {
        "label": "Format cancellation help",
        "url": "https://help.format.com/hc/en-us/articles/29630398699283-Canceling-your-Subscription"
      }
    ]
  },
  {
    "slug": "kajabi",
    "name": "Kajabi",
    "url": "https://www.kajabi.com/pricing",
    "searchTitle": "Kajabi Discount: 20% Off Annual Plans and Free Trial",
    "meta": "Kajabi discount guide: annual billing saves $432 to $1,200 a year, the trial lasts 14 days, and a $29 Parked plan can pause your account.",
    "intro": "Kajabi puts courses, coaching, communities, email and payments in one subscription. It is not a cheap tool, so the billing choice and the plan limits matter more than a small coupon.",
    "summary": "Test it for 14 days, then pay yearly only if your course is ready to sell. Check contacts and product limits before you move up a plan.",
    "best": "The best Kajabi discount is annual billing, which saves 20%: Basic costs $1,716 a year in place of $2,148 in monthly payments. Growth saves $600 a year and Pro saves $1,200. It suits people who already sell a course or membership. New users should start with the 14-day trial. At renewal the full yearly amount is due again, so review your sales before that date.",
    "related": ["teachable", "thinkific", "skool-community", "samcart"],
    "profile": {
      "isNew": true,
      "categorySlug": "ecommerce",
      "pricingModel": "Free Trial",
      "description": "Kajabi is an all-in-one platform for selling courses, coaching, memberships and communities.",
      "features": [
        "Online courses and coaching",
        "Private communities",
        "Email marketing",
        "Landing pages and funnels",
        "Checkout and payments"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 20% with annual billing",
        "terms": "Basic is billed at $1,716 a year, Growth at $2,388 and Pro at $4,788. The page lists savings of $432, $600 and $1,200 a year.",
        "sourceUrl": "https://www.kajabi.com/pricing"
      }
    ],
    "options": [
      [
        "Basic",
        "A first course or coaching offer",
        "$179 a month, or $1,716 a year"
      ],
      [
        "Growth",
        "Sellers with more products and up to 25,000 contacts",
        "$249 a month, or $2,388 a year"
      ],
      [
        "Pro",
        "Businesses that want their own branded app",
        "$499 a month, or $4,788 a year"
      ],
      [
        "Parked",
        "Owners who need a break but want to keep their content",
        "$29 a month, with no annual price"
      ]
    ],
    "sections": [
      [
        "How much is Kajabi per month?",
        "Kajabi lists three main plans. Basic is $179 a month with 5 products and 2,500 contacts. Growth is $249 with 50 products and 25,000 contacts. Pro is $499 with unlimited products and 100,000 contacts. Kajabi takes no share of your revenue, but payment processing fees still apply and depend on your country and payment provider."
      ],
      [
        "Annual billing: what you save and what you risk",
        "Basic drops to $143 a month when you pay $1,716 for the year. Growth drops to $199 and Pro to $399. The yearly saving equals more than two monthly payments on each plan. The risk is paying before you have a product to sell. A sensible order is the trial, one or two monthly payments, then a change to annual once sales arrive."
      ],
      [
        "Basic with extra contacts, or Growth?",
        "The help centre lists 5,000 more contacts at $25 a month. Three of these on Basic cost $75, which makes $254 a month for 17,500 contacts. Growth costs $249 and includes 25,000. So buy one or two increases if you need little more, and move to Growth after that. Remove old contacts first, since your list size drives this cost."
      ],
      [
        "Kajabi free trial and refund",
        "The pricing page offers 14 days free and a 30-day money-back guarantee. The refund period runs from your first charge, and you must contact support to ask for it. We found no current public 60-day trial. Some partner links have offered 30 days for a limited time, so read the length on the signup page before you enter a card."
      ],
      [
        "Student, nonprofit and paused accounts",
        "We found no student or nonprofit price on Kajabi's pages. If your income stops for some months, the Parked plan costs $29 a month and keeps your content. Your site goes offline while it is parked. Parking also cancels any discount or old price on your account, and unused months of an annual plan are lost. Do it near the end of a paid term."
      ],
      [
        "Kajabi vs Teachable: a fair way to compare",
        "Teachable is a natural choice if you only want to sell courses. Kajabi can replace several tools, because email, funnels, a website and a community are in the plan. Write down what you pay now for each of those tools. If the total is well below $143 a month, a simpler course platform will probably cost you less."
      ]
    ],
    "redeem": [
      "Start the 14-day trial from the official pricing page and note the end date.",
      "Build one real product and check your contact and product numbers against the plan limits.",
      "Choose monthly while you test sales, or annual to save 20%.",
      "To cancel, open Settings, then Subscription and Billing, before the next renewal date."
    ],
    "eligibility": [
      [
        "Annual discount",
        "Basic, Growth and Pro. The Parked plan is monthly only."
      ],
      [
        "Free trial",
        "14 days from the pricing page. Other signup pages can differ."
      ],
      [
        "Refund",
        "Within 30 days of the first charge, through Kajabi Support."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot switch from annual to monthly",
        "The help centre says you need to contact Kajabi Support for this change, unless you are still on a trial."
      ],
      [
        "Your discount disappeared",
        "Kajabi removes a discount when you upgrade to an annual plan or park the account. Check the amount in the confirmation window first."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Basic at $179, Growth at $249 and Pro at $499 a month, or $1,716, $2,388 and $4,788 a year.",
      "On 2026-12-28 the same page showed a 14-day free trial, a 30-day money-back guarantee and 0% revenue share."
    ],
    "faqs": [
      [
        "Is there a Kajabi coupon code?",
        "We found no working public code to list on 28 December 2026. The saving to use is annual billing, which takes $432 a year off Basic, $600 off Growth and $1,200 off Pro."
      ],
      [
        "Does Kajabi have a 60-day free trial?",
        "We found no current 60-day trial on Kajabi's pages. The pricing page offers 14 days free. It also lists a 30-day money-back guarantee, which starts from your first charge."
      ],
      [
        "Is Kajabi free?",
        "Kajabi has no permanent free plan on its pricing page. You can use it free for 14 days. After that, the lowest of the three main plans is Basic at $179 a month, or $1,716 for a full year."
      ],
      [
        "Is Kajabi worth it?",
        "It can be, if you already sell a course or membership and will use its email, website and community tools. If you only need to host one course, compare a simpler platform before you pay $179 a month."
      ]
    ],
    "sources": [
      {
        "label": "Kajabi pricing",
        "url": "https://www.kajabi.com/pricing"
      },
      {
        "label": "Kajabi plans and limits",
        "url": "https://help.kajabi.com/en/articles/18440112-kajabi-plans-and-pricing"
      },
      {
        "label": "Kajabi paid extras",
        "url": "https://help.kajabi.com/en/articles/18440115-kajabi-paid-extras"
      },
      {
        "label": "Pause a Kajabi subscription",
        "url": "https://help.kajabi.com/en/articles/12696256-how-to-pause-your-kajabi-subscription"
      }
    ]
  },
  {
    "slug": "cleanmymac",
    "name": "CleanMyMac",
    "url": "https://macpaw.com/store/cleanmymac",
    "searchTitle": "CleanMyMac Discount: 30% Student and 40% Switch Offer",
    "meta": "CleanMyMac discount guide: 30% off for students and teachers, 40% off if you switch from another Mac cleaner, and yearly against one-time prices.",
    "intro": "CleanMyMac is a Mac cleaning and care app from MacPaw. It has several permanent discounts for students, past customers and people who switch, and most of them need a short check first.",
    "summary": "Find the discount group that fits you before you open the store. Then compare the yearly plan with the one-time purchase.",
    "best": "The best CleanMyMac discount for most new buyers is 40% off a one-year subscription when you switch from another Mac cleaner or antivirus. Students and teachers get 30% off, and owners of CleanMyMac X as a one-time purchase can upgrade for up to 50% off. MacPaw says subscription discounts apply to the first year only, so check the renewal price before you pay.",
    "related": ["cleanshot-x", "parallels", "nordpass", "eset"],
    "profile": {
      "isNew": true,
      "categorySlug": "productivity",
      "pricingModel": "Free Trial",
      "description": "CleanMyMac is a Mac app from MacPaw that removes junk files, checks for malware and helps manage apps and storage.",
      "features": [
        "Junk file cleanup",
        "Malware protection",
        "App uninstall and updates",
        "Disk space view",
        "Clutter search"
      ]
    },
    "savings": [
      {
        "type": "Education offer",
        "saving": "30% off for students and teachers",
        "terms": "Students enter an active school email and receive a discount link. If the address is not accepted, a form asks for proof such as a student ID.",
        "sourceUrl": "https://macpaw.com/macpaw-student-discount"
      },
      {
        "type": "Organization offer",
        "saving": "40% off when you switch from another Mac cleaner or antivirus",
        "terms": "For a one-year subscription. Send proof that you bought the other product, and MacPaw emails a coupon after its check.",
        "sourceUrl": "https://macpaw.com/support/cleanmymac/knowledgebase/discounts"
      },
      {
        "type": "Organization offer",
        "saving": "30% loyalty discount for past MacPaw customers",
        "terms": "For purchases made directly in the MacPaw Store. It does not apply in the Mac App Store or in Setapp.",
        "sourceUrl": "https://macpaw.com/support/cleanmymac/knowledgebase/discounts"
      },
      {
        "type": "Organization offer",
        "saving": "Up to 50% off the upgrade from CleanMyMac X",
        "terms": "For owners of a one-time CleanMyMac X licence. Subscribers to CleanMyMac X can move to the new version at no extra cost.",
        "sourceUrl": "https://macpaw.com/support/cleanmymac/knowledgebase/upgrade"
      }
    ],
    "options": [
      [
        "Yearly plan, 1 Mac",
        "One Mac and regular use",
        "Listed at $39.95 for a year. Check the cart"
      ],
      [
        "Yearly plan, 5 Macs",
        "Families and small offices",
        "Listed at $127.95 for a year. Check the cart"
      ],
      [
        "Monthly plan, 1 Mac",
        "A single cleanup project",
        "Listed at $9.95 a month"
      ],
      [
        "One-time purchase, 1 Mac",
        "People who do not want a subscription",
        "Listed at $119.95, without future major versions"
      ]
    ],
    "sections": [
      [
        "CleanMyMac pricing: subscription or one-time",
        "MacPaw's store has listed one Mac at $39.95 for a year and $119.95 as a one-time purchase. Three yearly payments of $39.95 make $119.85, so the one-time price is close to three years. The one-time version gets updates only for its current major version. A subscription from the store also includes later major versions."
      ],
      [
        "Why you may see a different price",
        "MacPaw's pages do not all agree. Another view of the store shows a Basic plan at $47.40 a year and a Plus plan at $71.40. Country and tax also change the price. The cart total decides. Read which plan is selected before you pay, and look for a line about the price after the first year."
      ],
      [
        "Monthly, yearly and several Macs",
        "At $9.95 a month, twelve payments make $119.40. That is almost three times the listed yearly price of $39.95. Choose monthly only for one cleanup, and cancel it at once. The plan for five Macs is listed at $127.95, which is $25.59 for each Mac. It is worth it only if you will use at least four of the places."
      ],
      [
        "CleanMyMac student discount",
        "Students can get 30% off MacPaw apps, and the support page includes teachers. Enter an active school email on the student page, then open the link that arrives. If your school's address is not known to MacPaw, fill in the form and attach your student ID. We found no nonprofit price on the pages we read."
      ],
      [
        "Cancelling, renewal and refund",
        "Cancel in your MacPaw Account if you bought from the MacPaw Store. The app keeps working until the paid period ends. The refund policy gives 14 days for newer subscriptions billed monthly, and 30 days for other purchases. It does not cover automatic renewal payments. App Store buyers must follow Apple's process, so buy from the store that has the rules you prefer."
      ],
      [
        "CleanMyMac or the free tools in macOS?",
        "Every Mac already has storage settings that show large files, and you can delete apps yourself. CleanMyMac puts those jobs in one place and adds a malware check. Use the free trial to see how much it finds before you pay. If you also need other Mac apps, compare Setapp, which includes CleanMyMac with many more apps."
      ]
    ],
    "redeem": [
      "Choose the discount that fits you: student, switching, loyalty or upgrade.",
      "Send the school email or proof of purchase that MacPaw asks for.",
      "Open the discount link or enter your personal coupon in the MacPaw Store, then check the total.",
      "Turn off renewal in your MacPaw Account if you want to cancel after the first year."
    ],
    "eligibility": [
      [
        "Students and teachers",
        "30% off after a check of the school email or documents."
      ],
      [
        "People who switch",
        "40% off a one-year subscription, with proof of the other product."
      ],
      [
        "Past MacPaw customers",
        "30% off in the MacPaw Store."
      ],
      [
        "Apple and Claris staff",
        "50% off with a personal work email from either company."
      ]
    ],
    "troubleshooting": [
      [
        "Your school email is refused",
        "Use the form on the student page and attach your student ID, so that MacPaw can check it by hand."
      ],
      [
        "A coupon does not work",
        "Check that you are in the MacPaw Store. MacPaw's coupons are often temporary, and its loyalty discount does not work in the App Store or Setapp."
      ]
    ],
    "notes": [
      "The vendor's pages (reviewed 2026-12-28) say students get 30% off, and switchers from another Mac cleaner or antivirus get 40% off a one-year subscription.",
      "On 2026-12-28, MacPaw's pages listed CleanMyMac for 1 Mac at $39.95 a year and $119.95 as a one-time purchase, while another store view showed $47.40 and $71.40 a year."
    ],
    "faqs": [
      [
        "Is there a CleanMyMac discount code for 2026?",
        "We found no working public code to list on 28 December 2026. MacPaw sends personal codes after a check: 30% off for students and teachers, or 40% off if you switch from another Mac cleaner or antivirus."
      ],
      [
        "Is CleanMyMac free?",
        "CleanMyMac has a free trial, and MacPaw describes it as 7 days. Outside the App Store it can ask for payment details and start a paid plan afterwards. Cancel before the trial ends if you do not want to pay."
      ],
      [
        "Is CleanMyMac safe and legit?",
        "CleanMyMac is a real product from MacPaw, a software company that also makes Gemini 2 and Setapp. Download it from macpaw.com or the App Store. Check the list of files before you approve any cleanup."
      ],
      [
        "What is the difference between CleanMyMac and CleanMyMac X?",
        "CleanMyMac is the newer version, and CleanMyMac X is the one before it. X subscribers can move at no extra cost. Owners of a one-time X licence can upgrade for up to 50% off."
      ]
    ],
    "sources": [
      {
        "label": "CleanMyMac plans in the MacPaw Store",
        "url": "https://macpaw.com/store/cleanmymac"
      },
      {
        "label": "CleanMyMac discounts",
        "url": "https://macpaw.com/support/cleanmymac/knowledgebase/discounts"
      },
      {
        "label": "MacPaw student discount",
        "url": "https://macpaw.com/macpaw-student-discount"
      },
      {
        "label": "MacPaw refund policy",
        "url": "https://macpaw.com/legal/refund-policy"
      }
    ]
  },
  {
    "slug": "porkbun",
    "name": "Porkbun",
    "url": "https://porkbun.com/products/deals",
    "searchTitle": "Porkbun Discount: First-Year Deals and Renewal Prices",
    "meta": "Porkbun discount guide: see which first-year domain deals stay cheap, why .com costs $11.81 every year, and how to save on renewals and hosting.",
    "intro": "Porkbun is a domain registrar that also sells email and web hosting. Some of its lowest prices last for one year only, so this page compares the first bill with the later ones.",
    "summary": "Pick the domain by its renewal price, not its first-year price. Use the free privacy, SSL and forwarding before you pay for extras.",
    "best": "The best Porkbun discount is a first-year domain deal, such as .xyz at $2.04 instead of $14.21, if you accept the regular price from the second year. For a name you will keep, .com is simpler: Porkbun lists $11.81 for registration, renewal and transfer. Auto-renewal is on by default, so check the renewal price in your account before each year ends.",
    "related": ["namecheap", "spaceship", "cloudflare", "godaddy"],
    "profile": {
      "isNew": false,
      "categorySlug": "hosting",
      "pricingModel": "Paid",
      "description": "Porkbun is a domain registrar with free WHOIS privacy, SSL and forwarding, plus paid email and web hosting.",
      "features": [
        "Domain registration",
        "Domain transfers",
        "Free WHOIS privacy",
        "Email hosting",
        "Static and cPanel hosting"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Starter static hosting at $30 a year instead of $3 a month",
        "terms": "The Pro static plan costs $60 a year or $6 a month. A 15-day trial is listed for static hosting. Check the cart, because hosting pages show different figures.",
        "sourceUrl": "https://porkbun.com/products/web_hosting"
      },
      {
        "type": "Nonprofit discount",
        "saving": ".charity, .foundation and .gives at $5.99 for the first year",
        "terms": "The regular price listed is $24.20. These names are meant for non-governmental organizations, so read the registry rules first.",
        "sourceUrl": "https://porkbun.com/event/for-the-greater-good"
      }
    ],
    "options": [
      [
        ".com domain",
        "A main website or business email",
        "$11.81 to register, renew or transfer"
      ],
      [
        ".xyz domain",
        "A test project or a short campaign",
        "$2.04 for the first year, $14.21 regular price"
      ],
      [
        "Porkbun Email",
        "One mailbox at your own domain",
        "$36 a year for each inbox"
      ],
      [
        "Starter static hosting",
        "A simple site without a database",
        "$3 a month or $30 a year"
      ]
    ],
    "sections": [
      [
        "Porkbun pricing for domains",
        "Porkbun shows two numbers for many endings. The small one is for the first year. The crossed-out one is the regular price. On 28 December 2026, .help was $1.54 against $26.26, and .art was $3.60 against $21.11. A .com had no such gap: $11.81 for registration, renewal and transfer. Open the page for your ending and read all three prices before you add it to the cart."
      ],
      [
        "Porkbun renewal pricing over five years",
        "A cheap first year can disappear quickly. Five years of .xyz would be $2.04 plus four years at $14.21, which makes $58.88 at today's prices. Five years of .com would be $59.05. The two are almost equal, so choose the name you prefer. Prices can also rise. Porkbun's help centre expects .com increases of about 7% a year from 2026 to 2030."
      ],
      [
        "Transfer price and paying by bank",
        "Moving a .com to Porkbun costs $11.81 and usually adds one year to the time you have left. That makes a transfer similar to a renewal. Customers with a US bank account can ask for an ACH Only account, where Porkbun describes a further saving of just over 3% on domains. Cards and PayPal then stop working on that account, so a subaccount is safer."
      ],
      [
        "Student and nonprofit prices",
        "We found no Porkbun student discount on its pages. Nonprofits have a dedicated page with .charity, .foundation and .gives at $5.99 for the first year. The regular price is $24.20, so budget for that from year two. A .org may cost less to keep: Porkbun lists $7.98 for the first year and $11.84 for renewal."
      ],
      [
        "Refunds and turning off auto-renew",
        "The help centre describes a 96-hour period in which some domains can be deleted for a refund, less a 5% fee. Another article gives a different limit, and the registration agreement calls renewals final. Do not count on a refund. Turn off auto-renew in Domain Management instead. Email and hosting renew separately, so you must cancel each of those services as well."
      ],
      [
        "Porkbun vs Cloudflare, and extras to skip",
        "Porkbun's own calculator says Cloudflare is $3.20 cheaper for .com over five years. Porkbun may still suit you if you want email and hosting from the same company. Do not pay elsewhere for WHOIS privacy or SSL, because Porkbun includes both where the ending allows it. If you only need to receive mail, free forwarding can replace a $36 yearly inbox."
      ]
    ],
    "redeem": [
      "Search for your name and write down the first-year, renewal and transfer prices.",
      "Add up the cost for the number of years you expect to keep the domain.",
      "Check the cart for email or hosting that you do not need, then pay.",
      "Open Domain Management and decide if auto-renew should stay on before the next renewal date."
    ],
    "eligibility": [
      [
        "First-year deals",
        "For new registrations of the listed endings. Some deals are limited to one per customer."
      ],
      [
        "ACH prices",
        "US bank account and an account set to ACH Only. Hosting and marketplace names are excluded."
      ],
      [
        "Nonprofit endings",
        "Some, such as .ngo, are reserved for registered non-governmental organizations."
      ]
    ],
    "troubleshooting": [
      [
        "The second bill is much higher",
        "The first year was a sale price. Look at the regular price for that ending, and compare it with a transfer before the renewal date."
      ],
      [
        "Email still renews after you stopped the domain",
        "Turning off domain renewal does not cancel services. Cancel email or hosting separately in your account."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists .xyz at $2.04 and .work at $2.06 for the first year, against regular prices of $14.21 and $10.81.",
      "On 2026-12-28, Porkbun listed .com at $11.81 for registration, renewal and transfer."
    ],
    "faqs": [
      [
        "Is there a Porkbun coupon code for a domain transfer?",
        "We found no working public code to list on 28 December 2026. Porkbun does publish codes for some endings from time to time. The dependable figure is the listed transfer price, $11.81 for .com, which usually includes one more year."
      ],
      [
        "Does Porkbun have a renewal discount?",
        "We found no general renewal discount. A .com renews at the same $11.81 as a new one. Customers in the US can ask for an ACH Only account, which Porkbun says saves a little over 3% on renewals too."
      ],
      [
        "How much does Porkbun email cost?",
        "Porkbun Email costs $36 a year for each inbox, equal to $3 a month. Forwarding is free, but it only receives mail and cannot send from your address. Proton Mail is also sold there, from $5.99 a month for one user."
      ],
      [
        "Is Porkbun a good domain registrar?",
        "Porkbun suits people who want clear renewal prices and free privacy. It says it manages more than 4.5 million domains. It is not always the lowest: its own calculator shows Cloudflare a little cheaper for .com over five years."
      ]
    ],
    "sources": [
      {
        "label": "Porkbun deals",
        "url": "https://porkbun.com/products/deals"
      },
      {
        "label": "Porkbun .com prices",
        "url": "https://porkbun.com/tld/com"
      },
      {
        "label": "Porkbun web hosting",
        "url": "https://porkbun.com/products/web_hosting"
      },
      {
        "label": "Porkbun refund help",
        "url": "https://kb.porkbun.com/article/293-can-domain-names-be-changed-or-refunded"
      }
    ]
  },
  {
    "slug": "sender",
    "name": "Sender",
    "url": "https://www.sender.net/pricing/",
    "searchTitle": "Sender Discount: Yearly Saving, Nonprofit Rate, Free Plan",
    "meta": "Sender discount guide for the sender.net email tool: 20% off with yearly billing, 25% off for nonprofits, and a free plan for 2,500 subscribers.",
    "intro": "Sender is an email and SMS marketing tool at sender.net. This page is not about Sender One climbing gyms or parcel apps with a similar name.",
    "summary": "Stay on the free plan while it fits. When you upgrade, compare yearly billing with the nonprofit rate and check the renewal amount.",
    "best": "The best Sender discount for a registered nonprofit is 25% off any paid plan, requested from support. Everyone else can use annual billing, which Sender says saves 20% on every renewal too. Small lists may not need to pay: the free plan covers 2,500 subscribers and 15,000 emails a month. Sender rarely refunds a missed cancellation, so note your renewal date.",
    "related": ["mailerlite", "brevo", "omnisend", "emailoctopus"],
    "profile": {
      "isNew": false,
      "categorySlug": "marketing",
      "pricingModel": "Freemium",
      "description": "Sender is an email and SMS marketing tool with automation, forms, landing pages and a free plan.",
      "features": [
        "Email campaigns",
        "Email automation",
        "SMS messages",
        "Forms and popups",
        "Landing pages"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 20% with yearly billing",
        "terms": "Sender describes this as permanent and valid at renewal. At 500 subscribers, Standard becomes $7.20 a month and Professional $12 a month, paid once a year.",
        "sourceUrl": "https://www.sender.net/pricing.md"
      },
      {
        "type": "Nonprofit discount",
        "saving": "25% off all paid plans for registered nonprofits",
        "terms": "Contact support by live chat, the contact form or email. You can begin on the free plan and ask for the discount when you upgrade.",
        "sourceUrl": "https://www.sender.net/use-cases/nonprofit/"
      }
    ],
    "options": [
      [
        "Free Forever",
        "Lists up to 2,500 subscribers that accept Sender branding",
        "$0, with 15,000 emails a month"
      ],
      [
        "Standard",
        "Senders who want no branding and three seats",
        "From $9 a month at 500 subscribers"
      ],
      [
        "Professional",
        "Shops that need multichannel automation and reports",
        "From $15 a month at 500 subscribers"
      ],
      [
        "Pay as you go",
        "Teams that send only a few times a year",
        "$29 for 5,000 emails"
      ]
    ],
    "sections": [
      [
        "Sender pricing plans: watch the list size",
        "Standard starts at $9 a month and Professional at $15, but only for 500 subscribers. Sender's comparison pages show Standard at $27 for 2,500 contacts and $69 for 10,000. Professional is $44 and $127 at the same sizes. Move the slider on the pricing page to your real list before you decide. Only active subscribers count, so unsubscribed and bounced contacts do not raise the price."
      ],
      [
        "Yearly against monthly on sender.net",
        "At 500 subscribers, twelve months of Standard cost $108. With the 20% yearly saving the total is $86.40. Professional goes from $180 to $144. The difference is larger for a big list: Professional for 10,000 contacts is $1,524 paid monthly, or $1,219.20 a year. A seasonal sale was showing on 28 December 2026 and may have ended, so ask what the second year will cost."
      ],
      [
        "When the free plan is better than Standard",
        "The smallest Standard plan allows 500 subscribers and 6,000 emails a month. The free plan allows 2,500 subscribers and 15,000 emails. So a small list pays for features, not for space: no Sender logo, SMS, templates without a limit and A/B testing. If the logo does not matter to you, the free plan gives more sending for nothing."
      ],
      [
        "Nonprofit, student and startup prices",
        "Registered nonprofits can ask support for 25% off all paid plans. Ask if it can be added to yearly billing, because the pages we read do not say. We found no student or startup offer. A student club or a new company can use the free plan, then test Professional for 14 days without a card."
      ],
      [
        "Refund, renewal and downgrades",
        "Sender's refund page is strict. It does not refund unused time, a wrong plan or a forgotten cancellation. Look at the Valid until date under Billing and cancel before it. Any refund request must arrive within 30 days of the charge. A downgrade also loses the value left on your current plan, so make that change close to the renewal date."
      ],
      [
        "Sender vs MailerLite and Brevo",
        "Compare three things: list size, monthly emails and branding. Sender charges by active subscribers and does not bill for overage. When you reach the email limit, sending stops until the next billing date. That protects your budget but can delay a campaign. If you send often to a small list, ask each vendor for its monthly email limit first."
      ]
    ],
    "redeem": [
      "Remove inactive contacts, then choose your true list size on the pricing page.",
      "Start on the free plan and try Professional for 14 days if you need its automation.",
      "Nonprofits should contact support for the 25% rate before they pay.",
      "Choose yearly billing, check the total, and note the Valid until date in case you want to cancel."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "All users on Standard or Professional, including at renewal."
      ],
      [
        "Nonprofit rate",
        "Registered nonprofits, after contact with support."
      ],
      [
        "Professional trial",
        "Free accounts, for 14 days and without a card."
      ]
    ],
    "troubleshooting": [
      [
        "Your campaigns stopped before the month ended",
        "You may have reached the monthly email limit. Upgrade or wait for the next billing date."
      ],
      [
        "Your plan changed after you bought credits",
        "Buying prepaid credits during a subscription moves the account to credits. Ask support before you mix the two."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Standard from $9 and Professional from $15 a month for up to 500 subscribers.",
      "On 2026-12-28, Sender's free plan covered 2,500 subscribers and 15,000 emails a month."
    ],
    "faqs": [
      [
        "Is there a Sender.net discount code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing at 20% off, or 25% off for registered nonprofits. If Sender sends you a code, enter it in the Discount code field on the Billing Summary page."
      ],
      [
        "How much does Sender email marketing cost?",
        "Sender costs nothing for up to 2,500 subscribers. Paid plans start at $9 a month for Standard and $15 for Professional, both for 500 subscribers. The price rises with your active list."
      ],
      [
        "Can I get a refund from Sender?",
        "Usually not. Sender does not refund unused time or a forgotten cancellation. You can still send a request within 30 days of the charge, with your invoice number and reason, by live chat or email."
      ],
      [
        "Does Sender charge for SMS?",
        "Yes. Professional includes some free SMS credit, listed as $10 a month. On Standard, or when you send more texts, you buy SMS credits. The price of each message depends on the country you send to."
      ]
    ],
    "sources": [
      {
        "label": "Sender pricing",
        "url": "https://www.sender.net/pricing/"
      },
      {
        "label": "Sender pricing details",
        "url": "https://www.sender.net/pricing.md"
      },
      {
        "label": "Sender for nonprofits",
        "url": "https://www.sender.net/use-cases/nonprofit/"
      },
      {
        "label": "Sender refund policy",
        "url": "https://www.sender.net/help/account-settings-and-billing/refund-policy/"
      }
    ]
  },
  {
    "slug": "quo",
    "name": "Quo",
    "url": "https://www.quo.com/pricing",
    "searchTitle": "Quo (OpenPhone) Discount: Yearly Price and Startup Offer",
    "meta": "Quo, formerly OpenPhone, costs less per user with yearly billing. See the discount for each plan, the Stripe Atlas offer and the extra texting fees.",
    "intro": "Quo is the new name of OpenPhone, the shared business phone app. The plan price is per user, and US texting adds carrier fees that are easy to miss.",
    "summary": "Choose the lowest plan with the call features you need, pay yearly after the trial, and add carrier fees to your budget.",
    "best": "The best Quo discount for most teams is annual billing, which saves $48 per user a year on Starter, $120 on Business and $144 on Scale. New startups that form through Stripe Atlas should first check their dashboard for three free months. Quo was called OpenPhone before. Payments already made are not refundable, so use the 7-day trial before you pay for a year.",
    "related": ["krispcall", "callhippo", "callrail", "hubspot"],
    "profile": {
      "isNew": true,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "Quo, formerly OpenPhone, is a business phone system with shared numbers, calls, texts and an AI agent.",
      "features": [
        "Shared phone numbers",
        "Calls and texts",
        "Voicemail transcripts",
        "Phone menus",
        "Sona AI agent"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save $48, $120 or $144 per user a year",
        "terms": "The three amounts are for Starter, Business and Scale. You pay $180, $276 or $420 per user once a year. Taxes and fees are added at checkout.",
        "sourceUrl": "https://www.quo.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "Three months free for Stripe Atlas startups",
        "terms": "For founders who form a company with Stripe Atlas. The offer is redeemed in the Stripe Atlas dashboard, so confirm there that it is still shown.",
        "sourceUrl": "https://www.quo.com/blog/weve-partnered-with-stripe-atlas-to-help-startups-communicate-better/"
      },
      {
        "type": "Organization offer",
        "saving": "$20 gift card when you join by referral",
        "terms": "You must sign up with a customer's referral link and keep a paid subscription for 3 months. The person who referred you receives $50.",
        "sourceUrl": "https://support.quo.com/community/referral-program"
      }
    ],
    "options": [
      [
        "Starter",
        "One person or a small team that needs calls and texts",
        "$19 a month, or $180 a year, per user"
      ],
      [
        "Business",
        "Teams that need phone menus, transfers and recording",
        "$33 a month, or $276 a year, per user"
      ],
      [
        "Scale",
        "Teams that want AI call tags and phone support",
        "$47 a month, or $420 a year, per user"
      ],
      [
        "Extra number",
        "A second line for a city or a department",
        "$5 a month"
      ]
    ],
    "sections": [
      [
        "OpenPhone pricing is now Quo pricing",
        "The company changed its name, so old OpenPhone plan names in articles may be out of date. Quo sells Starter, Business and Scale. Monthly prices are $19, $33 and $47 for each user. Every user gets one local or toll-free number. Calls and texts to US and Canadian numbers are part of the plan. International use is charged by the minute or message."
      ],
      [
        "Yearly against monthly for a team",
        "One Starter user pays $228 over twelve monthly bills, or $180 for the year. The gap grows on Business. Five users would pay $1,980 in monthly bills and $1,380 with yearly billing, a difference of $600. Yearly billing makes sense when your team size is stable. If you hire only for a season, a monthly seat may waste less money."
      ],
      [
        "Carrier fees that raise the first bill",
        "To text US numbers from a local number, a business must register with the carriers. Quo lists a one-time fee of $19.50 and then $1.50 a month for most companies. Nonprofits pay $3 a month and sole owners without an EIN pay $2. A rejected form costs $15 to send again, so check your legal name and address. Toll-free registration has no extra charge."
      ],
      [
        "Startup, nonprofit and school discounts",
        "Stripe Atlas founders can look for three free months in their Atlas dashboard. Quo also lets investors and partner programs give their companies a private discount, so ask yours. We found no nonprofit or student price, although Quo has a page for schools. A referral link brings a $20 gift card, but only after 3 months as a paying customer."
      ],
      [
        "Cancel, renew and keep your number",
        "You can cancel on the Plan and billing page. The account works until the paid period ends, and money already paid is not returned. A move to a lower plan starts at the next renewal. Quo's pages differ on how long it holds numbers after you leave: one says 30 days and another says 60. Move your number to a new provider before you cancel."
      ],
      [
        "OpenPhone vs RingCentral and other systems",
        "Quo fits small teams that share one number and answer texts together. A larger company with desk phones or many offices should compare a traditional system such as RingCentral. Look at Quo's AI use as well. Each plan includes 1,000 Sona credits, enough for about 10 calls. More credits start at $25 a month, so do not add them before you see your real call volume."
      ]
    ],
    "redeem": [
      "Start the 7-day trial and test calls, texts and the phone menu with your team.",
      "Startups should check the Stripe Atlas dashboard or ask their investor for an offer.",
      "Pick the lowest plan that works, switch to yearly, and read the total with taxes.",
      "Add the carrier fees, then save the renewal date so you can cancel or change seats in time."
    ],
    "eligibility": [
      [
        "Free trial",
        "7 days, on any of the three plans."
      ],
      [
        "Stripe Atlas offer",
        "Startups that form their company with Stripe Atlas."
      ],
      [
        "Referral gift card",
        "New customers who join by link and stay on a paid plan for 3 months."
      ]
    ],
    "troubleshooting": [
      [
        "Your texts are not being delivered",
        "Check that carrier registration is approved. Correct any mismatch before you send the form again, because a new review costs $15."
      ],
      [
        "The bill is higher than the plan price",
        "Look for extra numbers at $5 a month, carrier fees, taxes, international use and added Sona credits."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $180, Business at $276 and Scale at $420 per user a year.",
      "On 2026-12-28, Quo listed extra phone numbers at $5 a month and a 7-day free trial."
    ],
    "faqs": [
      [
        "Is there an OpenPhone promo code?",
        "We found no working public code for Quo plans to list on 28 December 2026. The saving to use is yearly billing, which takes $48 to $144 off each user a year. Older OpenPhone codes may no longer apply."
      ],
      [
        "Is OpenPhone now Quo?",
        "Yes. OpenPhone changed its name to Quo, and quo.com describes the product as formerly OpenPhone. It is the same shared phone system, now sold as Starter, Business and Scale plans."
      ],
      [
        "Is OpenPhone free?",
        "No. Quo, formerly OpenPhone, has a 7-day free trial but no permanent free plan on its pricing page. The lowest cost is Starter at $180 per user a year, or $19 a month if you prefer monthly bills."
      ],
      [
        "How much does OpenPhone SMS cost?",
        "Texts to US and Canadian numbers are included in Quo plans. US carrier registration is extra: $19.50 once and $1.50 a month for most businesses. International messages are charged by destination."
      ]
    ],
    "sources": [
      {
        "label": "Quo pricing",
        "url": "https://www.quo.com/pricing"
      },
      {
        "label": "Quo carrier registration",
        "url": "https://support.quo.com/getting-started/carrier-registration/carrier-registration"
      },
      {
        "label": "Quo subscription help",
        "url": "https://support.quo.com/core-concepts/administration/billing/managing-your-subscription"
      },
      {
        "label": "Quo referral program",
        "url": "https://support.quo.com/community/referral-program"
      }
    ]
  },
  {
    "slug": "prowritingaid",
    "name": "ProWritingAid",
    "url": "https://prowritingaid.com/pricing",
    "searchTitle": "ProWritingAid Discount: Student, Yearly and Lifetime",
    "meta": "ProWritingAid discount guide: 67% less with yearly billing, 20% off for students, teachers and veterans, and when a lifetime licence pays back.",
    "intro": "ProWritingAid checks grammar and style and gives feedback on stories. Its price changes a lot with the billing period, so that choice matters more than any code.",
    "summary": "Try the free version, then compare the yearly plan with a lifetime licence. Students, teachers, veterans and nonprofits can ask for a lower price.",
    "best": "The best ProWritingAid discount for most writers is annual billing: Premium costs $120 a year, against $30 a month, a saving the vendor gives as 67%. Students can get 20% off annual subscriptions, and educators, veterans and nonprofits can ask for the same rate. A special price applies to the first year only, then the standard renewal price returns.",
    "related": ["grammarly", "quillbot-premium", "linguix", "paperpal"],
    "profile": {
      "isNew": false,
      "categorySlug": "productivity",
      "pricingModel": "Freemium",
      "description": "ProWritingAid is a writing editor with grammar checks, style reports and story feedback for authors.",
      "features": [
        "Grammar and spelling checks",
        "Writing analysis reports",
        "Rephrase suggestions",
        "Chapter critiques",
        "Custom style guide"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 67% compared to monthly",
        "terms": "Premium is $120 a year or $30 a month. Premium Pro is $144 a year or $36 a month. The page may show your local currency instead.",
        "sourceUrl": "https://prowritingaid.com/pricing"
      },
      {
        "type": "Education offer",
        "saving": "20% off annual subscriptions for students",
        "terms": "The help centre asks for an academic email address through the Student App Centre. Another page mentions a different rate, so check the final price.",
        "sourceUrl": "https://help.prowritingaid.com/article/84-can-i-get-a-student-discount"
      },
      {
        "type": "Nonprofit discount",
        "saving": "20% off for nonprofits, educators and veterans",
        "terms": "Contact the ProWritingAid support team before you buy and ask what proof is needed. Discounts cannot be added after payment.",
        "sourceUrl": "https://prowritingaid.com/en/Appclick/Desktop/App/Purchase"
      }
    ],
    "options": [
      [
        "Free",
        "Short texts and a first look",
        "$0, with reports limited to 500 words"
      ],
      [
        "Premium",
        "Writers who edit long documents",
        "$30 a month, or $120 a year"
      ],
      [
        "Premium Pro",
        "Novelists who want many chapter critiques",
        "$36 a month, or $144 a year"
      ],
      [
        "Lifetime licence",
        "Writers who will use it for years",
        "$399 for Premium, $699 for Premium Pro"
      ]
    ],
    "sections": [
      [
        "ProWritingAid cost by plan",
        "In US dollars, Premium is $30 a month or $120 a year. Premium Pro is $36 a month or $144 a year. Visitors in other countries can see local prices, for example in rupees. The main difference is story feedback. Premium allows 1 Chapter Critique a day and Premium Pro allows 30. If you write essays or articles, Premium is probably enough."
      ],
      [
        "Monthly, yearly or lifetime",
        "Twelve monthly payments for Premium add up to $360, so the $120 yearly plan costs less from the fifth month. The lifetime licence is $399. That equals a little more than three years of yearly billing. Premium Pro for life is $699, or almost five years at $144. Choose lifetime only if you already use the tool every week."
      ],
      [
        "ProWritingAid student discount and other groups",
        "The help centre says students get 20% off annual subscriptions with an academic email address. The company also offers 20% to educators, veterans and nonprofits who write to support. Verified teachers in primary and secondary schools have a separate free program that they can extend to their pupils. Publishers and editing agencies can look at ProWritingAid Teams, made for 2 to 100 people."
      ],
      [
        "Renewal, cancelling and the 3-day refund",
        "Yearly and monthly plans renew automatically. A discount covers the first year only, and the renewal is at the standard price. The pricing page gives a 3-day money back guarantee on yearly and lifetime plans. Monthly payments are not refunded. Another page mentions a longer period, so do your checks in the first 3 days. Cancel under My Account, in the Plans section."
      ],
      [
        "Is ProWritingAid better than Grammarly?",
        "It depends on what you write. ProWritingAid has more than 25 writing reports and tools for plot, characters and chapters, so it suits fiction. Grammarly may suit someone who mainly sends emails and short business texts. Paste the same page into the free version of each. Then count how many suggestions you would really accept."
      ],
      [
        "Story Credits: the extra cost for novelists",
        "Analysis of a whole manuscript uses Story Credits, which are bought separately. Premium members get up to 40% off credits and Premium Pro members up to 65% off. So Premium Pro can be worth the extra $24 a year if you plan several full reports. Finish your own revision first, because credits spent on an early draft are gone."
      ]
    ],
    "redeem": [
      "Run a sample of your writing through the free version.",
      "Students should start at the Student App Centre, and other groups should email support first.",
      "Choose yearly or lifetime on the pricing page and check the currency and total.",
      "Test it in the first 3 days, then turn off renewal or cancel if it does not help you."
    ],
    "eligibility": [
      [
        "Student rate",
        "Students with an academic email address, on annual subscriptions."
      ],
      [
        "Educator, veteran and nonprofit rate",
        "By contact with support. Ask which documents are needed."
      ],
      [
        "Free school program",
        "Verified primary and secondary school educators, who can then add students."
      ]
    ],
    "troubleshooting": [
      [
        "Your code gives an error",
        "Enter it under Have a promo code on the pricing page. If it fails, email support a screenshot of the offer."
      ],
      [
        "You forgot to use a discount",
        "Discounts are for first-time buyers and cannot be added after payment. Ask support quickly if you are still inside the 3-day refund period."
      ]
    ],
    "notes": [
      "The vendor's pages (reviewed 2026-12-28) say Premium is $120 and Premium Pro $144 a year in US dollars. Prices depend on your country, and our own view of the pricing page was in Indian rupees.",
      "On 2026-12-28, the pricing page showed a 3-day money back guarantee on yearly and lifetime plans."
    ],
    "faqs": [
      [
        "Is there a ProWritingAid coupon code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing at $120 for Premium. Students can get 20% off annual plans through the Student App Centre."
      ],
      [
        "Is there a ProWritingAid lifetime discount?",
        "The lifetime licence is listed at $399 for Premium and $699 for Premium Pro. If you already pay yearly, your account page shows a reduced upgrade price based on the time left before renewal."
      ],
      [
        "Is ProWritingAid free?",
        "Yes, there is a free version. It includes grammar and spelling checks, 10 rephrases a day and 2 runs a day of each line editing report. Each run covers 500 words, so it suits short texts."
      ],
      [
        "Does ProWritingAid have a military discount?",
        "ProWritingAid offers 20% off to veterans, educators and nonprofits. Write to the support team before you buy. The pages we read do not list the documents needed or mention active duty members."
      ]
    ],
    "sources": [
      {
        "label": "ProWritingAid pricing",
        "url": "https://prowritingaid.com/pricing"
      },
      {
        "label": "ProWritingAid student discount",
        "url": "https://help.prowritingaid.com/article/84-can-i-get-a-student-discount"
      },
      {
        "label": "ProWritingAid cancellation help",
        "url": "https://help.prowritingaid.com/article/401-what-happens-after-i-cancel-my-subscription"
      },
      {
        "label": "ProWritingAid discount rules",
        "url": "https://help.prowritingaid.com/article/410-are-promo-codes-or-discounts-applied-automatically"
      }
    ]
  },
  {
    "slug": "samcart",
    "name": "SamCart",
    "url": "https://www.samcart.com/pricing",
    "searchTitle": "SamCart Discount: 25% Off Yearly and Real Plan Costs",
    "meta": "SamCart discount guide: yearly billing saves 25%, so Core costs $710 and Pro $1,790 a year. Check the short trial and what Core leaves out.",
    "intro": "SamCart builds checkout pages for courses, digital products and physical goods. The main money question is simple: do you need the upsell tools in Pro, or is Core enough?",
    "summary": "Test one real product in the trial. Start with Core unless order bumps or upsells will earn more than the higher Pro fee.",
    "best": "The best SamCart discount is yearly billing, which saves 25% and brings Core to $710 and Pro to $1,790 a year. It suits sellers who already have steady orders. New sellers can pay $79 a month for Core first and change to annual billing later in the account settings. Ask about the renewal price and the refund rule before you pay for a full year.",
    "related": ["thrivecart", "payhip", "shopify", "kajabi"],
    "profile": {
      "isNew": true,
      "categorySlug": "ecommerce",
      "pricingModel": "Free Trial",
      "description": "SamCart is a checkout platform for selling courses, digital products, services and physical goods.",
      "features": [
        "Checkout pages",
        "Order bumps and upsells",
        "Cart abandonment recovery",
        "Affiliate Center",
        "Subscription recovery"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 25% with yearly billing",
        "terms": "SamCart's help centre lists Core at $710 and Pro at $1,790 a year. You can change between monthly and annual billing in the account settings.",
        "sourceUrl": "https://help.samcart.com/support/solutions/articles/60001525818-a-guide-to-samcart-s-updated-plans"
      }
    ],
    "options": [
      [
        "Core",
        "One seller with simple checkout pages",
        "$79 a month, or $710 a year"
      ],
      [
        "Pro",
        "Sellers who need upsells, affiliates and testing",
        "$199 a month, or $1,790 a year"
      ],
      [
        "Done For You",
        "Large businesses that want migration and setup",
        "Custom price after a demo"
      ],
      [
        "Free trial",
        "Testing Core or Pro with one product",
        "3 days on the pricing page"
      ]
    ],
    "sections": [
      [
        "How much does SamCart cost per month?",
        "Core costs $79 a month and Pro costs $199. Both allow unlimited products, pages and checkouts. SamCart says the price stays flat as your sales grow. Payment processing is separate. With SamPay, SamCart lists 2.9% plus 30 cents for each sale and adds no fee of its own. Tax collection also has a charge: 0.50% on Core and 0.35% on Pro."
      ],
      [
        "SamCart yearly plan against monthly",
        "Core paid monthly comes to $948 over a year. The yearly price is $710, so you keep $238. Pro comes to $2,388 against $1,790, a difference of $598. The yearly Core plan costs the same as about nine monthly payments. If you sell only during one short launch, a few months of Core could cost less than a full year."
      ],
      [
        "Core or Pro: check the missing features",
        "Core has one team seat, abandoned cart recovery and buy now, pay later options. It does not include order bumps, one-click upsells, A/B testing, the Affiliate Center or other payment processors. Pro has them, with 10 seats. On yearly billing, Pro costs $1,080 more. Ask if your upsells would bring in more profit than that, not only more revenue."
      ],
      [
        "Trial, cancellation and refund rules",
        "The pricing page says Core and Pro start with a 3-day free trial, while other SamCart pages say 7 days. Trust the date shown at signup. Prepare your product, images and payment details before you start. You can ask to cancel from the Billing page. Do it well before the next bill, and check the current refund rule, because the terms page we found may be old."
      ],
      [
        "Startup, student and switching offers",
        "We found no student, nonprofit or startup price on SamCart's pages. There is also no public cash offer for switching. Migration help is part of the Done For You plan, which has a custom price. A seller with high yearly sales can book a demo and ask for processing rates and migration costs in one quote."
      ],
      [
        "SamCart vs Shopify, Gumroad and ThriveCart",
        "SamCart is strongest when you sell a few products through focused checkout pages. Shopify is a better match for a full store with a large catalogue. Gumroad can suit a beginner with no regular sales, because a fixed $79 bill is hard to cover from a few orders. For ThriveCart, compare upsells and affiliate tools on the plans you would actually buy."
      ]
    ],
    "redeem": [
      "Write down your average monthly orders and the features you cannot work without.",
      "Prepare one product, then start the trial and note the end date shown.",
      "Use Core first unless you need upsells, affiliates or another payment processor.",
      "Change to yearly billing for the 25% saving, or cancel from the Billing page before the next charge."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "Core and Pro customers who choose annual billing."
      ],
      [
        "Free trial",
        "Core and Pro. The pricing page says 3 days."
      ],
      [
        "Migration and setup",
        "Included with Done For You after a demo."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot add an order bump",
        "Order bumps and one-click upsells are in Pro, not Core. Compare the extra yearly cost before you upgrade."
      ],
      [
        "The trial ended earlier than expected",
        "SamCart pages show different trial lengths. Contact billing support at once with your signup date."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Core at $79 and Pro at $199 a month, with a 25% saving on yearly billing.",
      "On 2026-12-28, SamCart's help centre gave yearly prices of $710 for Core and $1,790 for Pro."
    ],
    "faqs": [
      [
        "Is there a SamCart coupon code?",
        "We found no working public code for a SamCart plan to list on 28 December 2026. The saving to use is 25% off with yearly billing. SamCart also has a coupon feature, but that is for discounts you give to your own buyers."
      ],
      [
        "Is SamCart free?",
        "No. SamCart has a short free trial for Core and Pro, but no free plan on its pricing page. After the trial, the lowest price is $79 a month, or $710 for a year of Core."
      ],
      [
        "Is there a SamCart 30 day free trial?",
        "We did not find a 30-day trial on SamCart's pages. The pricing page says 3 days and other official pages say 7. Read the end date at signup and set a reminder before it."
      ],
      [
        "Is SamCart worth it?",
        "SamCart can be worth it if you have regular sales and will use its checkout tools. Core costs $710 a year. Divide that by your profit on each order to see how many sales are needed to cover it."
      ]
    ],
    "sources": [
      {
        "label": "SamCart pricing",
        "url": "https://www.samcart.com/pricing"
      },
      {
        "label": "SamCart plan guide",
        "url": "https://help.samcart.com/support/solutions/articles/60001525818-a-guide-to-samcart-s-updated-plans"
      },
      {
        "label": "SamCart pricing article",
        "url": "https://www.samcart.com/blog/samcart-pricing"
      },
      {
        "label": "SamCart terms",
        "url": "https://www.samcart.com/terms-and-conditions"
      }
    ]
  },
  {
    "slug": "xmind",
    "name": "Xmind",
    "url": "https://xmind.com/pricing",
    "searchTitle": "Xmind Discount: Student Price, Yearly Plans and Free Use",
    "meta": "Xmind discount guide: 30% off for verified students and teachers, lower yearly prices, and what the free mind map plan includes before you pay.",
    "intro": "Xmind makes mind maps on the web, desktop and mobile. The right price depends on two things: do you need its AI tools, and can you prove that you study or teach?",
    "summary": "Use the free plan for simple maps. Choose Pro for clean exports and Premium for AI and teamwork, with yearly billing.",
    "best": "The best Xmind discount is the education offer, which gives verified students and teachers 30% off any plan. Everyone else should compare yearly billing, where Pro is $4.92 a month and Premium is $8.25 a month. The education price lasts one year and you must prove your status again. Yearly plans have a 7-day refund period, but monthly plans do not.",
    "related": ["miro", "edrawmind", "milanote", "lucidchart"],
    "profile": {
      "isNew": true,
      "categorySlug": "productivity",
      "pricingModel": "Freemium",
      "description": "Xmind is a mind mapping tool with AI help, presentations, export options and real-time collaboration.",
      "features": [
        "Mind maps",
        "AI map creation",
        "Pitch presentations",
        "Export to PDF and Office",
        "Real-time collaboration"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Up to 50% off with yearly billing",
        "terms": "On the yearly view, Pro is $4.92 a month and Premium is $8.25 a month. The full year is paid at once, so check the total in the cart.",
        "sourceUrl": "https://xmind.com/pricing"
      },
      {
        "type": "Education offer",
        "saving": "30% off any plan for verified education users",
        "terms": "For students, educators and academic staff at accredited institutions. It is valid for one year, then you apply again with new proof.",
        "sourceUrl": "https://xmind.com/pricing/education"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Special prices for nonprofits, NGOs and government",
        "terms": "Xmind gives no single percentage on the pages we read. Contact sales with proof such as an official registration certificate.",
        "sourceUrl": "https://xmind.com/help/education-npo-gov-discounts"
      }
    ],
    "options": [
      [
        "Free",
        "Simple personal maps",
        "$0, with up to 10 online maps"
      ],
      [
        "Pro",
        "Clean exports, custom themes and longer presentations",
        "$4.92 a month, billed yearly"
      ],
      [
        "Premium",
        "AI tools, Gantt charts and teamwork",
        "$8.25 a month, billed yearly"
      ],
      [
        "Business lifetime licence",
        "Companies that prefer one payment",
        "Ask Xmind sales for the price"
      ]
    ],
    "sections": [
      [
        "Xmind pricing: Pro or Premium?",
        "On yearly billing, Pro is $4.92 a month and Premium is $8.25. Pro is for people who draw maps by hand. It gives 50 online maps, custom themes and exports without a watermark. Premium adds unlimited maps, live teamwork, Gantt charts and 500 AI credits a month. Pro has only the 50 AI credits given at signup, so heavy AI users need Premium."
      ],
      [
        "What you pay for a full year",
        "Twelve months of Pro at $4.92 make $59.04. Premium makes $99. The step up costs $39.96 a year, which is the real price of AI and collaboration. The pricing page says yearly billing is up to 50% off. Open the Monthly tab as well and multiply that price by 12. If you need Xmind for one project only, a single month may cost less."
      ],
      [
        "Xmind student discount and proof",
        "Verified students and teachers get 30% off any plan. The education page lists Pro at $3.42 and Premium at $5.75 a month, so a year of Premium is $69 instead of $99. Another label on the site shows a higher percentage, so let the cart total decide. Proof can be a dated student card, a class schedule or an employment letter."
      ],
      [
        "Nonprofit, government and business licences",
        "Xmind has special prices for nonprofits, NGOs and government bodies. You need to show who you are, for example with a registration certificate. Companies can ask about plans for many users and a lifetime licence, which is one payment for a lasting right to use the software. Ask if future versions and AI features are included, because those details change its value."
      ],
      [
        "Free trial, refund and auto-renewal",
        "The 7-day free trial is only for yearly plans. Website purchases of Pro or Premium Yearly can be refunded within 7 days. Monthly plans and AI credit packs cannot. The terms ask you to cancel at least 48 hours before the end date. If you paid through Apple or Google Play, cancel in that store. A refund from Apple must also be requested there."
      ],
      [
        "Xmind vs Miro, and when free is enough",
        "Xmind is made for structured maps, outlines and study notes. Miro is a wide whiteboard, better for workshops with many people and loose ideas. Before you pay for either, use Xmind's free plan. It has 10 online maps, basic themes and 3 days of version history. Delete finished maps to stay under the limit, and upgrade only when exports or history become a problem."
      ]
    ],
    "redeem": [
      "Create a real map on the free plan and note which limit you reach first.",
      "Students and teachers should verify their status on the education page before they buy.",
      "Compare Pro and Premium on the yearly view and check the full amount in the cart.",
      "Test it within 7 days, and turn off auto-renewal early if you plan to cancel."
    ],
    "eligibility": [
      [
        "Education price",
        "Students, educators and staff at accredited universities, colleges and schools."
      ],
      [
        "Nonprofit and government price",
        "Eligible organizations with proof of registration or employment."
      ],
      [
        "Refund",
        "Yearly Pro or Premium bought on the website, within 7 days."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot find the free trial",
        "Switch the pricing page to yearly. Xmind does not offer a trial with monthly billing."
      ],
      [
        "Auto-renewal does not appear in your account",
        "You may have paid through Apple or Google Play. Open the subscription settings in that store."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Pro at $4.92 and Premium at $8.25 a month on the yearly view.",
      "On 2026-12-28, Xmind's education page listed Premium at $5.75 a month for verified users."
    ],
    "faqs": [
      [
        "Is there an Xmind coupon code?",
        "We found no working public code to list on 28 December 2026. The savings to use are yearly billing and the 30% education offer. The education price depends on proof of your status, not on a code you type."
      ],
      [
        "Is Xmind free for students?",
        "Xmind has a free plan that anyone can use, including students, with up to 10 online maps. Paid plans are not free for students, but verified users get 30% off. Premium is listed at $5.75 a month for them."
      ],
      [
        "What do you get with Xmind free vs paid?",
        "The free plan has 10 online maps, basic themes and 50 AI credits at signup. Pro adds more maps and exports without a watermark. Premium adds unlimited maps, teamwork and 500 AI credits each month."
      ],
      [
        "Can I get a refund from Xmind?",
        "Yes, if you bought Pro or Premium Yearly on the Xmind website and ask within 7 days. Monthly plans and AI credit packs are not refunded. For App Store purchases, you must ask Apple."
      ]
    ],
    "sources": [
      {
        "label": "Xmind pricing",
        "url": "https://xmind.com/pricing"
      },
      {
        "label": "Xmind education pricing",
        "url": "https://xmind.com/pricing/education"
      },
      {
        "label": "Xmind education and nonprofit help",
        "url": "https://xmind.com/help/education-npo-gov-discounts"
      },
      {
        "label": "Xmind renewal help",
        "url": "https://xmind.com/help/cancel-auto-renewal-subscription"
      }
    ]
  },
  {
    "slug": "idrive",
    "name": "IDrive",
    "url": "https://www.idrive.com/pricing",
    "searchTitle": "IDrive Discount: First-Year Price, Student Offer, Renewal",
    "meta": "IDrive discount guide: save 30% in the first year, get 50% off as a student, or switch from a paid rival for $4.98. See the renewal price first.",
    "intro": "IDrive backs up several computers and phones to one account. Its low prices are mostly for the first term, so this guide puts the renewal price next to the offer.",
    "summary": "Pick the switch offer if you already pay for another backup service. Otherwise compare the yearly and two-year totals before you choose.",
    "best": "The best IDrive discount for people who already pay for a rival backup service is the switch offer: $4.98 for the first year of 5 TB, with proof of the old account. Other buyers can take 30% off the first year, or pay $179.82 for two years of 5 TB Personal. Students can get a flat 50% discount. The lower price ends after the first term, so plan for the standard renewal rate.",
    "related": ["dropbox", "box", "google-workspace", "microsoft-365"],
    "profile": {
      "isNew": true,
      "categorySlug": "security",
      "pricingModel": "Freemium",
      "description": "IDrive is an online backup service that protects computers, phones and servers in one account.",
      "features": [
        "Multiple device backup",
        "Snapshots",
        "Server and NAS backup",
        "Mobile backup",
        "Web access to files"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 30% in the first year with yearly billing",
        "terms": "The 30% applies to the first year only. A two-year option for 5 TB Personal is listed at $179.82 instead of $239.76.",
        "sourceUrl": "https://www.idrive.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "Switch offer: $4.98 for the first year of 5 TB",
        "terms": "Only for people who use a paid competing backup service and can prove it. The page shows $99.50 a year as the normal price.",
        "sourceUrl": "https://www.idrive.com/idrive/signup/el/get95"
      },
      {
        "type": "Education offer",
        "saving": "Flat 50% discount for students and schools",
        "terms": "Needs a valid education email address. The page does not state a renewal price, so ask support before you pay.",
        "sourceUrl": "https://www.idrive.com/online-backup-education"
      },
      {
        "type": "Nonprofit discount",
        "saving": "50% off for nonprofits with documents",
        "terms": "An IRS determination letter or similar proof is needed. IDrive's pages differ on whether it continues after the first year.",
        "sourceUrl": "https://www.idrive.com/non-profit"
      }
    ],
    "options": [
      [
        "Basic",
        "A small set of files or a first test",
        "Free for 10 GB, no credit card"
      ],
      [
        "Mini",
        "One person with documents and a few photos",
        "$0.25 a month for 100 GB on the yearly tab"
      ],
      [
        "Personal 5 TB",
        "One person with several computers",
        "$11.99 monthly, or $6.99 a month in the first year of yearly billing"
      ],
      [
        "Team 5 TB",
        "Five people with five computers",
        "$11.99 monthly, or $6.99 a month in the first year of yearly billing"
      ]
    ],
    "sections": [
      [
        "IDrive pricing after the first year",
        "The number to remember for 5 TB Personal is $9.99 a month on yearly billing, not $6.99. The lower rate is for the first year. That makes about $83.88 in year one and $119.88 in later years. IDrive's homepage shows $99.50 a year as the normal price in its switch offer. The vendor's pages differ, so the total in your cart decides."
      ],
      [
        "Monthly, yearly or two years?",
        "Paying $11.99 each month costs $143.88 over a year. One year in advance costs about $83.88 at first, so you keep $60. Now look at two years. Two yearly payments come to about $203.76, against $179.82 for the two-year plan. The longer plan costs $23.94 less, but you pay it all at the start. Choose it only after a test restore."
      ],
      [
        "IDrive student, school and nonprofit discounts",
        "IDrive offers a flat 50% discount to students, schools and people with a valid education email. If your school domain is not on its list, you can send a request. Nonprofits can ask for 50% off with an IRS letter or similar document. One IDrive page calls this ongoing, while its signup page limits it to the first year. Get the renewal price in writing."
      ],
      [
        "Stop the renewal and keep your files",
        "Auto-renewal is turned off on the website, under Profile Details. An email to support does not count as a cancellation. Restore your files to a local drive first, because IDrive deletes stored data when the account ends. The terms do not promise money back for unused months of a yearly plan. Check the current refund rule on the day you buy."
      ],
      [
        "IDrive vs Dropbox",
        "These products solve different problems. Dropbox is built around sharing and syncing files that people edit together. IDrive is built to copy whole computers, phones and servers so that you can restore them. If you mainly share folders with clients, IDrive's 5 TB will not replace that habit. If you worry about a lost laptop, backup is the better purchase."
      ],
      [
        "Avoid the storage overuse charge",
        "IDrive can continue a backup after your quota is full. It then charges $0.25 per GB each month on Personal plans. Going 100 GB over would add $25 a month, which is more than the 5 TB plan itself. Turn on Storage Overage Protection so that backups stop at the limit. Remember that they really stop, so check the space left every month."
      ]
    ],
    "redeem": [
      "Add up the data on every computer and phone that you want to protect.",
      "Open the page for your offer: pricing, education, nonprofit or the switch page.",
      "Check the first payment, the plan length and the later price in the cart.",
      "Turn on overage protection, then set a reminder a month before renewal to restore or cancel."
    ],
    "eligibility": [
      [
        "Switch offer",
        "You must use a paid competing backup service and send proof."
      ],
      [
        "Education offer",
        "A valid education email address. Up to 2 accounts per email."
      ],
      [
        "Nonprofit offer",
        "An IRS determination letter or another supporting document."
      ]
    ],
    "troubleshooting": [
      [
        "Your school email is not accepted",
        "Look at the domain list on the education page, then send IDrive a request to add your school."
      ],
      [
        "The renewal is higher than your first bill",
        "The first-term discount has ended. Compare the current yearly and two-year totals before the next payment date."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Personal 5 TB at $11.99 monthly, and $6.99 a month in the first year instead of $9.99 on yearly billing.",
      "On 2026-12-28, IDrive's homepage showed a switch offer of $4.98 for the first year instead of $99.50."
    ],
    "faqs": [
      [
        "Is there an IDrive promo code for 2026?",
        "We found no working public code to list on 28 December 2026. The savings to use are 30% off the first year with yearly billing, the 50% education offer, or the switch page for people who leave a paid rival."
      ],
      [
        "Does IDrive have a student discount?",
        "Yes. IDrive lists a flat 50% discount for students, schools and anyone with a valid education email address. The page does not give a renewal price, so ask support what the second year costs."
      ],
      [
        "How much is IDrive after the first year?",
        "The yearly tab shows 5 TB Personal at $9.99 a month without the discount, or about $119.88 a year. Another IDrive page shows $99.50 a year. Check the renewal amount in your own cart."
      ],
      [
        "Does the IDrive discount cover IDrive e2?",
        "No. IDrive e2 is separate object storage for developers and has its own offer. The homepage shows 1 TB at $29.75 for the first year instead of $59.50. Do not buy it when you need simple computer backup."
      ]
    ],
    "sources": [
      {
        "label": "IDrive pricing",
        "url": "https://www.idrive.com/pricing"
      },
      {
        "label": "IDrive education offer",
        "url": "https://www.idrive.com/online-backup-education"
      },
      {
        "label": "IDrive switch offer",
        "url": "https://www.idrive.com/idrive/signup/el/get95"
      },
      {
        "label": "IDrive billing FAQ",
        "url": "https://www.idrive.com/online-backup-billing-faq"
      }
    ]
  },
  {
    "slug": "mailersend",
    "name": "MailerSend",
    "url": "https://www.mailersend.com/pricing",
    "searchTitle": "MailerSend Discount: 30% Nonprofit Offer and Yearly Price",
    "meta": "MailerSend discount guide: nonprofits get 30% off paid plans, yearly billing costs less, and the free plan covers 500 emails a month.",
    "intro": "MailerSend sends receipts, password resets and other app emails through an API or SMTP. Your cost depends on email volume, so the right plan size matters as much as a discount.",
    "summary": "Nonprofits should ask for 30% off. Everyone else should compare extra email charges with the next plan before paying for a year.",
    "best": "The best MailerSend discount is 30% off paid plans for approved nonprofits, which replaces the smaller yearly saving. Other customers can lower the bill with annual billing: the pricing page shows Hobby at $67.20 a year, against $7 a month. Small projects can stay on the free plan with 500 emails a month. Refunds are limited, so turn off a yearly plan before its renewal date.",
    "related": ["resend", "brevo", "wp-mail-smtp", "emailoctopus"],
    "profile": {
      "isNew": false,
      "categorySlug": "dev-tools",
      "pricingModel": "Freemium",
      "description": "MailerSend is a transactional email service with an API, SMTP relay, templates and delivery reports.",
      "features": [
        "Email API and SMTP relay",
        "Drag and drop email builder",
        "Inbound email routing",
        "SMS API",
        "Activity reports"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 10% with yearly billing",
        "terms": "This is the label on the pricing page. Hobby is shown at $67.20 billed yearly, so check the exact total for your own plan in the cart.",
        "sourceUrl": "https://www.mailersend.com/pricing"
      },
      {
        "type": "Nonprofit discount",
        "saving": "30% off paid plans for nonprofits",
        "terms": "Start the free trial, contact support and send proof of nonprofit status. It cannot be added to the yearly discount.",
        "sourceUrl": "https://www.mailersend.com/solutions/nonprofits"
      }
    ],
    "options": [
      [
        "Free",
        "Testing and very small apps",
        "$0 for 500 emails a month"
      ],
      [
        "Hobby",
        "Side projects with one domain",
        "$7 a month, or $67.20 billed yearly, for 5,000 emails"
      ],
      [
        "Starter",
        "Small products with several domains",
        "From $35 a month for 50,000 emails, as listed in the help centre"
      ],
      [
        "Professional",
        "Agencies and high-volume senders",
        "From $110 a month for 50,000 emails, as listed in the help centre"
      ]
    ],
    "sections": [
      [
        "MailerSend pricing by email volume",
        "Hobby includes 5,000 emails for $7 a month. MailerSend's help centre lists Starter from $35 and Professional from $110, and both begin at 50,000 emails. So Professional is not a volume upgrade at the first step. You pay the extra $75 for things like longer activity history, more domains and DMARC monitoring. Choose it because you need those, not because you send more."
      ],
      [
        "When extra emails cost more than Starter",
        "Hobby charges $1.50 for each extra 1,000 emails. If you send 23,000 emails, you pay $7 plus $27, which is $34. At 24,000 emails the total is $35.50, and Starter at $35 becomes cheaper. This is the point to watch. One busy month on Hobby is fine, but regular months above it are a reason to move up."
      ],
      [
        "Yearly or monthly billing?",
        "Twelve months of Hobby cost $84, and the pricing page shows $67.20 when billed yearly, so you keep $16.80. The help centre gives a different yearly rate for the same plan. For Starter it lists $31.50 a month with an annual plan, or $378 instead of $420. These pages do not fully agree. The cart total decides."
      ],
      [
        "Nonprofit, student and startup prices",
        "Registered nonprofits can get 30% off. You start a trial, write to support and send a document, such as an IRS certificate. The yearly discount does not stack, but a nonprofit can still pay once a year at the 30% rate. MailerSend has a page for startups, but we found no startup or student discount on its pages. Those users can begin on Free."
      ],
      [
        "Cancel, downgrade and refund rules",
        "You cancel in Plan and billing, under the Your plan tab. A yearly plan stays active until the paid period ends. Downgrades also wait for the end of the cycle, while upgrades start at once. MailerSend generally gives no refund for unused time, even if you forgot to cancel. Exceptions need a request within 30 days of the last payment and are its own decision."
      ],
      [
        "MailerSend vs Resend",
        "Resend is popular with developers who write emails in React code. MailerSend also has a visual builder, so a colleague who does not code can change a template. That matters if marketing or support staff own the text. If only engineers touch the emails, compare the API documents and daily limits first. Hobby allows 1,000 API requests a day, and Free allows 100."
      ]
    ],
    "redeem": [
      "Count the emails your app sent in each of the last three months.",
      "Start the 14-day trial and test your own domain and templates.",
      "If you are a nonprofit, send support your document before you pay for a plan.",
      "Compare monthly and yearly totals in the cart, and note the renewal date."
    ],
    "eligibility": [
      [
        "Nonprofit discount",
        "Proof of status is needed, such as an IRS tax exemption certificate."
      ],
      [
        "Free plan",
        "500 emails a month and 1 domain. MailerSend asks for card details to prevent abuse."
      ],
      [
        "Free trial",
        "14 days of Professional features, with a limit of 500 emails."
      ]
    ],
    "troubleshooting": [
      [
        "The pricing page shows an empty coupon banner",
        "Its country offer had terms that ended on March 26, 2026. If your account shows no code, use yearly billing instead."
      ],
      [
        "Your bill is higher than the plan price",
        "Check extra emails first. Hobby adds $1.50 and Starter from $1.30 for each 1,000 emails over the limit."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Hobby at $7 a month or $67.20 billed yearly for 5,000 emails.",
      "On 2026-12-28, MailerSend listed a 30% discount on paid plans for nonprofits and a free plan with 500 emails a month."
    ],
    "faqs": [
      [
        "Is there a MailerSend coupon code?",
        "We found no working public code to list on 28 December 2026. MailerSend had a country-based coupon, but its terms ended on March 26, 2026. The savings to use are yearly billing or the 30% nonprofit discount."
      ],
      [
        "Is MailerSend free?",
        "Yes, for small use. The free plan covers 500 emails a month, one domain and 100 API requests a day. MailerSend asks for card details to prevent abuse, but says you are not charged on this plan."
      ],
      [
        "How much does MailerSend cost for 50,000 emails?",
        "The help centre lists Starter from $35 a month, or $31.50 a month with an annual plan. Professional starts at $110 for the same volume, so compare the features before you choose it."
      ],
      [
        "Is MailerSend the same as MailerLite?",
        "No. They are related products with different jobs. MailerSend is for emails that an app sends, such as receipts and password resets. MailerLite is for newsletters. We found no bundle discount for using both."
      ]
    ],
    "sources": [
      {
        "label": "MailerSend pricing",
        "url": "https://www.mailersend.com/pricing"
      },
      {
        "label": "MailerSend plans and limits",
        "url": "https://www.mailersend.com/help/plans-features-and-limits"
      },
      {
        "label": "MailerSend for nonprofits",
        "url": "https://www.mailersend.com/solutions/nonprofits"
      },
      {
        "label": "MailerSend refund policy",
        "url": "https://www.mailersend.com/help/about-mailersends-refund-and-account-policies"
      }
    ]
  },
  {
    "slug": "animaker",
    "name": "Animaker",
    "url": "https://app.animaker.com/pricing",
    "searchTitle": "Animaker Discount: Yearly Prices, Student Help, Free Plan",
    "meta": "Animaker discount guide: save up to 45% with yearly billing, test the 7-day trial, and see which plan lists commercial rights before you pay.",
    "intro": "Animaker makes animated videos in the browser with characters, templates and AI tools. The gap between its monthly and yearly prices is large, so the billing choice is the main saving.",
    "summary": "Use the free plan or the trial for one real video. Pay for a year only if you will make videos in most months.",
    "best": "The best Animaker discount is annual billing, which the pricing page says saves up to 45%. Starter costs $300 a year instead of $45 a month, and Pro costs $516 a year instead of $79 a month. It suits people who make videos all year. Animaker says it does not give refunds and yearly plans renew automatically, so finish the 7-day trial before you pay.",
    "related": ["videoscribe", "invideo", "powtoon", "renderforest"],
    "profile": {
      "isNew": true,
      "categorySlug": "design",
      "pricingModel": "Freemium",
      "description": "Animaker is an online video maker for animated explainers, lessons and marketing clips.",
      "features": [
        "Animated characters",
        "AI text to video",
        "Automatic subtitles",
        "Whiteboard animation",
        "Premium music library"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save up to 45% with yearly billing",
        "terms": "Starter is $300 and Pro is $516 when billed yearly. The full year is paid at once and the plan renews every year.",
        "sourceUrl": "https://app.animaker.com/pricing"
      },
      {
        "type": "Education offer",
        "saving": "Special pricing on request for students and nonprofits",
        "terms": "An older help article asks students and nonprofits to email support. No rate is published, so confirm that the offer still exists.",
        "sourceUrl": "https://support.animaker.com/en/articles/3668411-how-do-i-subscribe-to-a-premium-version-of-animaker"
      }
    ],
    "options": [
      [
        "Free",
        "Learning the editor",
        "$0, with a watermark on videos"
      ],
      [
        "Starter",
        "Personal or internal videos up to 15 minutes",
        "$45 a month, or $300 a year"
      ],
      [
        "Pro",
        "Client and business videos up to 30 minutes",
        "$79 a month, or $516 a year"
      ],
      [
        "Max",
        "Studios that resell videos",
        "$139 a month, or $948 a year"
      ]
    ],
    "sections": [
      [
        "Animaker pricing per month and per year",
        "Starter is $45 when you pay monthly, or $25 a month on a yearly bill of $300. Pro is $79 monthly, or $43 a month on a bill of $516. Max is $139 monthly, or $948 for the year. A Basic plan at $15 a month on yearly billing appears in one part of the pricing page, but not in every version. Prices can also change by region."
      ],
      [
        "How many months make yearly worth it?",
        "Divide the yearly bill by the monthly price. Starter's $300 equals less than seven months at $45. Pro's $516 also equals less than seven months at $79. So a project of six months or shorter is cheaper on monthly billing. There is another surprise: twelve monthly Pro payments total $948, the same as a full year of Max."
      ],
      [
        "Animaker student discount and classroom use",
        "A help article invites students and nonprofits to email help@animaker.com for special pricing. It is several years old and shows no rate, so treat it as a question to ask. Animaker's education page says students can use the free plan, with a watermark. Animaker Class is a separate product, and its FAQ describes a free plan for teachers and students."
      ],
      [
        "Can you use Animaker videos commercially?",
        "Read this line before you choose the cheaper plan. The comparison on the pricing page lists commercial rights under Pro. Starter does not show them in its own list. Max adds reselling rights. If a client pays you for the video, or it will run as an advertisement, ask support to confirm the rights for your plan in writing."
      ],
      [
        "Renewal, cancelling and refunds",
        "Yearly subscriptions renew every year. You can cancel at any time from My Plan in the account settings, and the plan stays active until the paid period ends. Animaker's help centre says it does not offer refunds. Cancelling early therefore stops the next bill but does not return the current one. Download finished videos before the plan moves to Free."
      ],
      [
        "Animaker vs VideoScribe, and saving downloads",
        "VideoScribe focuses on whiteboard drawing videos. Animaker covers that style too, and adds characters and AI clips. If you need only hand-drawn scenes, compare both on one short script. With Animaker, watch the premium downloads. Starter includes 10 a month and Pro includes 30. Check your video in the preview, and export only when the text and sound are final."
      ]
    ],
    "redeem": [
      "Make one short video on the free plan and check the style.",
      "Start the 7-day trial when your script is ready, so that no day is lost.",
      "Choose the plan by commercial rights, video length and monthly downloads.",
      "Compare the yearly total in the cart, then set a reminder to cancel before renewal."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "Open to every buyer who pays for the full year at once."
      ],
      [
        "Student or nonprofit request",
        "By email to Animaker support. No public rate is shown."
      ],
      [
        "Free trial",
        "7 days, with HD exports and premium assets."
      ]
    ],
    "troubleshooting": [
      [
        "Your video has a watermark",
        "You exported it on the free plan. Paid plans remove the mark, so upgrade first and then export again."
      ],
      [
        "You see prices in another currency",
        "The pricing page can change with your location. Use the total at checkout, not a converted figure."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists yearly rates of $25 a month for Starter and $43 a month for Pro.",
      "On 2026-12-28, Animaker showed 10 premium downloads a month on Starter, 30 on Pro and 50 on Max."
    ],
    "faqs": [
      [
        "Is there an Animaker coupon code?",
        "We found no working public code to list on 28 December 2026. The checkout has a box for a gift card or discount code, but the saving open to everyone is yearly billing, at up to 45% less."
      ],
      [
        "Is Animaker free or paid?",
        "It is both. The free plan lets you create and download videos with a watermark and limited premium assets. Paid plans remove the watermark. A 7-day free trial opens more features for a short test."
      ],
      [
        "Does Animaker have a student discount?",
        "There is no public student rate. An older help article tells students and nonprofits to email help@animaker.com for special pricing. Ask if this is still available, and include proof of your status."
      ],
      [
        "Is Animaker free for commercial use?",
        "Do not assume so. The pricing page lists commercial rights under Pro, and reselling rights under Max. Ask support about the free plan before you use a video in an advertisement or client project."
      ]
    ],
    "sources": [
      {
        "label": "Animaker pricing",
        "url": "https://app.animaker.com/pricing"
      },
      {
        "label": "Animaker subscription help",
        "url": "https://support.animaker.com/en/articles/3668411-how-do-i-subscribe-to-a-premium-version-of-animaker"
      },
      {
        "label": "Animaker refund help",
        "url": "https://support.animaker.com/en/articles/7882499-how-do-i-get-a-refund-of-my-subscription-fee"
      },
      {
        "label": "Animaker for education",
        "url": "https://www.animaker.com/educational-video-maker"
      }
    ]
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_40: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
