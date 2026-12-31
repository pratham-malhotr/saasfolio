"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Copy, Globe2, MailCheck, RefreshCw } from "lucide-react";
import { BrandBadge } from "@/components/brands/BrandBadge";
import { apiRequest } from "@/lib/api-client";

type Verification = { dnsName: string; dnsValue: string; approved: boolean; status?: "checked" | "record_not_found" | "declined"; reason?: string };

function CopyValue({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return <div className="rounded-lg border border-white/10 bg-black/40 p-3">
    <div className="flex items-center justify-between gap-3"><span className="text-xs text-zinc-400">{label}</span>
      <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-[#C6FF3D]" onClick={async () => { try { await navigator.clipboard.writeText(value); setCopied(true); } catch { /* user can select manually */ } }}>
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />{copied ? "Copied" : "Copy"}</button></div>
    <code className="mt-1 block break-all text-sm text-white">{value}</code>
  </div>;
}

/** The automatic listing path shown right after a brand is submitted. */
export function BrandVerifySteps({ receipt, email, brand }: { receipt: string; email: string; brand: string }) {
  const [verification, setVerification] = useState<Verification>();
  const [unavailable, setUnavailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = (first: boolean) => apiRequest<Verification>("/api/brands/verify", { receipt, email, action: "instructions" })
      .then(result => {
        if (!active) return;
        // Later loads only report a decision, so they never clear a check the visitor started.
        if (first || result.approved || result.status === "declined") setVerification(result);
        if (result.approved || result.status === "declined") timers.forEach(clearTimeout);
      })
      .catch(() => { if (active && first) setUnavailable(true); });
    // The first automatic check usually finishes within a minute.
    const timers = [12_000, 30_000, 60_000].map(wait => setTimeout(() => void load(false), wait));
    void load(true);
    return () => { active = false; timers.forEach(clearTimeout); };
  }, [receipt, email]);

  async function check() {
    setBusy(true); setError("");
    try { setVerification(await apiRequest<Verification>("/api/brands/verify", { receipt, email, action: "verify" })); }
    catch (failure) { setError(failure instanceof Error ? failure.message : "The domain could not be checked. Try again shortly."); }
    finally { setBusy(false); }
  }

  if (unavailable) return null;
  if (!verification) return <p className="mt-6 text-sm text-zinc-400" role="status">Preparing your verification record…</p>;
  if (verification.approved) return <div className="mt-6 rounded-xl border border-[#C6FF3D]/40 bg-[#C6FF3D]/10 p-4 text-sm text-white" role="status">
    <CheckCircle2 className="mb-2 h-5 w-5 text-[#C6FF3D]" aria-hidden="true" />Approved and added to the brand directory.<BrandBadge brand={brand} /></div>;
  if (verification.status === "declined") return <div className="mt-6 rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-zinc-200" role="status">
    <p className="font-semibold text-white">This brand was not added.</p><p className="mt-1">{verification.reason}</p></div>;

  return <section aria-labelledby="get-listed-title" className="mt-7 space-y-4 rounded-2xl border border-white/15 bg-black/25 p-5">
    <h3 id="get-listed-title" className="font-display text-xl font-bold text-white">We are checking your brand now</h3>
    <p className="text-sm text-zinc-300">The check is automatic and usually takes about a minute. If your website cannot be confirmed at first, we try again over about four days before deciding. The steps below are optional and confirm that you manage the domain.</p>
    <ol className="space-y-4 text-sm text-zinc-300">
      <li className="flex gap-3"><Globe2 className="mt-0.5 h-5 w-5 flex-none text-[#C6FF3D]" aria-hidden="true" /><div className="min-w-0 flex-1 space-y-2">
        <p><strong className="text-white">1. Add this TXT record</strong> in your domain&apos;s DNS settings. It proves you manage the website.</p>
        <CopyValue label="Record name (host)" value={verification.dnsName} />
        <CopyValue label="TXT value" value={verification.dnsValue} />
      </div></li>
      <li className="flex gap-3"><RefreshCw className="mt-0.5 h-5 w-5 flex-none text-[#C6FF3D]" aria-hidden="true" /><p><strong className="text-white">2. We check every hour.</strong> Once the record is live we read your homepage and pricing or documentation page again. You can also check now.</p></li>
      <li className="flex gap-3"><MailCheck className="mt-0.5 h-5 w-5 flex-none text-[#C6FF3D]" aria-hidden="true" /><p><strong className="text-white">3. See the decision.</strong> Your brand is approved or declined automatically. Check it any time with your submission reference.</p></li>
    </ol>
    <button type="button" disabled={busy} onClick={() => void check()} className="rounded-xl bg-[#C6FF3D] px-5 py-3 text-sm font-semibold text-black disabled:opacity-50">{busy ? "Checking…" : "Check my domain now"}</button>
    {verification.status === "record_not_found" && <p role="status" className="text-sm text-zinc-400">The record isn&apos;t visible yet. DNS changes can take up to an hour. We&apos;ll keep checking automatically.</p>}
    {verification.status === "checked" && <p role="status" className="text-sm text-zinc-400">Domain verified, but your website could not be confirmed yet. {verification.reason} We&apos;ll try again automatically.</p>}
    {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
  </section>;
}
