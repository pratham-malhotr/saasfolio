// Listings removed on 28 December 2026. Their old /tools, /deals and /compare addresses return "not found".
// The first group came with the earliest catalogue as sample data: the descriptions are shared between
// unrelated names, and the listed websites do not exist, are for sale or belong to someone else.
export const INVENTED_LISTINGS = [
  "armorid", "closerhq", "cogniflow-ai", "deployjet", "edgebase-cloud", "ledgerzen", "metricpulse",
  "nexusnotes", "pulsemail-pro", "sprintforge", "syntaxai", "vaultguard-security", "vectorcraft", "viralpeak",
];
// Products whose own website is gone.
export const CLOSED_LISTINGS = ["play-ht", "tome-app"];
export const REMOVED_LISTINGS: ReadonlySet<string> = new Set([...INVENTED_LISTINGS, ...CLOSED_LISTINGS]);
