// Builds lib/data/directory-listings.json: software brands shown as cards in the
// /brands directory without a SaaSFolio profile page of their own.
//
// A brand is listed only when its official website answers over HTTPS, stays on
// its own domain, permits crawling of its home page, identifies itself as that
// brand (name in the host, <title> or og:site_name) and is not a parked or
// placeholder page. The card description is the brand's own meta description,
// so nothing about the product is written or inferred by SaaSFolio.
//
// Inputs: catalog records without a published profile, plus new brands in
// lib/data/directory-seed-brands.txt ("Name|https://site|category-slug").
// Usage: node scripts/verify-directory-listings.mjs [--only=slug,slug] [--concurrency=8]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { loadCatalogModule } from "./lib/load-catalog.mjs";
import { fetchPublicPage, robotsAllows } from "./lib/offer-sources.mjs";

const root = resolve(import.meta.dirname, "..");
const outputPath = resolve(root, "lib/data/directory-listings.json");
const seedPath = resolve(root, "lib/data/directory-seed-brands.txt");
const args = process.argv.slice(2);
const only = args.find(arg => arg.startsWith("--only="))?.slice(7).split(",").filter(Boolean);
const concurrency = Number(args.find(arg => arg.startsWith("--concurrency="))?.slice(14)) || 8;
const KEEP_ON_TRANSIENT_ERROR_DAYS = 60;
const CATEGORY_SLUGS = ["ai-tools", "marketing", "crm-sales", "dev-tools", "design", "analytics", "hosting", "finance", "productivity", "security", "ecommerce", "project-management"];

const { getAllTools } = loadCatalogModule("lib/data/tools-data.ts");
const { hasPublishedToolProfile } = loadCatalogModule("lib/published-catalog.ts");
const host = url => new URL(url).hostname.replace(/^www\./, "");
const slugify = name => name.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const tools = getAllTools();
const takenSlugs = new Set(tools.map(tool => tool.slug));
const takenHosts = new Set(tools.flatMap(tool => { try { return [host(tool.website)]; } catch { return []; } }));
// One card per company: plan or product variants that share a domain with a
// published brand ("Asana Starter" on asana.com) or an earlier record are skipped.
const listedHosts = new Set(tools.filter(tool => hasPublishedToolProfile(tool.slug)).flatMap(tool => { try { return [host(tool.website)]; } catch { return []; } }));
const candidates = tools.filter(tool => !hasPublishedToolProfile(tool.slug) && tool.website).flatMap(tool => {
  let site;
  try { site = host(tool.website); } catch { return []; }
  if (listedHosts.has(site)) return [];
  listedHosts.add(site);
  return [{ slug: tool.slug, name: tool.name, website: tool.website, categorySlug: tool.categorySlug, source: "catalog" }];
});

const seedProblems = [];
if (existsSync(seedPath)) {
  for (const [index, line] of readFileSync(seedPath, "utf8").split("\n").entries()) {
    if (!line.trim() || line.startsWith("#")) continue;
    const [name, website, categorySlug] = line.split("|").map(part => part?.trim());
    const slug = slugify(name || "");
    if (!name || !website?.startsWith("https://") || !CATEGORY_SLUGS.includes(categorySlug)) { seedProblems.push(`line ${index + 1}: expected Name|https://site|category`); continue; }
    if (takenSlugs.has(slug) || takenHosts.has(host(website))) continue; // already in the catalog
    takenSlugs.add(slug); takenHosts.add(host(website));
    candidates.push({ slug, name, website, categorySlug, source: "seed" });
  }
}
if (seedProblems.length) throw new Error(`Invalid directory seed rows:\n${seedProblems.join("\n")}`);

const previous = existsSync(outputPath) ? JSON.parse(readFileSync(outputPath, "utf8")) : { listings: [], rejected: {} };
const previousBySlug = new Map(previous.listings.map(listing => [listing.slug, listing]));

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…", trade: "™", reg: "®", copy: "©" };
const decode = text => text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => code[0] === "#"
  ? String.fromCodePoint(code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1)))
  : ENTITIES[code.toLowerCase()] ?? match);
const clean = text => decode(String(text || "")).replace(/<[^>]*>/g, " ").replace(/[\u200b-\u200d\ufeff]|\p{Extended_Pictographic}\ufe0f?/gu, "").replace(/\s+/g, " ").trim();
function meta(html, key) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const name = /\b(?:name|property)\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]?.toLowerCase();
    if (name === key) return clean(/\bcontent\s*=\s*"([^"]*)"/i.exec(tag)?.[1] ?? /\bcontent\s*=\s*'([^']*)'/i.exec(tag)?.[1]);
  }
  return "";
}
// A shutdown notice on the official site: the brand is no longer something to list.
const DISCONTINUED = /\b(?:has been|is being|was|been) discontinued\b|\bis sunsetting\b|\b(?:is|are) shutting down\b|\b(?:has|have) shut down\b|\bend of life\b|\bno longer (?:available|operating|in service)\b/i;
const PLACEHOLDER = /domain (?:name )?(?:is )?for sale|buy this domain|this domain (?:is|may be)|parked|hugedomains|sedo\.com|dan\.com|godaddy|coming soon|under construction|account (?:has been )?suspended|default web page|index of \/|just another wordpress site|lorem ipsum|page not found|404/i;
const key = text => text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");

// "Notion" matches notion.so; "Pipedrive CRM" matches pipedrive.com; "Monday.com" matches monday.com.
function identifies(brand, finalUrl, title, siteName) {
  const words = brand.name.toLowerCase().replace(/\.(?:com|io|ai|so|app|co|dev)\b/g, "").split(/[^a-z0-9]+/).filter(word => word.length >= 3);
  const full = key(brand.name.replace(/\.(?:com|io|ai|so|app|co|dev)\b/gi, ""));
  const hostKey = key(host(finalUrl).split(".").slice(0, -1).join("."));
  const labels = key(`${title} ${siteName}`);
  return [full, ...words].some(word => word.length >= 3 && (hostKey.includes(word) || labels.includes(word)));
}
function shorten(text, limit = 200) {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const sentence = cut.lastIndexOf(". ");
  return sentence > 80 ? cut.slice(0, sentence + 1) : `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-–—]$/, "")}…`;
}

async function check(brand) {
  const allowedHosts = [host(brand.website), `www.${host(brand.website)}`];
  const origin = new URL(brand.website).origin;
  try {
    const robots = await fetch(`${origin}/robots.txt`, { headers: { "User-Agent": "SaaSFolioBot/1.0 (+https://saasfolio.tech/about)" }, signal: AbortSignal.timeout(10000) }).then(res => res.ok ? res.text() : "").catch(() => "");
    if (robots && !robotsAllows(robots, new URL(brand.website).pathname || "/")) return { rejected: "Home page disallowed by robots.txt", permanent: true };
    const page = await fetchPublicPage(brand.website, { allowedHosts });
    const html = page.html;
    const title = clean(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]);
    const siteName = meta(html, "og:site_name");
    if (PLACEHOLDER.test(title) || html.length < 800) return { rejected: `Placeholder or empty page (${title || "no title"})`, permanent: true };
    if (!identifies(brand, page.url, title, siteName)) return { rejected: `Site does not identify as ${brand.name} (${host(page.url)}: ${title.slice(0, 60)})`, permanent: true };
    const description = [meta(html, "description"), meta(html, "og:description"), meta(html, "twitter:description")]
      .find(text => text.length >= 40 && !PLACEHOLDER.test(text) && !/cookie|javascript/i.test(text));
    if (!description) return { rejected: "No usable description on the official home page", permanent: true };
    if (DISCONTINUED.test(`${title} ${description}`)) return { rejected: `Official site announces a shutdown (${title.slice(0, 60)})`, permanent: true };
    return { listing: { slug: brand.slug, name: brand.name, website: page.url.replace(/[?#].*$/, ""), categorySlug: brand.categorySlug, description: shorten(description), source: brand.source, checkedAt: new Date().toISOString() } };
  } catch (error) {
    // Off-domain redirects mean a rebrand, acquisition or dead domain: do not list.
    const permanent = /outside its allowed hosts|Only public HTTPS|Unsupported content type|HTTP (?:404|410)/.test(error.message);
    return { rejected: error.cause?.code || error.message, permanent };
  }
}

const queue = candidates.filter(brand => !only || only.includes(brand.slug));
const listings = new Map(previous.listings.filter(listing => candidates.some(brand => brand.slug === listing.slug)).map(listing => [listing.slug, listing]));
const rejected = Object.fromEntries(Object.entries(previous.rejected || {}).filter(([slug]) => candidates.some(brand => brand.slug === slug)));
let done = 0;
async function worker() {
  while (queue.length) {
    const brand = queue.shift();
    const result = await check(brand);
    if (result.listing) { listings.set(brand.slug, result.listing); delete rejected[brand.slug]; }
    else {
      const prior = previousBySlug.get(brand.slug);
      const fresh = prior && Date.now() - Date.parse(prior.checkedAt) < KEEP_ON_TRANSIENT_ERROR_DAYS * 86400000;
      if (!result.permanent && fresh) rejected[brand.slug] = `Kept previous listing; latest check failed: ${result.rejected}`;
      else { listings.delete(brand.slug); rejected[brand.slug] = result.rejected; }
    }
    if (++done % 50 === 0) console.log(`Checked ${done} brands`);
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));

// One card per name: a catalog record wins over a later seed row with the same name.
const names = new Set();
for (const listing of [...listings.values()].sort((a, b) => (a.source === "catalog" ? 0 : 1) - (b.source === "catalog" ? 0 : 1))) {
  const name = listing.name.toLowerCase();
  if (names.has(name)) { listings.delete(listing.slug); rejected[listing.slug] = "Another listed brand has the same name"; } else names.add(name);
}
const sorted = [...listings.values()].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
writeFileSync(outputPath, `${JSON.stringify({ listings: sorted, rejected: Object.fromEntries(Object.entries(rejected).sort()) }, null, 2)}\n`);
console.log(JSON.stringify({ candidates: candidates.length, checked: done, listed: sorted.length, rejected: Object.keys(rejected).length }));
