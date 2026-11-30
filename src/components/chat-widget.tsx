'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

// GoHighLevel (LeadConnector) chat, presented as a floating launcher on every
// page.
//
// The widget's GHL placement is "embedded", so LeadConnector renders it inline
// rather than as its own floating bubble. Rather than depending on that GHL
// setting, we supply the launcher and panel ourselves and adopt the widget
// into the panel — so the chat is reachable from every page regardless of how
// the placement is configured. (If the placement is ever switched back to
// "floating", GHL would draw its own bubble too; see CHAT-SETUP.md.)
//
// This site is a static export, so there is no server to hold an API key — the
// widget loads straight from LeadConnector and all conversation handling (AI
// auto-reply, live human takeover, notifications) happens in your GHL
// Conversations inbox.
//
// The widget ID is not a secret — it ships in the page source of every site
// that embeds the widget — so it lives in the repo rather than an env var.
// NEXT_PUBLIC_GHL_WIDGET_ID still overrides it.
//
// Source: GHL → Sites → Chat Widget → data-widget-id
const FALLBACK_WIDGET_ID = '6b0cfd4790610acc780b3854';

const SCRIPT_ID = 'ghl-chat-widget-loader';
const WIDGET_ID = process.env.NEXT_PUBLIC_GHL_WIDGET_ID || FALLBACK_WIDGET_ID;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // The loader is injected on first open rather than on mount, so visitors who
  // never use the chat do not download it on every page. It must also run
  // after hydration — the loader appends its own <chat-widget> to <body>, and
  // if that happens mid-hydration React clobbers it and Stencil never upgrades
  // the element (symptom: a <chat-widget> tag with no shadow root).
  const load = useCallback(() => {
    if (document.getElementById(SCRIPT_ID)) return;
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://widgets.leadconnectorhq.com/loader.js';
    script.async = true;
    script.dataset.resourcesUrl = 'https://widgets.leadconnectorhq.com/chat-widget/loader.js';
    script.dataset.widgetId = WIDGET_ID;
    document.body.appendChild(script);
  }, []);

  // Move the widget into our panel as soon as the loader creates it.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const adopt = () => {
      const widget = document.querySelector('chat-widget');
      if (!widget) return false;
      if (widget.parentElement !== panel) panel.appendChild(widget);
      setLoaded(true);
      return true;
    };

    if (adopt()) return;
    const observer = new MutationObserver(() => {
      if (adopt()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), 30000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [open]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!WIDGET_ID) return null;

  return (
    <>
      {/* Kept mounted once opened so an in-progress conversation survives
          closing and reopening the panel. */}
      <div
        className={`chat-panel${open ? ' is-open' : ''}`}
        ref={panelRef}
        hidden={!open}
        role="dialog"
        aria-label="Chat with Quick Signage"
      >
        {!loaded && <p className="chat-panel-loading">Loading chat…</p>}
      </div>

      <button
        type="button"
        className={`chat-launcher${open ? ' is-open' : ''}`}
        onClick={() => {
          load();
          setOpen((value) => !value);
        }}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Chat with us'}
        title={open ? 'Close chat' : 'Chat with us'}
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      </button>
    </>
  );
}
