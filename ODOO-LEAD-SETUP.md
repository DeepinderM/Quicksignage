# Connecting website enquiries to Odoo leads

This documents how form submissions on this site (and any other site using the
same pattern) turn into leads in Odoo — no custom backend, no paid email
service, no API keys stored in the website's code.

## The pipeline

```
[Website form] --fetch() POST--> [FormSubmit] --email--> [A real mailbox] --> [Odoo Incoming Mail Server] --> [CRM Lead]
```

Three independent pieces:

1. **The website** builds a JSON payload and POSTs it to FormSubmit.
2. **FormSubmit** (formsubmit.co) is a free relay with no signup and no API
   key — it just emails whatever fields you send it to a target address.
3. **Odoo** polls that mailbox (IMAP) and turns each incoming email into a
   CRM lead.

This site is a static export (`output: 'export'` in `next.config.ts`) — there
is no server at request time, so the form can't send SMTP directly or call a
server-side API route. FormSubmit is what makes "send a real email" possible
from a pure static site without exposing any real mailbox credentials in the
browser bundle.

## 1. The website side (already built)

In [`src/app/quote/page.tsx`](src/app/quote/page.tsx), the quote form's
`submit` handler POSTs JSON to:

```
https://formsubmit.co/ajax/leads@quicksignage.com.au
```

Key fields in the payload:

| Field | Purpose |
|---|---|
| `_subject` | Email subject line |
| `_replyto` | Set to the enquirer's own email, so replying from the inbox goes to them, not back through FormSubmit |
| `_captcha: 'false'` | Required for the request to succeed without a CAPTCHA step |
| `_template: 'table'` | Renders the fields as a clean HTML table instead of a plain list |
| `Source` | Which site the lead came from (`'Quick Signage'` here) — see [Sharing one inbox across sites](#sharing-one-inbox-across-multiple-sites) |
| `Name`, `Company`, `Email`, `Phone`, `Business Type`, `Package`, `Selected Items`, `Working Towards`, `Details`, `Package Summary` | The actual lead data |

The non-`_`-prefixed field **labels are capitalized on purpose** — this is
what lets an Odoo-side automation pattern-match them out of the email body
(see [step 3](#3-odoo-side-setup)).

## 2. The mailbox

A real inbox: `leads@quicksignage.com.au`, hosted wherever this domain's
email lives. It needs nothing special — FormSubmit just needs it to exist and
accept mail. Odoo needs IMAP (or POP) login credentials for it.

### One-time activation

The **first-ever** email FormSubmit tries to deliver to a brand-new address
isn't the real lead — it's a confirmation email with a one-time activation
link. Someone with access to that inbox has to click it once. After that,
every subsequent submission delivers automatically, forever, for free.

To trigger it: submit the live form once with test values, then check
`leads@quicksignage.com.au` for FormSubmit's confirmation email and click the
link inside it.

## 3. Odoo-side setup

In Odoo: **Settings → Technical → Email → Incoming Mail Servers → New**

| Field | Value |
|---|---|
| Server type | IMAP (preferred) or POP — whatever the mailbox host supports |
| Server name / port | Your mail host's IMAP server and port |
| Username / Password | The real login for `leads@quicksignage.com.au` |
| Actions to perform on incoming mail | Create a new record — point this at `crm.lead` so every email becomes a lead, **or** set the target Sales Team's Email Alias to this mailbox's local-part under CRM → Configuration → Sales Teams |

Test the connection, then click **Fetch Now** once to confirm it actually
pulls mail through before relying on the scheduled polling interval.

### Parsing structured fields out of the email

A scheduled action — **"Parse Website Lead Fields"** (Cron ID 66 in this
Odoo instance) — reads the incoming email body and extracts `Name`,
`Company`, `Phone`, `Business Type`, `Package`, and `Details` into the lead's
real CRM fields instead of leaving everything as one blob of email text. This
is exactly why the website's field labels are capitalized to match.

If you add a new site/form with different field names, either:
- match this same label set where the data maps naturally, or
- extend the cron (or add a second one) with its own field mapping.

## Sharing one inbox across multiple sites

`leads@quicksignage.com.au` is shared across more than one site (currently
also used by the AusPPF project). Every payload includes a `Source` field
(e.g. `'Quick Signage'`, or `'AusPPF website: contact form'`) specifically so
leads from different sites stay distinguishable once they're sitting in the
same inbox / same Odoo pipeline.

**Only one site needs to trigger FormSubmit's activation step** — activation
is per *recipient address*, not per *sending site*. Once
`leads@quicksignage.com.au` is activated, any other site that starts POSTing
to the same `https://formsubmit.co/ajax/leads@quicksignage.com.au` endpoint
works immediately with no further confirmation.

### Adding another site to this same pipeline

**Static/code site (no server at request time, like this one):**

```js
const payload = {
  _subject: 'New lead — [Site Name]',
  _replyto: customerEmail,
  _captcha: 'false',
  _template: 'table',
  Source: '[Site Name]',
  Name: name,
  Company: company,
  Email: customerEmail,
  Phone: phone,
  // ...whatever fields make sense for that site
};

await fetch('https://formsubmit.co/ajax/leads@quicksignage.com.au', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(payload),
});
```

**Site with a real server** (Node/Next.js API route, PHP, etc.): it can POST
to the same FormSubmit URL from server-side code, or send real SMTP directly
if preferred — either way, send the final email body with capitalized labels
if you want the parsing cron to pick it up. This is the approach used by the
AusPPF project's `src/app/api/contact/route.ts`.

**WordPress site:** most contact-form plugins (Contact Form 7, WPForms,
Elementor Forms) can just be pointed at `leads@quicksignage.com.au` directly
in their own settings — no code required, since WordPress already sends real
email via its own mail setup.

## Known limitations

- **From address**: FormSubmit isn't authenticated as `info@quicksignage.com.au`
  — the delivered email's technical From address is FormSubmit's own sending
  domain, not that real mailbox. `_replyto` is set to the customer's email so
  replying still goes to the right place; this only affects what shows as the
  raw sender header, not whether the lead gets through.
- **No dashboard**: FormSubmit has no submission history UI — the website's
  own success/error UI and the resulting email are the only record on the
  website side. (Odoo's CRM is the actual system of record once mail lands.)
- **Free tier**: FormSubmit is free with no published monthly cap (unlike
  EmailJS, which was evaluated first and rejected for its 200/month free
  limit — see git history / prior conversation for that comparison).
