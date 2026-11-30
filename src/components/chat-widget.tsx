'use client';

import { useEffect } from 'react';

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

const SCRIPT_ID = 'ghl-chat-widget-loader';
const WIDGET_ID = process.env.NEXT_PUBLIC_GHL_WIDGET_ID || FALLBACK_WIDGET_ID;

// The script is injected from an effect rather than rendered via next/script.
// The loader appends its own <chat-widget> element to <body>, so it must not
// run until React has finished hydrating — otherwise hydration clobbers that
// element and Stencil never upgrades it (symptom: a <chat-widget> tag with no
// shadow root and no "hydrated" class, so no bubble ever appears).
// An effect runs after hydration by definition, and unlike next/script's
// lazyOnload it does not also wait on the window "load" event, which is slow
// on this image- and video-heavy page.
export function ChatWidget() {
  useEffect(() => {
    // Nothing to do until an ID is configured, and never inject twice.
    if (!WIDGET_ID) return;
    if (document.getElementById(SCRIPT_ID)) return;

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://widgets.leadconnectorhq.com/loader.js';
    script.async = true;
    script.dataset.resourcesUrl = 'https://widgets.leadconnectorhq.com/chat-widget/loader.js';
    script.dataset.widgetId = WIDGET_ID;
    document.body.appendChild(script);
    // Deliberately not removed on unmount: the layout persists for the whole
    // visit, and tearing the widget down would drop an in-progress chat.
  }, []);

  return null;
}
