import "server-only";
import { Resolver } from "node:dns/promises";
import { CATEGORIES } from "@/lib/catalog-categories";
import { BRAND_PRICING_MODELS, brandDraftFromSubmission } from "@/lib/brand-submission";
import type { BrandDirectoryEntry } from "@/lib/brand-directory";
import { byBrandName } from "@/lib/brand-directory-filter";
import { getPublishedTools } from "@/lib/published-catalog";
import { normalizePublicHttpsUrl } from "@/lib/public-url.mjs";
import { HttpError, email, text } from "@/lib/server/http";
import { pinnedPublicPage } from "@/lib/server/source-fetch.mjs";
import { serviceClient } from "@/lib/server/supabase";
import { brandHost, brandListingsEnabled, brandVerificationSecret, claimToken } from "@/lib/server/brand-verification";
export { brandHost, brandListingsEnabled, brandVerificationEnabled } from "@/lib/server/brand-verification";
import { brandApprovedEmail, sendTransactionalEmail } from "@/lib/server/transactional-email";
import { plainText, robotsAllows } from "@/scripts/lib/offer-sources.mjs";

// Untyped jsonb from Supabase, as the claim code always received it; fields are validated where used.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Inquiry = { updated_at: string; status: string; payload: Record<string, any> | null };
type Database = ReturnType<typeof serviceClient>;

function claimFor(db: Database, secret: string | Buffer, receipt: string, address: string, inquiry: Inquiry | null) {
  const payload = inquiry?.payload;
  const website = normalizePublicHttpsUrl(payload?.websiteUrl);
  if (!inquiry || !payload || payload.submissionType !== "brand" || payload.redacted || !website || inquiry.status === "rejected") return null;
  return { db, inquiry, payload, receipt, address, website, ...claimToken(secret, receipt, address, website) };
}

export async function brandClaim(data: Record<string, unknown>) {
  const secret = brandVerificationSecret();
  if (!brandListingsEnabled() || !secret) throw new HttpError(503, "Online brand verification is temporarily unavailable.");
  const receipt = text(data, "receipt", 36, 36).toLowerCase();
  const address = email(data);
  if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(receipt)) throw new HttpError(400, "Enter the submission reference from your receipt.");
  const db = serviceClient();
  const { data: inquiry, error } = await db.from("inquiries").select("updated_at,status,payload")
    .eq("id", receipt).eq("kind", "submission").eq("email", address).maybeSingle();
  if (error) throw new HttpError(503, "Brand verification is temporarily unavailable.");
  const claim = claimFor(db, secret, receipt, address, inquiry);
  if (!claim) throw new HttpError(404, "No eligible submission matches that reference and email.");
  return claim;
}

type Claim = Awaited<ReturnType<typeof brandClaim>>;

export async function ownsBrandDomain(claim: Claim) {
  const resolver = new Resolver({ timeout: 2500, tries: 1 });
  try {
    const records = await resolver.resolveTxt(`${claim.dnsName}.`);
    return records.some(parts => parts.join("") === claim.dnsValue);
  } catch { return false; }
}

export async function getClaimListing(claim: Claim) {
  const { data, error } = await claim.db.from("brand_listings").select("id,name,hidden_at")
    .eq("inquiry_id", claim.receipt).maybeSingle();
  if (error) throw new HttpError(503, "The listing could not be checked. Please try again.");
  return data?.hidden_at ? null : data;
}

const comparable = (value: string) => value.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** Returns the readable text of both pages when they pass, otherwise null. */
async function checkBrandPages(website: string, source: string, name: string): Promise<string | null> {
  const signal = AbortSignal.timeout(10000);
  const pages = [new URL(website), new URL(source)];
  if (pages[0].pathname === pages[1].pathname && brandHost(website) === brandHost(source)) return null;
  const origins = [...new Set(pages.map(page => page.origin))];
  const policies = await Promise.all(origins.map(origin => pinnedPublicPage(`${origin}/robots.txt`, { signal })));
  if (pages.some(page => {
    const policy = policies[origins.indexOf(page.origin)];
    return policy.status !== 200 ? ![404, 410].includes(policy.status) : !robotsAllows(policy.html, page.pathname + page.search);
  })) return null;
  const [home, details] = await Promise.all(pages.map(page => pinnedPublicPage(page.href, { signal })));
  if (home.status !== 200 || details.status !== 200 || !home.html || !details.html || home.url === details.url) return null;
  if (/just a moment|verify you are human|cf-chl-|captcha challenge|domain (?:is |for )?(?:parked|for sale)|coming soon/i.test(home.html + details.html)) return null;
  const title = plainText(home.html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "");
  const brand = comparable(name);
  const homepageText = plainText(home.html);
  const detailText = plainText(details.html);
  const passes = brand.length >= 3 && ` ${comparable(title)} `.includes(` ${brand} `) && homepageText.length >= 150 &&
    detailText.length >= 250 && comparable(homepageText) !== comparable(detailText) &&
    /\b(?:software|app|workspace|platform|dashboard|integration|api)\b/i.test(homepageText) &&
    /\b(?:pricing|subscription|plans?|documentation|docs|guides?|features|usage|install)\b/i.test(detailText);
  return passes ? `${homepageText} ${detailText}` : null;
}

// Without DNS proof, a listing can still go live automatically, but only for
// low-risk products whose submitted copy is confirmed by the official site.
// Regulated or abuse-prone markets always wait for an editor.
const HIGH_RISK = /\b(?:casinos?|gambling|betting|sportsbooks?|porn\w*|escorts?|crypto|cryptocurrenc(?:y|ies)|bitcoin|blockchain|defi|forex|binary options|perpetual futures|payday)\b/i;
const LINK_OR_ADDRESS = /https?:\/\/|www\.|[\w.+-]+@[\w-]+\.[a-z]{2,}/i;

/** At least half of the tagline's distinctive words must appear on the official pages. */
export function siteConfirmsTagline(tagline: string, siteText: string) {
  const words = [...new Set(comparable(tagline).split(" ").filter(word => word.length >= 5))];
  if (words.length < 3) return false;
  const site = ` ${comparable(siteText)} `;
  return words.filter(word => site.includes(` ${word} `)).length / words.length >= 0.5;
}

/**
 * domainProven: the brand's DNS carries the submission's TXT proof. When it
 * does not, the extra site-confirmation and risk checks must also pass.
 */
export async function approveVerifiedBrand(claim: Claim, { domainProven = true } = {}) {
  const { payload, host, website, inquiry } = claim;
  const { slug } = brandDraftFromSubmission(payload);
  const source = normalizePublicHttpsUrl(payload.pricingUrl);
  if (!["pending", "reviewing"].includes(inquiry.status) || payload.relationship === "Community recommendation" || !source || !slug ||
    !CATEGORIES.some(category => category.slug === payload.categorySlug)) return false;
  if (brandHost(source) !== host && !brandHost(source).endsWith(`.${host}`)) return false;

  const catalog = getPublishedTools();
  const official = catalog.filter(tool => normalizePublicHttpsUrl(tool.website) && brandHost(tool.website) === host);
  const matched = official.find(tool => comparable(tool.name) === comparable(payload.toolName));
  if ((!matched && official.length) || catalog.some(tool => tool.slug === slug && tool.slug !== matched?.slug)) return false;

  const submittedCopy = `${payload.toolName} ${payload.tagline} ${payload.differentiator}`;
  if (!domainProven && (HIGH_RISK.test(submittedCopy) || LINK_OR_ADDRESS.test(String(payload.tagline)))) return false;
  let siteText: string | null;
  try { siteText = await checkBrandPages(website, source, payload.toolName); }
  catch { return false; }
  if (!siteText) return false;
  if (!domainProven && (HIGH_RISK.test(siteText) || !siteConfirmsTagline(String(payload.tagline), siteText))) return false;

  const { data, error } = await claim.db.rpc("approve_brand_listing", {
    receipt: claim.receipt, reviewed_at: inquiry.updated_at, listing_host: host, listing_slug: matched?.slug || slug,
    reviewed_catalog_slug: matched?.slug || null, method: "automatic",
  });
  if (error) throw new HttpError(503, "Approval could not be confirmed. Please try again.");
  return typeof data === "string";
}

// /brands is rendered per request (its filters are URL parameters), so keep the
// approved-brand list for a few minutes instead of querying Supabase on every
// visit. A failed refresh keeps serving the last good list.
const APPROVED_BRANDS_TTL = 5 * 60_000;
// Untyped RPC rows, validated field by field below.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let approvedBrands: { at: number; rows: any[] } | undefined;

/** Approve a claim that passes review and email the submitter once it is listed. */
export async function approveAndNotify(claim: Claim, options?: { domainProven?: boolean }) {
  const approved = await approveVerifiedBrand(claim, options);
  // The next /brands render in this process should include the brand right away.
  if (approved) approvedBrands = undefined;
  if (approved) await sendTransactionalEmail(brandApprovedEmail({ to: claim.address, brand: String(claim.payload.toolName), receipt: claim.receipt }));
  return approved;
}

export type BrandReviewSummary = { checked: number; approved: number; awaitingDns: number; needsEditor: number };

/**
 * Automated review of pending brand submissions. A submission is approved when
 * the homepage and pricing/docs pages pass the identity and content checks in
 * approveVerifiedBrand, and either the brand's domain carries the DNS TXT proof
 * or the official site confirms the submitted tagline and the product is not
 * in a high-risk market. awaitingDns counts unproven submissions that did not
 * pass; adding the TXT record can still approve them. Everything else stays
 * pending for an editor: nothing is ever rejected.
 */
export async function reviewPendingBrandSubmissions({ maxAgeDays = 45, limit = 40 } = {}): Promise<BrandReviewSummary> {
  const summary: BrandReviewSummary = { checked: 0, approved: 0, awaitingDns: 0, needsEditor: 0 };
  const secret = brandVerificationSecret();
  if (!brandListingsEnabled() || !secret) return summary;
  const db = serviceClient();
  const since = new Date(Date.now() - maxAgeDays * 86_400_000).toISOString();
  const { data, error } = await db.from("inquiries").select("id,email,updated_at,status,payload")
    .eq("kind", "submission").in("status", ["pending", "reviewing"]).contains("payload", { submissionType: "brand" })
    .gt("created_at", since).order("created_at", { ascending: true }).limit(limit);
  if (error || !Array.isArray(data)) return summary;
  for (const row of data) {
    const claim = claimFor(db, secret, String(row.id).toLowerCase(), String(row.email), row);
    if (!claim) continue;
    summary.checked += 1;
    try {
      if (await getClaimListing(claim)) continue;
      const domainProven = await ownsBrandDomain(claim);
      if (await approveAndNotify(claim, { domainProven })) summary.approved += 1;
      else if (domainProven) summary.needsEditor += 1;
      else summary.awaitingDns += 1;
    } catch { summary.needsEditor += 1; }
  }
  return summary;
}

async function approvedBrandRows() {
  if (approvedBrands && Date.now() - approvedBrands.at < APPROVED_BRANDS_TTL) return approvedBrands.rows;
  const { data, error } = await serviceClient().rpc("list_brand_directory")
    .abortSignal(AbortSignal.timeout(2500));
  if (error || !Array.isArray(data)) return approvedBrands?.rows ?? null;
  approvedBrands = { at: Date.now(), rows: data };
  return data;
}

export async function includeApprovedBrands(catalog: BrandDirectoryEntry[]) {
  if (!brandListingsEnabled()) return catalog;
  const data = await approvedBrandRows();
  if (!data) return catalog;
  const brands = new Map(catalog.map(brand => [brand.slug, brand]));
  const hosts = new Set(catalog.flatMap(brand => normalizePublicHttpsUrl(brand.website) ? [brandHost(brand.website)] : []));
  for (const entry of data) {
    const website = normalizePublicHttpsUrl(entry.website);
    if (!website || brandHost(website) !== entry.host) continue;
    const reviewed = brands.get(entry.catalog_slug || entry.slug);
    if (reviewed && normalizePublicHttpsUrl(reviewed.website) && brandHost(reviewed.website) === entry.host) {
      if (entry.sponsored) brands.set(reviewed.slug, { ...reviewed, sponsored: true });
      continue;
    }
    const category = CATEGORIES.find(item => item.slug === entry.category_slug);
    const pricingModel = BRAND_PRICING_MODELS.find(item => item === entry.pricing_model);
    if (!category || !pricingModel || hosts.has(entry.host) || brands.has(entry.slug)) continue;
    const initial = entry.name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase();
    brands.set(entry.slug, { slug: entry.slug, name: entry.name, website, category: category.name, categorySlug: category.slug,
      description: entry.description, pricingModel, letter: /^[A-Z]$/.test(initial) ? initial : "#", codeCount: 0,
      hasFreeOption: false, hasOffer: false, hasGuide: false, listed: false, submitted: true, sponsored: entry.sponsored === true });
  }
  return [...brands.values()].sort((left, right) => byBrandName.compare(left.name, right.name));
}
