"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Copy, Loader2, XCircle } from "lucide-react";
import { ServiceNotice } from "@/components/forms/ServiceNotice";
import { BrandPicker, type BrandOption } from "@/components/submit/BrandPicker";
import { CodeStatusForm, LiveReviewStatus, submitFieldClass as fieldClass } from "@/components/submit/CodeReviewStatus";
import { ApiError, apiRequest } from "@/lib/api-client";
import type { CodeReviewStatus } from "@/lib/community-codes";
import { SUPPORT_EMAIL_HREF } from "@/lib/site-contact";

type Receipt = { id: string; email: string; code: string; brand: BrandOption; review: CodeReviewStatus };

const today = () => new Date().toISOString().slice(0, 10);

export function CodeSubmissionForm({ brands, partnerSlugs, initialBrand, serviceStatus }: {
  brands: BrandOption[]; partnerSlugs: string[]; initialBrand?: BrandOption; serviceStatus: "loading" | "available";
}) {
  const [brand, setBrand] = useState(initialBrand);
  const [codeType, setCodeType] = useState("coupon");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ message: string; field?: string; emailHref?: string }>();
  const [receipt, setReceipt] = useState<Receipt>();
  const [copyStatus, setCopyStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const partner = Boolean(brand && partnerSlugs.includes(brand.slug));
  const referralBlocked = partner && codeType === "referral";
  const ready = serviceStatus === "available";

  // Move keyboard and screen-reader users to the receipt that replaced the form.
  useEffect(() => { if (receipt?.id) heading.current?.focus(); }, [receipt?.id]);

  function fail(message: string, field: string) {
    setError({ message, field });
    document.getElementById(field)?.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !ready) return;
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) || "").trim();
    if (!brand) return fail("Choose a brand from the list.", "code-brand");
    if (referralBlocked) return fail(`Personal referral codes are not accepted for ${brand.name}.`, "code-type");
    if (value("expirationDate") && value("expirationDate") < today()) return fail("Choose an expiry date that has not passed, or leave it blank.", "code-expiry");
    const email = value("founderEmail");
    const payload = {
      kind: "submission", submissionType: "code", toolSlug: brand.slug, code: value("code"), codeType,
      discountPercentage: Number(value("discountPercentage") || 0), discountDescription: value("discountDescription"),
      terms: value("terms"), expirationDate: value("expirationDate"), sourceUrl: value("sourceUrl"),
      founderEmail: email, consent: data.get("consent") === "on", companyWebsite: value("companyWebsite"),
    };
    setBusy(true); setError(undefined);
    try {
      const result = await apiRequest<{ id: string; review?: CodeReviewStatus }>("/api/inquiries", payload);
      setReceipt({ id: result.id, email, code: payload.code, brand, review: result.review || { decision: "checking", reason: "Your code is saved and waiting for its automatic check." } });
    } catch (failure) {
      // A storage outage must not lose what was typed: carry it into an email.
      const outage = !(failure instanceof ApiError) || failure.status >= 500;
      const body = `Brand: ${brand.name}\nCode: ${payload.code}\nSaving: ${payload.discountDescription}\nPercent off: ${payload.discountPercentage || "not stated"}\nTerms: ${payload.terms}\nExpiry: ${payload.expirationDate}\nPublished at: ${payload.sourceUrl}`;
      setError({
        message: failure instanceof ApiError ? failure.message : "Your code could not be sent. Check your connection and try again.",
        emailHref: outage ? `${SUPPORT_EMAIL_HREF}?subject=${encodeURIComponent(`Discount code for ${brand.name}`)}&body=${encodeURIComponent(body)}` : undefined,
      });
    } finally { setBusy(false); }
  }

  const outcome = receipt?.review.decision;
  if (receipt) return <>
    <section aria-labelledby="code-received" className="mx-auto max-w-2xl space-y-5 rounded-3xl border border-[#C6FF3D]/25 bg-[#10130b] p-6 sm:p-10">
      {outcome === "declined" || outcome === "withdrawn" ? <XCircle className="h-10 w-10 text-rose-300" aria-hidden="true" /> : outcome === "approved" ? <CheckCircle2 className="h-10 w-10 text-[#C6FF3D]" aria-hidden="true" /> : <Clock className="h-10 w-10 text-amber-300" aria-hidden="true" />}
      <h2 id="code-received" ref={heading} tabIndex={-1} className="break-words font-display text-2xl font-bold text-white outline-none sm:text-3xl">{outcome === "declined" || outcome === "withdrawn" ? `Your ${receipt.brand.name} code was not accepted` : outcome === "approved" ? `Your ${receipt.brand.name} code was approved` : `Your ${receipt.brand.name} code is being checked`}</h2>
      <p className="break-words text-sm leading-relaxed text-zinc-400"><code className="break-all font-mono text-[#C6FF3D]">{receipt.code}</code> {outcome === "declined" || outcome === "withdrawn" ? "was not added as a visitor code. The reason is below." : <>{outcome === "approved" ? "will appear" : "is reviewed automatically. If approved, it appears"} on the <Link prefetch={false} href={`/tools/${receipt.brand.slug}`} className="text-[#C6FF3D] underline">{receipt.brand.name} page</Link>, which can take up to an hour to refresh.</>}</p>
      <LiveReviewStatus receipt={receipt.id} email={receipt.email} initial={receipt.review} onDecision={review => setReceipt(current => current && { ...current, review })} />
      <div className="rounded-xl border border-white/15 bg-black/30 p-4">
        <p className="text-xs text-zinc-400">Receipt</p>
        <p className="mt-1 break-all font-mono text-sm text-white" data-code-receipt="">{receipt.id}</p>
        <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(receipt.id); setCopyStatus("Receipt copied."); } catch { setCopyStatus("Select the receipt above and copy it manually."); } }} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-[#C6FF3D]"><Copy className="h-4 w-4" aria-hidden="true" />Copy receipt</button>
        <p role="status" className="text-xs text-zinc-400">{copyStatus}</p>
        <p className="mt-1 text-xs text-zinc-400">Keep it to check this submission later with your email address.</p>
      </div>
      <button type="button" onClick={() => { setReceipt(undefined); setCopyStatus(""); setCodeType("coupon"); requestAnimationFrame(() => document.getElementById("code-value")?.focus()); }} className="min-h-11 rounded-xl border border-white/20 px-5 py-2.5 text-sm text-zinc-200">Submit another code</button>
    </section>
    <CodeStatusForm />
  </>;

  const described = (field: string, hint?: string) => [error?.field === field && "code-form-error", hint].filter(Boolean).join(" ") || undefined;

  return <>
    <noscript><p className="mb-6 rounded-xl border border-white/15 p-4 text-sm text-zinc-300">Enable JavaScript to use this form, or <a href={`${SUPPORT_EMAIL_HREF}?subject=${encodeURIComponent("Discount code submission")}`} className="text-[#C6FF3D] underline">send the code by email</a>.</p></noscript>
    <form method="post" action="/api/inquiries" onSubmit={submit} aria-label="Share a discount code" aria-busy={busy} className="space-y-6">
      <ServiceNotice status={serviceStatus} />
      <fieldset disabled={busy || !ready} className="min-w-0 space-y-6 rounded-3xl border border-white/10 bg-[#09090C] p-5 sm:p-8">
        <legend className="sr-only">Discount code details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="min-w-0 text-sm text-zinc-300">
            <label htmlFor="code-brand">Brand <span aria-hidden="true">*</span></label>
            <BrandPicker id="code-brand" brands={brands} value={brand} onChange={next => { setBrand(next); setError(undefined); }} invalid={error?.field === "code-brand"} describedBy={described("code-brand")} className={fieldClass} />
          </div>
          <label className="min-w-0 text-sm text-zinc-300" htmlFor="code-value">Discount code <span aria-hidden="true">*</span>
            <input id="code-value" name="code" required minLength={3} maxLength={40} pattern="[A-Za-z0-9_\-]+" title="Use 3 to 40 letters, numbers, hyphens or underscores" autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="e.g. SAVE20" className={`${fieldClass} font-mono`} /></label>
          <label className="min-w-0 text-sm text-zinc-300" htmlFor="code-type">Type of code
            <select id="code-type" value={codeType} onChange={event => { setCodeType(event.target.value); setError(undefined); }} aria-invalid={referralBlocked || undefined} aria-describedby={described("code-type", referralBlocked ? "code-type-note" : undefined)} className={fieldClass}>
              <option value="coupon">Coupon or promo code</option>
              <option value="discount">Other discount code</option>
              <option value="referral">Personal referral code</option>
            </select></label>
          <label className="min-w-0 text-sm text-zinc-300" htmlFor="code-percent">Percent off (optional)
            <input id="code-percent" name="discountPercentage" type="number" inputMode="numeric" min={0} max={100} step={1} aria-describedby="code-percent-hint" className={fieldClass} />
            <span id="code-percent-hint" className="mt-2 block text-xs text-zinc-400">Leave blank if the offer states no percentage.</span></label>
        </div>
        <p id="code-type-note" role="status" className={referralBlocked ? "text-sm text-rose-300" : "sr-only"}>{referralBlocked ? `SaaSFolio is a ${brand!.name} partner, so personal referral codes are not accepted for it. Public coupon and promo codes are welcome.` : ""}</p>
        <label className="block text-sm text-zinc-300" htmlFor="code-description">What does the code give? <span aria-hidden="true">*</span>
          <input id="code-description" name="discountDescription" required minLength={5} maxLength={300} placeholder="e.g. 20% off the first year of an annual plan" className={fieldClass} /></label>
        <label className="block text-sm text-zinc-300" htmlFor="code-terms">Terms and restrictions (optional)
          <textarea id="code-terms" name="terms" rows={2} maxLength={500} placeholder="e.g. New customers only, annual billing" className={fieldClass} /></label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="min-w-0 text-sm text-zinc-300" htmlFor="code-expiry">Expiry date (optional)
            <input id="code-expiry" name="expirationDate" type="date" aria-invalid={error?.field === "code-expiry" || undefined} aria-describedby={described("code-expiry")} className={`${fieldClass} [color-scheme:dark]`} /></label>
          <label className="min-w-0 text-sm text-zinc-300" htmlFor="code-source">Page where the code is published (recommended)
            <input id="code-source" name="sourceUrl" type="url" pattern="https://.*" title="Use a link that starts with https://" maxLength={2000} placeholder="https://" aria-describedby="code-source-hint" className={fieldClass} />
            <span id="code-source-hint" className="mt-2 block text-xs text-zinc-400">Codes are much easier to confirm with a link to the provider&apos;s own page. We never show this link.</span></label>
        </div>
        <label className="block text-sm text-zinc-300" htmlFor="code-email">Your email <span aria-hidden="true">*</span>
          <input id="code-email" name="founderEmail" type="email" required maxLength={254} autoComplete="email" aria-describedby="code-email-hint" className={fieldClass} />
          <span id="code-email-hint" className="mt-2 block text-xs text-zinc-400">Needed to look up your submission. It is never shown publicly.</span></label>
        <div className="hidden" aria-hidden="true"><label>Leave this field empty<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"><input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#C6FF3D]" /><span>I can share this code publicly and agree to the <Link href="/terms" className="text-zinc-200 underline">terms</Link> and <Link href="/privacy" className="text-zinc-200 underline">privacy policy</Link>.</span></label>
      </fieldset>
      <div className="space-y-2 rounded-xl border border-white/15 bg-white/[0.03] p-4 text-sm leading-relaxed text-zinc-300" data-code-disclosure="">
        <p><strong className="text-white">Before you submit</strong></p>
        <ul className="list-disc space-y-1 pl-5 text-zinc-400">
          <li>Your code is checked automatically and may be declined. Approval means it was found on a published page; it does not verify that it works at checkout.</li>
          <li>Any link to the brand is replaced by SaaSFolio&apos;s own link, which may earn SaaSFolio a commission. You are not paid for sharing a code.</li>
          <li>Personal referral codes are not accepted for brands SaaSFolio partners with.</li>
        </ul>
      </div>
      {error && <div id="code-form-error" role="alert" className="rounded-xl border border-rose-400/30 p-4 text-sm text-rose-300"><p>{error.message}</p>{error.emailHref && <p className="mt-2 text-zinc-300">You can also <a href={error.emailHref} className="text-[#C6FF3D] underline">send these details by email</a>.</p>}</div>}
      <button type="submit" disabled={busy || !ready} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#C6FF3D] px-7 py-4 font-semibold text-black transition hover:bg-[#d7ff77] disabled:opacity-60">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <ArrowRight className="h-4 w-4" aria-hidden="true" />}{busy ? "Sending your code…" : "Submit code for checking"}</button>
    </form>
    <CodeStatusForm />
  </>;
}
