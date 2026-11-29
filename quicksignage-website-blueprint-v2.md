# Quick Signage — Website Blueprint v2
### Quick Signage as the solutions powerhouse. Products live under QuickNeons and BannerGuru.

---

## 1. The Positioning (this changes everything about the site)

**Quick Signage does not sell products on its own website.** It sells *solutions* — complete branding and marketing packages for businesses that are starting up or already running. A visitor should never land on quicksignage.com.au and see "buy a corflute sign" or "buy a mesh banner." They should see "here's everything your restaurant/trade business/salon needs to look professional, and we handle all of it."

The individual products that make up those packages — banners, corflutes, mesh banners, neon and illuminated signage — are made and sold through the two specialist brands underneath:
- **QuickNeons** — illuminated and neon signage
- **BannerGuru** — banners, mesh banners, corflutes

Quick Signage is the front door and the relationship. QuickNeons and BannerGuru are the production/fulfillment engines behind specific product categories inside a package. A customer dealing with Quick Signage should feel like they have one advisor handling everything — they don't need to know or care that a banner in their package was produced under a different brand name.

**Practical effect on the website:**
- No product catalogue, no "shop," no per-item pages on quicksignage.com.au.
- Every page is organised around a business need or business type, and describes a *solution* — a package of services, not a list of SKUs.
- Packages list what's **included** (the services/products bundled in), never a price. Pricing stays quote-based across the whole site.
- QuickNeons and BannerGuru are referenced as the specialist teams who deliver certain parts of the package — mentioned, not sold from — with links out to their own sites for anyone who lands wanting to browse products directly rather than get a full solution.

---

## 2. Site Architecture

```
Home
├── Business Packages   (PRIMARY NAV — this IS the site)
│   ├── Starting a New Business
│   │   ├── Restaurant / Cafe Launch
│   │   ├── Retail Shop Launch
│   │   ├── Trade Business Launch
│   │   ├── Salon / Beauty Launch
│   │   ├── Medical / Allied Health Launch
│   │   ├── Real Estate Office Launch
│   │   ├── Gym / Fitness Studio Launch
│   │   └── Automotive / Mechanic Launch
│   └── Growing or Refreshing an Existing Business
│       ├── Rebrand & Shopfront Refresh
│       ├── Fleet & Vehicle Branding Rollout
│       ├── Multi-Location Consistency Package
│       └── Seasonal / Campaign Signage Package
│
├── How It Works           (Consult → Design → Produce → Install, one process for every package)
├── About Us                (Deepinder's story, the group behind Quick Signage, Geelong base)
├── Our Specialist Teams     (soft, brief — introduces QuickNeons + BannerGuru as the production arms; NOT a shop)
├── Gallery / Real Businesses We've Branded
├── Get a Solution           (consultation/quote request — not a "get a quote for X product" form)
├── Blog
└── Contact
```

Notice what's **gone** from the old structure: no "Signage," "Stickers," "Posters," "Business Stationery" top-level menus. Those product categories still exist as line items *inside* packages, and as content on QuickNeons/BannerGuru — not as their own sales pages on Quick Signage.

---

## 3. The Package Page Template

Every package page — whether "Restaurant Launch" or "Fleet Branding Rollout" — follows this structure:

1. **Hero** — names the situation, not the product. *"Opening a restaurant? We handle everything your brand needs to open ready."* CTA: "Talk to us about your launch."
2. **What's included** — a services checklist, described by outcome, not spec sheet:
   - Shopfront and window signage
   - Window vinyl and privacy graphics
   - Footpath/A-frame signage
   - Menu boards and printed menus
   - Business cards and brochures
   - Vehicle signage (if relevant)
   - Staff apparel
   - Illuminated feature signage (delivered with our QuickNeons team)
   - Banners and opening-day signage (delivered with our BannerGuru team)
   *(No prices anywhere on this list — it's a scope of what's covered, framed as one solution.)*
3. **Why one solution, not separate suppliers** — one point of contact, one consistent brand file, coordinated timing (especially important for a launch/opening day deadline), nothing falls between the cracks of multiple vendors.
4. **Proof** — a real business you've branded in this category: photos across every touchpoint (shopfront, van, menu, card).
5. **How it works** — the shared 4-step process, reused across every package page for consistency.
6. **FAQ** — specific to that business type (permits for illuminated signs, how fast before opening day, matching existing brand colours, etc.)
7. **Talk to us** CTA — leads to a consultation/solution request, not a per-product quote form.

This template is data-driven — one component, many packages — which also means adding a new package (new business type, or later a new location/territory) is a content change, not a rebuild.

---

## 4. Homepage Blueprint

1. **Hero** — sells the *solutions* positioning directly: *"We don't just make signs. We build the brand your business needs to launch, look right, and grow."* CTA: "Find your business package."
2. **Package grid** — tiles by business type/situation (the two groups from the sitemap: starting up vs. growing/refreshing), each linking to its package page. This replaces any product grid entirely.
3. **The Quick Signage difference** — one advisor, full-service delivery, specialist production behind the scenes, nothing about being "a sign shop."
4. **How it works** — 4-step process strip.
5. **Proof** — real business gallery, grouped by business type.
6. **Specialist teams, briefly** — one short section acknowledging QuickNeons and BannerGuru as the specialist production teams behind certain package elements (illuminated signage, banners/corflutes) — framed as depth/capability, not as a store directory. Light-touch, a few lines, logos, links out — this section should never compete with the packages for attention.
7. **Testimonials.**
8. **Where we work** — service area, framed generally (keeps room to grow) rather than hard-anchored to one town only.
9. **Footer** — full nav, contact, socials, and the two specialist brand links.

---

## 5. Content and Tone Rules for Copywriting

- Never use "buy," "shop," "order," or "price from" language anywhere on Quick Signage. Use "package," "solution," "included," "handled for you."
- Every headline addresses a *business situation* (opening, rebranding, expanding, refreshing) — never a product name.
- Packages are described as scopes of service ("we handle your shopfront, vehicle, print and opening-day signage") — never itemised with a dollar figure.
- QuickNeons/BannerGuru show up as *capability*, not as alternative places to shop — copy should always frame them as "our specialist team for X," reinforcing that everything still runs through Quick Signage.
- Keep page and template structure generic enough (business-type driven, not location-driven) that new packages or regions can be added later purely as content, without touching the design system or navigation logic.

---

## 6. Design Direction (building on the brand mockup already shown)

- Blue (from the lion mark) carries primary navigation and package-tile accents; pink/magenta is reserved for the single highest-priority CTA per page ("Talk to us," "Find your package"); gray does structural/neutral work. No gradients, clutter, or Divi-style stacked product rows.
- Photography-led — real branded businesses, not icons, as the main trust signal, same as the earlier direction.
- QuickNeons and BannerGuru keep their own accent moments within the shared system so the group reads as one family without either brand looking like Quick Signage's storefront.

---

## 7. Technical Notes (unchanged from v1, still recommended)

- Static-generated JS site (Next.js or Astro), content/data-driven pages so packages (and later, additional regions) are content edits, not developer work.
- Forms route into GoHighLevel as they do now.
- Full URL redirect map from the old WordPress product URLs — many are currently live in Google Ads and organic search — with GA4/GTM re-verified immediately post-launch.

---

## 8. Decisions Needed Before Content Drafting

- [ ] Confirm the final package list (business types under "Starting a New Business," plus the "Growing/Refreshing" packages)
- [ ] Confirm what's actually included per package (draft above is a starting point for Restaurant Launch)
- [ ] Confirm exactly how QuickNeons/BannerGuru should be named/introduced on the Quick Signage site (e.g. "our neon specialists" vs. a formal division name)
- [ ] Real job photos and one testimonial per package category
- [ ] Updated About Us copy (Deepinder's story)

---

## 9. Next Step

Once you confirm the package list and inclusions, I'll draft full page copy for the first 2–3 priority packages and mock up the homepage + one package page visually for sign-off, ahead of any development work.
