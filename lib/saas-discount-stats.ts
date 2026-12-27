import { getBrandDiscountData, getIndexableDiscountBrands } from "@/lib/brand-discounts";
import type { BrandSavingsOption } from "@/lib/data/brand-discount-guides";

// Statistics for /saas-discount-statistics, computed from the same verified
// guide data the brand pages show. A guide whose source review is older than
// its freshness window has no current savings and is left out, so every figure
// here is backed by an official source checked within the last 30 days.

export const PROGRAM_TYPES = ["Annual billing", "Organization offer", "Nonprofit discount", "Education offer", "Team discount", "Bundle discount"] as const;
export type ProgramType = typeof PROGRAM_TYPES[number];

export type DiscountStatsBrand = {
  slug: string; name: string; categorySlug: string; category: string;
  reviewedAt?: string; options: BrandSavingsOption[];
  /** Largest stated annual-billing discount in percent ("2 months free" = 16.7). */
  annualPercent?: number;
};

const WORD_NUMBERS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, six: 6 };

/** The largest annual-billing discount a saving states, as a percentage of the monthly price. */
export function annualDiscountPercent(saving: string): number | undefined {
  const percents = [...saving.matchAll(/(\d{1,3}(?:\.\d+)?)\s?%/g)].map(match => Number(match[1])).filter(value => value > 0 && value < 100);
  if (percents.length) return Math.max(...percents);
  const free = saving.match(/\b(\d+|one|two|three|four|six)\s+months?\s+free\b/i);
  if (!free) return undefined;
  const months = WORD_NUMBERS[free[1].toLowerCase()] ?? Number(free[1]);
  return months > 0 && months < 12 ? Math.round(months / 12 * 1000) / 10 : undefined;
}

/** The largest startup or cloud credit a saving states in US dollars ("Up to $200,000 in credits, or $350,000 for AI startups" = 350,000). */
export function dollarCredits(saving: string): number | undefined {
  if (!/\$\s?\d[^.]*\bcredits?\b/i.test(saving)) return undefined;
  const amounts = [...saving.matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)\s?(k|m|million)?\b/gi)].map(match => {
    const unit = match[2]?.toLowerCase();
    return Number(match[1].replace(/,/g, "")) * (unit === "k" ? 1_000 : unit ? 1_000_000 : 1);
  });
  const value = Math.max(...amounts);
  return Number.isFinite(value) && value >= 1_000 ? value : undefined;
}

export const median = (values: number[]) => {
  if (!values.length) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2 * 10) / 10;
};

export const share = (part: number, whole: number) => whole ? Math.round(part / whole * 100) : 0;

const ANNUAL_BANDS = [
  { label: "Under 15%", test: (value: number) => value < 15 },
  { label: "15–19% (includes 2 months free)", test: (value: number) => value >= 15 && value < 20 },
  { label: "20–24%", test: (value: number) => value >= 20 && value < 25 },
  { label: "25–34%", test: (value: number) => value >= 25 && value < 35 },
  { label: "35% or more", test: (value: number) => value >= 35 },
];

export function getSaasDiscountStats() {
  const guides = getIndexableDiscountBrands();
  const brands: DiscountStatsBrand[] = guides.flatMap(tool => {
    const data = getBrandDiscountData(tool);
    if (!data.savingsOptions.length) return [];
    const annual = data.savingsOptions.filter(option => option.type === "Annual billing").flatMap(option => annualDiscountPercent(option.saving) ?? []);
    return [{ slug: tool.slug, name: tool.name, categorySlug: tool.categorySlug, category: tool.category, reviewedAt: data.evidenceAt || data.guide?.reviewedAt, options: data.savingsOptions, annualPercent: annual.length ? Math.max(...annual) : undefined }];
  }).sort((a, b) => a.name.localeCompare(b.name, "en"));

  // Guides left out of the brand count, split by reason: an outdated source
  // review, or a current review that records no published saving of these kinds
  // (for example a brand whose only offer is a coupon code).
  const awaitingReview = guides.filter(tool => !getBrandDiscountData(tool).sourceNotesCurrent).length;

  const withType = (type: ProgramType) => brands.filter(brand => brand.options.some(option => option.type === type));
  const programs = PROGRAM_TYPES.map(type => ({ type, brands: withType(type) })).map(entry => ({ ...entry, count: entry.brands.length, share: share(entry.brands.length, brands.length) }));
  const annualBrands = brands.filter((brand): brand is DiscountStatsBrand & { annualPercent: number } => brand.annualPercent !== undefined);
  const annualValues = annualBrands.map(brand => brand.annualPercent);
  const bands = ANNUAL_BANDS.map(band => {
    const members = annualBrands.filter(brand => band.test(brand.annualPercent));
    return { label: band.label, count: members.length, share: share(members.length, annualBrands.length), brands: members };
  });
  const categories = Object.values(annualBrands.reduce<Record<string, { category: string; categorySlug: string; values: number[] }>>((groups, brand) => {
    (groups[brand.categorySlug] ||= { category: brand.category, categorySlug: brand.categorySlug, values: [] }).values.push(brand.annualPercent);
    return groups;
  }, {})).filter(group => group.values.length >= 5)
    .map(group => ({ category: group.category, categorySlug: group.categorySlug, brands: group.values.length, median: median(group.values)!, highest: Math.max(...group.values) }))
    .sort((a, b) => b.median - a.median || b.brands - a.brands);
  const credits = brands.flatMap(brand => brand.options.flatMap(option => {
    const amount = option.type === "Organization offer" ? dollarCredits(option.saving) : undefined;
    return amount ? [{ brand, amount, saving: option.saving, sourceUrl: option.sourceUrl }] : [];
  })).sort((a, b) => b.amount - a.amount || a.brand.name.localeCompare(b.brand.name))
    .filter((entry, index, all) => all.findIndex(other => other.brand.slug === entry.brand.slug) === index);
  const reviewDates = brands.flatMap(brand => brand.reviewedAt ? [brand.reviewedAt.slice(0, 10)] : []).sort();
  const programTypesPerBrand = brands.map(brand => new Set(brand.options.map(option => option.type)).size);

  return {
    guides: guides.length,
    awaitingReview,
    withoutSaving: guides.length - brands.length - awaitingReview,
    brands,
    programs,
    annual: { count: annualBrands.length, share: share(withType("Annual billing").length, brands.length), median: median(annualValues), mean: annualValues.length ? Math.round(annualValues.reduce((sum, value) => sum + value, 0) / annualValues.length * 10) / 10 : undefined, lowest: annualValues.length ? Math.min(...annualValues) : undefined, highest: annualValues.length ? Math.max(...annualValues) : undefined, bands, top: [...annualBrands].sort((a, b) => b.annualPercent - a.annualPercent || a.name.localeCompare(b.name)).slice(0, 10) },
    categories,
    credits,
    multiProgram: { count: programTypesPerBrand.filter(count => count >= 2).length, share: share(programTypesPerBrand.filter(count => count >= 2).length, brands.length) },
    reviewWindow: reviewDates.length ? { from: reviewDates[0], to: reviewDates.at(-1)! } : undefined,
  };
}

export type SaasDiscountStats = ReturnType<typeof getSaasDiscountStats>;

const csvCell = (value: string | number | undefined) => {
  const text = value === undefined ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** One row per recorded saving, for the downloadable dataset. */
export function saasDiscountCsv(stats: SaasDiscountStats = getSaasDiscountStats()) {
  const header = ["brand", "category", "saving_type", "saving", "annual_discount_percent", "official_source", "reviewed", "saasfolio_guide"];
  const rows = stats.brands.flatMap(brand => brand.options.map(option => [
    brand.name, brand.category, option.type, option.saving,
    option.type === "Annual billing" ? annualDiscountPercent(option.saving) : undefined,
    option.sourceUrl, brand.reviewedAt?.slice(0, 10), `https://saasfolio.tech/discounts/${brand.slug}`,
  ]));
  return [header, ...rows].map(row => row.map(csvCell).join(",")).join("\n") + "\n";
}
