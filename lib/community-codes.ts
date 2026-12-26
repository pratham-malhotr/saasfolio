// Visitor-submitted discount codes: types and copy shared by the server
// pipeline (lib/server/community-codes.ts) and the interface. Client-safe.

/**
 * Where the automated review found the exact code. No value means a checkout
 * test. "unconfirmed" codes are listed for partner brands only, with a label
 * saying that no published page was found.
 */
export type CodeEvidence = "provider-page" | "publisher-page" | "unconfirmed";

/** A code listed by the automated review. Contains no submitter details and no submitter link. */
export interface CommunityCode {
  id: string;
  toolSlug: string;
  code: string;
  /** Short plain-text saving written from the validated submission. */
  summary: string;
  discountPercentage: number;
  terms: string;
  /** ISO date (YYYY-MM-DD) or empty. */
  expirationDate: string;
  evidence: CodeEvidence;
  /** Hostname only, empty when unconfirmed. Outbound clicks always use communityCodeHref. */
  evidenceHost: string;
  approvedAt: string;
  lastCheckedAt: string;
}

export type CodeDecision = "checking" | "approved" | "declined" | "withdrawn";

export interface CodeReviewStatus {
  decision: CodeDecision;
  /** Plain-language reason, safe to show to the submitter. */
  reason: string;
  /** ISO time of the next automatic check while decision is "checking". */
  nextCheckAt?: string;
}

/**
 * The only outbound link for a visitor-submitted code. /go/<brand> applies
 * SaaSFolio's partner link where one exists, so a submitted URL is never used.
 */
export function communityCodeHref(toolSlug: string) {
  return `/go/${encodeURIComponent(toolSlug)}`;
}
