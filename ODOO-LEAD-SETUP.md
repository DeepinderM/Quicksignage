# Connecting website enquiries to Odoo leads

How form submissions on this site turn into CRM leads in Odoo.

> **Changed 1 Jan 2027.** This previously ran through FormSubmit
> (formsubmit.co). That domain is now suspended by its registrar
> (`Domain Status: clientHold`) and returns NXDOMAIN from every resolver, so
> nothing sent to it was ever delivered. Leads were reaching GoHighLevel but
> silently never reaching Odoo. FormSubmit has been removed from the code.

## The pipeline

```
[Website form] --fetch() POST--> [GoHighLevel inbound webhook]
                                          |
                    +---------------------+---------------------+
                    |                                           |
            [CRM contact in GHL]                   [Send Email action]
                                                               |
                                                  [leads@quicksignage.com.au]
                                                               |
                                              [Odoo Incoming Mail Server (IMAP)]
                                                               |
                                                        [CRM Lead]
```

The key fact: **Odoo polls the `leads@quicksignage.com.au` mailbox over IMAP.**
Anything that emails that address becomes a lead. The sender does not matter —
which is why GHL sending the mail works exactly as FormSubmit used to.

This site is a static export (`output: 'export'`), so there is no server at
request time: the browser cannot send SMTP or hold mailbox credentials. The
webhook URL is safe in client code because it is write-only.

## 1. The website side (already built)

`src/lib/leads.ts` POSTs JSON to the GHL inbound webhook. Both forms use it:

- the full quote form — `src/app/quote/page.tsx`
- the callback form in the bottom bar — `src/components/sticky-cta.tsx`

If delivery fails, the forms offer a `mailto:` with the whole lead pre-filled
(`buildLeadMailto`) so the enquiry is recoverable rather than lost.

### Field labels are capitalised on purpose

The Odoo scheduled action **"Parse Website Lead Fields"** (Cron ID 66) pattern
-matches these labels out of the email body to populate real CRM fields
instead of leaving one blob of text. Keep them exactly as-is:

`Source` · `Request Type` · `Name` · `Company` · `Email` · `Phone` ·
`Business Type` · `Package` · `Selected Items` · `Working Towards` ·
`Best Time To Call` · `Details` · `Package Summary`

`Source` exists because `leads@quicksignage.com.au` is shared with other sites
(AusPPF), so leads stay distinguishable in one inbox.

## 2. GoHighLevel setup

Location: `Udy7ARsRVnfeTOX58Hqj` (same sub-account as the site chat).

**Automation → Workflows →** the workflow holding the Inbound Webhook trigger.

1. **Trigger: Inbound Webhook.** Its URL is in `src/lib/leads.ts`. Note GHL
   bills this as a *premium* trigger, per execution.
2. **Action: Create/Update Contact** — maps the lead into the CRM.
3. **Action: Send Email** — this is what feeds Odoo:

   | Field | Value |
   |---|---|
   | To | `leads@quicksignage.com.au` |
   | Subject | `New lead — {{inboundWebhookRequest.Name}} — Quick Signage` |

   Body, keeping the labels above, one per line:

   ```
   Source: {{inboundWebhookRequest.Source}}
   Request Type: {{inboundWebhookRequest.Request Type}}
   Name: {{inboundWebhookRequest.Name}}
   Company: {{inboundWebhookRequest.Company}}
   Email: {{inboundWebhookRequest.Email}}
   Phone: {{inboundWebhookRequest.Phone}}
   Business Type: {{inboundWebhookRequest.Business Type}}
   Package: {{inboundWebhookRequest.Package}}
   Best Time To Call: {{inboundWebhookRequest.Best Time To Call}}
   Details: {{inboundWebhookRequest.Details}}
   ```

4. **Publish.** A draft workflow accepts the POST and returns 200 but does
   nothing — the webhook replies `"Success: test request received"` while in
   draft, which is the tell.

### Chat conversations are leads too

The site chat (`src/components/chat-widget.tsx`) feeds the same GHL
sub-account but does **not** pass through this workflow, so chat enquiries do
not reach Odoo. If they should, add a second workflow triggered on
*Customer Replied* / *Contact Created* with the same Send Email action.

## 3. Odoo setup (unchanged)

**Settings → Technical → Email → Incoming Mail Servers**

| Field | Value |
|---|---|
| Server type | IMAP |
| Server / port | the mail host for `quicksignage.com.au` |
| Username / password | the real login for `leads@quicksignage.com.au` |
| Action on incoming mail | Create a new record against `crm.lead` |

Use **Fetch Now** to confirm it pulls mail rather than waiting on the poll.

> **During the DNS cutover:** the MX for this domain resolves through the apex
> A record, so repointing the website at Vercel breaks mail — and therefore
> breaks Odoo lead ingestion — unless MX/SPF are made explicit first. See the
> migration notes.

## Testing end to end

1. Submit the live form with an obvious test name.
2. Confirm a contact appears in GHL.
3. Confirm an email lands in `leads@quicksignage.com.au`.
4. Confirm a lead appears in Odoo with the fields parsed, not one text blob.

Failing at step 2 means the workflow is not published; at step 3, the Send
Email action; at step 4, cron 66's field mapping.

## Known limitations

- **Single path.** GHL is now the only delivery route. If it is down, the
  forms fall back to the pre-filled `mailto:` and nothing reaches Odoo
  automatically.
- **Premium trigger cost.** Each lead consumes a GHL workflow execution, and
  the webhook URL is public in client code, so spam POSTs also cost
  executions. A honeypot field on the forms would reduce that.
- **Other sites.** Per the previous version of this doc, the AusPPF project
  posted to the same FormSubmit endpoint from a server-side API route. That
  endpoint is dead, so its leads are very likely failing silently too — worth
  checking separately.
