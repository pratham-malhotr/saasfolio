import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CouponCode } from "@/components/deals/CouponCode";
import { codeReports, type CodeFeedbackCounts } from "@/lib/server/code-feedback";
import { communityCodeHref, type CommunityCode } from "@/lib/community-codes";

const readableDate = (value: string) => {
  const time = Date.parse(value.length === 10 ? `${value}T00:00:00Z` : value);
  return Number.isFinite(time) ? new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(time) : value;
};

/** Visitor-submitted codes listed by the automated review. */
export function CommunityCodes({ brand, slug, codes, feedback, heading: Heading = "h3" }: { brand: string; slug: string; codes: CommunityCode[]; feedback: CodeFeedbackCounts; heading?: "h2" | "h3" }) {
  if (!codes.length) return null;
  const CardHeading = Heading === "h2" ? "h3" : "h4";
  return <section id="visitor-codes" className="space-y-4 scroll-mt-28" aria-labelledby="visitor-codes-heading">
    <Heading id="visitor-codes-heading" className="font-display text-xl font-bold text-white">Codes shared by visitors</Heading>
    <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">Visitors submitted these {brand} codes. Each one says whether our automatic check found it on a published page. {brand} decides whether a code applies to your account and plan. Buttons use SaaSFolio&apos;s own link, which may earn us a commission.</p>
    <div className="grid gap-4 md:grid-cols-2">
      {codes.map(item => <div key={item.id} data-visitor-code="" className="min-w-0 space-y-4 rounded-xl border border-[var(--market-line)] bg-[var(--market-surface)] p-6">
        <CardHeading className="break-words font-display text-lg font-bold text-white">{item.summary}</CardHeading>
        <div className="rounded-xl border border-white/10 bg-black/30 p-4">
          <CouponCode code={item.code} toolSlug={item.toolSlug} reports={codeReports(feedback, item.code)} note={`Confirm the final price at ${brand} checkout before you pay.`} />
        </div>
        {item.terms && <p className="break-words text-sm leading-relaxed text-zinc-300">{item.terms}</p>}
        <p className="text-sm text-zinc-400">{item.expirationDate ? <>Expires <time dateTime={item.expirationDate}>{readableDate(item.expirationDate)}</time></> : "No expiry date given"}</p>
        <p className="break-words text-xs text-zinc-400">{item.evidence === "unconfirmed" ? <><strong className="font-semibold text-amber-200">Not confirmed</strong>: we did not find this code on a published page</> : <>Found on {item.evidenceHost}</>} · checked <time dateTime={item.lastCheckedAt}>{readableDate(item.lastCheckedAt)}</time> · not tested at checkout</p>
        <a href={communityCodeHref(slug)} target="_blank" rel="sponsored nofollow noopener noreferrer" className="market-button market-button-secondary">Use code at {brand} <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>)}
    </div>
  </section>;
}

/** nofollow: the brand parameter would otherwise add one crawlable URL per brand. */
export function ShareCodeLink({ brand, slug }: { brand: string; slug: string }) {
  return <p className="text-sm text-zinc-400"><Link prefetch={false} rel="nofollow" href={`/submit/offer?brand=${slug}`} className="text-[#C6FF3D] underline">Have a {brand} code? Share it</Link></p>;
}
