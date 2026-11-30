'use client';

import Script from 'next/script';

// GoHighLevel (LeadConnector) chat widget.
//
// This site is a static export, so there is no server to hold an API key —
// the widget is loaded straight from LeadConnector and all conversation
// handling (AI auto-reply, live human takeover, notifications) happens in your
// GHL Conversations inbox.
//
// To switch it on, set the widget ID. Get it from GHL:
//   Sites → Chat Widget → (your widget) → Copy the data-widget-id value
//
// Either put it in .env.local / Vercel project env as:
//   NEXT_PUBLIC_GHL_WIDGET_ID=xxxxxxxxxxxxxxxxxxxxxxxx
// or just paste it into FALLBACK_WIDGET_ID below.
//
// NEXT_PUBLIC_* values are inlined at build time, so after changing it in
// Vercel you need a fresh deploy for it to take effect.
const FALLBACK_WIDGET_ID = '';

const WIDGET_ID = process.env.NEXT_PUBLIC_GHL_WIDGET_ID || FALLBACK_WIDGET_ID;

export function ChatWidget() {
  // Render nothing until an ID is configured, so an unconfigured build does
  // not load a broken widget or log console errors.
  if (!WIDGET_ID) return null;

  return (
    <Script
      id="ghl-chat-widget"
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id={WIDGET_ID}
      strategy="lazyOnload"
    />
  );
}
