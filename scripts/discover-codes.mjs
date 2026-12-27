// Weekly scan of brands' own pages for discount codes they publish.
//   npm run catalog:discover-codes -- [--only=a,b] [--limit=150] [--shard=1/4] [--dry-run] [--verbose]
// Finds codes, never tests them at checkout. Rules: scripts/lib/discovered-codes.mjs.
import fs from "node:fs/promises";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { fetchPublicPage, hash, robotsAllows } from "./lib/offer-sources.mjs";
import { loadCatalogModule } from "./lib/load-catalog.mjs";
import { rememberOfferUrls, validateOfferUrlHistory } from "./lib/offer-url-history.mjs";
import { DISCOVERED_KEY, MAX_PAGES_PER_BRAND, codesOnPage, discoveredSlug, eligibleDefinitions, guessedPages, hostKey, nextCheck, officialBrand, offerLinks, otherBrandNames, publishedOffer, serializeDiscovered } from "./lib/discovered-codes.mjs";
import { readPage, sameCode } from "../lib/server/code-review.mjs";
import { validateManagedCatalog } from "../lib/managed-catalog.mjs";

const data = path.resolve(import.meta.dirname, "../lib/data");
const read = async name => JSON.parse(await fs.readFile(path.join(data, name), "utf8"));
const flag = name => process.argv.find(arg => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const dryRun = process.argv.includes("--dry-run");
const verbose = process.argv.includes("--verbose");
const only = flag("only")?.split(",").filter(Boolean);
const [shard, shards] = (flag("shard") || "1/1").split("/").map(Number);
const limit = Number(flag("limit") || (only ? only.length : 150));
if (!(shard >= 1 && shard <= shards) || !Number.isInteger(limit) || limit < 1) throw new Error("Use --shard=1/4 and a positive --limit");
const WORKERS = 24, BUDGET_MS = 9 * 60_000;
const started = Date.now();

const { TOOLS_DATA, getToolBySlug } = loadCatalogModule("lib/data/tools-data.ts");
const { AFFILIATE_PROGRAMS } = loadCatalogModule("lib/data/affiliate-links.ts");
const partners = new Set(Object.keys(AFFILIATE_PROGRAMS));
// Only brands with a public SaaSFolio page: elsewhere a code would have nowhere to be read.
const { hasPublishedToolProfile } = loadCatalogModule("lib/published-catalog.ts");
const available = TOOLS_DATA.filter(tool => tool.providerStatus !== "unavailable" && hasPublishedToolProfile(tool.slug));
const reviewed = await read("reviewed-offers.json");
const managedOffers = validateManagedCatalog(await read("managed-catalog.json")).entries.filter(entry => entry.kind === "offer");
const rules = { reviewed, managedOffers, excluded: await read("excluded-codes.json"), partners, available: new Set(available.map(tool => tool.slug)) };
const initial = await read("discovered-codes.json");

const inShard = tool => parseInt(createHash("sha256").update(hostKey(officialBrand(tool, available).website)).digest("hex").slice(0, 8), 16) % shards === shard - 1;
const due = tool => only ? only.includes(tool.slug) : !(Date.parse(initial.scans[tool.slug]?.next) > started);
const queue = available.filter(tool => !partners.has(tool.slug) && inShard(tool) && due(tool))
  .sort((a, b) => (initial.scans[a.slug]?.next || "").localeCompare(initial.scans[b.slug]?.next || "")).slice(0, limit)
  .map(tool => officialBrand(tool, available));

// One request at a time per host, one second apart, robots.txt included.
const hostTurn = new Map(), robots = new Map(), refused = new Map();
function request(url) {
  const host = hostKey(url);
  const turn = (hostTurn.get(host) || Promise.resolve()).then(async () => {
    if (refused.has(host)) throw refused.get(host);
    try { return await fetchPublicPage(url); } catch (error) {
      if ([401, 403, 429].includes(error.status) || /browser verification/.test(error.message)) { error.refusal = true; refused.set(host, error); }
      throw error;
    } finally { await delay(1000); }
  });
  hostTurn.set(host, turn.catch(() => {}));
  return turn;
}
async function permitted(url) {
  const { origin, pathname, search } = new URL(url);
  if (!robots.has(origin)) robots.set(origin, request(`${origin}/robots.txt`).then(page => page.html, error => {
    if ([404, 410].includes(error.status)) return "";
    throw error;
  }));
  return robotsAllows(await robots.get(origin), pathname + search);
}

async function scan(brand) {
  const otherBrands = otherBrandNames(available, brand);
  const known = initial.offers.filter(offer => offer.toolSlug === brand.slug);
  const pages = [...new Set([...known.map(offer => offer.sourceUrl), brand.website, brand.pricingUrl, ...guessedPages(brand)].filter(Boolean))];
  const seen = new Set(), unread = new Set(), found = [], rejected = [];
  let readable = 0, refusal = false;
  const key = url => `${hostKey(url)}${new URL(url).pathname.replace(/\/$/, "")}`;
  for (let index = 0; index < pages.length && index < MAX_PAGES_PER_BRAND; index++) {
    const url = pages[index];
    if (seen.has(key(url))) { pages.splice(index--, 1); continue; }
    seen.add(key(url));
    let page;
    try {
      if (!await permitted(url)) { unread.add(url); if (verbose) console.log(`page  ${url} robots.txt`); continue; }
      page = await request(url);
    } catch (error) {
      if (verbose) console.log(`page  ${url} ${error.cause?.code || error.message}`);
      if (![404, 410].includes(error.status)) unread.add(url);
      if (error.refusal) { refusal = true; break; }
      continue;
    }
    if (key(page.url) !== key(url) && seen.has(key(page.url))) continue;
    seen.add(key(page.url));
    readable += 1;
    if (verbose) console.log(`page  ${page.url} read`);
    // Linked offer pages are likelier than guessed addresses, so they go next.
    pages.splice(index + 1, 0, ...offerLinks(page.html, page.url, brand).filter(link => !seen.has(key(link)) && !pages.some(other => key(other) === key(link))).slice(0, 3));
    const result = codesOnPage({ html: page.html, url: page.url, brand, otherBrands });
    rejected.push(...result.rejected.map(item => ({ ...item, url: page.url })));
    for (const item of result.codes) if (!found.some(other => discoveredSlug(brand.slug, other.code) === discoveredSlug(brand.slug, item.code))) {
      found.push({ ...item, sourceUrl: page.url, contentHash: hash(readPage(page.html).text) });
    }
  }
  // A known code survives only a page that could not be read, never one that dropped it.
  const kept = known.filter(offer => (unread.has(offer.sourceUrl) || refusal && !seen.has(key(offer.sourceUrl))) && !found.some(item => sameCode(item.code, offer.code)));
  return { found, rejected, kept, readable, result: readable ? "ok" : refusal ? "blocked" : "error" };
}

const results = new Map();
let cursor = 0;
console.log(`Scanning ${queue.length} brands (shard ${shard}/${shards})`);
await Promise.all(Array.from({ length: WORKERS }, async () => {
  while (cursor < queue.length && Date.now() - started < BUDGET_MS) {
    const brand = queue[cursor++];
    const outcome = await scan(brand);
    results.set(brand.slug, { brand, ...outcome });
    for (const item of outcome.found) console.log(`FOUND ${brand.slug} ${item.code} ${item.discountPercentage}% ${item.sourceUrl}\n      ${item.evidence}`);
    for (const item of outcome.rejected) console.log(`skip  ${brand.slug} ${item.code} (${item.reason}) ${item.url}`);
    if (results.size % 25 === 0) console.log(`Scanned ${results.size}/${queue.length} in ${Math.round((Date.now() - started) / 1000)}s`);
  }
}));

/** Shards finish separately, so each re-reads the files and changes only its own brands. */
async function locked(work) {
  const lock = path.join(data, ".discovered-codes.lock");
  for (let attempt = 0; ; attempt++) {
    try { await fs.mkdir(lock); break; } catch (error) {
      if (error.code !== "EEXIST" || attempt > 100) throw error;
      await delay(300);
    }
  }
  try { return await work(); } finally { await fs.rm(lock, { recursive: true, force: true }); }
}
async function replace(name, text) {
  const target = path.join(data, name), temporary = `${target}.${randomUUID()}.tmp`;
  try { await fs.writeFile(temporary, text, { flag: "wx" }); await fs.rename(temporary, target); } finally { await fs.rm(temporary, { force: true }); }
}

async function save() {
  const state = await read("discovered-codes.json"), snapshot = await read("offer-snapshot.json");
  const history = validateOfferUrlHistory(await read("offer-url-history.json"));
  const canonical = slug => getToolBySlug(slug)?.slug;
  rememberOfferUrls(history, snapshot.offers, canonical);
  const now = Date.now(), today = new Date(now).toISOString();
  const previous = new Map(state.offers.map(offer => [offer.slug, offer]));
  // Records typed in by an editor or collected from a reviewed source come first.
  const listed = snapshot.offers.filter(offer => !offer.sourceKey.startsWith(DISCOVERED_KEY));
  let offers = state.offers.filter(offer => !results.has(offer.toolSlug));
  const fresh = new Map();
  for (const { brand, found, kept, result } of results.values()) {
    state.scans[brand.slug] = { next: nextCheck(brand.slug, result, now), result };
    offers.push(...kept);
    for (const { code, discountPercentage, expiryDate, evidence, sourceUrl, contentHash } of found) {
      if (listed.some(offer => offer.toolSlug === brand.slug && sameCode(offer.code, code))) continue;
      const slug = discoveredSlug(brand.slug, code);
      // Two catalog entries for one product share a host: list its code once.
      if (offers.some(offer => offer.slug === slug || sameCode(offer.code, code) && hostKey(offer.sourceUrl) === hostKey(sourceUrl))) continue;
      const definition = { slug, toolSlug: brand.slug, code, discountPercentage, ...(expiryDate ? { expiryDate } : {}), sourceUrl, evidence, foundAt: previous.get(slug)?.foundAt || today.slice(0, 10) };
      offers.push(definition);
      fresh.set(slug, { definition, name: brand.name, contentHash });
    }
  }
  offers = eligibleDefinitions(offers, rules);
  const live = new Set(offers.map(offer => offer.slug));
  const published = new Map(snapshot.offers.map(offer => [offer.slug, offer]));
  snapshot.offers = snapshot.offers.filter(offer => !offer.sourceKey.startsWith(DISCOVERED_KEY) || live.has(offer.slug) && !fresh.has(offer.slug));
  for (const key of Object.keys(snapshot.sources)) if (key.startsWith(DISCOVERED_KEY) && !live.has(key.slice(DISCOVERED_KEY.length))) delete snapshot.sources[key];
  for (const [slug, { definition, name, contentHash }] of fresh) {
    if (!live.has(slug)) continue;
    const key = `${DISCOVERED_KEY}${slug}`, before = snapshot.sources[key];
    const changedAt = before?.contentHash === contentHash && published.has(slug) ? before.changedAt : today;
    snapshot.sources[key] = { toolSlug: definition.toolSlug, url: definition.sourceUrl, kind: "vendor", status: "ok", checkedAt: today, failureCount: 0, nextAttemptAt: null, httpStatus: 200, changedAt, contentHash, error: null };
    snapshot.offers.push(publishedOffer(definition, { name, checkedAt: today, updatedAt: changedAt }));
  }
  snapshot.offers.sort((a, b) => a.slug.localeCompare(b.slug));
  snapshot.sources = Object.fromEntries(Object.entries(snapshot.sources).sort(([a], [b]) => a.localeCompare(b)));
  rememberOfferUrls(history, snapshot.offers, canonical);
  for (const slug of Object.keys(state.scans)) if (!rules.available.has(slug) || partners.has(slug)) delete state.scans[slug];
  await replace("offer-url-history.json", `${JSON.stringify(history, null, 2)}\n`);
  await replace("discovered-codes.json", serializeDiscovered({ offers, scans: state.scans }));
  await replace("offer-snapshot.json", `${JSON.stringify(snapshot, null, 2)}\n`);
  return offers.length;
}
// A code excluded since the last scan goes now, even when no brand is due.
const outdated = eligibleDefinitions(initial.offers, rules).length < initial.offers.length;
const total = dryRun || !results.size && !outdated ? initial.offers.length : await locked(save);
const count = result => [...results.values()].filter(item => item.result === result).length;
console.log(JSON.stringify({ scanned: results.size, due: queue.length, ok: count("ok"), blocked: count("blocked"), error: count("error"),
  confirmed: [...results.values()].reduce((sum, item) => sum + item.found.length, 0), discoveredOffers: total, seconds: Math.round((Date.now() - started) / 1000), dryRun }));
