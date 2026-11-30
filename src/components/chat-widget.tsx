'use client';

import Script from 'next/script';

// GoHighLevel (LeadConnector) chat widget.
//
// This site is a static export, so there is no server to hold an API key —
// the widget is loaded straight from LeadConnector and all conversation
// handling (AI auto-reply, live human takeover, notifications) happens in your
// GHL Conversations inbox.
//
// The widget ID is not a secret — it ships in the page source of every site
// that embeds the widget — so it lives in the repo rather than an env var.
// That keeps local, preview and production identical with nothing to forget.
// NEXT_PUBLIC_GHL_WIDGET_ID still overrides it if you ever need to point a
// build at a different GHL sub-account.
//
// Source: GHL → Sites → Chat Widget → data-widget-id
const FALLBACK_WIDGET_ID = '6b0cfd4790610acc780b3854';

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
      // afterInteractive, not lazyOnload: lazyOnload waits for the window
      // "load" event, which on this image- and video-heavy page is late
      // enough that the bubble often never appeared on a cold visit.
      strategy="afterInteractive"
    />
  );
}
