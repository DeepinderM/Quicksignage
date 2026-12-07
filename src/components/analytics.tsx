'use client';

import Script from 'next/script';
import { GOOGLE_ADS_ID, GTM_ID, OPENAI_PIXEL_ID, OPENAI_SDK_URL } from '@/lib/tracking';

// Loads the three tags the WordPress site runs today. Conversions themselves
// are fired from lib/tracking.ts on form success, never on page load.
//
// Deliberately NOT loaded here:
//   - a GA4 tag: GA4 (G-PSPVJ6QD0B) lives inside the GTM container, so adding
//     it again would double-count pageviews and conversions.
//   - UA-135201214-1: dead property.
//   - the call-tracking conversion: it swaps the displayed phone number.
export function Analytics() {
  return (
    <>
      {/* Google Tag Manager — carries GA4. */}
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>

      {/* Google Ads — conversion id only, no GA4 config (see above). */}
      <Script
        id="gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>

      {/* OpenAI Ads pixel. */}
      <Script id="oaiq-init" strategy="afterInteractive">
        {`window.oaiq = window.oaiq || function () { (window.oaiq.q = window.oaiq.q || []).push(arguments); };
oaiq("init", { pixelId: "${OPENAI_PIXEL_ID}" });`}
      </Script>
      <Script id="oaiq-sdk" src={OPENAI_SDK_URL} strategy="afterInteractive" />
    </>
  );
}

// GTM's <noscript> fallback. Rendered in the layout body.
export function AnalyticsNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
