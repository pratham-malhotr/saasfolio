import "server-only";
import { mailConfigured, sendMail } from "@/lib/server/hostinger-mail";

// Same origin rule as lib/seo (kept local so this module stays dependency-free).
const absoluteUrl = (path: string) => new URL(path, `${new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://saasfolio.tech").origin}/`).toString();

// Transactional email through the site's own mailbox when its API token is set
// (see hostinger-mail.ts), otherwise through Resend. Sending is best effort: when no provider is configured, or a send
// fails, the calling flow still succeeds and nothing is retried here.
//
//   RESEND_API_KEY              Resend API key (server only)
//   TRANSACTIONAL_FROM_EMAIL    e.g. "SaaSFolio <brands@saasfolio.tech>" on a domain verified in Resend
//                               (falls back to NEWSLETTER_FROM_EMAIL)

export function transactionalEmailConfigured() {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.TRANSACTIONAL_FROM_EMAIL || process.env.NEWSLETTER_FROM_EMAIL;
  return mailConfigured() || Boolean(key && !/your_api_key|replace/i.test(key) && from && /@/.test(from));
}

const sentKeys = new Set<string>();
export async function sendTransactionalEmail(message: { to: string; subject: string; text: string; html: string; idempotencyKey: string }) {
  if (!transactionalEmailConfigured()) return false;
  try {
    if (mailConfigured()) {
      // The mail API has no idempotency key, so remember recent sends here.
      if (sentKeys.has(message.idempotencyKey)) return true;
      await sendMail(message);
      if (sentKeys.size >= 500) sentKeys.clear();
      sentKeys.add(message.idempotencyKey);
      return true;
    }
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": message.idempotencyKey },
      body: JSON.stringify({ from: process.env.TRANSACTIONAL_FROM_EMAIL || process.env.NEWSLETTER_FROM_EMAIL, to: [message.to], subject: message.subject, text: message.text, html: message.html }),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);

// Submitted names are untrusted. A word joiner after each dot or slash looks the
// same to readers but stops mail apps from turning the name into a link.
const unlinked = (name: string) => name.replace(/[\r\n\t]+/g, " ").replace(/[.\u3002\uff0e\uff61/\\@:]/g, "$&\u2060");

// Mail apps cannot show SVG, so this is the PNG logo. The name stays as text for apps that block images.
const BRAND = `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px"><tr><td style="padding-right:10px"><img src="${absoluteUrl("/brand/icon-96.png")}" width="36" height="36" alt="" style="display:block;border:0"></td><td style="font-family:Arial,sans-serif;font-weight:700;font-size:18px;color:#09090b">SaaS<span style="color:#5f8a00">Folio</span></td></tr></table>`;

/** HTML version of a plain-text reply: the logo, then the same words. Only our own pages become links. */
export function replyHtml(text: string) {
  const [body, notice = ""] = text.split("\n\n--\n");
  const paragraph = (value: string, style: string) => `<p style="${style}">${escapeHtml(value).replace(/\n/g, "<br>").replace(/(?<![\w.@/-])saasfolio\.tech(\/[a-z0-9/-]*[a-z0-9])?(?![\w-]|\.[a-z])/g, (_match, path = "") => `<a href="${absoluteUrl(path || "/")}" style="color:#4d7000">saasfolio.tech${path}</a>`)}</p>`;
  return `<!doctype html><html><body style="margin:0;padding:20px;background:#ffffff;font-family:Arial,sans-serif"><div style="max-width:560px">${BRAND}${body.split("\n\n").map(part => paragraph(part, "margin:0 0 14px;font-size:15px;line-height:1.6;color:#27272a")).join("")}${notice ? paragraph(notice, "margin:20px 0 0;font-size:12px;color:#71717a") : ""}</div></body></html>`;
}

function layout(title: string, paragraphs: string[], action?: { label: string; href: string }, purpose = "submit a brand") {
  const body = paragraphs.map(paragraph => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#27272a">${paragraph}</p>`).join("");
  const button = action ? `<p style="margin:22px 0"><a href="${escapeHtml(action.href)}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#c6ff3d;color:#0b1102;font-weight:700;text-decoration:none">${escapeHtml(action.label)}</a></p>` : "";
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f4f4f5;font-family:Arial,sans-serif"><div style="max-width:560px;margin:0 auto;padding:28px;border-radius:12px;background:#ffffff">${BRAND}<h1 style="margin:0 0 16px;font-size:21px;color:#09090b">${escapeHtml(title)}</h1>${body}${button}<p style="margin:24px 0 0;font-size:12px;color:#71717a">You received this because this address was used to ${escapeHtml(purpose)} to SaaSFolio. Reply to this email if you did not submit it.</p></div></body></html>`;
}

export function brandReceivedEmail(input: { to: string; brand: string; receipt: string; dnsName: string; dnsValue: string }) {
  const brand = unlinked(input.brand);
  const verifyUrl = absoluteUrl("/brands/promote#verify");
  const subject = `We received ${brand} — we are checking it now`;
  const text = [
    `Thanks for submitting ${brand} to SaaSFolio.`,
    `Your submission reference: ${input.receipt}`,
    "The check is automatic. We read your homepage and your pricing or documentation page, and email you as soon as your brand is approved or declined. If we cannot confirm the website at first, we try again over about four days.",
    "Optional: to confirm you manage the brand's domain, add this DNS TXT record:",
    `  Name:  ${input.dnsName}`,
    `  Value: ${input.dnsValue}`,
    "You can also check the record yourself:",
    verifyUrl,
  ].join("\n\n");
  const html = layout(`We received ${brand}`, [
    `Thanks for submitting <strong>${escapeHtml(brand)}</strong>. Your submission reference is <code>${escapeHtml(input.receipt)}</code>.`,
    "The check is automatic. We read your homepage and your pricing or documentation page, and email you as soon as your brand is approved or declined. If we cannot confirm the website at first, we try again over about four days.",
    "Optional: to confirm you manage the brand's domain, add this DNS TXT record:",
    `<code style="display:block;padding:10px;border-radius:6px;background:#f4f4f5;font-size:13px;word-break:break-all">Name: ${escapeHtml(input.dnsName)}<br>Value: ${escapeHtml(input.dnsValue)}</code>`,
  ], { label: "Check verification now", href: verifyUrl });
  return { to: input.to, subject, text, html, idempotencyKey: `brand-received:${input.receipt}` };
}

export function brandApprovedEmail(input: { to: string; brand: string; receipt: string; path?: string }) {
  const brand = unlinked(input.brand);
  const listingUrl = absoluteUrl(input.path || `/brands?q=${encodeURIComponent(input.brand)}`);
  const subject = `${brand} is now listed on SaaSFolio`;
  const text = [
    `Good news: ${brand} was verified and successfully added to the SaaSFolio brand directory.`,
    `See your listing: ${listingUrl}`,
    `Submission reference: ${input.receipt}`,
    `Want more visibility? Get a "Listed on SaaSFolio" badge for your website, or see sponsored placement, at ${absoluteUrl("/brands/promote#badge")}.`,
  ].join("\n\n");
  const html = layout(`${brand} is now listed`, [
    `Good news: <strong>${escapeHtml(brand)}</strong> was verified and successfully added to the SaaSFolio brand directory.`,
    `Submission reference: <code>${escapeHtml(input.receipt)}</code>`,
    `Want more visibility? You can <a href="${escapeHtml(absoluteUrl("/brands/promote"))}">promote your listing</a> or <a href="${escapeHtml(absoluteUrl("/brands/promote#badge"))}">add a "Listed on SaaSFolio" badge</a> to your website.`,
  ], { label: "View your listing", href: listingUrl });
  return { to: input.to, subject, text, html, idempotencyKey: `brand-approved:${input.receipt}` };
}

export function brandDeclinedEmail(input: { to: string; brand: string; receipt: string; reason: string }) {
  const brand = unlinked(input.brand), submitUrl = absoluteUrl("/submit");
  const next = "If you can fix this, you are welcome to submit the brand again.";
  return {
    to: input.to, subject: `${brand} was not added to SaaSFolio`,
    text: [`Thanks for submitting ${brand}. We could not add it to the SaaSFolio brand directory.`, `Reason: ${input.reason}`, next, submitUrl, `Submission reference: ${input.receipt}`].join("\n\n"),
    html: layout(`${brand} was not added`, [
      `Thanks for submitting <strong>${escapeHtml(brand)}</strong>. We could not add it to the SaaSFolio brand directory.`,
      `Reason: ${escapeHtml(input.reason)}`, next, `Submission reference: <code>${escapeHtml(input.receipt)}</code>`,
    ], { label: "Submit again", href: submitUrl }),
    idempotencyKey: `brand-declined:${input.receipt}`,
  };
}

const ALERT_PURPOSE = "ask for a code alert";
const alertLink = (id: string, token: string, action: string) => absoluteUrl(`/code-alert?id=${id}&token=${token}&action=${action}`);

export function codeAlertConfirmEmail(input: { to: string; brand: string; id: string; token: string }) {
  const confirm = alertLink(input.id, input.token, "confirm"), stop = alertLink(input.id, input.token, "stop");
  const lines = [`You asked SaaSFolio to tell you when ${input.brand} has a discount code.`, "Press the button to switch the alert on. We send one email when a code appears, then delete your address."];
  return {
    to: input.to, subject: `Confirm your ${input.brand} code alert`, text: [...lines, `Switch it on: ${confirm}`, `Not you, or changed your mind? Delete it here: ${stop}`].join("\n\n"),
    html: layout(`Tell you about ${input.brand} codes?`, [...lines.map(escapeHtml), `Not you? Ignore this email and we delete your address after 7 days, or <a href="${escapeHtml(stop)}">delete it now</a>.`], { label: "Switch on my alert", href: confirm }, ALERT_PURPOSE),
    idempotencyKey: `code-alert-confirm:${input.id}`,
  };
}

export function codeAlertEmail(input: { to: string; brand: string; slug: string; code: string; id: string }) {
  const href = absoluteUrl(`/discounts/${input.slug}`);
  const lines = [`${input.brand} now has a code on SaaSFolio: ${input.code}`, "The page shows where the code comes from, when we checked it and whether we tested it in a cart. Check the final price before you pay.", "This was the one email you asked for. We have now deleted your address from this alert."];
  return {
    to: input.to, subject: `${input.brand} has a discount code`, text: [...lines, href].join("\n\n"),
    html: layout(`${input.brand} has a code`, lines.map(escapeHtml), { label: `See the ${input.brand} code`, href }, ALERT_PURPOSE), idempotencyKey: `code-alert:${input.id}`,
  };
}

type CodeEmail = { to: string; brand: string; code: string; receipt: string };
const CODE_PURPOSE = "submit a discount code";
const NOT_TESTED = "This is a check of a published page. It is not a checkout test, so the provider may still refuse the code.";

function codeEmail(kind: string, input: CodeEmail, subject: string, title: string, lines: string[], action: { label: string; href: string }) {
  const reference = `Submission reference: ${input.receipt}`;
  return {
    to: input.to, subject, text: [...lines, `${action.label}: ${action.href}`, reference].join("\n\n"),
    html: layout(title, [...lines, reference].map(escapeHtml), action, CODE_PURPOSE), idempotencyKey: `code-${kind}:${input.receipt}`,
  };
}

export function codeReceivedEmail(input: CodeEmail) {
  return codeEmail("received", input, `We received your ${input.brand} code`, `We are checking ${input.code}`, [
    `Thanks for submitting ${input.code} for ${input.brand}.`,
    "The check is automatic. We look for the exact code on the provider's own pages or an established publisher's page, and repeat the check over the next few days if we cannot find it at first.",
    "We email you when it is approved or declined. You can also look it up with this reference and your email address.",
  ], { label: "Check your code", href: absoluteUrl("/submit/offer") });
}

export function codeApprovedEmail(input: CodeEmail & { path: string; evidenceHost: string }) {
  return codeEmail("approved", input, `Your ${input.brand} code is now on SaaSFolio`, `${input.code} is approved`, [
    ...input.evidenceHost
      ? [`We found ${input.code} on ${input.evidenceHost} and added it to the ${input.brand} page. It can take up to an hour to appear.`, NOT_TESTED, "We check it again every day and remove it if the source no longer shows it."]
      : [`We added ${input.code} to the ${input.brand} page, labelled as not confirmed because we did not find it on a published page. It can take up to an hour to appear.`, "We keep checking every day. If a published page confirms it the label changes, and otherwise the listing ends after 30 days."],
    "Links beside the code are SaaSFolio's own and may earn SaaSFolio a commission.",
  ], { label: `View the ${input.brand} page`, href: absoluteUrl(input.path) });
}

export function codeDeclinedEmail(input: CodeEmail & { reason: string }) {
  return codeEmail("declined", input, `Your ${input.brand} code was not added`, `${input.code} was not approved`, [
    `We could not add ${input.code} for ${input.brand}.`, `Reason: ${input.reason}`,
    "If the code is published on the provider's own site, you are welcome to submit it again with a link to that page.",
  ], { label: "Submit another code", href: absoluteUrl("/submit/offer") });
}

export function codeWithdrawnEmail(input: CodeEmail & { reason: string }) {
  return codeEmail("withdrawn", input, `Your ${input.brand} code was removed`, `${input.code} is no longer listed`, [
    `We removed ${input.code} from the ${input.brand} page.`, `Reason: ${input.reason}`,
    "If the provider publishes it again, you are welcome to resubmit it.",
  ], { label: "Submit another code", href: absoluteUrl("/submit/offer") });
}
