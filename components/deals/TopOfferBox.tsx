import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CouponCode } from "@/components/deals/CouponCode";
import { CodeAlertForm } from "@/components/deals/CodeAlertForm";
import type { CodeReports } from "@/components/deals/CodeFeedback";
import type { TopOffer } from "@/lib/brand-discounts";
import { currentCartTest } from "@/lib/offer-links";

const LABEL = { partner: "Our partner code", code: "Best code right now", saving: "Best saving right now", free: "Ways to start free", none: "No discount right now" } as const;
const readable = (value: string) => new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(Date.parse(value));

/** One offer, one price, one check date and one button, at the top of every brand page. */
export function TopOfferBox({ top, brand, slug, href, rel, partner, reports, moreCodes }: {
  top: TopOffer; brand: string; slug: string; href: string; rel: string; partner: boolean; reports?: CodeReports; moreCodes: number;
}) {
  const tested = Boolean(top.offer && currentCartTest(top.offer));
  return <section aria-labelledby="discount-summary-heading" className="discount-guide-summary top-offer" data-top-offer={top.kind} {...(top.kind === "partner" ? { "data-partner-code": "" } : {})}>
    <p className="top-offer-label">{LABEL[top.kind]}{tested && <span><CheckCircle2 size={14} aria-hidden="true" /> Cart-tested</span>}</p>
    <h2 id="discount-summary-heading">{top.headline}</h2>
    {top.before && top.after && <p className="top-offer-price"><s>{top.before}</s> <strong>{top.after}</strong></p>}
    {top.code && <CouponCode code={top.code} toolSlug={slug} reports={reports} note={top.detail} />}
    {!top.code && <p>{top.detail}</p>}
    <a href={href} target="_blank" rel={rel} className="market-button market-button-primary" {...(partner ? { "data-partner-link": "" } : {})}>
      {top.code ? `Use it at ${brand}` : top.kind === "none" ? `See ${brand} prices` : `Get it at ${brand}`} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
    {top.checkedAt && <p className="top-offer-checked">{tested ? "Tested" : "Source checked"} <time dateTime={top.checkedAt}>{readable(top.checkedAt)}</time>{moreCodes > 0 && <> · <a href="#coupon-codes">{moreCodes} more {moreCodes === 1 ? "code" : "codes"}</a></>}</p>}
    {!top.code && <CodeAlertForm brand={brand} slug={slug} />}
  </section>;
}
