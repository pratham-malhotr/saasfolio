import { StaticPageSchema } from "@/components/seo/StaticPageSchema";
import Link from "next/link";
import { EDITOR, EDITOR_PATH, OWNERS_BRIEF_URL } from "@/lib/data/authors";
import { pageMetadata } from "@/lib/seo";
import { getPublishedTools, getPublishedOffers } from "@/lib/published-catalog";

export const metadata = pageMetadata({
  title: "About SaaSFolio: Offer Sources & Editorial Standards",
  description: "How SaaSFolio sources software offers, labels coupon reports, handles expired listings and discloses affiliate links. Read our editorial standards.",
  path: "/about",
});
export const revalidate = 3600;

const standards = [
  { title: "Sources you can inspect", text: "Offer listings identify the recorded source and when it was checked. Vendor-published promotions are distinguished from codes reported by third party coupon publishers. A source check confirms what a page reports; it does not establish that a code works at checkout." },
  { title: "Clear offer types", text: "Coupons, paid-plan offers, free plans, and trials are labeled separately. A standard pricing link does not represent a verified discount. Referral or affiliate tracking alone does not establish a lower price." },
  { title: "Current catalog rules", text: "The current offer catalog excludes source checks older than 14 days, future check dates, and offers whose published expiry has passed. Prices, eligibility, availability, and renewal terms remain subject to the provider. A failed or missing source check does not justify inventing an offer." },
  { title: "Original brand guidance", text: "Brand savings guides explain billing choices, offer restrictions, and how to compare costs. Pricing observations carry their own review date and official source. Observations are removed from display after 30 days until reviewed again; the evergreen guidance remains available." },
];

export default function AboutPage() {
  const tools = getPublishedTools();
  const offers = getPublishedOffers();
  return <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 space-y-12">
      <StaticPageSchema name="About SaaSFolio" description={metadata.description as string} path="/about" />
    <header className="max-w-3xl space-y-5">
      <p className="font-mono text-xs uppercase tracking-widest text-[#C6FF3D]">About SaaSFolio</p>
      <h1 className="font-display font-bold text-4xl sm:text-6xl text-white">SaaS discounts with sources you can check.</h1>
      <p className="text-lg text-zinc-400 leading-relaxed">SaaSFolio is a SaaS discount and software deals directory for founders, creators and teams. Our <Link href="/discounts" className="text-[#C6FF3D] underline">brand discount guides</Link> help you compare savings on beehiiv, Predis.ai, Taplio, Baremetrics and other subscriptions. Each guide explains offer status, eligibility and renewal terms before you visit a provider.</p>
      <p className="text-zinc-400 leading-relaxed">SaaSFolio is run by <Link href={EDITOR_PATH} rel="author" className="text-[#C6FF3D] underline">{EDITOR.name}</Link>, its founder and editor. Pratham also writes <a href={OWNERS_BRIEF_URL} target="_blank" rel="noopener" className="text-[#C6FF3D] underline">The Owner’s Brief</a>, a free newsletter for small business owners that runs on beehiiv.</p>
    </header>
    <div className="grid sm:grid-cols-2 gap-4">
      {[{ count: tools.length, label: "Software profiles with published buying guidance" }, { count: offers.length, label: "Sourced offers for those software profiles" }].map(item => <div key={item.label} className="rounded-2xl border border-white/10 p-6 bg-[#09090C]">
        <p className="font-display text-4xl font-bold text-[#C6FF3D]">{item.count}</p>
        <p className="text-sm text-zinc-400 mt-2">{item.label}</p>
      </div>)}
    </div>
    <section id="standards" className="space-y-6 scroll-mt-28">
      <h2 className="font-display text-3xl font-bold text-white">Our sourcing and editorial standards</h2>
      <p className="text-zinc-400 leading-relaxed">The published collection requires original buying guidance and identifiable sources. A generated catalog record or an automatically fetched offer does not qualify a brand for publication. Read the complete <Link href="/editorial-policy" className="text-[#C6FF3D] underline">editorial method, authorship and correction policy</Link>.</p>
      <div className="grid md:grid-cols-2 gap-5">{standards.map(item => <div key={item.title} className="rounded-2xl border border-white/10 p-6 bg-[#09090C] space-y-3">
        <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
        <p className="text-sm text-zinc-400 leading-relaxed">{item.text}</p>
      </div>)}</div>
    </section>
    <section className="space-y-4 max-w-3xl">
      <h2 className="font-display text-2xl font-bold text-white">What has been tested?</h2>
      <dl className="space-y-4 rounded-2xl border border-white/10 p-6">
        {[{ label: "Official provider source", text: "A provider page describes its own plan or promotion. We record its terms and observation date. The provider still decides account eligibility." }, { label: "Coupon publisher or partner report", text: "A separate publisher reports a code or a partner offer. Its badge, shopper feedback and access requirements belong to that source and are not SaaSFolio checkout evidence." }, { label: "Checkout acceptance", text: "Acceptance requires a test against a particular account, plan, region and billing period. Our current published codes have not completed that test, so we do not label them checkout verified." }].map(item => <div key={item.label}><dt className="font-semibold text-white">{item.label}</dt><dd className="mt-2 text-sm text-zinc-400 leading-relaxed">{item.text}</dd></div>)}
      </dl>
      <p className="text-zinc-400 leading-relaxed">Some coupon codes were applied in a real guest cart, and those listings show the date, plan and totals. Everything else has not been tested through signup or checkout, and we never complete a purchase. A vendor source check and a coupon publisher’s report are recorded as evidence, rather than a guarantee of acceptance. Always confirm the final payable amount and renewal terms with the provider.</p>
      <p className="text-zinc-400 leading-relaxed">We do not publish invented customer ratings or coupon success rates as structured data. Feedback shown during a browser session is not an independently verified measurement of how often a coupon succeeds.</p>
    </section>
    <section className="space-y-4 max-w-3xl">
      <h2 className="font-display text-2xl font-bold text-white">Affiliates and corrections</h2>
      <p className="text-zinc-400 leading-relaxed">Some provider links may earn SaaSFolio a commission. This relationship does not guarantee a promotion, a lower price, or an extended trial. Read the <Link href="/affiliate-disclosure" className="text-[#C6FF3D] underline">affiliate disclosure</Link> for details.</p>
      <p className="text-zinc-400 leading-relaxed">Found an incorrect code, expired promotion, or outdated plan detail? <Link href="/contact" className="text-[#C6FF3D] underline">Contact us</Link> with the listing URL and the provider’s current terms so the information can be reviewed.</p>
    </section>
    <nav aria-label="Explore SaaSFolio" className="flex flex-wrap gap-4 text-sm text-[#C6FF3D]">
      <Link href="/discounts" className="underline">Brand discount guides</Link><Link href="/deals" className="underline">Browse current offers</Link><Link href="/tools" className="underline">Software directory</Link>
    </nav>
  </article>;
}
