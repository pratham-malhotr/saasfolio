import type { DiscountGuideEntry } from "@/lib/data/discount-guide-builder";

// December batch 39: well-known brands that had no guide yet, researched on each vendor's
// own pages on 2026-12-28. A working code is named only after our guest cart accepted it.
const REVIEWED_AT = "2026-12-28";

const entries: Omit<DiscountGuideEntry, "reviewedAt">[] = [
  {
    "slug": "pictory",
    "name": "Pictory",
    "url": "https://pictory.ai/pricing/",
    "searchTitle": "Pictory Discount: Annual Prices, Trial and Nonprofit Help",
    "meta": "Pictory discount guide: Professional is $35 a month billed annually against $59 monthly. See the 14-day trial, nonprofit route and refund rule.",
    "intro": "Pictory turns scripts, web pages, slides and recordings into videos. The gap between monthly and annual prices is small on Starter and large on Professional.",
    "summary": "Test it for 14 days first, because paid plans are not refunded. Then compare Starter and Professional at the annual price, where they are close.",
    "best": "The best Pictory discount is annual billing on the Professional plan, shown at $35 a month against $59 when billed monthly. It suits people who make videos every month, since it includes up to 1,080 video minutes a year. A limited offer banner was showing, so confirm the cart total and ask what renewal will cost. Pictory does not offer refunds, so finish the free trial first.",
    "related": ["invideo", "synthesia", "descript", "opus-clip"],
    "profile": {
      "isNew": true,
      "categorySlug": "ai-tools",
      "pricingModel": "Free Trial",
      "description": "Pictory is an AI video tool that turns text, links, slides and recordings into videos with voiceovers and captions.",
      "features": [
        "Text to video",
        "AI voiceovers",
        "Automatic captions",
        "Edit video by text",
        "AI avatars"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Professional: $35 a month billed annually, against $59 monthly",
        "terms": "Starter is $25 against $29, and Teams is $119 against $199. You pay for the year at once, and all credits are added at the start.",
        "sourceUrl": "https://pictory.ai/pricing/"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Nonprofit discount on request",
        "terms": "Pictory asks nonprofits to log in and use the chat box to ask about it. No public percentage is given, so get the rate in writing.",
        "sourceUrl": "https://pictory.ai/blog/pictory-voucher-code"
      },
      {
        "type": "Education offer",
        "saving": "School and university plans by quote",
        "terms": "The education page invites schools to talk to the team about a plan. We found no fixed price for one student or one teacher.",
        "sourceUrl": "https://pictory.ai/education-professionals"
      }
    ],
    "options": [
      [
        "Free trial",
        "Testing one or two short videos",
        "$0 for 14 days, with a watermark on downloads"
      ],
      [
        "Starter",
        "One person with up to 30 video minutes a month",
        "$29 a month, or $25 billed annually"
      ],
      [
        "Professional",
        "Regular creators who need a brand voice",
        "$59 a month, or $35 billed annually"
      ],
      [
        "Teams",
        "Groups of 3 or more users",
        "$199 a month, or $119 billed annually"
      ],
      [
        "API Self-Serve",
        "Developers who automate video",
        "$99 a month, or $79 billed annually"
      ]
    ],
    "sections": [
      [
        "Pictory pricing plans and video minutes",
        "Starter allows up to 30 video minutes a month, Professional up to 90 and Teams up to 300. Credits are the second limit: 2,000 a month on Starter and 6,000 on Professional. So check both limits. During the trial, note how many credits one normal video takes, then multiply it by the videos you plan each month."
      ],
      [
        "Annual against monthly for each plan",
        "Starter at $29 comes to $348 over a year. At $25 billed annually it is $300, a saving of $48. Professional goes from $708 to $420, a saving of $288. At annual prices, Professional is only $10 a month more than Starter and has three times the minutes. On monthly billing, that gap is $30."
      ],
      [
        "Is Pictory free?",
        "There is a 14-day free trial, not a lasting free plan. Pictory describes it as 300 credits, or about 10 minutes of video, and says no credit card is needed. Trial downloads have a watermark. Prepare one real script before you start, so that the 10 minutes show you the voice, the footage and the captions you would publish."
      ],
      [
        "Student, teacher and nonprofit discounts",
        "Pictory has no published student price that we could find. Schools and universities can ask for a plan for their departments. Nonprofits are told to log in and ask in the chat box. Because no rate is public, do this during the trial. A refund is not available if you pay first and learn about a lower price later."
      ],
      [
        "Cancellation, pausing and refunds",
        "The pricing page says Pictory does not offer refunds on paid subscriptions. After you cancel, the plan runs to the end of the billing period. Download your videos before that, since projects are permanently deleted when the account is cancelled. The help centre also describes a pause option for $1 a month, which can suit a break between projects."
      ],
      [
        "Pictory vs Descript, and the API trap",
        "Descript fits people who edit their own recordings of speech. Pictory fits people who start with an article, a script or slides and have no footage. Do not buy the API plan by mistake. It is a separate product at $99 a month, or $79 billed annually, for software that creates videos without a person in the app."
      ]
    ],
    "redeem": [
      "Start the 14-day trial and make one video from your own script.",
      "Count the video minutes you need each month, then match them to Starter or Professional.",
      "Nonprofits and schools should ask for a rate in the chat before paying.",
      "Check the annual total and the renewal price, and note when to cancel."
    ],
    "eligibility": [
      [
        "Free trial",
        "New users, 14 days, no credit card."
      ],
      [
        "Annual price",
        "Starter, Professional and Teams, paid for the full year."
      ],
      [
        "Nonprofits and schools",
        "By request to the Pictory team, with no public rate."
      ]
    ],
    "troubleshooting": [
      [
        "Your discount code is not accepted",
        "Go to My Subscription, choose the plan, enter the code and select Apply. Then read the offer to see which plan and billing period it covers."
      ],
      [
        "Your video has a watermark",
        "Trial downloads are watermarked. Check the plan on your account before you export the final version."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists annual prices of $25, $35 and $119 a month, against $29, $59 and $199 with monthly billing.",
      "On 2026-12-28, Pictory listed up to 360 video minutes a year on Starter and up to 1,080 on Professional."
    ],
    "faqs": [
      [
        "Is there a Pictory coupon code for 2026?",
        "We found no working public code to list on 28 December 2026. Pictory's own blog says there is usually no public code outside sale periods. Annual billing is the saving to use, above all on Professional."
      ],
      [
        "Does Pictory have a student discount?",
        "We found no public student price. Schools and universities can ask the team for a plan. One student can use the 14-day trial for a class project, but trial downloads have a watermark."
      ],
      [
        "How much is Pictory AI per month?",
        "Starter is $29, Professional is $59 and Teams is $199 when billed monthly. With annual billing they are shown at $25, $35 and $119 a month, and you pay for the full year at once."
      ],
      [
        "Can I get a refund from Pictory?",
        "No, the pricing page says refunds on paid subscriptions are not offered at present. Cancelling stops the next renewal, and the plan stays active until the billing period ends. Use the free trial to decide."
      ]
    ],
    "sources": [
      {
        "label": "Pictory pricing",
        "url": "https://pictory.ai/pricing/"
      },
      {
        "label": "Pictory API pricing",
        "url": "https://pictory.ai/pictory-api-pricing"
      },
      {
        "label": "Pictory terms of service",
        "url": "https://pictory.ai/terms-of-service"
      },
      {
        "label": "Pictory discount code help",
        "url": "https://kb.pictory.ai/en/articles/8468829-how-to-apply-a-discount-code"
      }
    ]
  },
  {
    "slug": "printify",
    "name": "Printify",
    "url": "https://printify.com/pricing/",
    "searchTitle": "Printify Discount: When Premium at $299 a Year Pays Off",
    "meta": "Printify discount guide: save 36% on yearly Premium, see the monthly product spend where it pays off, and find bulk and referral savings.",
    "intro": "Printify prints and ships custom products after a customer orders. The app can be free, so the real saving is in the cost of each product.",
    "summary": "Stay on Free until your product costs pass the break-even point. Then yearly Premium at $299 costs less than eight monthly payments.",
    "best": "The best Printify discount for an active shop is yearly Premium: it saves 36%, costs $299 a year and takes up to 20% off most products. Printify puts the break-even point at about $125 of product costs a month on yearly billing. Below that, the Free plan is cheaper. Premium is not refundable, so unsubscribe before the renewal date if sales slow down.",
    "related": ["gelato", "shopify", "sellfy", "jungle-scout"],
    "profile": {
      "isNew": true,
      "categorySlug": "ecommerce",
      "pricingModel": "Freemium",
      "description": "Printify is a print-on-demand marketplace that connects online shops with print providers who make and ship each order.",
      "features": [
        "Over 2,000 products",
        "Network of print providers",
        "Free design tool",
        "Online store connections",
        "Bulk order discounts"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 36% on Premium with yearly billing",
        "terms": "Yearly Premium is billed at $299, which Printify shows as $24.99 a month. The monthly plan is $39. Paid plans are not refundable.",
        "sourceUrl": "https://printify.com/pricing/"
      },
      {
        "type": "Bundle discount",
        "saving": "Up to 20% off most products with Premium",
        "terms": "The rate depends on the product. Selected new products and neck labels can be up to 33% off. Check the price of your own products before you pay.",
        "sourceUrl": "https://printify.com/pricing/"
      },
      {
        "type": "Team discount",
        "saving": "Bulk orders: up to 46% off products and up to 50% off shipping",
        "terms": "Applies to eligible products when the quantity is high enough. The minimum changes by product and print provider, and is checked at checkout.",
        "sourceUrl": "https://help.printify.com/hc/en-us/articles/4483626103697-Does-Printify-offer-discounts-for-bulk-orders"
      },
      {
        "type": "Organization offer",
        "saving": "Refer a merchant and earn $20",
        "terms": "Paid when a new user signs up with your link and completes three orders. Orders must come through a connected sales channel, not manual entry.",
        "sourceUrl": "https://help.printify.com/hc/en-us/articles/34435096677393-How-do-I-use-the-Printify-Referral-Program"
      }
    ],
    "options": [
      [
        "Free",
        "New shops with up to 5 stores",
        "$0 a month"
      ],
      [
        "Premium, monthly",
        "A busy season or a short test",
        "$39 a month"
      ],
      [
        "Premium, yearly",
        "Shops with steady sales, up to 10 stores",
        "$299 a year"
      ],
      [
        "Enterprise",
        "Merchants with large daily sales",
        "Custom pricing"
      ]
    ],
    "sections": [
      [
        "Is Printify free?",
        "Yes. The Free plan costs $0, has no listing fee and allows 5 stores with unlimited designs. You still pay the production and shipping cost for each order, after your customer pays you. So the plan fee is only a small part of your costs. The product price, the print provider and the shipping distance decide most of your margin."
      ],
      [
        "When does Printify Premium pay off?",
        "Printify gives two break-even points at the full 20% rate: about $195 in monthly product costs on monthly billing, and about $125 on yearly billing. The first is easy to check, since 20% of $195 is $39. Many products have a smaller discount, so look at your own best sellers before you use these figures."
      ],
      [
        "Premium monthly against yearly",
        "Twelve payments of $39 make $468. The yearly plan is $299, so it saves $169. Seven monthly payments cost $273 and eight cost $312. This means yearly billing wins only if you will need Premium for eight months or more. A shop that sells mostly in the last three months of the year can pay $117 for those months."
      ],
      [
        "Samples, bulk orders and free shipping",
        "Printify says samples have no extra discount, but a Premium account pays its lower product price on them. Bulk savings are separate. Shipping can be up to 50% off from 20 eligible items with one print provider, on Standard shipping. Product savings usually need larger quantities. The rules differ by product, so add the real quantity to the cart."
      ],
      [
        "Student, nonprofit and military discounts",
        "The deals page says there are no deals for students or nonprofits at the moment. We found no military price either. A charity that needs one large batch should look at bulk orders, because Printify has a section for nonprofit orders there. For a small campaign, the Free plan avoids both a monthly fee and unsold stock."
      ],
      [
        "Cancelling, and Printify vs Gelato",
        "Premium is not refundable, so unsubscribe before the renewal date. The option is under Wallet, then Payments. After a downgrade, AI Studio credits fall from 1,000 to 25 a month. When you compare Printify with Gelato, price the same shirt to the same country with shipping included. With Printify, you choose the print provider, so costs differ inside one catalogue."
      ]
    ],
    "redeem": [
      "Start on the Free plan and add up one month of product costs, without shipping.",
      "Compare that sum with Printify's break-even points of $195 monthly or $125 yearly.",
      "If a promotion gives you a code, enter it under Rewards Center, then Coupons.",
      "Choose the billing period, and set a reminder to cancel before the renewal date."
    ],
    "eligibility": [
      [
        "Premium product discount",
        "Any merchant with an active Premium plan. The rate varies by product."
      ],
      [
        "Coupons",
        "One per customer, for a limited time, and only with USD billing."
      ],
      [
        "Referral reward",
        "A new user must complete three orders through a connected store."
      ]
    ],
    "troubleshooting": [
      [
        "The coupon does not work",
        "Check that your account uses USD billing and that the offer has not ended. If you already have Premium, a Premium coupon can be used only after your current period ends."
      ],
      [
        "The bulk discount is missing",
        "Check that all items come from one print provider, and select Standard shipping. Economy shipping does not get the shipping discount."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Free at $0 and Premium at $39 a month or $299 a year.",
      "On 2026-12-28, Printify's deals page showed no active coupon deals and a $20 referral reward."
    ],
    "faqs": [
      [
        "Is there a Printify promo code for 2026?",
        "We found no working public code to list on 28 December 2026, and Printify's own deals page showed no active deals. The lasting savings are yearly Premium at 36% off and the automatic bulk discounts."
      ],
      [
        "Can existing users use a Printify coupon code?",
        "It depends on the offer. Printify says a Premium coupon can be used by a current subscriber only the day after the paid period ends. Coupons are in the Rewards Center and need USD billing."
      ],
      [
        "How much does Printify Premium cost?",
        "Premium is $39 a month, or $299 for a year, which is shown as $24.99 a month. It takes up to 20% off most products, so it pays off only when your product costs are high enough."
      ],
      [
        "Is there a Printify discount for samples?",
        "There is no extra discount for samples, according to Printify. You pay the normal product price, or the lower Premium price if you have that plan. Order one sample of your best design first."
      ]
    ],
    "sources": [
      {
        "label": "Printify pricing",
        "url": "https://printify.com/pricing/"
      },
      {
        "label": "Printify deals",
        "url": "https://printify.com/deals/"
      },
      {
        "label": "Printify bulk discount help",
        "url": "https://help.printify.com/hc/en-us/articles/4483626103697-Does-Printify-offer-discounts-for-bulk-orders"
      },
      {
        "label": "Printify coupon help",
        "url": "https://help.printify.com/hc/en-us/articles/4483601572369-How-do-I-use-a-coupon-code"
      }
    ]
  },
  {
    "slug": "elegant-themes",
    "name": "Elegant Themes",
    "url": "https://www.elegantthemes.com/join/",
    "searchTitle": "Elegant Themes Discount: Divi Lifetime or Yearly Price",
    "meta": "Elegant Themes discount guide: compare Divi at $89 a year with $249 for life, see what Divi Pro adds, and check the 30-day refund.",
    "intro": "Elegant Themes makes Divi, a theme and page builder for WordPress. Every plan covers unlimited websites, so the main choice is between a yearly fee and one payment.",
    "summary": "Divi for life costs less than three yearly payments. Add Divi Pro only if you will use its AI, cloud or support services.",
    "best": "The best Elegant Themes discount for long-term users is the Divi Lifetime plan at $249, paid once, against $89 a year. It costs less than three yearly payments and has no renewal for Divi itself. For a short project, one year at $89 is cheaper. You can also start with the yearly plan and pay the difference to upgrade later. New purchases have a 30-day money back guarantee.",
    "related": ["beaver-builder", "astra", "kadence", "generatepress"],
    "profile": {
      "isNew": true,
      "categorySlug": "design",
      "pricingModel": "Paid",
      "description": "Elegant Themes makes Divi, a WordPress theme and visual page builder, with optional AI, cloud and support services.",
      "features": [
        "Divi theme and visual builder",
        "Unlimited websites",
        "Pre-built layouts",
        "Divi Dash site manager",
        "Lifetime plan"
      ]
    },
    "savings": [
      {
        "type": "Bundle discount",
        "saving": "Divi Pro at $277 a year, listed as $611 off separate purchases",
        "terms": "Includes Divi plus AI, cloud storage and VIP support for one yearly price. You can cancel a service you do not use and lower the price.",
        "sourceUrl": "https://www.elegantthemes.com/join/"
      },
      {
        "type": "Bundle discount",
        "saving": "10% off Divi Marketplace purchases with Divi Pro",
        "terms": "Divi Pro also includes a $50 marketplace credit. It helps only if you buy add-ons or child themes from the marketplace.",
        "sourceUrl": "https://www.elegantthemes.com/"
      }
    ],
    "options": [
      [
        "Divi yearly",
        "One project, or a first year with Divi",
        "$89 a year"
      ],
      [
        "Divi Lifetime",
        "People who will use Divi for three years or more",
        "$249, paid once"
      ],
      [
        "Divi Pro yearly",
        "Web professionals who need AI, cloud and VIP support",
        "$277 a year"
      ],
      [
        "Divi Lifetime with Pro",
        "Long-term users who also want the Pro services",
        "$297 today, with Pro services at $212 a year"
      ]
    ],
    "sections": [
      [
        "Elegant Themes pricing for Divi",
        "The Divi plan is $89 a year. It includes the theme, the builder and use on unlimited websites. A freelancer with ten client sites pays the same as a person with one blog. This is where the value is: at ten sites, $89 works out at $8.90 for each site in a year. Hosting and domains are separate costs."
      ],
      [
        "Divi yearly or lifetime",
        "Two years of Divi cost $178 and three years cost $267. The lifetime plan is $249, so it becomes cheaper at the third yearly payment. Not sure yet? Elegant Themes says yearly members can upgrade to lifetime later for the difference in price. From $89 to $249, that is $160, so starting small does not waste your first payment."
      ],
      [
        "Is Divi Pro worth $277 a year?",
        "Divi Pro costs $188 a year more than Divi alone. It adds Divi AI, unlimited cloud storage, VIP support and other services. The page compares $277 with the price of buying every service separately. That comparison is useful only if you would buy them all. If you want just one, check its single price first."
      ],
      [
        "The lifetime plan does not cover Pro services",
        "This is easy to miss. The Lifetime plan covers Divi and Divi Dash. Services such as Divi AI cannot be bought for life. The combined plan shows $297 today and $212 a year for the Pro services. Read the cart to see when the first $212 payment is due, and cancel services you stop using."
      ],
      [
        "Renewal, cancelling and refunds",
        "The yearly plan is a subscription. If you cancel, the account stays active until the end of the year you paid for. You can keep using Divi on your sites after that, but you lose updates and support. Elegant Themes offers a full refund within 30 days of purchase, so build a real page in the first weeks."
      ],
      [
        "Elegant Themes vs Kadence, students and charities",
        "Kadence works with the WordPress block editor, while Divi has its own visual builder. Moving a finished site away from Divi can take work, so choose the editor before you look at the price. We found no student or nonprofit price on the Elegant Themes pages we read. Unlimited websites can still help a school club or charity with several small sites."
      ]
    ],
    "redeem": [
      "Decide how many years you will use Divi and how many sites you will build.",
      "Compare $89 a year with $249 once, and leave out Pro services you do not need.",
      "Check the cart for the amount due today and any yearly charge.",
      "Test Divi within the 30-day refund period, and cancel the renewal if it does not suit you."
    ],
    "eligibility": [
      [
        "Yearly and lifetime plans",
        "Open to anyone, for unlimited websites."
      ],
      [
        "Lifetime upgrade",
        "Yearly members, who pay the difference in price."
      ],
      [
        "Refund",
        "New purchases, within 30 days."
      ]
    ],
    "troubleshooting": [
      [
        "You see a yearly charge after buying lifetime",
        "Check if your order included Divi Pro. Its services are billed yearly, even when Divi itself is for life."
      ],
      [
        "The join page shows a different price",
        "Elegant Themes changes its prices during sales. Use the total in the cart, and take a note of the renewal amount."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Divi at $89 a year, Divi Pro at $277 a year and Lifetime with Pro at $297 today.",
      "On 2026-12-28, the vendor's lifetime page gave a price of $249 for Divi Lifetime, with one payment and no recurring fee."
    ],
    "faqs": [
      [
        "Is there an Elegant Themes discount code?",
        "We found no working public code to list on 28 December 2026. Elegant Themes has a discount page of its own, but we could not confirm that its offer is current. The lasting saving is Divi Lifetime at $249."
      ],
      [
        "How much is Divi from Elegant Themes?",
        "Divi costs $89 a year or $249 once for lifetime access. Divi Pro, which adds AI, cloud storage and VIP support, costs $277 a year. All of these plans allow unlimited websites."
      ],
      [
        "Is there a free Elegant Themes download?",
        "We found no free plan for Divi on the pages we read. You can buy it and ask for a refund within 30 days. Avoid free copies from other sites, because they may be changed and do not get official updates."
      ],
      [
        "Elegant Themes vs Elementor: which costs less?",
        "It depends on your number of sites. Divi has one price for unlimited websites and a lifetime plan at $249. Check how many sites the Elementor plan covers, then compare the total for three years."
      ]
    ],
    "sources": [
      {
        "label": "Elegant Themes pricing",
        "url": "https://www.elegantthemes.com/join/"
      },
      {
        "label": "Divi Lifetime plan",
        "url": "https://www.elegantthemes.com/join/lifetime/"
      },
      {
        "label": "Elegant Themes home page",
        "url": "https://www.elegantthemes.com/"
      },
      {
        "label": "Divi services and lifetime",
        "url": "https://help.elegantthemes.com/en/articles/10202370-are-divi-services-available-for-lifetime"
      }
    ]
  },
  {
    "slug": "liquid-web",
    "name": "Liquid Web",
    "url": "https://www.liquidweb.com/pricing/",
    "searchTitle": "Liquid Web Discount: Yearly WordPress Plans and VPS Costs",
    "meta": "Liquid Web discount guide: save 10% with annual WordPress or WooCommerce billing, see VPS prices from $18 a month and check the exit rules.",
    "intro": "Liquid Web sells managed servers, VPS plans and WordPress hosting. The yearly saving is on the WordPress and WooCommerce plans, so the right route depends on the product you need.",
    "summary": "Choose annual billing for WordPress, size a VPS by memory, and read the cancellation rule before you accept a long term.",
    "best": "The best Liquid Web discount that stays on the pricing page is 10% off WordPress and WooCommerce hosting with annual billing. It suits a site that you plan to keep for at least a year. VPS buyers save more by choosing the right size, because the 4 GB plan is $18 a month and the 8 GB plan is $47.75. Orders renew automatically, so check the renewal price first.",
    "related": ["kinsta", "cloudways", "inmotion-hosting", "siteground"],
    "profile": {
      "isNew": true,
      "categorySlug": "hosting",
      "pricingModel": "Paid",
      "description": "Liquid Web is a hosting company for managed WordPress, WooCommerce, VPS and dedicated servers.",
      "features": [
        "Managed and self-managed VPS",
        "Dedicated servers",
        "WordPress hosting",
        "WooCommerce hosting",
        "Human-assisted migration"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 10% with annual WordPress or WooCommerce billing",
        "terms": "The pricing page shows this next to the monthly and annual switch for WordPress and WooCommerce plans. It is not shown for the VPS or dedicated plans there.",
        "sourceUrl": "https://www.liquidweb.com/pricing/"
      },
      {
        "type": "Organization offer",
        "saving": "Referred friends get 50% off their first months, and you earn a $100 hosting credit",
        "terms": "The friend must be a new customer and stay active for 30 days before you receive the credit. The page gives both two and three months for the friend's discount, so confirm it first.",
        "sourceUrl": "https://www.liquidweb.com/refer-a-friend/"
      },
      {
        "type": "Organization offer",
        "saving": "Up to $1,000 credit when you switch from another host's contract",
        "terms": "The contract buyout page describes this for moves to Nexcess plans by Liquid Web. Ask which plans qualify and what proof of your old contract is needed.",
        "sourceUrl": "https://www.liquidweb.com/hosting-contract-buyout/"
      }
    ],
    "options": [
      [
        "4 GB VPS",
        "Small apps and people who can manage a server",
        "$18 a month with 2 vCPU and 80 GB SSD"
      ],
      [
        "8 GB VPS",
        "Busier sites that need more memory",
        "$47.75 a month with 4 vCPU and 240 GB SSD"
      ],
      [
        "Dedicated server",
        "Steady heavy use on a single-tenant machine",
        "From $163.25 a month"
      ],
      [
        "Pro WordPress",
        "One site with up to 50,000 visits a month",
        "Check the live monthly and annual price"
      ]
    ],
    "sections": [
      [
        "Liquid Web VPS pricing by size",
        "The pricing page lists a 4 GB VPS at $18 a month, 8 GB at $47.75 and 16 GB at $95.50. Over 12 months the first two cost $216 and $573. That gap of $357 is larger than most coupons. Check your real memory use first. Also ask if the price you see is for self-managed or fully managed service, because the plans offer both."
      ],
      [
        "Annual or monthly WordPress hosting",
        "WordPress and WooCommerce plans show a 10% saving for annual billing. As an example, hosting that costs $100 a month would be $1,200 over 12 monthly payments and $1,080 with 10% off. Liquid Web's pages show several different starting prices for one site, linked to different terms. Compare the total due today and the renewal total in the cart."
      ],
      [
        "Dedicated server offers that end after 2 months",
        "Some dedicated servers show 50% off for 2 months. One is $134 a month instead of $268. The first year would then cost $2,948, not $1,608, because ten months are at the full price. The offer may change. Judge the server by its normal rate, and treat the first two months as a small bonus."
      ],
      [
        "Startup, student and nonprofit routes",
        "We found no student, nonprofit or startup price on Liquid Web's pages. The published routes are a friend referral and a contract buyout for people who change host. Agencies can look at the reseller and partner programs. If you run a charity, ask sales for a quote on the exact server, not for a general discount."
      ],
      [
        "Renewal, cancellation and refunds",
        "Liquid Web's terms say that orders renew automatically. Ending an order early needs 30 days' written notice and can bring an early termination charge. WordPress plans have a 30-day money-back guarantee. An older company tariff excludes virtual and dedicated servers from that kind of guarantee. Ask support for the rule on your plan before you pay."
      ],
      [
        "Liquid Web vs DigitalOcean, and extra charges",
        "DigitalOcean fits developers who want to build and maintain their own server. Liquid Web makes more sense when you want its support team to manage the machine. On WordPress plans, watch the additions. An extra Pro site is $9 a month and a pack of 100,000 visits is $10. One of each adds $228 a year."
      ]
    ],
    "redeem": [
      "Decide if you need WordPress hosting, a VPS or a dedicated server, and write down your memory and traffic.",
      "Open the pricing page and switch WordPress or WooCommerce plans from monthly to annual.",
      "Compare the total due now with the normal renewal total, and remove extras you do not need.",
      "Save the terms and set a reminder more than 30 days before renewal in case you want to cancel."
    ],
    "eligibility": [
      [
        "Annual saving",
        "Shown for WordPress and WooCommerce plans on the pricing page."
      ],
      [
        "Promotions and coupons",
        "Liquid Web says these are for new hosting customers and new plans, not upgrades of existing servers."
      ],
      [
        "Referral",
        "The friend must be new and remain a customer for at least 30 days."
      ]
    ],
    "troubleshooting": [
      [
        "The bill rises in the third month",
        "Check if you bought a server with a 2-month offer. The normal monthly price starts after that period."
      ],
      [
        "A coupon is refused on your current server",
        "Coupons apply to new plans only. Ask the sales team if a new plan or a smaller size would cost less."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists VPS plans at $18, $47.75 and $95.50 a month for 4 GB, 8 GB and 16 GB of memory.",
      "On 2026-12-28, the pricing page showed a 10% saving for annual billing on WordPress and WooCommerce hosting."
    ],
    "faqs": [
      [
        "Is there a Liquid Web coupon code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing on WordPress or WooCommerce plans, shown as 10%. Liquid Web says coupons are for new hosting customers and that its current offers are applied at checkout."
      ],
      [
        "How much does Liquid Web cost?",
        "Liquid Web VPS plans start at $18 a month on its pricing page, and dedicated servers start at $163.25. WordPress prices depend on the number of sites, visits and the billing term, so check the total in the cart."
      ],
      [
        "Does Liquid Web have a free trial?",
        "We found no free trial on the Liquid Web pages we read. WordPress hosting has a 30-day money-back guarantee, which is different because you pay first. Ask about the refund rule before you buy a VPS or dedicated server."
      ],
      [
        "Liquid Web vs Nexcess: are they the same company?",
        "They are related. Liquid Web's own page uses the name Nexcess by Liquid Web, and its website links to Nexcess. Compare the exact plan and renewal price on both sites, because an offer on one brand may not apply to the other."
      ]
    ],
    "sources": [
      {
        "label": "Liquid Web pricing",
        "url": "https://www.liquidweb.com/pricing/"
      },
      {
        "label": "Liquid Web terms of service",
        "url": "https://www.liquidweb.com/policies/terms-of-service/"
      },
      {
        "label": "Refer a friend",
        "url": "https://www.liquidweb.com/refer-a-friend/"
      },
      {
        "label": "Hosting contract buyout",
        "url": "https://www.liquidweb.com/hosting-contract-buyout/"
      }
    ]
  },
  {
    "slug": "klaviyo",
    "name": "Klaviyo",
    "url": "https://www.klaviyo.com/pricing",
    "searchTitle": "Klaviyo Discount: Free Plan, Pricing and Lower Bills",
    "meta": "Klaviyo discount guide: use the free plan for 250 active profiles, compare Email from $20 a month and stop paying for inactive profiles.",
    "intro": "Klaviyo is an email, SMS and customer data platform for online shops. Its price follows your number of active profiles, so a clean list is the most reliable way to pay less.",
    "summary": "Start free, count active profiles, and turn on automatic downgrades if they fit how you send. Self-serve plans have no yearly discount.",
    "best": "The best Klaviyo discount for most small shops is the free plan, which covers up to 250 active profiles and 500 emails a month. After that, Email starts at $20 a month. Klaviyo does not offer annual billing to self-serve customers who pay by card. To keep the bill low, suppress people who no longer engage and move to a smaller plan before the next renewal.",
    "related": ["omnisend", "mailchimp", "brevo", "sender"],
    "profile": {
      "isNew": false,
      "categorySlug": "marketing",
      "pricingModel": "Freemium",
      "description": "Klaviyo is an email, SMS and customer data platform that online shops use for campaigns and automated messages.",
      "features": [
        "Email campaigns and flows",
        "SMS and mobile messages",
        "Sign-up forms",
        "Customer profiles and segments",
        "Product reviews"
      ]
    },
    "options": [
      [
        "Free",
        "New shops with a small list",
        "$0 for up to 250 active profiles and 500 emails a month"
      ],
      [
        "Email",
        "Shops that mainly send email",
        "From $20 a month for 500 active profiles"
      ],
      [
        "Marketing",
        "Shops that also want wider social and review features",
        "From $25 a month for 500 active profiles"
      ],
      [
        "Custom",
        "More than 150,000 active profiles or several brands",
        "Quote from sales"
      ]
    ],
    "sections": [
      [
        "Klaviyo pricing plans in plain numbers",
        "The free plan allows 250 active profiles and 500 emails a month. The Email plan starts at $20 a month for 500 profiles and up to 5,000 emails. The Marketing plan starts at $25 for the same number of profiles. Prices rise with the list. Move the slider on the pricing page to your own profile count, because the entry price can mislead a larger shop."
      ],
      [
        "Is there a yearly Klaviyo discount?",
        "Not for self-serve accounts. Klaviyo's pricing FAQ says card customers cannot choose annual billing, and that it is available through Custom plans from sales. At the entry price, Email costs $240 over 12 months and Marketing costs $300. So choosing Email saves $60 a year if you do not need the additional Marketing features."
      ],
      [
        "Klaviyo nonprofit discount and startup offers",
        "We found no nonprofit, student or startup price on Klaviyo's pages. US nonprofits may be able to remove sales tax by sending valid exemption documents, but that is a tax rule and not a discount. A limited offer of $1 for the first month of Marketing was also shown, for up to 5,000 profiles. Klaviyo's pages give different end dates, so read the terms."
      ],
      [
        "How to lower the bill with active profiles",
        "Klaviyo counts people you can reach. Unsubscribed and suppressed contacts do not count. But suppressing old contacts does not change your plan by itself. You must select a lower tier or turn on auto-downgrade in the billing preferences. Auto-downgrade cannot run together with automatic upgrades based on sends, so choose the one that fits your season."
      ],
      [
        "Cancellation, downgrades and refunds",
        "Klaviyo's help centre says a cancelled plan is not refunded for the rest of the billing cycle. A downgrade normally starts in the next cycle. An unpaid invoice blocks it. If you leave a paid plan, you can go back to the free version, but you cannot send emails while your list is over the free profile limit."
      ],
      [
        "Klaviyo vs Omnisend and the add-ons to watch",
        "Klaviyo suits a shop that will use detailed customer data and segments. Omnisend is worth comparing if you want simpler shop emails. Price both with the same contact count. In Klaviyo, add services one at a time. Composer usage has its own monthly choices from $20, and Professional support starts from $500 a month, so neither belongs in a small first plan by accident."
      ]
    ],
    "redeem": [
      "Create a free account and check how many active profiles your shop really has.",
      "Suppress contacts who can no longer be useful, after you export any data you need.",
      "Select Email or Marketing at your real profile count and leave unused add-ons out.",
      "Review the billing preferences, then downgrade or cancel before the next billing cycle starts."
    ],
    "eligibility": [
      [
        "Free plan",
        "Up to 250 active profiles and 500 emails a month."
      ],
      [
        "Annual billing",
        "Only through a Custom plan agreed with sales."
      ],
      [
        "Auto-downgrade",
        "For the Profiles and Email plan, and not together with automatic upgrades for sends."
      ]
    ],
    "troubleshooting": [
      [
        "You removed contacts but the price is the same",
        "The plan does not fall by itself. Choose a lower tier in billing or enable auto-downgrade for the next cycle."
      ],
      [
        "Emails stopped on the free plan",
        "Check the active profile count. Klaviyo blocks sending when a free account is above its profile limit."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists the Email plan from $20 a month and a free plan for up to 250 active profiles.",
      "On 2026-12-28, the free plan included 500 emails a month, $5 of mobile messages and $10 of Composer usage."
    ],
    "faqs": [
      [
        "Is there a Klaviyo promo code for a subscription?",
        "We found no working public code to list on 28 December 2026. The saving to use is the free plan, then a smaller profile tier. Yearly billing is not available to card customers. Most results for a Klaviyo coupon code explain how shops make codes for their own buyers."
      ],
      [
        "Is Klaviyo free?",
        "Yes, up to a limit. The Klaviyo free plan covers 250 active profiles and 500 emails a month. It also includes 10 Customer Agent resolutions and 10 helpdesk tickets a month. You need a paid plan to send to a larger list."
      ],
      [
        "Does Klaviyo offer a nonprofit discount?",
        "We found no published nonprofit discount on Klaviyo's pages. A US nonprofit can ask about sales tax exemption with valid documents, because the rules differ by state. Contact Klaviyo sales if you have a large list and need a custom quote."
      ],
      [
        "How does Klaviyo pricing work on Shopify?",
        "Klaviyo sets the price by active profiles, with email sending capacity included in each tier. Look at the number of people you can contact, not your order count. The Email plan starts at $20 a month for 500 active profiles."
      ]
    ],
    "sources": [
      {
        "label": "Klaviyo pricing",
        "url": "https://www.klaviyo.com/pricing"
      },
      {
        "label": "How Klaviyo pricing works",
        "url": "https://www.klaviyo.com/platform/how-klaviyo-pricing-works"
      },
      {
        "label": "How Klaviyo billing works",
        "url": "https://help.klaviyo.com/hc/en-us/articles/115000976672"
      },
      {
        "label": "Cancel or downgrade Klaviyo",
        "url": "https://help.klaviyo.com/hc/en-us/articles/1260805595309"
      }
    ]
  },
  {
    "slug": "tidio",
    "name": "Tidio",
    "url": "https://www.tidio.com/pricing/",
    "searchTitle": "Tidio Discount: 2 Months Free and Human-Only Prices",
    "meta": "Tidio discount guide: annual billing gives 2 months free. Compare Lyro AI and human-only prices, the free plan and the add-on costs.",
    "intro": "Tidio combines live chat, a help desk and the Lyro AI agent. You pay for monthly conversations, and plans without Lyro have their own lower prices.",
    "summary": "Try the 7-day trial, count your conversations, and pick a human-only plan if you do not need AI replies. Then compare the yearly total.",
    "best": "The best Tidio discount is annual billing, which gives 2 months free on Starter and Growth. With Lyro AI, Starter is $390 a year instead of $39 a month. A human-only Starter plan is $290 a year. Yearly billing suits a shop with a steady number of chats. The unused part of a paid period is not refunded, so test Tidio before you pay for a year.",
    "related": ["livechat-inc", "chatwoot", "helpcrunch", "intercom"],
    "profile": {
      "isNew": false,
      "categorySlug": "crm-sales",
      "pricingModel": "Freemium",
      "description": "Tidio is a live chat and help desk tool with the Lyro AI agent for small and growing online businesses.",
      "features": [
        "Live chat",
        "Lyro AI agent",
        "Email and social ticketing",
        "Automation flows",
        "Help center add-on"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "2 months free with annual billing on Starter and Growth",
        "terms": "The same rule covers the Flows, Inbox AI and Voice add-ons. The year is paid in advance and the current period is not refunded after you cancel.",
        "sourceUrl": "https://www.tidio.com/pricing/"
      }
    ],
    "options": [
      [
        "Free",
        "A small site that answers its own chats",
        "50 human conversations and 100 Flows visitors a month"
      ],
      [
        "Starter, human only",
        "A small team without AI replies",
        "$29 a month or $290 a year for 100 conversations"
      ],
      [
        "Starter with Lyro AI",
        "A shop that is starting with AI support",
        "$39 a month or $390 a year for 50 conversations"
      ],
      [
        "Growth with Lyro AI",
        "More chats, routing and advanced analytics",
        "From $75 a month or $750 a year for 100 conversations"
      ]
    ],
    "sections": [
      [
        "Tidio pricing plans: AI or human only",
        "Tidio has two price tables. With Lyro AI, Starter is $39 a month for 50 conversations. The human-only Starter plan is $29 for 100 conversations. Growth starts at $75 with Lyro and $49 without it. People often look at the AI table first, so check the other one if your team answers every message."
      ],
      [
        "What 2 months free is worth",
        "Twelve monthly payments for Starter with Lyro come to $468. The yearly price is $390, which is $78 less. For the first Growth level, $900 becomes $750, a difference of $150. The human-only Starter plan falls from $348 to $290. The pricing page shows about $33 a month for Lyro Starter, but that figure needs the full yearly payment."
      ],
      [
        "Lyro AI pricing and the conversation limit",
        "On a Lyro plan, AI and human conversations share one limit. That matters more than the number of agents, since Starter and Growth include up to 10 seats. Growth with 1,000 conversations is $700 a month with Lyro, and $199 for human only. Count last month's chats before you choose, and do not buy for a peak that happens once a year."
      ],
      [
        "Startup, nonprofit and school discounts",
        "We found no startup, nonprofit or student discount on Tidio's pages. Its education page describes how schools can use the product, but we saw no special price there. A charity with few chats can begin on the free plan. Larger teams can contact sales, because Plus starts at $300 a month plus usage and Premium is priced by quote."
      ],
      [
        "Cancelling Tidio and refunds",
        "You can cancel Starter or Growth in the subscription settings. The plan stays active until the next billing date and then becomes Free. Tidio says the current period is not refunded. Plus and Premium customers must contact their success manager. For a yearly plan, set a reminder a few weeks early so that you can review the chat volume."
      ],
      [
        "Tidio vs Crisp, and the add-ons to skip",
        "Compare Crisp if your main need is a shared inbox for a small team. Tidio is a stronger fit when you want Lyro to answer shop questions. Keep add-ons separate in your sum. Flows costs $29 a month for 2,000 visitors, but every free account already includes 100 visitors. Test your automation there before you buy more."
      ]
    ],
    "redeem": [
      "Start the 7-day trial and record how many conversations your site receives.",
      "Choose the Lyro AI table or the human-only table, then select the smallest suitable volume.",
      "Switch to annual billing and compare the yearly total with twelve monthly payments.",
      "Add only the extras you need, and note the renewal date so you can cancel in time."
    ],
    "eligibility": [
      [
        "Free trial",
        "7 days, with no credit card required."
      ],
      [
        "Free plan",
        "50 human conversations and 100 Flows visitors each month, plus 50 Lyro conversations that do not renew."
      ],
      [
        "Annual saving",
        "Starter, Growth, Flows, Inbox AI and Voice."
      ]
    ],
    "troubleshooting": [
      [
        "Lyro stopped replying on the free plan",
        "The free Lyro quota is given once and does not renew. You need a Lyro plan to continue with AI replies."
      ],
      [
        "You cannot find the cancel button",
        "Plus and Premium accounts are cancelled through the Customer Success Manager or by email to support."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter with Lyro AI at $390 a year and Growth from $750 a year.",
      "On 2026-12-28, Tidio offered a 7-day trial without a credit card and a free plan with 50 human conversations a month."
    ],
    "faqs": [
      [
        "Is there a Tidio discount code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, which gives 2 months free on Starter and Growth. Tidio help pages about coupon codes explain how to send codes to your own shop visitors."
      ],
      [
        "Is Tidio free?",
        "Yes, Tidio has a free plan. It includes 50 human conversations and 100 Flows visitors each month. It also gives 50 Lyro AI conversations once, and that part does not renew, so it is a test and not a permanent free chatbot."
      ],
      [
        "How much does Tidio Lyro AI cost?",
        "Tidio Starter with Lyro costs $39 a month or $390 a year for 50 conversations. Growth starts at $75 a month or $750 a year for 100. AI and human conversations count toward the same limit."
      ],
      [
        "Does the Tidio free trial charge you at the end?",
        "No, not unless you choose a paid plan. The Tidio trial lasts 7 days and needs no credit card. When it ends, the account moves to the free plan and the paid features stop working."
      ]
    ],
    "sources": [
      {
        "label": "Tidio pricing",
        "url": "https://www.tidio.com/pricing/"
      },
      {
        "label": "Tidio plans, prices and add-ons",
        "url": "https://help.tidio.com/articles/pricing/"
      },
      {
        "label": "Manage your Tidio subscription",
        "url": "https://help.tidio.com/articles/manage-your-subscription/"
      },
      {
        "label": "Tidio FAQ",
        "url": "https://www.tidio.com/faq/"
      }
    ]
  },
  {
    "slug": "renderforest",
    "name": "Renderforest",
    "url": "https://www.renderforest.com/subscription",
    "searchTitle": "Renderforest Discount: Yearly Prices and Free Plan",
    "meta": "Renderforest discount guide: Lite is $9 a month billed yearly instead of $15. See Pro and Business totals, free plan limits and refund rules.",
    "intro": "Renderforest makes videos, images, logos and websites with templates and AI. Yearly billing changes the price a lot, but you should test the free plan before you pay for twelve months.",
    "summary": "Use the free plan to judge the quality, choose the lowest paid tier with the export you need, and check the yearly total and renewal price.",
    "best": "The best Renderforest discount is annual billing, which lowers Lite from $15 to $9 a month and Pro from $39 to $19. The reduction is applied at checkout without a code. It suits people who make videos all year. For one short project, a single month can cost less. Subscriptions renew automatically, so check the renewal price before you pay.",
    "related": ["invideo", "canva", "animaker", "powtoon"],
    "profile": {
      "isNew": true,
      "categorySlug": "design",
      "pricingModel": "Freemium",
      "description": "Renderforest is an online platform for making videos, images, logos, websites and audio with templates and AI.",
      "features": [
        "AI video generator",
        "Video templates",
        "Logo maker",
        "Website builder",
        "AI voice generator"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Lite is $9 a month billed yearly, or $15 month to month",
        "terms": "Renderforest takes the full year in advance. The lower price is applied at checkout and does not need a code. The plan renews automatically.",
        "sourceUrl": "https://www.renderforest.com/"
      },
      {
        "type": "Annual billing",
        "saving": "Pro is $19 a month billed yearly, or $39 month to month",
        "terms": "This is the full price outside temporary sales. Check the amount for the first year and for the renewal before you accept it.",
        "sourceUrl": "https://www.renderforest.com/"
      }
    ],
    "options": [
      [
        "Free",
        "Testing and personal projects",
        "$0, with a watermark and no credit card"
      ],
      [
        "Lite",
        "Simple videos without a watermark",
        "$15 a month, or $108 billed yearly"
      ],
      [
        "Pro",
        "Regular creators who need 1080p exports",
        "$39 a month, or $228 billed yearly"
      ],
      [
        "Business",
        "Client work and 4K template exports",
        "$59 a month, or $39 a month billed yearly"
      ]
    ],
    "sections": [
      [
        "Renderforest pricing at full price",
        "Lite costs $15 month to month, Pro costs $39 and Business costs $59. With yearly billing they are $9, $19 and $39 a month. One part of the homepage lists yearly Business at $49, while the pricing page shows about $39. The cart total decides. A seasonal sale was showing on 28 December 2026 and may have ended."
      ],
      [
        "How much yearly billing saves",
        "A year of monthly Lite payments is $180, against $108 for the yearly plan. That is $72 less. For Pro, the totals are $468 and $228, a difference of $240. But two months of Pro cost only $78. If you need one promo video or one event film, pay for a month or two and cancel after your export."
      ],
      [
        "Renderforest student discount and nonprofits",
        "An older Renderforest help article describes a discount on one single export for students, schools and nonprofits. It asks for an educational email address or proof of the organisation. It does not lower a subscription. The page is about three years old and we did not see this offer on the pricing page. Email support and ask before you plan around it."
      ],
      [
        "What the free plan really gives",
        "The free plan needs no credit card and has no time limit. You receive free credits that top up daily. Exports carry a small watermark, and Renderforest says to upgrade before you publish commercial work. So use it to check the voices, templates and text in your language. Do not promise a client a clean file from it."
      ],
      [
        "Cancel, refund and unused credits",
        "Cancel automatic renewal in your account under Subscriptions. You keep access until the paid period ends. If you bought through Apple or Google, cancel in that store. The terms say fees are generally not refundable, although support may review a case. Unused credits do not carry over after a subscription ends, so finish your exports first."
      ],
      [
        "Renderforest vs Canva and wasted credits",
        "Canva is a good comparison if you mostly make static designs and short social clips. Renderforest is closer to a video tool, with animation toolkits and several AI video models. The credit figures on its pages do not all match. Read the number in the cart, make one real video, and see how many credits it takes before you choose a larger plan."
      ]
    ],
    "redeem": [
      "Make a sample on the free plan and check the watermark, voice and export quality.",
      "Choose Lite, Pro or Business by the export size and commercial rights that you need.",
      "Switch between monthly and annual billing and compare the full amount due.",
      "Save the receipt and cancel automatic renewal early if this is a one-time project."
    ],
    "eligibility": [
      [
        "Free plan",
        "Open to anyone, with no credit card. Exports carry a watermark."
      ],
      [
        "Yearly price",
        "For customers who pay the full year in advance."
      ],
      [
        "Education and nonprofit help",
        "Described in an older help article for one export, not a subscription. Confirm with support."
      ]
    ],
    "troubleshooting": [
      [
        "A coupon from another site fails",
        "Renderforest's help centre says that only coupons received from Renderforest are valid. Use yearly billing instead."
      ],
      [
        "You were charged after deleting the app",
        "Deleting an app may not stop the plan. Cancel in your Renderforest account, or in the Apple or Google store where you bought it."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Lite at $15 a month, or $108 billed annually.",
      "On 2026-12-28, the homepage gave the full price of Pro as $19 a month billed yearly or $39 monthly."
    ],
    "faqs": [
      [
        "Is there a Renderforest promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, which is applied at checkout without a code. Renderforest's help centre warns that fake coupons from other sites will not work."
      ],
      [
        "Is Renderforest free to use?",
        "Yes, Renderforest has a free plan without a credit card or a time limit. Exports carry a small watermark, and the plan is meant for trying the platform and for personal projects. Upgrade before you publish commercial work."
      ],
      [
        "Does Renderforest have a student discount?",
        "An older Renderforest help article describes a discount for students on one single export, not on a subscription. We did not see it on the pricing page. Write to support from your school email address and ask if it is still available."
      ],
      [
        "Is Renderforest worth it?",
        "It can be, if you make videos often and like its templates. Pro costs $228 a year with yearly billing. Use the free plan to make something real first, because subscription fees are generally not refundable."
      ]
    ],
    "sources": [
      {
        "label": "Renderforest pricing plans",
        "url": "https://www.renderforest.com/subscription"
      },
      {
        "label": "Renderforest homepage and FAQ",
        "url": "https://www.renderforest.com/"
      },
      {
        "label": "Renderforest terms",
        "url": "https://www.renderforest.com/terms-and-conditions"
      },
      {
        "label": "Renderforest discount options help article",
        "url": "https://help.renderforest.com/support/solutions/articles/72000598808-exploring-the-discount-options-on-renderforest"
      }
    ]
  },
  {
    "slug": "jungle-scout",
    "name": "Jungle Scout",
    "url": "https://www.junglescout.com/pricing/",
    "searchTitle": "Jungle Scout Discount: Annual Catalyst Prices Compared",
    "meta": "Jungle Scout discount guide: save up to $360 with annual Catalyst plans. Compare Starter, Growth and Brand Owner prices and refund rules.",
    "intro": "Jungle Scout helps Amazon sellers research products, keywords and sales. Small sellers buy Catalyst, while larger brands ask for a quote for Cobalt.",
    "summary": "Test one monthly plan within the 7-day guarantee, then move to annual billing only if you use the research every month.",
    "best": "The best Jungle Scout discount is an annual Catalyst plan, with savings of up to $360 a year. Growth Accelerator is $588 a year instead of $79 a month. Starter is $348 a year or $49 a month. Annual billing suits sellers who research products all year. New customers have a 7-day money-back guarantee on regular plans, so check your data in the first week.",
    "related": ["helium-10", "smartscout", "autods", "shopify"],
    "profile": {
      "isNew": true,
      "categorySlug": "ecommerce",
      "pricingModel": "Paid",
      "description": "Jungle Scout is an Amazon research platform for product ideas, keywords, sales estimates and market data.",
      "features": [
        "Product research",
        "Keyword research",
        "Amazon sales estimates",
        "Rank tracking",
        "Review requests"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save up to $360 on annual plans",
        "terms": "This is the largest yearly saving shown for Catalyst. The amount depends on the plan, and the full year is one payment.",
        "sourceUrl": "https://www.junglescout.com/pricing/"
      },
      {
        "type": "Team discount",
        "saving": "Extra Growth Accelerator users cost $459 a year or $49 a month each",
        "terms": "Choose the yearly seat price only for a person who will use the account all year. Growth Accelerator includes one user.",
        "sourceUrl": "https://www.junglescout.com/pricing/"
      }
    ],
    "options": [
      [
        "Starter",
        "One person who is learning Amazon research",
        "$49 a month or $348 a year"
      ],
      [
        "Growth Accelerator",
        "An active seller who needs more tools",
        "$79 a month or $588 a year"
      ],
      [
        "Brand Owner",
        "A brand that needs competitor and market data",
        "$149 a month or $1,548 a year"
      ],
      [
        "Cobalt",
        "Companies selling more than $1M on Amazon",
        "Custom quote after a demo"
      ]
    ],
    "sections": [
      [
        "Jungle Scout pricing plans for sellers",
        "Catalyst has three plans. Starter is $49 a month for one user. Growth Accelerator is $79 and also includes one user. Brand Owner with Competitive Intelligence is $149. One support article shows a different monthly price for Brand Owner, so let the cart total decide. Cobalt is a separate product for larger brands and has no public price."
      ],
      [
        "Monthly against annual, plan by plan",
        "Starter costs $588 over 12 monthly payments and $348 as an annual plan, so you save $240. Growth Accelerator falls from $948 to $588, which is the $360 saving that Jungle Scout advertises. Brand Owner falls from $1,788 to $1,548. If you only need research for a launch, three months of Starter cost $147."
      ],
      [
        "Student, nonprofit and card offers",
        "We found no student or nonprofit price for a Jungle Scout subscription. One partner page gives Mastercard small business cardholders 10% off new Catalyst subscriptions. It is valid through December 31, 2026 and cannot be combined with other offers. After that date, check if the page has been extended. A personal Mastercard may not qualify."
      ],
      [
        "Cancel and refund rules",
        "Monthly customers can cancel in Settings under Subscriptions. Annual customers need to contact support. Cancelling does not send a refund by itself. New customers on regular plans can ask for their money back within 7 days, but special promotions are excluded. Saved data is deleted when access ends, so export your product lists first."
      ],
      [
        "Jungle Scout vs Helium 10",
        "Both serve Amazon sellers, so compare the limits you will reach. Jungle Scout Starter is a clear choice for one person who needs product and keyword research. Look at Helium 10 as well if you want a wider set of seller tools. Use the same three product ideas in both and compare the sales estimates before you commit to a year."
      ],
      [
        "How to avoid paying for unused seats",
        "An extra user costs $49 a month or $459 a year. Twelve monthly payments are $588, so a yearly seat saves $129. Do not add one for a helper who works with you for two months. The pages also disagree about the number of users in Brand Owner, so confirm the seat count before you buy more."
      ]
    ],
    "redeem": [
      "Write down the Amazon marketplaces, products and number of users you need to cover.",
      "Open the Catalyst prices and compare the monthly and annual totals for the same plan.",
      "Test your main research tasks in the first 7 days and contact support quickly if they do not fit.",
      "Set a renewal reminder, and message support early if you need to cancel an annual plan."
    ],
    "eligibility": [
      [
        "Catalyst",
        "Made for companies selling less than $1M on Amazon."
      ],
      [
        "Money-back guarantee",
        "New customers on regularly priced plans, within 7 days."
      ],
      [
        "Annual cancellation",
        "Handled by the support team, not by a button in the app."
      ]
    ],
    "troubleshooting": [
      [
        "You cancelled but received no refund",
        "Cancelling and refunding are separate steps. Contact support within the 7-day period and ask for the refund."
      ],
      [
        "You want to move from annual to monthly",
        "This change is not self-service. Contact the team through the chat widget before the renewal date."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $348 a year, Growth Accelerator at $588 and Brand Owner at $1,548.",
      "On 2026-12-28, Jungle Scout offered no free trial but gave new Catalyst customers a 7-day money-back guarantee."
    ],
    "faqs": [
      [
        "Is there a Jungle Scout coupon code?",
        "We found no working public code to list on 28 December 2026. The saving to use is annual billing, which cuts Growth Accelerator from $948 over 12 monthly payments to $588 a year. Check the final total before you pay."
      ],
      [
        "Is Jungle Scout free?",
        "No. We found no free plan for Catalyst, and Jungle Scout says it does not offer a free trial. New customers can use the 7-day money-back guarantee on regularly priced plans, but they need to pay first and ask for the refund."
      ],
      [
        "How much does Jungle Scout cost per month?",
        "Jungle Scout Starter costs $49 a month, Growth Accelerator $79 and Brand Owner $149 when you pay monthly. With annual billing, Starter is $348 for the year, which equals $29 a month."
      ],
      [
        "Is Jungle Scout worth it for a new Amazon seller?",
        "It depends on how often you research products. Jungle Scout Starter for one month costs $49, which is a smaller risk than $348 for a year. Upgrade to annual only when the data changes your buying decisions."
      ]
    ],
    "sources": [
      {
        "label": "Jungle Scout pricing",
        "url": "https://www.junglescout.com/pricing/"
      },
      {
        "label": "Jungle Scout membership plans",
        "url": "https://support.junglescout.com/hc/en-us/articles/26264588139799-Information-about-our-Membership-Plans"
      },
      {
        "label": "How to cancel Jungle Scout",
        "url": "https://support.junglescout.com/hc/en-us/articles/360008770273-How-to-Cancel-your-Subscription"
      },
      {
        "label": "Mastercard offer",
        "url": "https://www.junglescout.com/offer/mastercard-save-10/"
      }
    ]
  },
  {
    "slug": "weglot",
    "name": "Weglot",
    "url": "https://www.weglot.com/pricing",
    "searchTitle": "Weglot Discount: 2 Months Free and 15% Agency Offer",
    "meta": "Weglot discount guide: annual plans give 2 months free, and agency clients can get 15% off. See prices, word limits and the free plan.",
    "intro": "Weglot translates websites and lets you edit the result. The price depends on translated words and languages, so a smaller translation project can save more than a coupon.",
    "summary": "Count words multiplied by languages, start on the free plan if your site is small, and choose yearly billing once the word count is stable.",
    "best": "The best Weglot discount for most sites is annual billing, which gives 2 months free. Starter is $170 a year instead of $17 a month, and Business is $320 instead of $32 a month. Clients who come through a Weglot agency can get 15% off for life. Refunds do not cover a renewal, so check your word count before the yearly payment.",
    "related": ["wpml", "webflow", "shopify", "squarespace"],
    "profile": {
      "isNew": true,
      "categorySlug": "marketing",
      "pricingModel": "Freemium",
      "description": "Weglot is a website translation tool with AI translation, human editing and multilingual SEO features.",
      "features": [
        "AI website translation",
        "Visual translation editor",
        "Glossary",
        "Multilingual SEO",
        "Translation exclusions"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "2 months free with annual billing",
        "terms": "Shown on the pricing page for the paid public plans. Prices exclude VAT, and a yearly plan that has already renewed is not refunded.",
        "sourceUrl": "https://www.weglot.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "15% lifetime discount for clients of Weglot agencies",
        "terms": "For clients who start through an agency in the Weglot program and then subscribe. Weglot's pages describe the conditions differently, so ask the agency to confirm them.",
        "sourceUrl": "https://www.weglot.com/academy/weglot-agency-program-account-structure-and-benefits"
      }
    ],
    "options": [
      [
        "Free",
        "A very small site or a test",
        "$0 for 2,000 words and 1 translated language"
      ],
      [
        "Starter",
        "A small site in one more language",
        "$17 a month or $170 a year for 10,000 words"
      ],
      [
        "Business",
        "A small company site in several languages",
        "$32 a month or $320 a year for 50,000 words and 3 languages"
      ],
      [
        "Pro",
        "A growing site in several markets",
        "$87 a month or $870 a year for 200,000 words and 5 languages"
      ]
    ],
    "sections": [
      [
        "Weglot pricing depends on words and languages",
        "Starter is $17 a month for 10,000 words and one translated language. Business is $32 for 50,000 words and three languages. Pro is $87 for 200,000 words and five. Weglot counts translated words across all languages. A site with 10,000 words needs about 30,000 translated words for three languages, so it fits Business but not Starter."
      ],
      [
        "The value of 2 months free",
        "Paying monthly for Starter comes to $204 a year, against $170 with annual billing. Business falls from $384 to $320 and Pro from $1,044 to $870. That is $34, $64 and $174 less. These prices exclude VAT. Weglot also lists euro prices, so check the currency and tax in the cart before you compare totals."
      ],
      [
        "Weglot nonprofit discount, schools and agencies",
        "We found no public nonprofit, student or startup price. Weglot has a page for schools, but it asks them to contact sales. The clear partner offer is for clients of agencies in its program, who can get 15% off for life. If an agency builds your site, ask about this before you subscribe on your own account."
      ],
      [
        "Refund and cancellation dates",
        "Weglot's help centre gives 15 days from the purchase to ask for a refund. It excludes monthly and yearly renewals. Cancel in the Billing section of the dashboard, at the latest on the day before the current period ends. After you cancel, translated pages stop being served and can slowly leave Google, so plan the move first."
      ],
      [
        "Weglot vs WPML and TranslatePress",
        "WPML and TranslatePress are made for WordPress. Weglot also works with Shopify, Squarespace and other site builders. That helps if you may change platform later. For a large WordPress site, compare the long-term cost carefully, because Weglot sets a limit on translated words. An alternative with a different price model may fit better when you publish many long articles."
      ],
      [
        "Stop an automatic upgrade",
        "Weglot can move you to the next plan when you reach the word limit. Its help page says you receive an email and the upgrade follows in 2 days. Check this setting in Billing. Also exclude old posts, legal archives and pages that foreign visitors never read. The word limit is a fixed total and does not restart each month."
      ]
    ],
    "redeem": [
      "Count the words on the pages you want to translate and multiply by the number of new languages.",
      "Test the result on the 14-day trial or the free plan and exclude pages you do not need.",
      "Choose annual billing on the smallest suitable plan, or ask your agency about its client offer.",
      "Review the auto-upgrade setting and note the day before renewal as your last day to cancel."
    ],
    "eligibility": [
      [
        "Free plan",
        "Up to 2,000 translated words and 1 translated language."
      ],
      [
        "Agency client offer",
        "For new clients who come through an agency in the Weglot program."
      ],
      [
        "Refund",
        "Within 15 days of a purchase. Renewals are excluded."
      ]
    ],
    "troubleshooting": [
      [
        "Only part of the site is translated",
        "You may have reached the word limit. Exclude pages you do not need or move to a larger plan."
      ],
      [
        "Weglot upgraded your plan automatically",
        "Contact support quickly. The help centre says it can return you to the earlier plan and process a refund in this case."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $170 a year, Business at $320 and Pro at $870, excluding VAT.",
      "On 2026-12-28, the free plan covered 2,000 translated words and 1 translated language after a 14-day trial."
    ],
    "faqs": [
      [
        "Is there a Weglot promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, which gives 2 months free. If an agency builds your site, ask if it can give you the 15% client offer from Weglot."
      ],
      [
        "Is Weglot free?",
        "Yes, for a very small site. The Weglot free plan covers 2,000 translated words in one language. You start with a 14-day trial without a credit card, and the free plan takes over when the trial ends."
      ],
      [
        "Does Weglot have a nonprofit discount?",
        "We found no published nonprofit discount on Weglot's pages. A small charity site may fit the free plan, which allows 2,000 translated words. For a larger site, contact sales and ask for a written price before you subscribe."
      ],
      [
        "How much does Weglot cost for WordPress or Shopify?",
        "The public Weglot pricing page lists Starter at $17 a month or $170 a year, before VAT. Your word count and number of languages decide the plan. Check the price shown in your own dashboard before you pay."
      ]
    ],
    "sources": [
      {
        "label": "Weglot pricing",
        "url": "https://www.weglot.com/pricing"
      },
      {
        "label": "Weglot refund policy",
        "url": "https://support.weglot.com/article/60-refund-policy"
      },
      {
        "label": "Weglot agency program",
        "url": "https://www.weglot.com/academy/weglot-agency-program-account-structure-and-benefits"
      },
      {
        "label": "About the auto-upgrade",
        "url": "https://support.weglot.com/article/298-what-is-the-auto-upgrade"
      }
    ]
  },
  {
    "slug": "chemicloud",
    "name": "ChemiCloud",
    "url": "https://chemicloud.com/pricing",
    "searchTitle": "ChemiCloud Discount Code WPLAUNCH: First Month $1",
    "meta": "ChemiCloud discount code WPLAUNCH cut the first month of Managed WordPress to $1 in our cart. See yearly billing and regular renewal prices too.",
    "intro": "ChemiCloud sells shared, WordPress, reseller, VPS and email hosting. Its first-term price can be far below the renewal price, so this guide looks at both.",
    "summary": "Compare the first payment with the regular rate that follows. Managed WordPress on annual billing is the offer that does not depend on a sale.",
    "best": "The best ChemiCloud discount code is WPLAUNCH, which makes the first month of Managed WordPress $1. In our guest cart on 28 December 2026 it took $14 off the $15 Tiny plan and $89 off the $90 MWH 10 plan. It works on monthly billing and only once, so month two costs the normal price. If you will stay, annual billing gives 12 months for the price of 10.",
    "related": ["siteground", "hostinger", "cloudways", "inmotion-hosting"],
    "profile": {
      "isNew": true,
      "categorySlug": "hosting",
      "pricingModel": "Paid",
      "description": "ChemiCloud is a web hosting company with shared, WordPress, reseller, VPS and email hosting plans.",
      "features": [
        "Shared and WordPress hosting",
        "Free website migration",
        "Daily backups",
        "Free SSL certificates",
        "Support at any hour"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Pay for 10 months, get 12 on Managed WordPress",
        "terms": "ChemiCloud calls this its everyday annual pricing. Annual plans include a free domain for the first year and renew at the same annual rate.",
        "sourceUrl": "https://chemicloud.com/managed-wordpress-hosting"
      }
    ],
    "options": [
      [
        "Starter shared hosting",
        "One website with up to 20 GB of files",
        "Regular price $11.95 a month"
      ],
      [
        "Pro shared hosting",
        "Several websites and 35 GB of files",
        "Regular price $17.95 a month"
      ],
      [
        "Turbo shared hosting",
        "Busier sites that need more CPU and memory",
        "Regular price $21.95 a month"
      ],
      [
        "Managed WordPress Tiny",
        "A WordPress site with expert care",
        "$15 a month, or $150 a year"
      ]
    ],
    "sections": [
      [
        "ChemiCloud pricing after the first term",
        "The pricing page shows two numbers for shared hosting. The large one is a sale price for a 36-month plan. The crossed-out one is the regular price: $11.95 a month for Starter, $17.95 for Pro and $21.95 for Turbo. Twelve months at the regular Starter price is $143.40. Use that figure for your later budget. A seasonal sale was showing on 28 December 2026 and may have ended."
      ],
      [
        "Annual or monthly Managed WordPress",
        "The Tiny plan costs $15 a month, which makes $180 over a year. The annual price is $150, so you keep $30. The next plan, MWH 1, is $25 a month or $250 a year, a difference of $50. ChemiCloud also promotes a $1 first month on monthly billing. That trial month is useful for testing speed, but annual billing costs less over a full year."
      ],
      [
        "Student and nonprofit hosting",
        "We found no student or nonprofit hosting price on ChemiCloud's pages. A school club or charity can still save by choosing Starter, which covers one website, instead of Pro. Agencies with many client sites should look at reseller hosting. Ask live chat for the first payment and the renewal amount in the same message."
      ],
      [
        "Refund, cancellation and renewal",
        "ChemiCloud advertises a 45-day money-back guarantee. The terms give VPS hosting a shorter period, and domain fees are not refundable. If your plan came with a free domain, its cost can be taken from the refund. Cancel with the form in the client area. For a renewal charge, check the current refund rule, because it is stricter than the rule for a first order."
      ],
      [
        "ChemiCloud vs SiteGround and Hostinger",
        "ChemiCloud puts free migration and human support at the front of its offer, with server locations that include Dallas, London, Mumbai and Sydney. That fits a person moving an old site who wants help. Compare all three hosts on the total for three years plus one renewal year. A low first price says little about the fourth year."
      ],
      [
        "The free domain is not free forever",
        "The free ChemiCloud domain lasts one year, even when hosting is paid for 36 months. So you will pay for the domain in years two and three. Check the renewal price of your extension before you order. If you already own a domain, keep it, and do not choose the longest plan only to receive another one."
      ]
    ],
    "redeem": [
      "Count your websites and storage, then choose Starter, Pro, Turbo or Managed WordPress.",
      "Open the billing choices and compare the total for 12 and 36 months.",
      "For Managed WordPress on monthly billing, enter WPLAUNCH in the promotion box, then check the cart for extra services you did not request.",
      "Save the renewal price and date, and cancel in the client area before that date if you leave."
    ],
    "eligibility": [
      [
        "Sale prices",
        "New orders only. ChemiCloud says its sale prices do not apply to renewals."
      ],
      [
        "Free domain",
        "36-month shared plans or annual Managed WordPress plans, for the first year."
      ],
      [
        "Money-back guarantee",
        "45 days on hosting plans in the main offer. VPS has a shorter period in the terms."
      ]
    ],
    "troubleshooting": [
      [
        "The renewal invoice is much higher",
        "The first term was probably a promotional price. Compare the invoice with the regular rate, then ask billing about plan options before the due date."
      ],
      [
        "The free domain is missing from the cart",
        "Check the billing length. Shared hosting needs a 36-month plan for the free domain."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists regular shared hosting prices of $11.95, $17.95 and $21.95 a month for Starter, Pro and Turbo.",
      "On 2026-12-28, ChemiCloud described annual Managed WordPress billing as paying for 10 months and getting 12."
    ],
    "faqs": [
      [
        "Is there a ChemiCloud coupon code?",
        "Yes. WPLAUNCH, carried by ChemiCloud's own order buttons, makes the first month of Managed WordPress $1 on monthly billing. Our guest cart accepted it on 28 December 2026. The deals page also shows RESELL25, but the cart told us that code has expired."
      ],
      [
        "Does ChemiCloud give a free domain?",
        "Yes, for the first year. It comes with 36-month shared hosting plans and with annual Managed WordPress plans. After that, the domain renews at the regular rate, so check the price for your extension first."
      ],
      [
        "What is ChemiCloud pricing at renewal?",
        "Shared hosting renews at the regular rate. The pricing page shows $11.95 a month for Starter, $17.95 for Pro and $21.95 for Turbo. Annual Managed WordPress plans renew at the same annual rate."
      ],
      [
        "ChemiCloud vs Hostinger: how should I compare the price?",
        "Add the full first payment, one renewal year and the domain renewal for each host. With ChemiCloud, the shared price rises after the first term, so a comparison of first-month prices would be misleading."
      ]
    ],
    "sources": [
      {
        "label": "ChemiCloud pricing",
        "url": "https://chemicloud.com/pricing"
      },
      {
        "label": "ChemiCloud Managed WordPress",
        "url": "https://chemicloud.com/managed-wordpress-hosting"
      },
      {
        "label": "ChemiCloud deals and coupons",
        "url": "https://chemicloud.com/deals-coupons"
      },
      {
        "label": "ChemiCloud terms of service",
        "url": "https://chemicloud.com/terms-of-service"
      }
    ]
  },
  {
    "slug": "flodesk",
    "name": "Flodesk",
    "url": "https://flodesk.com/pricing",
    "searchTitle": "Flodesk Discount: 25% First-Year Offer and Annual Price",
    "meta": "Flodesk discount guide: 2 months free on annual billing, a 25% first-year offer for new members, and what the free plan leaves out.",
    "intro": "Flodesk is an email marketing tool with a flat price for any list size. Its plans changed in November 2026, so many older price guides are now wrong.",
    "summary": "New members should compare annual billing with the 25% first-year offer. Stay on the free plan until you need to send email.",
    "best": "The best Flodesk discount for a new member is 25% off the first year, which Flodesk's help centre describes for new users and for people who join through a member's link. For everyone else, annual billing gives 2 months free: the Email plan is $456 a year instead of $552 in monthly payments. The first-year offer ends after that year, so plan for the full renewal price.",
    "related": ["mailerlite", "convertkit", "mailchimp", "beehiiv"],
    "profile": {
      "isNew": false,
      "categorySlug": "marketing",
      "pricingModel": "Freemium",
      "description": "Flodesk is an email marketing tool with designed templates, forms, automations and checkout pages at a flat price.",
      "features": [
        "Designed email templates",
        "Forms and landing pages",
        "Workflow automations",
        "Checkouts and sales pages",
        "Link in bio pages"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "2 months free with annual billing",
        "terms": "Email is $38 a month billed as $456 a year. Everything is $79 a month billed as $948 a year. The full year is paid at once.",
        "sourceUrl": "https://flodesk.com/pricing"
      },
      {
        "type": "Organization offer",
        "saving": "25% off the first year for new members",
        "terms": "For new Flodesk users, including people who join through a member's affiliate link. It cannot be combined with another code or partner discount.",
        "sourceUrl": "https://help.flodesk.com/en/articles/7639297"
      }
    ],
    "options": [
      [
        "Free",
        "Collecting subscribers with forms and landing pages",
        "$0, but regular email sending needs a paid plan or trial"
      ],
      [
        "Email",
        "Newsletters and automations for one user",
        "$46 a month, or $456 a year"
      ],
      [
        "Everything",
        "Selling with checkouts, upsells and subscriptions",
        "$99 a month, or $948 a year"
      ],
      [
        "Free trial",
        "Testing paid features first",
        "14 days, no credit card"
      ]
    ],
    "sections": [
      [
        "How much does Flodesk cost now?",
        "Flodesk has two paid plans. Email costs $46 a month, or $38 a month when you pay $456 for the year. Everything costs $99 a month, or $79 a month when you pay $948 for the year. The price does not rise with your list. Flodesk stopped selling Lite, Pro and the older tiered plans on 10 November 2026, so ignore guides that show them."
      ],
      [
        "Flodesk pricing per month against yearly",
        "Twelve monthly Email payments come to $552. The yearly price is $456, so you save $96. For Everything, the totals are $1,188 and $948, a difference of $240. Monthly billing is safer for a short launch. If you expect to send for ten months or more, the annual plan is already the cheaper choice."
      ],
      [
        "Nonprofit and student prices",
        "Flodesk says it has no special nonprofit discount on paid plans. Nonprofits can use the new member offer, and eligible groups can send tax exemption documents. We found no student price. A small charity that only collects sign-ups can stay on the Free plan and pay for Email when its first campaign is ready."
      ],
      [
        "Cancelling, refunds and old plans",
        "Open Plan and billing to cancel or downgrade. You then move to the free plan, and your forms keep collecting subscribers. Flodesk's help centre asks you to raise a billing problem within 30 days of the billing date. Members on an older tiered plan should be careful. If you cancel and return, you must choose one of the new plans."
      ],
      [
        "Is Flodesk better than Mailchimp?",
        "It depends on list size. Flodesk charges the same for 500 or 50,000 subscribers, so it can suit a large list. With a very small list, a tool that prices by contact may cost less. Compare the price for your present list and for the list you expect in a year. Also count users, because Flodesk Email includes only one seat."
      ],
      [
        "Do not pay for Everything too early",
        "Everything adds checkouts, sales pages, payment plans and two team seats. It costs $492 more per year than Email on annual billing. If your shop already runs on Shopify, you can connect it to Flodesk and stay on Email. Move up when you plan to sell directly through Flodesk pages, not only because the plan name sounds complete."
      ]
    ],
    "redeem": [
      "Start the 14-day trial without a card and build one real email.",
      "Choose Email or Everything by asking if you will sell through Flodesk.",
      "Compare the yearly total with any new member offer shown at checkout.",
      "Note the full renewal price and cancel in Plan and billing before the date if needed."
    ],
    "eligibility": [
      [
        "First-year offer",
        "New Flodesk users only. One offer per person, with no stacking."
      ],
      [
        "Nonprofits",
        "No special discount on paid plans, but the new member offer is open to them."
      ],
      [
        "Free plan",
        "Forms, landing pages and link in bio, with no subscriber limit."
      ]
    ],
    "troubleshooting": [
      [
        "You cannot find the Lite or Pro plan",
        "Flodesk no longer sells them. New and returning members choose between Email and Everything."
      ],
      [
        "Your emails stopped after the trial",
        "The account moves to the Free plan when the trial ends. Choose Email to send campaigns again."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Email at $456 a year and Everything at $948 a year, with 2 months free compared with monthly billing.",
      "On 2026-12-28, Flodesk's help centre described a 25% first-year discount for new users that cannot be combined with other codes."
    ],
    "faqs": [
      [
        "Is there a Flodesk discount code for 2026?",
        "Flodesk's help centre describes a 25% first-year offer with a code for new users. We had not confirmed it in a cart on 28 December 2026, so we do not print the code here. Annual billing gives 2 months free without any code."
      ],
      [
        "Can I get a Flodesk discount code for life?",
        "We found no lifetime discount on Flodesk's current pages. The new member offer covers the first year only. The lasting saving is annual billing, at $456 a year for Email or $948 a year for Everything."
      ],
      [
        "Is there a free version of Flodesk?",
        "Yes. The Free plan includes forms, landing pages and link in bio pages with no subscriber limit. To keep sending email campaigns, you need the Email plan or higher. A 14-day trial lets you test paid features first."
      ],
      [
        "Did Flodesk pricing change?",
        "Yes. On 10 November 2026, Flodesk replaced its tiered plans for new buyers with two flat plans, Email and Everything. Existing members can have older plans, but a person who cancels and returns must choose a new one."
      ]
    ],
    "sources": [
      {
        "label": "Flodesk pricing",
        "url": "https://flodesk.com/pricing"
      },
      {
        "label": "Flodesk discounts and partner links",
        "url": "https://help.flodesk.com/en/articles/7639297"
      },
      {
        "label": "Flodesk nonprofit policy",
        "url": "https://help.flodesk.com/en/articles/4292161"
      },
      {
        "label": "Flodesk new plans explained",
        "url": "https://help.flodesk.com/en/articles/14551297"
      }
    ]
  },
  {
    "slug": "livechat-inc",
    "name": "LiveChat",
    "url": "https://www.livechat.com/pricing/",
    "searchTitle": "LiveChat Discount: Yearly Prices and Nonprofit Help",
    "meta": "LiveChat discount guide: save up to 24% with yearly billing, ask about nonprofit and school pricing, and avoid extra AI resolution costs.",
    "intro": "LiveChat is customer chat software for business websites. New customers now buy it under the name Text, from the same company, with new plans and AI features.",
    "summary": "Pay yearly only for users you are sure about, check your AI resolution needs, and ask for a nonprofit or education price before you choose a plan.",
    "best": "The best LiveChat discount is yearly billing, which the pricing page says can save up to 24%. Essential costs $19 per user a month billed yearly, or $25 billed monthly. It suits a small team that will keep the same number of users all year. Nonprofits and schools should ask for an additional discount first. Plans renew automatically, and downgrades start at the next renewal.",
    "related": ["tidio", "intercom", "zendesk", "helpcrunch"],
    "profile": {
      "isNew": false,
      "categorySlug": "crm-sales",
      "pricingModel": "Free Trial",
      "description": "LiveChat is customer chat software for business websites, now sold to new customers as Text with AI agents and a shared inbox.",
      "features": [
        "Website chat widget",
        "Shared inbox and tickets",
        "AI agent replies",
        "Proactive campaigns",
        "Shopify selling tools"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save up to 24% with yearly billing",
        "terms": "Essential is $19 per user a month billed yearly, against $25 monthly. Growth is $79 against $99. You pay for 12 months upfront.",
        "sourceUrl": "https://www.livechat.com/pricing/"
      },
      {
        "type": "Nonprofit discount",
        "saving": "Additional nonprofit discount on request",
        "terms": "The pricing page says nonprofits can ask the team about additional discounts before choosing a plan. It gives no public percentage.",
        "sourceUrl": "https://www.livechat.com/pricing/"
      },
      {
        "type": "Education offer",
        "saving": "Additional discount for educational institutions on request",
        "terms": "For schools and other educational institutions, not for individual students. Contact the team before you choose a plan.",
        "sourceUrl": "https://www.livechat.com/pricing/"
      }
    ],
    "options": [
      [
        "Essential",
        "Small teams that need chat and an inbox",
        "$19 per user a month billed yearly, or $25 monthly"
      ],
      [
        "Growth",
        "Teams that need reports, supervision and more AI",
        "$79 per user a month billed yearly, or $99 monthly"
      ],
      [
        "Enterprise",
        "Companies that need SSO, audit logs and custom AI",
        "Custom quote"
      ],
      [
        "Free trial",
        "Testing chat on a real website",
        "14 days, no credit card"
      ]
    ],
    "sections": [
      [
        "LiveChat pricing per user",
        "You pay for each user. On yearly billing, three people on Essential cost $57 a month, while three on Growth cost $237 a month. The jump is large, so check which Growth features you need. Growth adds chat supervision, team reports and unlimited chat history. If your team only answers visitors and creates tickets, Essential may be enough."
      ],
      [
        "Yearly or monthly: the sum for one user",
        "One Essential user costs $228 for a year on yearly billing. Twelve monthly payments of $25 make $300, so the difference is $72. For Growth, the totals are $948 and $1,188, a difference of $240. Choose monthly billing for seasonal staff. A yearly seat that stays empty for four months costs more than it saves."
      ],
      [
        "Nonprofit, school and startup prices",
        "The current pricing page invites nonprofits and educational institutions to ask about additional discounts. Do this before you choose a plan, and have proof of your status ready. An old LiveChat nonprofit page gives more generous terms, but check them with the team because the plans have changed. Startups get the normal 14-day trial. We found no startup price."
      ],
      [
        "Cancelling and refunds",
        "You can ask to cancel at any time, and the account stays active until the end of the paid period. LiveChat's help pages say processed payments are not refunded. That matters most with yearly billing. If you reduce the number of users, the change starts at your next renewal, with no credit for the unused part."
      ],
      [
        "LiveChat vs Zendesk and Tidio",
        "LiveChat puts website chat first and prices each user. Zendesk is worth comparing when email tickets are most of your work. Tidio is a natural option for a small online shop. Before you decide, count users, monthly chats and the questions you expect AI to answer. These three numbers change the bill more than a coupon would."
      ],
      [
        "Watch the AI resolution limit",
        "Essential includes 10 AI resolutions a month, and Growth includes 200. An extra package of 50 costs $49.50. Suppose one person on monthly billing needs 200. Essential plus four packages costs $223, while Growth costs $99. Packages are not added automatically at the limit, but one that you add is charged again at each renewal until you reduce it."
      ]
    ],
    "redeem": [
      "Start the 14-day trial and count the people who really answer chats.",
      "Check how many questions the AI agent resolves during the trial.",
      "If you are a nonprofit or school, ask for a discount before choosing a plan.",
      "Choose monthly or yearly billing, then set a reminder to reduce users or cancel before renewal."
    ],
    "eligibility": [
      [
        "Yearly price",
        "Open to all Essential and Growth customers who pay for 12 months upfront."
      ],
      [
        "Nonprofits and education",
        "Institutions must contact the team. No fixed rate is published."
      ],
      [
        "Older LiveChat plans",
        "Existing customers have a separate pricing page. Text AI features are not part of older LiveChat plans."
      ]
    ],
    "troubleshooting": [
      [
        "You see Text, not LiveChat, on the price page",
        "Text is the newer product from the same team. Existing customers can follow the link for LiveChat pricing."
      ],
      [
        "AI replies stop near the end of the month",
        "Check your included resolutions. Compare the cost of extra packages with the price of Growth."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Essential at $19 and Growth at $79 per user a month billed yearly, or $25 and $99 billed monthly.",
      "On 2026-12-28, the pricing page listed an extra package of 50 AI resolutions at $49.50."
    ],
    "faqs": [
      [
        "Is there a LiveChat promo code?",
        "We found no working public code to list on 28 December 2026. The saving to use is yearly billing, which cuts Essential from $25 to $19 per user a month. Nonprofits and schools can ask the team for more."
      ],
      [
        "Is LiveChat free for a website?",
        "No permanent free plan is shown on the pricing page. There is a 14-day free trial without a credit card. After that, the lowest price is $19 per user a month billed yearly, or $25 billed monthly."
      ],
      [
        "LiveChat vs Text: what is the difference?",
        "Text is the newer product from the team behind LiveChat, HelpDesk and ChatBot. New customers see Text plans with AI agents. People who already have LiveChat are sent to a separate pricing page for their plans."
      ],
      [
        "Is LiveChat a bot or a CRM?",
        "LiveChat is mainly chat and ticket software for a team. The Text plans add an AI agent that can answer common questions. It is not a full CRM, but it can send contact details from a chat to tools such as HubSpot."
      ]
    ],
    "sources": [
      {
        "label": "LiveChat pricing",
        "url": "https://www.livechat.com/pricing/"
      },
      {
        "label": "LiveChat subscription policy",
        "url": "https://www.livechat.com/help/livechat-subscription-policy/"
      },
      {
        "label": "LiveChat for education",
        "url": "https://www.livechat.com/solutions/education/"
      }
    ]
  },
  {
    "slug": "pixieset",
    "name": "Pixieset",
    "url": "https://pixieset.com/pricing/",
    "searchTitle": "Pixieset Discount: Annual, Suite and $20 Referral Offer",
    "meta": "Pixieset discount guide for photographers: lower annual prices, up to 37% off with the Suite, $20 off through a referral, and free plan limits.",
    "intro": "Pixieset gives photographers client galleries, a print store, a website and booking tools. You can buy these separately or together, and that choice decides most of your cost.",
    "summary": "Start free, then compare one product with the Suite. New users can also join through a friend's link for $20 off the first paid plan.",
    "best": "The best Pixieset discount is the Suite, which the pricing page says can save up to 37% when you need several Pixieset products. If you only deliver photos, choose annual billing on Client Gallery instead: Basic is $8 a month billed annually, or $10 monthly. A new user can also get $20 off through a referral link. Pixieset does not refund cancelled plans, so check the renewal date.",
    "related": ["zenfolio", "pixpa", "squarespace", "wix"],
    "profile": {
      "isNew": true,
      "categorySlug": "design",
      "pricingModel": "Freemium",
      "description": "Pixieset is a platform for photographers to deliver galleries, sell prints, build a website and manage bookings.",
      "features": [
        "Client photo galleries",
        "Online print store",
        "Photographer websites",
        "Booking and invoices",
        "Mobile photo albums"
      ]
    },
    "savings": [
      {
        "type": "Bundle discount",
        "saving": "Up to 37% off with the Pixieset Suite",
        "terms": "The Suite joins Client Gallery, Website, Store, Studio Manager and Pocket Albums. The saving is compared with buying the products separately.",
        "sourceUrl": "https://pixieset.com/pricing-suite/"
      },
      {
        "type": "Annual billing",
        "saving": "Basic at $8 a month billed annually, or $10 monthly",
        "terms": "Plus is $16 against $20, Pro is $24 against $30, and Ultimate is $40 against $50. The lower price needs payment for the year.",
        "sourceUrl": "https://pixieset.com/pricing/"
      },
      {
        "type": "Organization offer",
        "saving": "$20 off a first paid plan through a referral",
        "terms": "The new customer must join through a member's link or invitation and must not have had a Pixieset account before. The member receives a $20 credit.",
        "sourceUrl": "https://blog.pixieset.com/blog/pixieset-referral-program/"
      }
    ],
    "options": [
      [
        "Client Gallery Free",
        "Testing galleries with a small number of photos",
        "$0 with 3 GB and a 15% store commission"
      ],
      [
        "Client Gallery Basic",
        "Small jobs and commission-free print sales",
        "$8 a month billed annually, or $10 monthly"
      ],
      [
        "Client Gallery Pro",
        "Regular work with 1,000 GB and RAW uploads",
        "$24 a month billed annually, or $30 monthly"
      ],
      [
        "Suite Starter",
        "Galleries, website and studio tools together",
        "$28 a month billed annually, or $35 monthly"
      ]
    ],
    "sections": [
      [
        "Pixieset pricing for client galleries",
        "Storage is the main difference between plans. Free has 3 GB, Basic has 10 GB, Plus has 100 GB and Pro has 1,000 GB. Ultimate has unlimited photo storage. On annual billing, they cost $0, $8, $16, $24 and $40 a month. Before you pay, add up the size of the galleries that clients still need. Old jobs may belong on your own backup drive."
      ],
      [
        "Pixieset pricing per month and per year",
        "Basic costs $96 for a year on annual billing, against $120 in monthly payments. Plus is $192 against $240, and Pro is $288 against $360. So the yearly choice saves $24, $48 or $72. If you photograph weddings for only one season, count your paid months first. Nine months of Basic at $10 costs $90, which is less than the full annual price."
      ],
      [
        "When the Suite costs less",
        "Suite Starter is $28 a month billed annually and has 100 GB for galleries. Client Gallery Plus has the same gallery storage for $16. The extra $12 a month pays for the website and studio tools. That is a fair choice if you would otherwise buy them separately. If you already have a website you like, keep the gallery plan alone."
      ],
      [
        "Student and military discount",
        "We found no student or military price on Pixieset's pages. A student can still sign up through a friend's referral link, begin on the Free plan and get $20 off a first paid plan. The friend gets a $20 credit. You must be new to Pixieset, so use the link when you create the account. The terms set a time limit for buying, so check it."
      ],
      [
        "Renewal, cancelling and refunds",
        "Open Billing, choose Change Plan and then Cancel Subscription. With a yearly plan, you can stop at once or keep access until the cycle ends. Choose the second option to use the time you paid for. Pixieset says it does not issue refunds for cancellations. If you change between paid plans, unused time becomes credit for the new plan."
      ],
      [
        "Free plan commission against Basic",
        "The Free plan takes 15% of store sales. Basic takes no commission and costs $8 a month on annual billing. If you sell more than about $54 of prints a month, Basic is cheaper than the commission. Zenfolio is a useful alternative to compare if print sales are your main income. Compare print costs too, not only the plan price."
      ]
    ],
    "redeem": [
      "Ask a Pixieset member for a referral link before you create any account.",
      "Start on the Free plan and check how much storage one normal job needs.",
      "Compare a single gallery plan with the Suite on the same billing period.",
      "Choose annual or monthly billing, save the renewal date, and cancel in Billing if your season ends."
    ],
    "eligibility": [
      [
        "Referral offer",
        "People who have never created a Pixieset account and who join through a member's link or invitation."
      ],
      [
        "Annual price",
        "Open to all paid Client Gallery and Suite customers."
      ],
      [
        "Students and military",
        "No special price was found on the pages we read."
      ]
    ],
    "troubleshooting": [
      [
        "The $20 referral discount is missing",
        "Check if you had an account before or joined without the link. Contact support before you pay."
      ],
      [
        "Your storage is full",
        "Download and back up finished galleries, then remove old ones before you move to a larger plan."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Client Gallery Basic at $8, Plus at $16, Pro at $24 and Ultimate at $40 a month billed annually.",
      "On 2026-12-28, the Free plan listed 3 GB of photo storage and a 15% commission on store sales."
    ],
    "faqs": [
      [
        "Is there a Pixieset discount code?",
        "We found no working public code to list on 28 December 2026. New users can get $20 off through a member's referral link, and annual billing lowers Basic from $10 to $8 a month. Codes from a photographer's store are for prints, not for your plan."
      ],
      [
        "Is Pixieset free?",
        "Yes, there is a free plan. Client Gallery Free includes 3 GB of photo storage and up to 3 albums. Store sales on that plan have a 15% commission, while the paid gallery plans are commission-free."
      ],
      [
        "Is there a Pixieset student discount?",
        "We found no student discount on Pixieset's pages. Sign up through a member's referral link, start on the Free plan, and get $20 off a first paid plan if you meet the referral terms. Ask support if your school needs several accounts."
      ],
      [
        "How much is a Pixieset website?",
        "Pixieset sells website plans separately and also includes a website in the Suite. Suite Starter is $28 a month billed annually. Check the website pricing page in your own currency, then compare it with the Suite if you also need galleries."
      ]
    ],
    "sources": [
      {
        "label": "Pixieset gallery pricing",
        "url": "https://pixieset.com/pricing/"
      },
      {
        "label": "Pixieset Suite pricing",
        "url": "https://pixieset.com/pricing-suite/"
      },
      {
        "label": "Pixieset referral program",
        "url": "https://blog.pixieset.com/blog/pixieset-referral-program/"
      },
      {
        "label": "Managing a Pixieset subscription",
        "url": "https://help.pixieset.com/hc/en-us/articles/115003816812-Managing-your-Pixieset-subscription"
      }
    ]
  },
  {
    "slug": "sellfy",
    "name": "Sellfy",
    "url": "https://sellfy.com/pricing/",
    "searchTitle": "Sellfy Discount: Save 25% Yearly and Check Sales Limits",
    "meta": "Sellfy discount guide: save 25% with yearly billing, test the store free for 14 days, and see how the yearly sales limit changes your cost.",
    "intro": "Sellfy lets creators sell downloads, subscriptions, merch and physical products from one store. It charges a flat plan price, and each plan has a yearly sales limit.",
    "summary": "Test the store for 14 days, choose a plan by expected yearly sales, and pay yearly once the store has real buyers.",
    "best": "The best Sellfy discount is yearly billing, which the pricing page says saves 25%. Starter costs $22 a month on yearly billing, or $29 monthly, and covers up to $10,000 in sales per year. It suits a creator who already has buyers and expects to sell all year. Sellfy takes no transaction fee. Cancel before renewal, because help pages say later cancellations are not refunded.",
    "related": ["payhip", "shopify", "thrivecart", "samcart"],
    "profile": {
      "isNew": false,
      "categorySlug": "ecommerce",
      "pricingModel": "Free Trial",
      "description": "Sellfy is an online store builder for creators who sell downloads, subscriptions, merch and physical products.",
      "features": [
        "Digital product sales",
        "Print-on-demand merch",
        "Subscription products",
        "Email marketing",
        "Coupons and sales tools"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save 25% with yearly billing",
        "terms": "Starter is $22 a month instead of $29, Business is $59 instead of $79, and Premium is $119 instead of $159. The year is paid upfront.",
        "sourceUrl": "https://sellfy.com/pricing/"
      }
    ],
    "options": [
      [
        "Starter",
        "New sellers with up to $10,000 in sales per year",
        "$22 a month billed yearly, or $29 monthly"
      ],
      [
        "Business",
        "Stores that need upsells and cart recovery",
        "$59 a month billed yearly, or $79 monthly"
      ],
      [
        "Premium",
        "Larger stores that want priority support",
        "$119 a month billed yearly, or $159 monthly"
      ],
      [
        "High-volume offer",
        "Stores above $200,000 in sales per year",
        "Contact Sellfy"
      ]
    ],
    "sections": [
      [
        "Sellfy pricing by yearly sales",
        "Choose the plan by sales first. Starter covers up to $10,000 a year, Business up to $50,000 and Premium up to $200,000. All three have a 0% transaction fee, but PayPal or Stripe still charges for payments. Business also adds upsells, cart abandonment emails and affiliate tools. Starter already includes unlimited products, email marketing and coupon codes for your customers."
      ],
      [
        "Yearly billing worked out",
        "Starter costs $264 for a year on yearly billing. Twelve monthly payments of $29 come to $348, so you save $84. Business is $708 against $948, a saving of $240. Premium is $1,428 against $1,908, a saving of $480. Start with one or two monthly payments if you have not sold anything yet. You can move to yearly later."
      ],
      [
        "Student, nonprofit and creator offers",
        "We found no student or nonprofit price on Sellfy's pages. Sellfy has a small first-payment offer for viewers of its video channel, and some member invite pages offer $15 off a first subscription. Check which one the checkout accepts, and compare it with yearly billing. The yearly saving is larger on every plan than $15."
      ],
      [
        "Sellfy refund and cancellation",
        "The pricing page promises a full refund within 30 days from your upgrade. Sellfy's older terms say fees are not refundable, so keep a copy of the guarantee. Cancel under Account and Billing, then contact support for the refund. After the first 30 days, the store stays open until the paid period ends, without a refund."
      ],
      [
        "Sellfy vs Gumroad and Payhip",
        "Sellfy asks for a fixed monthly cost, even in a month without sales. Gumroad and Payhip are worth comparing if your sales are small or irregular, because a fee per sale can be easier to carry than a subscription. Sellfy becomes more attractive when you sell each month and also want merch, email and downloads in one place."
      ],
      [
        "What happens above the sales limit",
        "The limit does not close your store. Sellfy says it may charge 2% on sales above it. For example, $5,000 over the Starter limit could cost $100. Moving from Starter to Business costs $444 more per year on yearly billing. Sellfy also says it does not force you to upgrade. So a small excess may not justify the larger plan."
      ]
    ],
    "redeem": [
      "Start the 14-day trial without a card and publish one real product.",
      "Estimate your sales for the next year and match them to a plan limit.",
      "Switch the pricing page to Yearly and check the full amount before paying.",
      "Save the 30-day refund date and the renewal date, and cancel in Billing if the store does not work."
    ],
    "eligibility": [
      [
        "Yearly saving",
        "Open to every Starter, Business and Premium customer."
      ],
      [
        "Refund",
        "Within 30 days from your upgrade, according to the pricing page."
      ],
      [
        "High-volume sellers",
        "Stores with more than $200,000 in sales per year can ask for an offer."
      ]
    ],
    "troubleshooting": [
      [
        "A code from a creator's store fails on your plan",
        "Codes made by Sellfy sellers work only on their own products. They do not reduce the Sellfy subscription."
      ],
      [
        "Your sales pass the plan limit",
        "The store keeps selling. Compare the possible 2% charge with the cost of the next plan, then contact support."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Starter at $22, Business at $59 and Premium at $119 a month billed yearly.",
      "On 2026-12-28, Sellfy listed yearly sales limits of $10,000, $50,000 and $200,000 for its three plans."
    ],
    "faqs": [
      [
        "Is there a Sellfy coupon code for a plan?",
        "Sellfy publishes a small first-payment offer for its video channel viewers. We had not confirmed a code in a cart on 28 December 2026, so none is printed here. Yearly billing saves 25% and needs no code."
      ],
      [
        "Is Sellfy free to use?",
        "No, there is no permanent free plan on the pricing page. You can use a 14-day trial without a card. After that, Starter is $22 a month billed yearly, or $29 a month on monthly billing."
      ],
      [
        "How do I create a promo code in Sellfy?",
        "Go to Marketing, then Coupons and Discounts, and add a new coupon. You can choose the products, the dates and the number of uses. Coupons do not stack with a product sale, so a buyer gets only one discount."
      ],
      [
        "Sellfy vs Shopify: which is cheaper?",
        "It depends on your apps and product type. Sellfy includes email marketing, downloads and subscriptions in every plan, starting at $22 a month billed yearly. Shopify suits a larger physical store. Add any paid apps before you compare."
      ]
    ],
    "sources": [
      {
        "label": "Sellfy pricing",
        "url": "https://sellfy.com/pricing/"
      },
      {
        "label": "Sellfy billing help",
        "url": "https://docs.sellfy.com/article/129-how-to-manage-your-subscription-and-billing"
      },
      {
        "label": "Sellfy discounts feature",
        "url": "https://sellfy.com/features/discounts/"
      },
      {
        "label": "Sellfy facts and limits",
        "url": "https://sellfy.com/ai-info/"
      }
    ]
  },
  {
    "slug": "paid-memberships-pro",
    "name": "Paid Memberships Pro",
    "url": "https://www.paidmembershipspro.com/pricing/",
    "searchTitle": "Paid Memberships Pro Discount: Free Plugin or Annual Plan",
    "meta": "Paid Memberships Pro discount guide: start with the free plugin, save about 2 months with annual billing, and check the 100-day refund rule.",
    "intro": "Paid Memberships Pro, or PMPro, is a WordPress plugin for selling memberships. The core plugin is free, so the first question is if you need a paid plan at all.",
    "summary": "Build your site with the free plugin first. Pay for Standard when you need a premium add-on or support, and choose annual billing if the site will stay.",
    "best": "The best Paid Memberships Pro discount is annual billing, which the pricing page says saves about 2 months. Standard is $499 a year, or $49 a month. Many small sites can pay nothing, because the core plugin and 30 add-ons are free. Standard suits owners who need premium add-ons and support. The terms say your renewal price stays the same while the membership remains active.",
    "related": ["memberpress", "wishlist-member", "easy-digital-downloads", "lifterlms"],
    "profile": {
      "isNew": true,
      "categorySlug": "ecommerce",
      "pricingModel": "Freemium",
      "description": "Paid Memberships Pro is a WordPress plugin for selling memberships, protecting content and taking recurring payments.",
      "features": [
        "Unlimited membership levels",
        "Content protection",
        "Recurring payments",
        "Free and premium add-ons",
        "Hosted Max option"
      ]
    },
    "savings": [
      {
        "type": "Annual billing",
        "saving": "Save about 2 months with annual payment",
        "terms": "Standard is $499 a year or $49 a month. Max is $1,490 a year or $149 a month. The annual amount is charged at once.",
        "sourceUrl": "https://www.paidmembershipspro.com/pricing/"
      },
      {
        "type": "Bundle discount",
        "saving": "All 54 premium add-ons included in Standard",
        "terms": "One Standard plan covers every premium add-on, technical support and a licence key for 1 site. You do not choose add-ons one by one.",
        "sourceUrl": "https://www.paidmembershipspro.com/pricing/"
      }
    ],
    "options": [
      [
        "Free",
        "People who can set up and host WordPress themselves",
        "$0 with 30 free add-ons"
      ],
      [
        "Standard",
        "One self-hosted site that needs premium add-ons and support",
        "$49 a month, or $499 a year"
      ],
      [
        "Max",
        "Owners who want hosting, security and setup help included",
        "$149 a month, or $1,490 a year"
      ],
      [
        "Max 2x",
        "Busy sites with 1,000 to 5,000 orders a month",
        "$299 a month, or $2,990 a year"
      ]
    ],
    "sections": [
      [
        "Is Paid Memberships Pro free?",
        "The core plugin is free to download and has no limit on membership levels. You also get 30 free add-ons and the Memberlite theme. The free option does not include technical support or the 54 premium add-ons. Make a list of the features your members need, then check each one in the add-on library. You may find that everything is already free."
      ],
      [
        "Paid Memberships Pro pricing by month and year",
        "Twelve monthly payments for Standard total $588. The annual price is $499, so you save $89. For Max, the totals are $1,788 and $1,490, a difference of $298. For Max 2x, they are $3,588 and $2,990, a difference of $598. Monthly billing can work for a short project, such as a site you are building for a client."
      ],
      [
        "The Stripe fee on free sites",
        "PMPro's comparison pages mention a 2% transaction fee when a site uses Stripe Connect without an active paid licence. There is no such fee with your own Stripe API keys. At 2%, a site with $1,000 in monthly sales would pay $20. Stripe's normal processing cost is separate. Check your gateway settings before you buy a plan only to remove the fee."
      ],
      [
        "Nonprofit, association and student prices",
        "We found no nonprofit or student discount on PMPro's pages, although it names associations as a main use. A small club can start with the free plugin and a normal WordPress host. If volunteers do not have time for updates and backups, compare the price of Max with your present hosting, security and developer bills."
      ],
      [
        "100-day refund and renewal",
        "Paid plans have a 100-day money-back guarantee for a single payment. The terms describe a 15% admin fee on refunds of annual renewals, while the pricing page does not mention it. So do not wait for the renewal charge. Cancel from your Account page before the date. The plan stays active until the end of the paid period."
      ],
      [
        "Paid Memberships Pro vs MemberPress",
        "PMPro has a free version that you can test for as long as you need. That is a clear advantage for a new membership site with no income. MemberPress has no free version, but it is worth comparing if you plan to pay from the start. Compare the second-year price of both, plus the number of sites on one licence."
      ]
    ],
    "redeem": [
      "Install the free plugin and create one test membership level.",
      "List the premium add-ons you need, then choose Standard only if the free ones are not enough.",
      "Compare the monthly and annual totals on the pricing page.",
      "Keep the receipt, note the 100-day refund date, and cancel before renewal if the site closes."
    ],
    "eligibility": [
      [
        "Free plugin",
        "Anyone with a self-hosted WordPress site."
      ],
      [
        "Standard licence",
        "Includes a licence key for 1 site."
      ],
      [
        "Refund",
        "One payment made within the last 100 days. Ask through the contact form."
      ]
    ],
    "troubleshooting": [
      [
        "A premium add-on will not update",
        "Check that the licence key is active and entered on the correct site. Standard covers 1 site."
      ],
      [
        "A discount code page shows settings, not a deal",
        "PMPro has a feature for making codes for your own members. Those help pages are not offers for the plugin."
      ]
    ],
    "notes": [
      "The pricing page (reviewed 2026-12-28) lists Standard at $49 a month or $499 a year, and Max at $149 a month or $1,490 a year.",
      "On 2026-12-28, PMPro listed 30 free add-ons, 54 premium add-ons and a 100-day money-back guarantee."
    ],
    "faqs": [
      [
        "Is there a Paid Memberships Pro discount code?",
        "We found no working code on 28 December 2026. PMPro pages still mention FIRSTYEAR50, but the PMPro checkout told us it expired on 26 June 2026. Annual billing saves about 2 months and needs no code."
      ],
      [
        "Can I download Paid Memberships Pro for free?",
        "Yes. The core plugin is a free download, and it comes with access to 30 free add-ons. You need your own WordPress hosting. Technical support and the 54 premium add-ons start with the Standard plan."
      ],
      [
        "Does Paid Memberships Pro have a free trial?",
        "It has something more useful than a short trial: a free plugin with no end date. If you buy a paid plan, you can ask for a refund of one payment within 100 days."
      ],
      [
        "Will my Paid Memberships Pro price go up at renewal?",
        "The terms say the renewal price is fixed at checkout for as long as the membership stays active. If you cancel and come back later, you may have to pay the current list price instead."
      ]
    ],
    "sources": [
      {
        "label": "Paid Memberships Pro pricing",
        "url": "https://www.paidmembershipspro.com/pricing/"
      },
      {
        "label": "Paid Memberships Pro terms",
        "url": "https://www.paidmembershipspro.com/terms-of-service/"
      },
      {
        "label": "PMPro and MemberPress compared",
        "url": "https://www.paidmembershipspro.com/pmpro-vs-memberpress/"
      },
      {
        "label": "PMPro refund guarantee",
        "url": "https://www.paidmembershipspro.com/refunds-100-money-back-guarantee/"
      }
    ]
  },
];

export const VERIFIED_DECEMBER_DISCOUNT_ENTRIES_39: DiscountGuideEntry[] = entries.map(entry => ({ ...entry, reviewedAt: REVIEWED_AT }));
