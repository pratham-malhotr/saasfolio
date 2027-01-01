import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BarChart3, Download } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { EDITOR, EDITOR_PATH } from "@/lib/data/authors";
import { absoluteUrl, isoDate, pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, editorId, faqSchema, organizationId, webPageSchema } from "@/lib/structured-data";
import { getSaasDiscountStats } from "@/lib/saas-discount-stats";

const PATH = "/saas-discount-statistics";
const DATASET_PATH = `${PATH}/data.csv`;
const TITLE = "SaaS Discount Statistics: Annual, Student & Startup Offers";
export const revalidate = 3600;

const readable = (date: string) => new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(Date.parse(`${date.slice(0, 10)}T00:00:00Z`));
const percent = (value: number | undefined) => value === undefined ? "n/a" : `${Number.isInteger(value) ? value : value.toFixed(1)}%`;
const dollars = (value: number) => `$${value.toLocaleString("en-US")}`;
const PROGRAM_LABELS: Record<string, string> = {
  "Annual billing": "Annual-billing discount",
  "Organization offer": "Startup, open-source or organization program",
  "Nonprofit discount": "Nonprofit discount",
  "Education offer": "Student or education offer",
  "Team discount": "Team or volume discount",
  "Bundle discount": "Bundle discount",
};

function description() {
  const stats = getSaasDiscountStats();
  return `Original data from ${stats.brands.length} SaaS brands' official pages: ${stats.annual.share}% discount annual billing (median ${percent(stats.annual.median)}), plus student, nonprofit and startup offers.`;
}

export function generateMetadata(): Metadata {
  return pageMetadata({ title: TITLE, description: description(), path: PATH, image: `${PATH}/opengraph-image` });
}

export default function SaasDiscountStatisticsPage() {
  const stats = getSaasDiscountStats();
  const total = stats.brands.length;
  const program = (type: string) => stats.programs.find(entry => entry.type === type)!;
  const startup = program("Organization offer"), nonprofit = program("Nonprofit discount"), education = program("Education offer");
  const updated = stats.reviewWindow?.to;
  const largest = stats.credits.filter(entry => entry.amount === stats.credits[0].amount).map(entry => entry.brand.name);
  const findings = [
    `${stats.annual.share}% of the ${total} brands with a current verified saving discount annual billing. Where the discount is stated as a number (${stats.annual.count} brands), the median is ${percent(stats.annual.median)} and the range runs from ${percent(stats.annual.lowest)} to ${percent(stats.annual.highest)}.`,
    `"Two months free" (16.7%) and 20% are the most common annual offers: ${stats.annual.bands[1].share + stats.annual.bands[2].share}% of numeric annual discounts fall between 15% and 24%.`,
    `${startup.share}% run a startup, open-source or organization program, ${nonprofit.share}% publish a nonprofit discount and ${education.share}% an education offer.`,
    `${stats.multiProgram.share}% offer more than one kind of saving, so the cheapest route depends on who is buying, not only on the plan.`,
    ...(stats.credits[0] ? [`The largest published startup credit ${largest.length > 1 ? "offers are" : "offer is"} up to ${dollars(stats.credits[0].amount)}, from ${largest.join(" and ")}; ${stats.credits.filter(entry => entry.amount >= 100_000).length} programs offer $100,000 or more in credits.`] : []),
  ];
  const faqs = [
    { question: "What is the average SaaS discount for paying annually?", answer: `Across ${stats.annual.count} SaaS brands that state their annual-billing discount as a number, the median is ${percent(stats.annual.median)} and the mean ${percent(stats.annual.mean)}, ranging from ${percent(stats.annual.lowest)} to ${percent(stats.annual.highest)}. "Two months free" equals about 16.7%.` },
    { question: "How many SaaS companies offer student or nonprofit discounts?", answer: `Of ${total} SaaS brands with a current verified saving, ${education.count} (${education.share}%) publish an education or student offer and ${nonprofit.count} (${nonprofit.share}%) a nonprofit discount. Many more handle these requests through sales without publishing terms.` },
    { question: "Which SaaS companies give the most startup credits?", answer: stats.credits.length ? `The largest published programs are ${stats.credits.slice(0, 4).map(entry => `${entry.brand.name} (${dollars(entry.amount)})`).join(", ")}. Amounts are maximums for eligible startups and depend on the provider's approval rules.` : "No startup credit program is currently recorded." },
  ];

  return <article className="market-page">
    <JsonLd data={{
      "@context": "https://schema.org",
      "@graph": [
        { ...webPageSchema(TITLE, description(), PATH), ...(updated ? { dateModified: isoDate(updated) } : {}), author: { "@id": editorId } },
        {
          "@type": "Dataset", "@id": absoluteUrl(`${PATH}#dataset`), name: "SaaSFolio SaaS discount dataset",
          description: `Savings published on the official pages of ${total} SaaS brands: annual-billing discounts, startup, nonprofit, education, team and bundle offers, each with its official source URL and review date.`,
          url: absoluteUrl(PATH), sameAs: "https://github.com/pratham-malhotr/saas-discount-data", creator: { "@id": organizationId }, publisher: { "@id": organizationId }, isAccessibleForFree: true,
          ...(stats.reviewWindow ? { temporalCoverage: `${stats.reviewWindow.from}/${stats.reviewWindow.to}`, dateModified: isoDate(stats.reviewWindow.to) } : {}),
          variableMeasured: ["Saving type", "Annual-billing discount percent", "Startup credit amount (USD)"],
          keywords: ["SaaS discounts", "annual billing discount", "student software discounts", "nonprofit software discounts", "startup credits"],
          distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: absoluteUrl(DATASET_PATH) }],
        },
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SaaS discount statistics", path: PATH }]),
        faqSchema(faqs),
      ],
    }} />
    <header className="market-intro">
      <div className="market-shell market-intro-inner">
        <div>
          <p className="market-eyebrow"><BarChart3 size={15} aria-hidden="true" /> Original research</p>
          <h1>SaaS discount statistics: what {total} software brands offer</h1>
          <p>Every figure below is computed from savings published on the providers&apos; own pricing and program pages and re-checked within the last 30 days. Coupon-site codes and seasonal sales are excluded.</p>
          <p className="mt-3 text-xs text-zinc-400">By <Link href={EDITOR_PATH} rel="author" className="underline">{EDITOR.name}</Link>{updated && <> · Data current to <time dateTime={updated}>{readable(updated)}</time></>} · Recomputed hourly</p>
        </div>
        <a href={DATASET_PATH} className="market-button market-button-secondary" download>Download the data (CSV) <Download size={16} aria-hidden="true" /></a>
      </div>
    </header>

    <div className="market-shell space-y-12 pt-6 pb-16">
      <section id="key-findings" aria-labelledby="key-findings-heading" className="scroll-mt-28 space-y-4 rounded-2xl border border-white/10 bg-[#09090C] p-6">
        <h2 id="key-findings-heading" className="font-display text-2xl font-bold text-white">Key findings</h2>
        <ul className="list-disc space-y-3 pl-5 text-zinc-300">{findings.map(finding => <li key={finding}>{finding}</li>)}</ul>
      </section>

      <section id="saving-types" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">How common each kind of SaaS saving is</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">Share of the {total} brands with at least one current, officially sourced saving. A brand can offer several kinds, so the shares add up to more than 100%.</p>
        <div className="relative overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[520px] text-left text-sm">
          <caption className="sr-only">Number and share of SaaS brands offering each kind of saving</caption>
          <thead className="bg-[#09090C] text-white"><tr><th scope="col" className="p-4">Saving</th><th scope="col" className="p-4">Brands</th><th scope="col" className="p-4">Share</th></tr></thead>
          <tbody className="text-zinc-300">{stats.programs.map(entry => <tr key={entry.type} className="border-t border-white/10"><th scope="row" className="p-4 font-medium">{PROGRAM_LABELS[entry.type]}</th><td className="p-4">{entry.count}</td><td className="p-4">{entry.share}%</td></tr>)}</tbody>
        </table></div>
        <p className="text-sm text-zinc-400">Browse the programs: <Link href="/startup-deals" className="text-[#C6FF3D] underline">startup deals</Link> · <Link href="/student-discounts" className="text-[#C6FF3D] underline">student discounts</Link> · <Link href="/nonprofit-discounts" className="text-[#C6FF3D] underline">nonprofit discounts</Link></p>
      </section>

      <section id="annual-billing" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">How big are SaaS annual-billing discounts?</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">{stats.annual.count} brands state their annual discount as a percentage or as months free. Median {percent(stats.annual.median)}, mean {percent(stats.annual.mean)}. &quot;Up to&quot; figures are counted at the stated maximum, which usually applies to the top plan.</p>
        <div className="relative overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[520px] text-left text-sm">
          <caption className="sr-only">Distribution of annual-billing discounts</caption>
          <thead className="bg-[#09090C] text-white"><tr><th scope="col" className="p-4">Annual discount</th><th scope="col" className="p-4">Brands</th><th scope="col" className="p-4">Share</th></tr></thead>
          <tbody className="text-zinc-300">{stats.annual.bands.map(band => <tr key={band.label} className="border-t border-white/10"><th scope="row" className="p-4 font-medium">{band.label}</th><td className="p-4">{band.count}</td><td className="p-4">{band.share}%</td></tr>)}</tbody>
        </table></div>
        <h3 className="font-display text-lg font-semibold text-white">Largest annual-billing discounts</h3>
        <ol className="grid gap-3 sm:grid-cols-2">{stats.annual.top.map(brand => <li key={brand.slug} className="rounded-xl border border-white/10 px-4 py-3 text-sm">
          <Link prefetch={false} href={`/discounts/${brand.slug}`} className="font-semibold text-[#C6FF3D] hover:underline">{brand.name}</Link>
          <span className="block text-zinc-300">{percent(brand.annualPercent)} with annual billing · {brand.category}</span>
        </li>)}</ol>
      </section>

      {stats.categories.length > 0 && <section id="by-category" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">Annual discounts by software category</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">Categories with at least five brands that state a numeric annual discount.</p>
        <div className="relative overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Median and highest annual-billing discount by category</caption>
          <thead className="bg-[#09090C] text-white"><tr><th scope="col" className="p-4">Category</th><th scope="col" className="p-4">Brands</th><th scope="col" className="p-4">Median</th><th scope="col" className="p-4">Highest</th></tr></thead>
          <tbody className="text-zinc-300">{stats.categories.map(row => <tr key={row.categorySlug} className="border-t border-white/10"><th scope="row" className="p-4 font-medium"><Link prefetch={false} href={`/deals/category/${row.categorySlug}`} className="hover:underline">{row.category}</Link></th><td className="p-4">{row.brands}</td><td className="p-4">{percent(row.median)}</td><td className="p-4">{percent(row.highest)}</td></tr>)}</tbody>
        </table></div>
      </section>}

      {stats.credits.length > 0 && <section id="startup-credits" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">The largest SaaS and cloud startup credits</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">Maximum credits stated in US dollars by startup programs. Approval, eligibility and the amount you receive are set by each provider.</p>
        <div className="relative overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Startup credit programs ranked by maximum published amount</caption>
          <thead className="bg-[#09090C] text-white"><tr><th scope="col" className="p-4">Brand</th><th scope="col" className="p-4">Up to</th><th scope="col" className="p-4">Offer as published</th><th scope="col" className="p-4">Source</th></tr></thead>
          <tbody className="text-zinc-300">{stats.credits.slice(0, 15).map(entry => <tr key={entry.brand.slug} className="border-t border-white/10">
            <th scope="row" className="p-4 font-medium"><Link prefetch={false} href={`/discounts/${entry.brand.slug}`} className="text-[#C6FF3D] hover:underline">{entry.brand.name}</Link></th>
            <td className="p-4">{dollars(entry.amount)}</td><td className="p-4">{entry.saving}</td>
            <td className="p-4"><a href={entry.sourceUrl} rel="nofollow noopener noreferrer" target="_blank" className="underline">Official page ↗</a></td>
          </tr>)}</tbody>
        </table></div>
      </section>}

      <section id="methodology" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">Methodology and limitations</h2>
        <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-zinc-400">
          <li><strong className="text-zinc-200">Sources.</strong> Each saving comes from the provider&apos;s own pricing, startup, education, nonprofit or help page, cited on its <Link href="/discounts" className="text-[#C6FF3D] underline">SaaSFolio guide</Link>. Coupon aggregators, affiliate posts and reviews are not used.</li>
          <li><strong className="text-zinc-200">Freshness.</strong> A brand is included only while its source review is under 30 days old; an automated check re-reads the official pages twice a day. {stats.awaitingReview} of our {stats.guides} guides are currently awaiting re-review and are excluded. Another {stats.withoutSaving} are current but list no saving of the kinds counted here, for example brands whose only offer is a coupon code.</li>
          <li><strong className="text-zinc-200">What counts.</strong> Seasonal sales, unpublished sales-negotiated discounts and coupon codes without an official source are excluded. Free plans and trials are not counted as discounts.</li>
          <li><strong className="text-zinc-200">Sample.</strong> The brands are those SaaSFolio covers with a guide, weighted toward developer, productivity, marketing and design software. They are not a random sample of all SaaS companies.</li>
          <li><strong className="text-zinc-200">Not tested at checkout.</strong> Figures are what providers publish. Eligibility and approval are decided by each provider. See the <Link href="/editorial-policy" className="text-[#C6FF3D] underline">editorial policy</Link>.</li>
        </ul>
      </section>

      <section id="cite" className="scroll-mt-28 space-y-3 rounded-2xl border border-white/10 p-6">
        <h2 className="font-display text-2xl font-bold text-white">Use and cite this data</h2>
        <p className="text-sm leading-relaxed text-zinc-400">The full dataset has one row per saving with its official source URL and review date. Please credit SaaSFolio with a link to this page when you use it.</p>
        <p className="rounded-lg bg-black/40 p-4 font-mono text-xs text-zinc-300">SaaSFolio, &quot;SaaS discount statistics&quot;{updated ? `, data current to ${readable(updated)}` : ""}. {absoluteUrl(PATH)}</p>
        <a href={DATASET_PATH} className="inline-flex items-center gap-2 text-sm text-[#C6FF3D] underline" download>Download the CSV <ArrowUpRight size={14} aria-hidden="true" /></a>
      </section>

      <section id="questions" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">Questions about SaaS discounts</h2>
        {faqs.map(faq => <details key={faq.question} className="rounded-xl border border-[var(--market-line)] bg-[var(--market-surface)] p-5">
          <summary className="cursor-pointer font-semibold text-white">{faq.question}</summary>
          <p className="pt-4 text-sm leading-relaxed text-zinc-400">{faq.answer}</p>
        </details>)}
      </section>
    </div>
  </article>;
}
