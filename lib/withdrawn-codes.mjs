const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Returns a guide without statements about codes that are no longer listed, so a
 * page never offers a code in its headline while its offer list says there is none.
 * @template {Record<string, any>} T
 * @param {T} guide
 * @param {string[]} codes
 * @returns {T}
 */
export function withoutWithdrawnCodes(guide, codes) {
  if (!codes.length) return guide;
  const pattern = new RegExp(`(?<![A-Za-z0-9_-])(?:${codes.map(escape).join("|")})(?![A-Za-z0-9_-])`);
  const names = value => pattern.test(typeof value === "string" ? value : JSON.stringify(value) || "");
  if (!names(guide)) return guide;
  const keep = list => Array.isArray(list) ? list.filter(item => !names(item)) : list;
  const text = value => names(value || "") ? "" : value;
  const steps = keep(guide.redemptionSteps);
  return {
    ...guide, searchTitle: text(guide.searchTitle) || undefined, metaDescription: text(guide.metaDescription), intro: text(guide.intro),
    summary: text(guide.summary) || "Compare the current plans on the official pricing page before you pay.",
    bestDiscountAnswer: text(guide.bestDiscountAnswer) || undefined,
    decisionRows: keep(guide.decisionRows), sections: keep(guide.sections), sourceNotes: keep(guide.sourceNotes),
    savingsOptions: keep(guide.savingsOptions), faqs: keep(guide.faqs),
    redemptionSteps: steps?.length === guide.redemptionSteps?.length ? steps : undefined,
  };
}
