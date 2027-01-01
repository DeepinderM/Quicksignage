// Shared lead-delivery config, used by both the full quote form
// (app/quote/page.tsx) and the callback form in the site-wide bottom bar
// (components/sticky-cta.tsx) so they always post to the same inbox in the
// same shape.

// The site's display name, used in the lead email's subject line.
export const SITE_TITLE = 'Quick Signage';
export const LEADS_EMAIL = 'leads@quicksignage.com.au';

// NOTE: leads used to be emailed via FormSubmit (formsubmit.co). That domain
// was suspended by its registrar (clientHold) and now returns NXDOMAIN from
// every resolver, so the route was removed on 1 Jan 2027 — it can only fail.
// The email that feeds Odoo's "Parse Website Lead Fields" automation is now
// sent by the GoHighLevel workflow instead (Send Email action -> LEADS_EMAIL),
// which keeps the CRM and Odoo fed from a single reliable delivery.

// Field labels in the payload match what the Odoo "Parse Website Lead Fields"
// automation looks for (Name, Company, Phone, Business Type, Package, Details)
// so it can populate the CRM lead's structured fields instead of leaving
// everything in the raw email body. "Source" exists because
// leads@quicksignage.com.au is a shared inbox across multiple sites — it's how
// Odoo (and anyone reading the raw email) can tell this one came from the
// Quick Signage site specifically.
// Fail fast rather than leaving the visitor on "Sending…" indefinitely.
// During the December 2026 FormSubmit outage the AJAX endpoint accepted the
// connection and then never responded, so an untimed fetch hung forever.
const SEND_TIMEOUT_MS = 12000;

// ---------------------------------------------------------------------------
// PRIMARY DELIVERY: GoHighLevel inbound webhook.
//
// Paste the webhook URL below (or set NEXT_PUBLIC_GHL_WEBHOOK_URL) and leads
// post straight into the GHL workflow — the same CRM the site chat feeds —
// instead of depending on FormSubmit, whose free service was fully down on
// 7-8 Dec 2026 and whose AJAX API was still dead on the 9th.
//
// To get it:  GHL -> Automation -> Workflows -> Create Workflow
//             -> Add New Trigger -> "Inbound Webhook" -> copy the URL.
// It looks like:
//   https://services.leadconnectorhq.com/hooks/Udy7ARsRVnfeTOX58Hqj/webhook-trigger/<id>
//
// The URL is write-only and safe to ship in client code — it accepts posts and
// returns nothing about the account, which is why this works on a static
// export with no API route and no secret.
const GHL_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL ||
  'https://services.leadconnectorhq.com/hooks/Udy7ARsRVnfeTOX58Hqj/webhook-trigger/dTn2vGWJW3lABDXYeixH';

async function postJson(url: string, payload: Record<string, string>, accept?: string): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(accept ? { Accept: accept } : {}) },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Lead delivery failed (${response.status})`);
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Delivers a lead to the GoHighLevel inbound webhook, which both stores it in
 * the CRM and (via the workflow's Send Email action) emails
 * leads@quicksignage.com.au so Odoo's lead parser picks it up.
 *
 * Throws if delivery fails, at which point the forms offer buildLeadMailto()
 * so the visitor can still send it themselves rather than the lead being lost.
 */
export async function sendLead(payload: Record<string, string>): Promise<void> {
  if (!GHL_WEBHOOK_URL) throw new Error('No lead delivery route configured');
  await postJson(GHL_WEBHOOK_URL, payload);
}

// Windows offered by the callback form, kept inside the published opening hours
// (siteContent.contact.hours — Monday to Friday, 9:00am-5:00pm).
export const callbackTimes = [
  'Any time during business hours',
  'Morning (9:00am - 12:00pm)',
  'Early afternoon (12:00pm - 2:30pm)',
  'Late afternoon (2:30pm - 5:00pm)',
] as const;

// Fallback when delivery fails (FormSubmit outage, blocked request, offline).
// Builds a mailto: with the lead already filled in, so a visitor can still get
// their enquiry to us in one click instead of the lead being lost.
export function buildLeadMailto(payload: Record<string, string>): string {
  const skip = new Set(['_subject', '_replyto', '_captcha', '_template']);
  const body = Object.entries(payload)
    .filter(([key, value]) => !skip.has(key) && value)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
  const subject = payload._subject || `Enquiry — ${SITE_TITLE}`;
  return `mailto:${LEADS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
