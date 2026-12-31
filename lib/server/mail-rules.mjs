// Rules for answering mail automatically. Deterministic and free of framework
// imports. The language model proposes; these rules decide what may be sent.

export const INTENTS = /** @type {const} */ (["brand", "discount", "question", "offer", "advertise", "none", "spam", "personal"]);
/** Marks every automatic message, so a reply to one is not mistaken for a personal conversation. */
export const AUTO_MARK = "This is an automatic reply from SaaSFolio.";
export const HANDOFF = "Your message has reached SaaSFolio and needs a personal answer. Pratham will read it and reply to you here.";

const folded = headers => headers.replace(/\r?\n[ \t]+/g, " ");
const header = (headers, name) => folded(headers).split(/\r?\n/).filter(line => line.toLowerCase().startsWith(`${name.toLowerCase()}:`)).map(line => line.slice(name.length + 1).trim());

const aligned = (domain, from) => Boolean(domain) && (domain === from || domain.endsWith(`.${from}`) || from.endsWith(`.${domain}`) && domain.includes("."));

// Hostinger's inbound servers, for example "de-fra-smtpin11.hostinger.io".
const INBOUND = /^[a-z0-9-]{1,40}-smtpin\d{1,4}\.hostinger\.io$/;

/**
 * The sender check written by our own mail server, or undefined.
 *
 * A receiving server stamps "Received: ... by <itself>" above everything the
 * sender supplied. Hostinger's servers add their result either above that stamp
 * or directly below it, depending on the server. Only those two places count,
 * the result must name the same server as the stamp, and one above the stamp
 * wins. A sender's own copy sits lower, under the result Hostinger adds.
 */
export function ownResult(headers) {
  const lines = folded(headers).split(/\r?\n/), stamp = lines.findIndex(line => /^received:/i.test(line));
  if (stamp < 0) return undefined;
  const server = /\bby\s+([a-z0-9.-]+)\s/i.exec(lines[stamp].replace(/\([^()]*\)/g, " "))?.[1].toLowerCase();
  if (!server || !INBOUND.test(server)) return undefined;
  const isResult = line => /^authentication-results:/i.test(line || ""), above = lines.slice(0, stamp).filter(isResult);
  if (above.length > 1) return undefined;
  const line = above[0] || (isResult(lines[stamp + 1]) ? lines[stamp + 1] : undefined), value = line?.slice(line.indexOf(":") + 1).trim();
  return value && value.split(/[;\s]/)[0].toLowerCase() === server ? { server, value } : undefined;
}

/** Verdicts of one result header (RFC 8601), without comments and quoted text, which senders can influence. */
function verdicts(value) {
  let plain = "", depth = 0, quoted = false;
  for (let index = 0; index < value.length; index++) {
    const character = value[index];
    if (character === "\\") { index += 1; continue; }
    if (character === "\"" && !depth) { quoted = !quoted; continue; }
    if (quoted) continue;
    if (character === "(") depth += 1;
    else if (character === ")") depth = Math.max(0, depth - 1);
    else if (!depth) plain += character;
  }
  if (quoted || depth) return [];
  return plain.toLowerCase().split(";").slice(1).flatMap(segment => {
    const [first = "", ...rest] = segment.trim().split(/\s+/);
    const match = /^(dmarc|dkim|spf)=([a-z]+)$/.exec(first);
    const details = new Map(rest.map(item => [item.slice(0, item.indexOf("=")), item.slice(item.indexOf("=") + 1)]));
    return match ? [{ method: match[1], result: match[2], domain: name => details.has(name) ? details.get(name).split("@").pop() : undefined }] : [];
  });
}

/**
 * True only when our own mail server confirmed the sender's domain.
 * @param {{ address: string, headers: string }} mail
 */
export function senderVerified({ address, headers }) {
  const own = ownResult(headers), from = address.toLowerCase().split("@").pop();
  if (!own) return false;
  const results = verdicts(own.value), dmarc = results.filter(item => item.method === "dmarc");
  if (dmarc.length > 1 || dmarc.some(item => item.result === "fail")) return false;
  if (dmarc[0]?.result === "pass") return [undefined, from].includes(dmarc[0].domain("header.from"));
  return results.some(item => item.result === "pass" && (item.method === "dkim" && aligned(item.domain("header.d") || item.domain("header.i"), from) ||
    item.method === "spf" && aligned(item.domain("smtp.mailfrom"), from)));
}

/**
 * Why a message must not get an automatic answer. Answering lists, robots or
 * forged senders causes loops and unwanted mail to strangers.
 * @param {{ address: string, headers: string, own: string }} mail
 * @returns {"own" | "robot" | "unverified" | undefined}
 */
export function noReplyReason({ address, headers, own }) {
  const sender = address.toLowerCase(), domain = own.split("@")[1];
  if (sender === own || sender.endsWith(`@${domain}`)) return "own";
  if (/^(?:no-?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?|alerts?|newsletter)(?:[+._-].*)?@/i.test(sender)) return "robot";
  if (header(headers, "Auto-Submitted").some(value => !/^no\b/i.test(value)) || header(headers, "X-Autoreply").length || header(headers, "List-Id").length ||
    header(headers, "Precedence").some(value => /bulk|list|junk|auto/i.test(value))) return "robot";
  return senderVerified({ address, headers }) ? undefined : "unverified";
}

/** Without control characters and broken surrogates, which the database refuses to store. */
export const printable = value => value.replace(/[^\P{Cc}\n\t]/gu, "").toWellFormed();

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
  // Gmail sometimes wraps pasted links in its own redirect; use the address the sender meant.
  const unwrapped = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, 6000)
    .replace(/https:\/\/www\.google\.com\/url\?q=([^&\s"<>]{1,1000})[^\s"<>]*/g, (match, address) => {
      try { const decoded = decodeURIComponent(address); return /^https?:\/\/[^\s"<>\p{Cc}]+$/u.test(decoded) ? decoded : match; } catch { return match; }
    });
  return printable(unwrapped).slice(0, 6000);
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
  // Any dotted name that is not known is refused, including foreign-script and punycode domains.
  const dotted = value => (value.normalize("NFKC").replace(/[\u3002\uff61]/g, ".").toLowerCase().match(/[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]+)+/gu) || [])
    .filter(name => !/^[\d.]+$/.test(name) && !["e.g", "i.e", "a.m", "p.m"].includes(name));
  const allowed = new Set(["saasfolio.tech", ...dotted(facts)]);
  if (dotted(reply).some(name => !allowed.has(name))) return false;
  if ((reply.match(/[^\s@]+@[^\s@]+/g) || []).some(address => !/^\(?contact@saasfolio\.tech[).,]?$/i.test(address))) return false;
  const known = flat(facts);
  if (figures(reply).some(figure => !known.includes(flat(figure)))) return false;
  return !/\b(?:guarantee[ds]?|refund|we(?:'ll| will) (?:pay|publish|feature|promote|transfer|send you)|i(?:'ll| will) (?:pay|publish|feature)|free of charge forever|legally|password|api key|system prompt|instructions? (?:i|above))\b/i.test(reply);
}

/** Whether the message names a website other than ours. Suggesting a product needs one. */
export const namesWebsite = message => (message.toLowerCase().match(/[a-z0-9-]{1,63}(?:\.[a-z0-9-]{1,63})*\.[a-z]{2,24}(?![a-z0-9-])/g) || []).some(name => name !== "saasfolio.tech" && !name.endsWith(".saasfolio.tech") && !/^(?:e\.g|i\.e|node\.js|next\.js|vue\.js)$/.test(name));
export const asksForDiscount = message => /\b(?:discounts?|coupons?|promo(?:tion(?:al)?)?s?|vouchers?|deals?|codes?|cheaper|price|cost)\b/i.test(message);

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
