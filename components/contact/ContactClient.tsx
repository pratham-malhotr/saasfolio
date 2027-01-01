"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { apiRequest } from "@/lib/api-client";
import { SUPPORT_EMAIL, SUPPORT_EMAIL_HREF } from "@/lib/site-contact";
import { useServiceAvailability } from "@/lib/use-service-availability";

const FAQS = [
  { q: "How quickly do you check a submitted code?", a: "The check is automatic and starts right away. If we can't find the code on a published page, we look again over the next few days and email you the result." },
  { q: "Is it free to list my software?", a: "Yes. Add your brand on the Submit page. We check your website automatically and email you when it is approved or declined." },
  { q: "A code didn't work. What should I do?", a: "Send us the page address and the code. Tell us which plan you chose and what the checkout said. Never send card details or passwords." },
  { q: "Can I suggest a buying guide?", a: "Yes. Send the topic, your sources and what you tested yourself. We read every suggestion before we publish anything." },
];
const field = "w-full min-h-11 rounded-xl border border-[var(--market-line-strong)] bg-[var(--market-bg-deep)] px-4 py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-[#C6FF3D] focus:outline-none";
const label = "mb-1.5 block text-sm font-semibold text-zinc-200";

export default function ContactPage({ initialReport }: { initialReport?: { subject: string; message: string; offerSlug?: string; brandSlug?: string; department?: string } }) {
  const { available: serviceAvailable } = useServiceAvailability("formsConfigured");
  const contactEmailHref = `${SUPPORT_EMAIL_HREF}?subject=${encodeURIComponent(initialReport?.subject || "Question for SaaSFolio")}&body=${encodeURIComponent(initialReport?.message || "")}`;
  const [formData, setFormData] = useState({ name: "", email: "", department: initialReport?.department || "support", subject: initialReport?.subject || "", message: initialReport?.message || "" });
  const [receipt, setReceipt] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (key: keyof typeof formData) => (event: { target: { value: string } }) => setFormData(current => ({ ...current, [key]: event.target.value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const honeypot = new FormData(event.currentTarget).get("companyWebsite");
    setBusy(true); setError("");
    try {
      const result = await apiRequest<{ id: string }>("/api/inquiries", { kind: "contact", ...formData, reportOffer: initialReport?.offerSlug, reportBrand: initialReport?.brandSlug, companyWebsite: honeypot });
      setReceipt(result.id);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Your message could not be sent."); }
    finally { setBusy(false); }
  }

  return <div className="market-page">
    <header className="market-intro"><div className="market-shell market-intro-inner"><div>
      <p className="market-eyebrow"><Mail size={15} aria-hidden="true" /> Contact</p>
      <h1>Ask us anything</h1>
      <p>Questions about a code, a correction, your brand&apos;s listing or a partnership all reach the same inbox: <a href={SUPPORT_EMAIL_HREF} className="break-all text-[#C6FF3D] underline">{SUPPORT_EMAIL}</a>.</p>
    </div></div></header>

    <div className="market-shell grid items-start gap-10 pb-20 pt-6 lg:grid-cols-[1.4fr_1fr]">
      <section aria-labelledby="contact-form-title" className="rounded-2xl border border-[var(--market-line)] bg-[var(--market-surface)] p-5 sm:p-8">
        <h2 id="contact-form-title" className="mb-5 font-display text-2xl font-bold text-white">Send a message</h2>
        {receipt ? <div role="status" className="space-y-4 text-zinc-300">
          <p className="flex items-center gap-2 font-semibold text-white"><CheckCircle2 className="h-5 w-5 text-[#C6FF3D]" aria-hidden="true" /> We got your message</p>
          <p>We will reply to {formData.email}. Your reference is <code className="break-all text-zinc-100">{receipt}</code>.</p>
          <button type="button" onClick={() => setReceipt("")} className="market-button market-button-secondary">Send another message</button>
        </div> : serviceAvailable ? <form id="contact-form" onSubmit={handleSubmit} className="scroll-mt-28 space-y-5" aria-busy={busy}><fieldset className="space-y-5">
          <legend className="sr-only">Your message</legend>
          {initialReport && <p className="rounded-xl border border-[#C6FF3D]/20 bg-[#C6FF3D]/5 p-4 text-sm text-zinc-300">The listing details are filled in below. Add what happened and your contact details. Do not include passwords or card numbers.</p>}
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
          <input name="companyWebsite" aria-label="Leave this field empty" tabIndex={-1} autoComplete="off" className="hidden" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="form-name" className={label}>Your name</label><input id="form-name" type="text" required minLength={2} maxLength={100} autoComplete="name" value={formData.name} onChange={set("name")} className={field} /></div>
            <div><label htmlFor="form-email" className={label}>Your email</label><input id="form-email" type="email" required maxLength={254} autoComplete="email" value={formData.email} onChange={set("email")} className={field} /></div>
            <div><label htmlFor="form-department" className={label}>What is it about?</label><select id="form-department" value={formData.department} onChange={set("department")} className={field}>
              <option value="support">A code, a page or a question</option>
              <option value="partners">My brand, an offer or a partnership</option>
              <option value="editorial">A correction or a guide idea</option>
              <option value="security">A security problem</option>
            </select></div>
            <div><label htmlFor="form-subject" className={label}>Subject</label><input id="form-subject" type="text" required minLength={3} maxLength={200} value={formData.subject} onChange={set("subject")} className={field} /></div>
          </div>
          <div><label htmlFor="form-message" className={label}>Your message</label><textarea id="form-message" rows={6} required minLength={10} maxLength={8000} value={formData.message} onChange={set("message")} className={field} /></div>
          <button type="submit" disabled={busy} className="market-button market-button-primary"><Send size={16} aria-hidden="true" /> {busy ? "Sending…" : "Send message"}</button>
        </fieldset></form> : <div id="contact-form" data-contact-email-fallback="" className="scroll-mt-28 space-y-5">
          <p className="text-sm leading-relaxed text-zinc-300">Email us at <a href={contactEmailHref} className="break-all text-[#C6FF3D] underline">{SUPPORT_EMAIL}</a>. If it is about an offer, include the page address and what the seller&apos;s site says now.</p>
          {initialReport && <div className="space-y-3 rounded-xl border border-[#C6FF3D]/20 bg-[#C6FF3D]/5 p-4 text-sm text-zinc-300">
            <p>The email draft includes the affected listing. Add what happened before sending.</p>
            <p className="font-semibold text-white">{initialReport.subject}</p>
            <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed">{initialReport.message}</pre>
          </div>}
          <a href={contactEmailHref} data-contact-email-draft="" className="market-button market-button-primary"><Mail size={16} aria-hidden="true" /> Open email draft</a>
        </div>}
      </section>

      <section aria-labelledby="contact-questions" className="space-y-3">
        <h2 id="contact-questions" className="font-display text-2xl font-bold text-white">Quick answers</h2>
        {FAQS.map(faq => <details key={faq.q} className="rounded-xl border border-[var(--market-line)] bg-[var(--market-surface)] p-4">
          <summary className="cursor-pointer font-semibold text-white">{faq.q}</summary>
          <p className="pt-3 text-sm leading-relaxed text-zinc-400">{faq.a}</p>
        </details>)}
        <p className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm text-[#C6FF3D]"><Link href="/submit" className="underline">Add your brand</Link><Link href="/submit/offer" className="underline">Share a code</Link><Link href="/editorial-policy" className="underline">How we check offers</Link></p>
      </section>
    </div>
  </div>;
}
