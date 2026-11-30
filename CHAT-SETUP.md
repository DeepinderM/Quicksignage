# Chat widget setup (GoHighLevel)

The site loads the GoHighLevel / LeadConnector chat widget, which handles the
AI auto-reply **and** live human takeover. Conversations land in your existing
GHL Conversations inbox, so the mobile app notifies whoever is on chat duty.

Nothing here runs on a server — this site is a static export (`output: 'export'`),
so the widget is loaded directly from LeadConnector in the browser.

## 1. Turn it on

The widget stays completely inert until a widget ID is set. Get yours from GHL:

> **Sites → Chat Widget →** your widget **→** copy the `data-widget-id` value

Then set it in **one** of two places:

**Option A — Vercel env var (preferred)**

```
Vercel → quicksignage → Settings → Environment Variables
NEXT_PUBLIC_GHL_WIDGET_ID = xxxxxxxxxxxxxxxxxxxxxxxx
```

`NEXT_PUBLIC_*` values are baked in at build time, so **redeploy after changing it**.

**Option B — in code**

Paste it into `FALLBACK_WIDGET_ID` in [`src/components/chat-widget.tsx`](src/components/chat-widget.tsx).

## 2. After-hours handoff → callback form

Opening hours are Mon–Fri 9:00am–5:00pm. When nobody is available to take over,
point the bot at the site's existing callback form rather than leaving the
visitor hanging. It collects name, email, phone and preferred call time, and
posts to `leads@quicksignage.com.au` through the same FormSubmit pipeline as the
quote form — so it arrives with `Request Type: Callback requested` and is picked
up by the Odoo lead parser.

Two ways to trigger it, both live:

| Method | Use it for |
|---|---|
| Link to `https://quicksignage.vercel.app/#callback` | A bot reply or canned message. Works from anywhere, including off-site. |
| `window.quickSignage.openCallback()` | A custom action/button inside the widget on the page. |

The `#callback` hash opens the form on whatever page the visitor is already on,
and is cleared when they close it so the link keeps working.

There is also `/quote?callback=1`, which opens the **full** quote form with the
callback flag set — use that when you want the whole brief rather than just a
phone number.

Suggested bot message outside hours:

> Our team is offline right now (we're here Mon–Fri, 9am–5pm). Leave your number
> and a good time to call and we'll ring you back: https://quicksignage.vercel.app/#callback
> — or call 1300 15 16 16 during business hours.

## 3. Positioning

The GHL bubble floats bottom-right and would otherwise collide with the site's
sticky quote/callback/call bar, which goes full-width below 560px. `globals.css`
lifts it clear (`chat-widget` custom element, plus older `.lc_text-widget`
wrappers). **Once the widget is live, check this on a phone** — if GHL changes
its markup the selectors may need updating.
