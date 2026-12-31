"use client";

import { useState } from "react";
import { SITE_URL } from "@/lib/seo";

/** Optional badge for a listed brand's own website. The link is nofollow, as Google asks for widget links. */
export function BrandBadge({ brand }: { brand?: string }) {
  const [copied, setCopied] = useState(false), [failed, setFailed] = useState(false);
  const href = `${SITE_URL}/brands${brand ? `?q=${encodeURIComponent(brand)}` : ""}`;
  const code = `<a href="${href.replace(/'/g, "%27")}" rel="nofollow"><img src="${SITE_URL}/brand/listed-on-saasfolio.svg" alt="Listed on SaaSFolio" width="200" height="48"></a>`;
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied(true); } catch { setFailed(true); }
  }
  return <div className="mt-4 space-y-3 rounded-xl border border-white/15 bg-black/30 p-4 text-sm text-zinc-300">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/brand/listed-on-saasfolio.svg" alt="Listed on SaaSFolio" width={200} height={48} />
    <p>Show your visitors where you are listed. Paste this code into your website. It is optional and does not affect your listing.</p>
    <code className="block break-all rounded-lg bg-black/40 p-3 text-xs text-zinc-200">{code}</code>
    <button type="button" onClick={() => void copy()} className="rounded-xl bg-[#C6FF3D] px-4 py-2 font-semibold text-black">{copied ? "Copied" : "Copy badge code"}</button>
    {failed && <p role="alert" className="text-rose-300">Copy did not work. Select the code above instead.</p>}
  </div>;
}
