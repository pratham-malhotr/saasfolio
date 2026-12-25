// Build buying-guide covers: a real photograph with the compared products'
// official icons. Run after changing a photo or a line-up:
//
//   node scripts/generate-guide-covers.mjs [--originals=/folder/with/full-size/photos]
//
// <name>-photo.webp is the clean crop (also the sharing-card background);
// <name>.webp adds the product tags. Credits live in lib/data/guide-photography.ts.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/images/guides");
const originals = process.argv.find(arg => arg.startsWith("--originals="))?.slice(12);
const W = 1440, H = 810, WORDMARK = 150;

// name: [original file, vertical focus 0-1, [[icon, label], ...]]. An empty label
// means the icon is already the product's name (Kit).
const covers = {
  "beehiiv-vs-kit-vs-substack": ["p14.jpg", 0.45, [["beehiiv", "beehiiv"], ["kit", ""], ["substack", "Substack"]]],
  "zapier-vs-make-vs-n8n": ["p10.jpg", 0.4, [["zapier", "Zapier"], ["make", "Make"], ["n8n", "n8n"]]],
  "asana-vs-monday-vs-clickup": ["p06.jpg", 0.45, [["asana", "Asana"], ["monday", "monday.com"], ["clickup", "ClickUp"]]],
  "intercom-vs-zendesk-startups": ["p12.jpg", 0.6, [["intercom", "Intercom"], ["zendesk", "Zendesk"], ["help-scout", "Help Scout"]]],
  "smartlead-vs-snov-io": ["p16.jpg", 0.55, [["smartlead", "Smartlead"], ["snov-io", "Snov.io"]]],
  "cal-com-vs-calendly": ["p02.jpg", 0.4, [["cal-com", "Cal.com"], ["calendly", "Calendly"]]],
  "beehiiv-vs-kit": ["p08.jpg", 0.4, [["beehiiv", "beehiiv"], ["kit", ""]]],
  "streamyard-vs-riverside": ["p00.jpg", 0.3, [["streamyard", "StreamYard"], ["riverside-fm", "Riverside"]]],
  "systeme-io-free-plan-limits": ["p07.jpg", 0.4, [["systeme-io", "systeme.io"]]],
  "taplio-pricing": ["p13.jpg", 0.4, [["taplio", "Taplio"]]],
  "taplio-vs-authoredup": ["p11.jpg", 0.5, [["taplio", "Taplio"], ["authoredup", "AuthoredUp"]]],
};

async function icon(name, wordmark) {
  for (const file of [`scripts/assets/cover-logos/${name}.svg`, `scripts/assets/cover-logos/${name}.png`, `public/brand-logos/${name}.webp`]) {
    try { return await sharp(await fs.readFile(path.join(root, file)), { density: 600 }).trim().resize(wordmark ? WORDMARK : 84, 84, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer(); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
  }
  throw new Error(`No icon for ${name}`);
}
const font = "font-family=\"Helvetica Neue, Helvetica, Arial, sans-serif\"";
async function textWidth(label) {
  const { info } = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="700" height="90"><text x="10" y="62" ${font} font-weight="700" font-size="46">${label}</text></svg>`)).trim().toBuffer({ resolveWithObject: true });
  return info.width;
}

await fs.mkdir(out, { recursive: true });
await Promise.all(Object.entries(covers).map(async ([name, [file, focus, brands]]) => {
  const photo = path.join(out, `${name}-photo.webp`);
  if (originals) {
    const source = sharp(path.join(originals, file)).rotate(), { width, height } = await source.metadata();
    const cropped = Math.min(height, Math.round(width * H / W));
    await source.extract({ left: 0, top: Math.round((height - cropped) * focus), width, height: cropped }).resize(W, H).webp({ quality: 80 }).toFile(photo);
  }
  const layers = [{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#050505" stop-opacity="0"/><stop offset="1" stop-color="#050505" stop-opacity=".78"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/></svg>`), left: 0, top: 0 }];
  const PAD = 24, TAG = 120, GAP = 92, top = H - TAG - 116; // the featured card crops 80px off the bottom
  const widths = await Promise.all(brands.map(async ([, label]) => label ? PAD + 84 + 20 + await textWidth(label) + PAD + 8 : PAD + WORDMARK + PAD));
  let x = Math.round((W - widths.reduce((sum, width) => sum + width, 0) - GAP * (brands.length - 1)) / 2);
  if (x < 24) throw new Error(`${name}: product tags do not fit`);
  for (const [index, [slug, label]] of brands.entries()) {
    const width = widths[index];
    layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${TAG}"><rect width="${width}" height="${TAG}" rx="28" fill="#fff"/><text x="${PAD + 84 + 20}" y="76" ${font} font-weight="700" font-size="46" fill="#0b0b0d">${label}</text></svg>`), left: x, top });
    layers.push({ input: await icon(slug, !label), left: x + PAD, top: top + 18 });
    if (index < brands.length - 1) layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${GAP}" height="${TAG}"><text x="${GAP / 2}" y="73" text-anchor="middle" ${font} font-weight="700" font-size="38" fill="#fff">vs</text></svg>`), left: x + width, top });
    x += width + GAP;
  }
  await sharp(photo).composite(layers).webp({ quality: 82 }).toFile(path.join(out, `${name}.webp`));
}));
console.log(`${Object.keys(covers).length} covers written to public/images/guides`);
