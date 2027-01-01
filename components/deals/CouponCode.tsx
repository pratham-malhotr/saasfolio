"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { OfferIcon } from "@/components/deals/OfferIcon";
import { CodeFeedback, type CodeReports } from "@/components/deals/CodeFeedback";
import { countOwn, trackProductEvent } from "@/lib/client-analytics";

export function CouponCode({ code, toolSlug, reports, feedback = true, note = "This code is source-reported; acceptance has not been tested at checkout." }: { code: string; toolSlug: string; reports?: CodeReports; /** Long lists leave "Did this code work?" to the brand page. */ feedback?: boolean; note?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
      countOwn("code_copy", toolSlug);
      trackProductEvent("coupon_copy", { result: "copied" });
    } catch { setStatus("manual"); trackProductEvent("coupon_copy", { result: "manual" }); }
  }
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center justify-center gap-3">
      <code className="select-all break-all rounded-xl border border-[#C6FF3D]/50 bg-black px-6 py-4 font-mono text-2xl font-bold text-[#C6FF3D]">{code}</code>
      <button type="button" onClick={copy} data-copy-state={status} className="market-coupon-copy flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-3 font-bold text-black" aria-label="Copy coupon code">
        {status === "copied" ? <Check className="h-4 w-4" /> : <OfferIcon name="copy" />}
        {status === "copied" ? "Copied" : "Copy code"}
      </button>
    </div>
    <p role="status" className="text-sm text-zinc-400"><span key={status} className={status === "idle" ? undefined : "market-copy-feedback"}>{status === "copied" ? "Code copied. Paste it at the provider’s checkout and confirm the final price." : status === "manual" ? "Clipboard access is unavailable. Select the code above and copy it manually." : note}</span></p>
    {feedback && <CodeFeedback toolSlug={toolSlug} code={code} reports={reports} />}
  </div>;
}
