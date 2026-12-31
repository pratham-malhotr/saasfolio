import "server-only";
import { CATEGORIES } from "@/lib/catalog-categories";
import { BRAND_PRICING_MODELS, BRAND_RELATIONSHIPS } from "@/lib/brand-submission";
import { ownSourcePage } from "@/lib/server/brand-review-rules.mjs";
import { email, HttpError, text, website } from "@/lib/server/http";

// The brand name appears in emails sent to the submitted, unconfirmed address,
// so names must not carry a link, another address or extra lines of a message.
// Mail apps also link bare domains: one is allowed only as the whole name
// ("Cal.com") or when it is the submitted website's own domain.
function plainName(data: Record<string, unknown>, key: string, websiteUrl: string) {
  const value = text(data, key, 2, 100);
  const host = new URL(websiteUrl).hostname.replace(/^www\./, "");
  const words = value.normalize("NFKC").replace(/[\u3002\uff61]/g, ".").toLowerCase().split(/[\s,;:()<>[\]"']+/).filter(Boolean);
  const linked = words.some(word => /[\p{L}\p{N}]\.\p{L}{2,}/u.test(word) && !/^[\p{L}\p{N}-]+\.js$/u.test(word) && words.length > 1 && word.replace(/\.+$/, "") !== host);
  if (linked || /[\r\n\t\u2028\u2029/\\@\p{Cf}]|\bwww\./iu.test(value.normalize("NFKC"))) throw new HttpError(400, `Enter a ${key === "toolName" ? "brand" : "contact"} name without links, email addresses or line breaks.`);
  return value;
}

export function readBrandSubmission(data: Record<string, unknown>) {
  if (data.consent !== true) throw new HttpError(400, "Please agree to the submission and privacy terms.");
  const categorySlug = text(data, "categorySlug", 1, 100);
  const category = CATEGORIES.find(item => item.slug === categorySlug);
  if (!category) throw new HttpError(400, "Choose a listed software category.");
  const pricingModel = text(data, "pricingModel", 1, 40);
  const relationship = text(data, "relationship", 1, 50);
  if (!BRAND_PRICING_MODELS.some(value => value === pricingModel)) throw new HttpError(400, "Choose a supported pricing model.");
  if (!BRAND_RELATIONSHIPS.some(value => value === relationship)) throw new HttpError(400, "Choose your relationship to the brand.");
  if (!Array.isArray(data.keyFeatures) || data.keyFeatures.length < 3 || data.keyFeatures.length > 8) throw new HttpError(400, "Include between three and eight product features.");
  const keyFeatures = data.keyFeatures.map(feature => text({ feature }, "feature", 5, 160));
  if (new Set(keyFeatures.map(value => value.toLowerCase())).size !== keyFeatures.length) throw new HttpError(400, "Describe distinct product features.");
  const websiteUrl = website(data, "websiteUrl");
  const pricingUrl = website(data, "pricingUrl");
  if (!ownSourcePage(websiteUrl, pricingUrl)) throw new HttpError(400, "Link a pricing or documentation page on the brand's own website, separate from its homepage.");
  return {
    address: email(data, "founderEmail"),
    payload: {
      submissionType: "brand", toolName: plainName(data, "toolName", websiteUrl),
      websiteUrl, pricingUrl,
      tagline: text(data, "tagline", 60, 300), differentiator: text(data, "differentiator", 200, 8000),
      categorySlug, category: category.name, pricingModel, keyFeatures,
      contactName: plainName(data, "contactName", websiteUrl), relationship,
      reviewStatus: "pending", consent: true, submittedAt: new Date().toISOString(),
    },
  };
}
