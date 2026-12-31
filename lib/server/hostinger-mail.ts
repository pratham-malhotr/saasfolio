import "server-only";

// Hostinger Mail API client for the site's own mailbox.
// HOSTINGER_MAIL_API_TOKEN is server only. MAILBOX_ADDRESS defaults to contact@saasfolio.tech.
// Reference: https://github.com/hostinger/mail-api (openapi.json)

const API = "https://api.mail.hostinger.com/api/v1";
export const mailboxAddress = () => (process.env.MAILBOX_ADDRESS || "contact@saasfolio.tech").toLowerCase();

export type MailMessage = {
  uid: number; date: string; unseen: boolean; size: number; subject: string | null;
  from: { name?: string; address: string } | null; messageId: string | null; inReplyTo: string | null;
};

export function mailConfigured() {
  const token = process.env.HOSTINGER_MAIL_API_TOKEN;
  return Boolean(token && token.length >= 16 && !/replace|your[-_]/i.test(token));
}

async function call(path: string, init: { method?: string; body?: unknown } = {}) {
  const response = await fetch(`${API}${path}`, {
    method: init.method || "GET", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(12_000),
    headers: { Authorization: `Bearer ${process.env.HOSTINGER_MAIL_API_TOKEN}`, Accept: "application/json", ...init.body ? { "Content-Type": "application/json" } : {} },
    ...init.body ? { body: JSON.stringify(init.body) } : {},
  });
  // The status is enough to act on; response bodies may quote private mail.
  if (!response.ok) { await response.body?.cancel(); throw new Error(`Mail API returned ${response.status}`); }
  return response;
}

let known: { address: string; id: string } | undefined;
async function mailboxPath() {
  const address = mailboxAddress();
  if (known?.address !== address) {
    const { data } = await (await call("/me")).json() as { data: { mailboxes: { resourceId: string; address: string }[] } };
    const mailbox = data.mailboxes.find(item => item.address.toLowerCase() === address);
    if (!mailbox || !/^AC[A-Za-z0-9]+$/.test(mailbox.resourceId)) throw new Error("The mail token does not include the site's mailbox.");
    known = { address, id: mailbox.resourceId };
  }
  return `/mailboxes/${known.id}`;
}

const folder = (name: string) => `folders/${encodeURIComponent(name)}/messages`;

/** Newest unread messages in the inbox. */
export async function unreadMail(limit = 25): Promise<MailMessage[]> {
  const { data } = await (await call(`${await mailboxPath()}/${folder("INBOX")}?perPage=${limit * 2}`)).json() as { data: MailMessage[] };
  return Array.isArray(data) ? data.filter(message => message.unseen && Number.isInteger(message.uid)).slice(0, limit) : [];
}

export async function mailText(uid: number, from = "INBOX"): Promise<{ text: string; html: string }> {
  const { data } = await (await call(`${await mailboxPath()}/${folder(from)}/${uid}/text`)).json() as { data: { text?: string; html?: string } };
  return { text: String(data?.text || ""), html: String(data?.html || "") };
}

/** Header block only; the rest of the message is not downloaded. */
export async function mailHeaders(uid: number): Promise<string> {
  const response = await call(`${await mailboxPath()}/${folder("INBOX")}/${uid}/source`);
  const reader = response.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let text = "";
  try {
    while (text.length < 64_000) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      if (/\r?\n\r?\n/.test(text)) break;
    }
  } finally { await reader.cancel().catch(() => undefined); }
  return text.split(/\r?\n\r?\n/)[0].slice(0, 64_000);
}

/** The message in the sent folder that someone is answering, if this mailbox sent it. */
export async function sentMessage(messageId: string): Promise<number | undefined> {
  const { data } = await (await call(`${await mailboxPath()}/${folder("INBOX.Sent")}/search?perPage=1`, { method: "POST", body: { header: `Message-ID:${messageId}` } })).json() as { data: MailMessage[] };
  return data?.[0]?.uid;
}

export async function flagMail(uid: number, addFlags: string[]) {
  await (await call(`${await mailboxPath()}/${folder("INBOX")}/${uid}`, { method: "PATCH", body: { addFlags } })).body?.cancel();
}

export async function sendMail(message: { to: string; subject: string; text: string; html?: string; replyTo?: number }) {
  const { to, subject, text, html, replyTo } = message;
  await call(`${await mailboxPath()}/send`, { method: "POST", body: {
    to: [to], displayName: "SaaSFolio", subject: subject.replace(/[\r\n]+/g, " ").slice(0, 200), text, ...html ? { html } : {},
    ...replyTo ? { inReplyTo: { uid: replyTo, folder: "INBOX" } } : {},
  } });
}
