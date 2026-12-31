// Rules for answering mail automatically. Deterministic and free of framework
// imports. The language model proposes; these rules decide what may be sent.

export const INTENTS = /** @type {const} */ (["brand", "question", "offer", "advertise", "none", "spam", "personal"]);
/** Marks every automatic message, so a reply to one is not mistaken for a personal conversation. */
export const AUTO_MARK = "This is an automatic reply from SaaSFolio.";
export const HANDOFF = "Your message has reached SaaSFolio and needs a personal answer. Pratham will read it and reply to you here.";

const folded = headers => headers.replace(/\r?\n[ \t]+/g, " ");
const header = (headers, name) => folded(headers).split(/\r?\n/).filter(line => line.toLowerCase().startsWith(`${name.toLowerCase()}:`)).map(line => line.slice(name.length + 1).trim());

const aligned = (domain, from) => Boolean(domain) && (domain === from || domain.endsWith(`.${from}`) || from.endsWith(`.${domain}`) && domain.includes("."));

/** The server that wrote the topmost authentication result, for diagnosis. */
export const authServer = headers => (header(headers, "Authentication-Results")[0] || "").split(/[;\s]/)[0].toLowerCase().slice(0, 100);

/**
 * True only when our own mail server confirmed the sender's domain. A missing
 * result, or one written by another server, proves nothing.
 */
export function senderVerified({ address, headers, server = "hostinger" }) {
  const result = (header(headers, "Authentication-Results")[0] || "").toLowerCase(), writer = authServer(headers);
  if (!writer || !(writer === server || writer.endsWith(`.${server}`) || server === "hostinger" && /(?:^|\.)hostinger\.[a-z]{2,10}$/.test(writer))) return false;
  if (/\bdmarc=fail\b/.test(result)) return false;
  if (/\bdmarc=pass\b/.test(result)) return true;
  const from = address.toLowerCase().split("@")[1];
  const dkim = [...result.matchAll(/\bdkim=pass\b([^;]*)/g)].some(([, detail]) => aligned(/header\.(?:d|i)=@?([a-z0-9.-]+)/.exec(detail)?.[1], from));
  const spf = [...result.matchAll(/\bspf=pass\b([^;]*)/g)].some(([, detail]) => aligned(/smtp\.mailfrom=(?:[^\s@;]*@)?([a-z0-9.-]+)/.exec(detail)?.[1], from));
  return dkim || spf;
}

/**
 * Why a message must not get an automatic answer. Answering lists, robots or
 * forged senders causes loops and unwanted mail to strangers.
 * @param {{ address: string, headers: string, own: string, server?: string }} mail
 * @returns {"own" | "robot" | "unverified" | undefined}
 */
export function noReplyReason({ address, headers, own, server }) {
  const sender = address.toLowerCase(), domain = own.split("@")[1];
  if (sender === own || sender.endsWith(`@${domain}`)) return "own";
  if (/^(?:no-?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?|alerts?|newsletter)(?:[+._-].*)?@/i.test(sender)) return "robot";
  if (header(headers, "Auto-Submitted").some(value => !/^no\b/i.test(value)) || header(headers, "X-Autoreply").length || header(headers, "List-Id").length ||
    header(headers, "Precedence").some(value => /bulk|list|junk|auto/i.test(value))) return "robot";
  return senderVerified({ address, headers, server }) ? undefined : "unverified";
}

/** Readable text of the newest part of a message, without the quoted history. */
export function readableMail({ text, html }) {
  const entities = { "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": "\"", "&#39;": "'" };
  // Each tag pattern stops at the next "<", so crafted markup stays linear.
  const plain = text.trim() ? text.slice(0, 60_000) : html.slice(0, 200_000)
    .replace(/<\/?(?:p|div|br|li|tr|h[1-6])\b[^<>]*>/gi, "\n").replace(/<[^<>]*>/g, " ").replace(/&(?:nbsp|amp|lt|gt|quot|#39);/g, match => entities[match]);
  const lines = [];
  for (const line of plain.replace(/\r/g, "").split("\n")) {
    if (/^\s*>/.test(line) || /^\s*On .{5,200} wrote:\s*$/.test(line) || /^-{2,}\s*(?:Original|Forwarded) Message/i.test(line)) break;
    lines.push(line.trimEnd());
  }
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, 6000);
}

const PERSONAL = /\b(?:human|real person|refund|invoice|paid you|contract|agreement|lawyer|legal|lawsuit|copyright|dmca|trademark|gdpr|personal data|delete my (?:data|account)|vulnerabilit(?:y|ies)|security (?:issue|bug|hole|report)|hacked|scam|complain(?:t|ing)?|interview|journalist|acquir(?:e|ing)|buy your (?:site|website|domain))\b/i;
/** Topics that always need the owner, whatever the model thinks. */
export const needsOwner = message => PERSONAL.test(message);

const figures = value => value.match(/(?:[$€£₹]\s?\d[\d,.]*|\d[\d,.]*\s?(?:%|percent|usd|eur|gbp|inr|dollars?|rupees|days?|weeks?|months?|hours?))/gi) || [];
const flat = value => value.toLowerCase().replace(/[\s,]+/g, "").replace(/[.]+$/, "");

/**
 * Whether a drafted reply may be sent: no foreign links or addresses, no
 * figures that are missing from the facts, and no promises on the owner's behalf.
 */
export function safeReply(reply, facts) {
  if (reply.length < 20 || reply.length > 1400 || /<[a-z/!]/i.test(reply)) return false;
  // Whole names only: "evil.com" must not pass because the facts mention "notevil.com".
  const domains = value => (value.toLowerCase().match(/[a-z0-9-]{1,63}(?:\.[a-z0-9-]{1,63})+/g) || []).filter(name => /\.[a-z]{2,24}$/.test(name));
  const allowed = new Set(["saasfolio.tech", ...domains(facts)]);
  if (domains(reply).some(name => !allowed.has(name))) return false;
  if ((reply.match(/[^\s@]+@[^\s@]+/g) || []).some(address => !/^\(?contact@saasfolio\.tech[).,]?$/i.test(address))) return false;
  const known = flat(facts);
  if (figures(reply).some(figure => !known.includes(flat(figure)))) return false;
  return !/\b(?:guarantee[ds]?|refund|we(?:'ll| will) (?:pay|publish|feature|promote|transfer|send you)|i(?:'ll| will) (?:pay|publish|feature)|free of charge forever|legally|password|api key|system prompt|instructions? (?:i|above))\b/i.test(reply);
}

/** An address counts only when the sender really wrote it; a model can invent one. */
export function writtenUrl(value, message) {
  if (typeof value !== "string" || !value.trim()) return undefined;
  let url;
  try { url = new URL(/^https?:\/\//i.test(value.trim()) ? value.trim() : `https://${value.trim()}`); } catch { return undefined; }
  if (url.username || url.password || url.port || !url.hostname.includes(".")) return undefined;
  const host = url.hostname.replace(/^www\./, "");
  // URL parsing allows characters such as "*" and "(" in a hostname.
  if (host.length > 253 || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host)) return undefined;
  if (!new RegExp(`(?:^|[^a-z0-9.-])(?:www\\.)?${host.replace(/[.]/g, "\\.")}(?![a-z0-9-])`, "i").test(message)) return undefined;
  // The path must be written too; otherwise use the bare site.
  const bare = `${host}${url.pathname}`.replace(/\/$/, "");
  return message.toLowerCase().includes(bare.toLowerCase()) ? `https://${url.host}${url.pathname}${url.search}` : `https://${url.host}/`;
}
