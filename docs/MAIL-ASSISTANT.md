# Mail assistant

The site reads new mail in `contact@saasfolio.tech` every two minutes and
answers routine messages. `support@saasfolio.tech` is an alias of that mailbox.

| Message | What happens |
|---|---|
| Discount or price question | Answered from the catalog, with a link to the guide |
| Question the site facts answer | Automatic reply in the same thread |
| Product suggestion | Saved and reviewed like a form submission; the decision is emailed |
| Advertising or partnership | Published prices are sent, and the owner is alerted |
| Refund, legal, security, privacy, press, unsure answer, "human" | Holding reply, star, stays unread, owner alert |
| Website contact form | Copied to the mailbox, owner alert |
| Reply to a message the owner wrote personally | No automatic reply, owner alert |
| Sales pitch, newsletter, robot | No reply, marked as read, stays in the inbox |

The model (Groq) only sorts mail and drafts text. `lib/server/mail-rules.mjs`
decides what may be sent: no links to other sites, no price or percentage that
is missing from the facts, no promises, and no answers to robots or senders
that our mail server did not confirm (those go to the owner instead). Limits: 5 automatic replies per sender and 60
in total per day. Every message is recorded in `inquiries` before a reply is
sent, so none is answered twice.

## Setup

1. Hostinger > Emails > saasfolio.tech > Agentic mail > API access > Create API
   token. Choose **Selected mailboxes** and only `contact@saasfolio.tech`.
2. Add `HOSTINGER_MAIL_API_TOKEN` and, for alerts, `OWNER_ALERT_EMAIL` to the
   website's environment variables, then redeploy. Never commit the token.

## How a sender is confirmed

Hostinger's receiving server writes `Authentication-Results` directly above or
directly below its own `Received` header, depending on the server. The code
accepts a result only in those two places, only from a
`*-smtpin<number>.hostinger.io` server, and only when both headers name the same
server. This relies on Hostinger checking every incoming message. Senders that fail are never answered. If Hostinger renames its servers,
all mail goes to the owner until `INBOUND` in `mail-rules.mjs` is updated.

Without the token nothing is read or sent. `MAIL_ASSISTANT=false` stops
automatic answers; decision emails keep working. With the token, decision
emails are sent from the mailbox and Resend is not needed for them.
