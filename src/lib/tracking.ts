// Analytics / conversion IDs, mirroring what the WordPress site fires today so
// Google Ads and OpenAI Ads keep attributing leads across the migration.
//
// Recovered from the live quicksignage.com.au source, December 2026:
//   - GTM container carries GA4 (G-PSPVJ6QD0B). GA4 is NOT configured inline,
//     so we must not add a second GA4 tag here or pageviews double-count.
//   - The Ads conversion is fired directly via gtag on WordPress (not through
//     GTM), so we do the same — loading gtag with the AW id only.
//   - UA-135201214-1 is dead and deliberately not migrated.

export const GTM_ID = 'GTM-KX7RHGC';
export const GOOGLE_ADS_ID = 'AW-764747199';

// Fired on Contact Form 7 success on WordPress (`wpcf7mailsent`).
export const LEAD_CONVERSION_LABEL = 'AW-764747199/r_xmCN-loYQDEL-71OwC';

// NOT a lead conversion: this one is call-tracking, paired with
// phone_conversion_number '0450 045 952' to swap the displayed number.
// Left out deliberately — enabling it changes the phone number visitors see.
export const CALL_CONVERSION_LABEL = 'AW-764747199/ojntCK_27ZQBEL-71OwC';

export const OPENAI_PIXEL_ID = '6H6p8sjRyonNuHRAieafmd';
export const OPENAI_SDK_URL = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';

// WordPress guards against double-firing within 5s; same here, since both the
// quote form and the callback form can complete in quick succession.
const DEDUPE_MS = 5000;

/**
 * Call once a lead has actually been accepted by the backend — never on page
 * load, and never before the submission succeeds.
 */
export function trackLeadConversion(source: string): void {
  if (typeof window === 'undefined') return;

  const now = Date.now();
  if (window.__qsLeadLast && now - window.__qsLeadLast < DEDUPE_MS) return;
  window.__qsLeadLast = now;

  const eventId = `lead_${now}`;

  // Google Ads conversion.
  try {
    window.gtag?.('event', 'conversion', { send_to: LEAD_CONVERSION_LABEL });
  } catch {
    /* tracking must never break the form */
  }

  // GTM dataLayer, so tags can also be managed from the container later.
  try {
    window.dataLayer?.push({ event: 'generate_lead', lead_source: source, event_id: eventId });
  } catch {
    /* ignore */
  }

  // OpenAI Ads.
  try {
    window.oaiq?.('measure', 'lead_created', { type: 'customer_action' }, { event_id: eventId });
  } catch {
    /* ignore */
  }
}
