import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parse } from "parse5";
import sharp from "sharp";
import { loadCatalogModule } from "./lib/load-catalog.mjs";
import { BRAND_MARK } from "../lib/brand-mark.mjs";

const origin = (process.argv[2] || "http://127.0.0.1:3210").replace(/\/$/, "");
const { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } = loadCatalogModule("lib/seo.ts");
const { getBrandDirectory } = loadCatalogModule("lib/brand-directory.ts");
const { SUPPORT_EMAIL } = loadCatalogModule("lib/site-contact.ts");
const { offerHref } = loadCatalogModule("lib/canonical-pages.ts");
const brands = getBrandDirectory();
function attr(node, name) { return node?.attrs?.find(attribute => attribute.name === name)?.value; }
function elements(node, tag) { return [...(node.tagName === tag ? [node] : []), ...(node.childNodes || []).flatMap(child => elements(child, tag))]; }
function content(node) { return node.value || (node.childNodes || []).map(content).join(""); }
async function page(path, agent = "Googlebot") {
  const response = await fetch(`${origin}${path}`, { headers: { "User-Agent": agent }, signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, path);
  return parse(await response.text());
}
for (const agent of ["Googlebot", "Mozilla/5.0"]) {
  const document = await page("/", agent), head = elements(document, "head")[0];
  assert.equal(content(elements(head, "title")[0]), SITE_TITLE);
  assert.equal(attr(elements(head, "meta").find(node => attr(node, "name") === "description"), "content"), SITE_DESCRIPTION);
  assert.ok(SITE_DESCRIPTION.length >= 80 && SITE_DESCRIPTION.length <= 160);
  assert.ok(!/premier|architectural|verified discount/i.test(SITE_DESCRIPTION));
  const links = elements(head, "link");
  assert.ok(links.some(node => attr(node, "rel") === "icon" && attr(node, "href") === "/brand/icon-48.png"));
  assert.ok(links.some(node => attr(node, "rel") === "icon" && attr(node, "href") === "/brand/saasfolio-icon.svg"));
  const apple = links.find(node => attr(node, "rel") === "apple-touch-icon");
  assert.ok(apple, "Apple touch icon declared");
  const appleResponse = await fetch(new URL(attr(apple, "href"), origin));
  const appleImage = await sharp(Buffer.from(await appleResponse.arrayBuffer())).metadata();
  assert.equal(appleImage.width, 180); assert.equal(appleImage.height, 180);
  const schemas = elements(document, "script").filter(node => attr(node, "type") === "application/ld+json").flatMap(node => JSON.parse(content(node))["@graph"] || []);
  const organization = schemas.find(node => node["@type"] === "Organization");
  assert.equal(organization.name, "SaaSFolio");
  assert.equal(organization.logo.url, `${SITE_URL}/brand/icon-512.png`);
  assert.equal(organization.logo.width, 512);
}
for (const size of [48, 96, 192, 512]) {
  const response = await fetch(`${origin}/brand/icon-${size}.png`);
  assert.equal(response.status, 200);
  const info = await sharp(Buffer.from(await response.arrayBuffer())).metadata();
  assert.equal(info.width, size); assert.equal(info.height, size);
}
const svg = await (await fetch(`${origin}/brand/saasfolio-icon.svg`)).text();
assert.ok(svg.includes(BRAND_MARK.path), "Browser icon matches the site mark");
const ico = Buffer.from(await (await fetch(`${origin}/favicon.ico`)).arrayBuffer());
assert.equal(ico.readUInt16LE(2), 1); assert.equal(ico.readUInt16LE(4), 4);
assert.equal(ico[6 + 2 * 16], 48, "ICO includes a 48-pixel search icon");
assert.deepEqual(ico, await readFile(new URL("../app/favicon.ico", import.meta.url)), "Live favicon matches the generated asset");
const manifestResponse = await fetch(`${origin}/manifest.webmanifest`);
assert.equal(manifestResponse.status, 200);
const manifest = await manifestResponse.json();
assert.equal(manifest.name, "SaaSFolio");
assert.equal(manifest.description, SITE_DESCRIPTION);
assert.equal(manifest.icons.length, 2);

const directory = await page("/brands");
const profiles = brands.filter(brand => !brand.listed), listings = brands.filter(brand => brand.listed);
const cards = elements(directory, "li").filter(node => attr(node, "data-brand"));
const directoryLinks = new Set(elements(directory, "a").map(node => attr(node, "href")));
// Every brand with a SaaSFolio page is in the initial HTML with an internal link.
for (const brand of profiles) assert.ok(directoryLinks.has(`/${brand.hasGuide ? "discounts" : "tools"}/${brand.slug}`), brand.slug);
const { getPublishedTools } = loadCatalogModule("lib/published-catalog.ts");
assert.equal(profiles.length, getPublishedTools().length);
// Official-website listings have no SaaSFolio page: their cards link out without endorsement.
const renderedListings = cards.filter(node => listings.some(brand => brand.slug === attr(node, "data-brand")));
assert.ok(cards.length - renderedListings.length === profiles.length, "every profile card is rendered");
assert.ok(listings.length === 0 || renderedListings.length > 0, "official-website listings are rendered");
for (const card of renderedListings) {
  const brand = listings.find(item => item.slug === attr(card, "data-brand"));
  const link = elements(card, "a").find(node => attr(node, "href") === brand.website);
  assert.ok(link && /nofollow/.test(attr(link, "rel") || ""), `${brand.slug}: listing links to its official website with nofollow`);
  assert.ok(!directoryLinks.has(`/tools/${brand.slug}`), `${brand.slug}: no internal page link for a listing`);
}
const { getAllDeals } = loadCatalogModule("lib/data/deals-data.ts");
const offers = getAllDeals();
// Listings have no SaaSFolio page to read a code on, so their cards state none.
for (const brand of profiles) assert.equal(brand.codeCount, offers.filter(offer => offer.toolSlug === brand.slug && offer.code).length);

const reported = offers.find(offer => offer.code) || offers[0];
const report = await page(`/contact?offer=${reported.slug}`);
const draftLink = elements(report, "a").find(node => attr(node, "data-contact-email-draft") !== undefined);
assert.ok(draftLink, "Corrections have a usable native email route before JavaScript");
const draft = new URL(attr(draftLink, "href"));
assert.equal(draft.protocol, "mailto:");
assert.equal(draft.pathname, SUPPORT_EMAIL);
assert.equal(draft.searchParams.get("subject"), `${reported.toolName}: offer or link correction`);
const message = draft.searchParams.get("body");
// The report names where the offer is published: its guide section, or its own page.
assert.ok(message.includes(`${SITE_URL}${offerHref(reported)}`), "Correction names the offer's canonical location");
if (reported.code) assert.ok(message.includes(reported.code));
assert.ok(!elements(report, "form").some(node => attr(node, "id") === "contact-form"), "Server-rendered contact does not advertise an unavailable form");
const invalid = await page("/contact?offer=https%3A%2F%2Fevil.example%2F");
const invalidDraft = new URL(attr(elements(invalid, "a").find(node => attr(node, "data-contact-email-draft") !== undefined), "href"));
assert.equal(invalidDraft.pathname, SUPPORT_EMAIL);
assert.equal(invalidDraft.searchParams.get("subject"), "SaaSFolio support");
assert.equal(invalidDraft.searchParams.get("body"), "", "Unknown external offer input cannot enter a publisher correction draft");
for (const slug of ["beehiiv", "predis-ai"]) {
  const guide = await page(`/discounts/${slug}`);
  assert.ok(content(guide).includes("Paid membership required in reviewed listing"));
  assert.ok(elements(guide, "section").some(node => attr(node, "id") === "compare-costs"));
  assert.ok(elements(guide, "a").some(node => attr(node, "href") === `/contact?brand=${slug}#contact-form`));
}
console.log(`Brand identity audit passed: custom favicon and logo assets, Apple icon, manifest, matching browser/bot metadata, ${brands.length} directory brands (${brands.filter(brand => brand.listed).length} official-website listings), accurate coupon counts, source access disclosures and native contextual correction emails.`);
