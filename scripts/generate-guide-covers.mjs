// Build guide covers: one picture per guide, plus the icons of the products it is about.
// Pictures, credits and product tags live in lib/data/guide-photography.ts.
//
//   node scripts/generate-guide-covers.mjs --originals=/folder [--only=slug,slug]
//
// The folder holds the full-size pictures as <article-slug>.jpg or .webp.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const flag = name => process.argv.find(arg => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const originals = flag("originals"), only = flag("only")?.split(",");
if (!originals) throw new Error("Pass --originals=/folder/with/full-size/pictures");
const W = 1440, H = 810, WORDMARK = 150;
const { GUIDE_COVERS } = loadCatalogModule("lib/data/guide-photography.ts");
const covers = Object.entries(GUIDE_COVERS).filter(([slug]) => !only || only.includes(slug));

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

async function original(slug) {
  for (const type of ["jpg", "webp"]) try { return await fs.readFile(path.join(originals, `${slug}.${type}`)); } catch (error) { if (error.code !== "ENOENT") throw error; }
  throw new Error(`No picture for ${slug} in ${originals}`);
}
const file = src => path.join(root, "public", src);
await fs.mkdir(file("/images/covers"), { recursive: true });
await Promise.all(covers.map(async ([slug, { src, photo: clean, tags: brands }]) => {
  const photo = file(clean);
  await sharp(await original(slug)).rotate().resize(W, H, { fit: "cover", position: "centre" }).webp({ quality: 80 }).toFile(photo);
  if (!brands.length) return;
  const layers = [{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#050505" stop-opacity="0"/><stop offset="1" stop-color="#050505" stop-opacity=".78"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/></svg>`), left: 0, top: 0 }];
  const PAD = 24, TAG = 120, GAP = 92, top = H - TAG - 116; // the featured card crops 80px off the bottom
  const widths = await Promise.all(brands.map(async ([slug, label]) => label ? (slug ? PAD + 84 + 20 : PAD + 8) + await textWidth(label) + PAD + 8 : PAD + WORDMARK + PAD));
  let x = Math.round((W - widths.reduce((sum, width) => sum + width, 0) - GAP * (brands.length - 1)) / 2);
  if (x < 24) throw new Error(`${src}: product tags do not fit`);
  for (const [index, [mark, label]] of brands.entries()) {
    const width = widths[index];
    layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${TAG}"><rect width="${width}" height="${TAG}" rx="28" fill="#fff"/><text x="${mark ? PAD + 84 + 20 : PAD + 8}" y="76" ${font} font-weight="700" font-size="46" fill="#0b0b0d">${label}</text></svg>`), left: x, top });
    if (mark) layers.push({ input: await icon(mark, !label), left: x + PAD, top: top + 18 });
    if (index < brands.length - 1) layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${GAP}" height="${TAG}"><text x="${GAP / 2}" y="73" text-anchor="middle" ${font} font-weight="700" font-size="38" fill="#fff">vs</text></svg>`), left: x + width, top });
    x += width + GAP;
  }
  await sharp(photo).composite(layers).webp({ quality: 82 }).toFile(file(src));
}));
console.log(`${covers.length} covers written to public/images/covers`);
