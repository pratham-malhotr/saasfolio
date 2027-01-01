"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import Script from "next/script";
import Link from "next/link";
import { analyticsConsent, CONSENT_KEY, publicAnalyticsPath } from "@/lib/analytics-policy.mjs";
import { analyticsEvent, countOwn } from "@/lib/client-analytics";

const measurementId = process.env.NEXT_PUBLIC_GA_ID || "G-7G7TJJENC0";
const validId = /^G-[A-Z0-9]+$/.test(measurementId);
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: `ga-disable-${string}`]: boolean | undefined } }
type TagWindow = Window;
function privacySignal() { return navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true; }
const reportVitals: Parameters<typeof useReportWebVitals>[0] = metric => {
  if (!["LCP", "CLS", "INP", "FCP", "TTFB"].includes(metric.name) || !Number.isFinite(metric.value)) return;
  analyticsEvent("web_vital", { metric_name: metric.name, value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value), metric_rating: metric.rating, navigation_type: metric.navigationType });
};
export function ConsentAnalytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [initialized, setInitialized] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [settings, setSettings] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastPage = useRef("");
  useReportWebVitals(reportVitals);
  const counted = useRef("");
  useEffect(() => {
    const visible = publicAnalyticsPath(path);
    if (!visible || counted.current === visible) return;
    counted.current = visible;
    countOwn("page_view", visible);
  }, [path]);
  useEffect(() => {
    function sync() {
      let stored = null;
      try { stored = analyticsConsent(localStorage.getItem(CONSENT_KEY)); } catch { /* storage can be blocked */ }
      setChoice(privacySignal() ? false : stored); setInitialized(true);
    }
    const open = () => setSettings(true);
    sync(); window.addEventListener("storage", sync); window.addEventListener("saasfolio:privacy-settings", open);
    return () => { window.removeEventListener("storage", sync); window.removeEventListener("saasfolio:privacy-settings", open); };
  }, []);
  // Re-check the browser's privacy signal at render time as well as in sync():
  // Global Privacy Control and Do Not Track always override a stored "allow".
  const enabled = validId && initialized && choice === true && !privacySignal() && Boolean(publicAnalyticsPath(path));
  useEffect(() => {
    const target = window as TagWindow;
    target[`ga-disable-${measurementId}`] = !enabled;
    if (!enabled) return;
    if (!target.gtag) {
      target.dataLayer = target.dataLayer || [];
      // The tag consumes array-like arguments objects.
      // Google consumes an arguments object, rather than a rest-parameter array.
      // eslint-disable-next-line prefer-rest-params
      target.gtag = function () { target.dataLayer!.push(arguments); };
      target.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      target.gtag("js", new Date());
      target.gtag("config", measurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: `${location.origin}${publicAnalyticsPath(path)}`, page_title: publicAnalyticsPath(path), page_referrer: "" });
    }
    target.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  }, [enabled, path]);
  useEffect(() => {
    if (!enabled || !loaded) { lastPage.current = ""; return; }
    if (lastPage.current !== path) { analyticsEvent("page_view", { page_path: path }); lastPage.current = path; }
    const click = (action: MouseEvent) => {
      const link = action.target instanceof Element ? action.target.closest<HTMLAnchorElement>('a[href^="/go/"]') : null;
      const slug = link?.getAttribute("href")?.slice(4);
      if (slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) analyticsEvent("offer_open", { offer_slug: slug });
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [enabled, loaded, path]);
  useEffect(() => { if (settings) dialog.current?.showModal(); else dialog.current?.close(); }, [settings]);
  function choose(allowed: boolean) {
    const effective = allowed && !privacySignal();
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ version: 1, allowed: effective, at: Date.now() })); } catch { /* denied storage keeps analytics off */ }
    setChoice(effective); setSettings(false);
    const target = window as TagWindow;
    target[`ga-disable-${measurementId}`] = !effective;
    if (!effective) {
      target.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.trim().split("=")[0];
        if (!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) continue;
        for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname.replace(/^www\./, "")}`]) document.cookie = `${name}=; max-age=0; path=/${domain}; SameSite=Lax`;
      }
    }
  }
  const buttons = <div className="site-consent-actions"><button type="button" onClick={() => choose(false)}>Decline analytics</button><button type="button" onClick={() => choose(true)}>Allow analytics</button></div>;
  return <>
    {enabled && <Script id="consented-google-analytics" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="lazyOnload" onReady={() => setLoaded(true)} />}
    {initialized && choice === null && <section data-analytics-banner="" aria-label="Analytics preferences" className="site-consent fixed inset-x-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-[90] p-3 shadow-xl sm:bottom-4 sm:left-auto sm:right-4 sm:max-w-md sm:p-4"><p className="mb-2 text-sm">Optional analytics help improve SaaSFolio. <Link href="/privacy#analytics" className="underline">Privacy details</Link></p>{buttons}</section>}
    <dialog ref={dialog} aria-labelledby="privacy-title" onCancel={() => setSettings(false)} onClose={() => setSettings(false)} className="site-consent m-auto max-w-lg p-6 backdrop:bg-black/75"><h2 id="privacy-title" className="text-xl font-bold mb-3">Privacy preferences</h2><p className="text-sm mb-5">Essential account and security storage stays enabled. Optional Google Analytics measures public pages, offer clicks and loading performance. We respect browser Do Not Track and Global Privacy Control signals.</p>{buttons}<button type="button" className="underline text-sm mt-5" onClick={() => setSettings(false)}>Close preferences</button></dialog>
  </>;
}
