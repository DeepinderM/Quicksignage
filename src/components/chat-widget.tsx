'use client';

import { useEffect, useRef } from 'react';

// GoHighLevel (LeadConnector) chat widget, in "embedded" placement.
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

// The loader always appends its <chat-widget> element to <body>. In GHL's
// "embedded" placement that element renders inline rather than as a floating
// bubble, so left alone it lands as a stray block at the very bottom of the
// page. We therefore wait for it to appear and move it into our own container.
//
// The script is injected from an effect, not next/script: the loader must not
// run until React has finished hydrating, or hydration clobbers the element it
// inserted and Stencil never upgrades it (symptom: a <chat-widget> tag with no
// shadow root and no "hydrated" class, so nothing renders).
export function ChatWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!WIDGET_ID) return;
    const container = containerRef.current;
    if (!container) return;

    // Move the widget here as soon as the loader creates it.
    const adopt = () => {
      const widget = document.querySelector('chat-widget');
      if (!widget || widget.parentElement === container) return false;
      container.appendChild(widget);
      return true;
    };

    if (!adopt()) {
      const observer = new MutationObserver(() => {
        if (adopt()) observer.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      // Stop watching if the widget never shows up (blocked, offline, etc.).
      const timeout = window.setTimeout(() => observer.disconnect(), 30000);

      if (!document.getElementById(SCRIPT_ID)) injectLoader();
      return () => {
        observer.disconnect();
        window.clearTimeout(timeout);
      };
    }

    if (!document.getElementById(SCRIPT_ID)) injectLoader();
  }, []);

  if (!WIDGET_ID) return null;
  return <div className="chat-embed-mount" ref={containerRef} />;
}

function injectLoader() {
  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.src = 'https://widgets.leadconnectorhq.com/loader.js';
  script.async = true;
  script.dataset.resourcesUrl = 'https://widgets.leadconnectorhq.com/chat-widget/loader.js';
  script.dataset.widgetId = WIDGET_ID;
  document.body.appendChild(script);
}
