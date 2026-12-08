// Shared lead-delivery config, used by both the full quote form
// (app/quote/page.tsx) and the callback form in the site-wide bottom bar
// (components/sticky-cta.tsx) so they always post to the same inbox in the
// same shape.

// The site's display name, used in the lead email's subject line.
export const SITE_TITLE = 'Quick Signage';
export const LEADS_EMAIL = 'leads@quicksignage.com.au';

// FormSubmit (formsubmit.co) forwards this straight to LEADS_EMAIL — free, unlimited,
// no signup, no keys to manage (unlike EmailJS's 200/month free cap). Trade-off: since
// it isn't authenticated as info@quicksignage.com.au, the delivered mail's technical
// From address is FormSubmit's own sending domain rather than that mailbox; the
// customer's own email is set as Reply-To so replying still goes to the right place.
// The FIRST submission ever sent to LEADS_EMAIL requires someone with access to that
// inbox to click a one-time confirmation link FormSubmit emails there — after that,
// submissions deliver automatically with no further action.
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${LEADS_EMAIL}`;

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

export async function sendLead(payload: Record<string, string>): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`FormSubmit request failed (${response.status})`);
  } finally {
    clearTimeout(timeout);
  }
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
