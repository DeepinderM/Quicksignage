export type RetailTierItem = {
  number: string;
  caption: string;
  fullDescription: string;
  /** Real supplied photo; falls back to a generic stock image when omitted. */
  image?: string;
};

export type RetailTier = {
  name: string;
  subheadline: string;
  description: string;
  /** Shown for Professional/Premium: "Includes everything in X, plus:" */
  includesNote?: string;
  items: RetailTierItem[];
};

// Retail had no dedicated per-item photography of its own uploaded (see
// ../../assets/packages-images/), so most images here are thematically-close
// photos reused from other verticals' shoots (e.g. a generic "business cards"
// or "window frosting" photo) rather than a retail-specific shot. Items with
// no reasonable equivalent anywhere in the uploads fall back to
// imageForPackageItem()'s generic keyword-matched stock photo instead.
export const retailTiers: RetailTier[] = [
  {
    name: 'Starter',
    subheadline: 'The essentials. Clean, clear, and ready to sell.',
    description: 'Everything you need to open with a clean, consistent brand — fully designed, not just printed. Built for fast retail launches needing essential signage and front-of-house basics.',
    items: [
      { number: '01', caption: 'Brand-Ready Design Pass', fullDescription: 'We refine your logo, lock in your colour palette, and format every printed and signed item so your store presents as one clean, consistent brand.', image: '/assets/packages/retail/starter/brand-ready-design-pass.webp' },
      { number: '02', caption: 'Front Fascia Sign', fullDescription: 'Solid aluminium composite panels with a sun-resistant protective coat, built tough for heat and rain.' },
      { number: '03', caption: 'Lightbox Face Swap', fullDescription: 'A fresh, bright front panel for your existing light box using UV inks that stay vibrant day and night.' },
      { number: '04', caption: 'Window Vinyl & Decals', fullDescription: 'Clean cut-vinyl lettering on your front glass displaying your trading name, hours, and contact info.', image: '/assets/packages/retail/starter/window-vinyl-and-decals.webp' },
      { number: '05', caption: 'Price Tags & Shelf Talkers', fullDescription: 'Printed shelf-talkers, sale signs, and wipeable promo boards ready for immediate use on the shop floor.' },
      { number: '06', caption: 'Business Cards & Counter Boards', fullDescription: 'Premium matte business cards alongside rigid A5 foam board stands for offers and new arrivals.', image: '/assets/packages/retail/starter/business-cards-and-counter-boards.webp' },
      { number: '07', caption: 'Opening Promotion Flyers', fullDescription: 'Lightweight, weather-ready corflute signs for grand-opening announcements or footpath visibility.' },
      { number: '08', caption: '1-Page Launch Website', fullDescription: 'Custom-built on Next.js. Loads instantly on phones with your product range, hours, and location.', image: '/assets/packages/retail/starter/1-page-launch-website.webp' },
      { number: '09', caption: 'Google Maps Setup', fullDescription: 'Set up and verified so nearby shoppers can find you immediately on Google Maps.', image: '/assets/packages/retail/starter/google-maps-setup.webp' },
    ],
  },
  {
    name: 'Professional',
    subheadline: 'Stand out on the strip. Dominate the search.',
    description: 'Everything in Starter, upgraded with a brand-new light box, custom 3D letters, footpath signage, staff branding, and local search visibility.',
    includesNote: 'Includes everything in Starter, plus:',
    items: [
      { number: '01', caption: 'Complete Brand & Signage Styling', fullDescription: 'Full layout design across all your signs, staff branding, and true-to-scale storefront mockups.', image: '/assets/packages/retail/professional/complete-brand-and-signage-styling.webp' },
      { number: '02', caption: 'Complete Fabricated LED Lightbox', fullDescription: 'Brand-new, Australian-made aluminium light box with bright, energy-saving commercial LEDs.', image: '/assets/packages/retail/professional/complete-fabricated-led-lightbox.webp' },
      { number: '03', caption: '3D Storefront Letters', fullDescription: 'Clean dimensional letters cut on our CNC machines to give your shopfront real depth.', image: '/assets/packages/retail/professional/3d-storefront-letters.webp' },
      { number: '04', caption: 'Footpath Metal A-Frame', fullDescription: 'Heavy-duty pavement sign with two printed faces to pull in passing foot traffic.', image: '/assets/packages/retail/professional/footpath-metal-a-frame.webp' },
      { number: '05', caption: 'Branded Staff Uniforms', fullDescription: 'Printed or embroidered staff wear so your floor team looks sharp and on-brand.', image: '/assets/packages/retail/professional/branded-staff-uniforms.webp' },
      { number: '06', caption: 'In-Store Digital Displays', fullDescription: 'Laser-cut, UV-printed acrylic stands or small digital screens linking shoppers to your catalogue or loyalty program.', image: '/assets/packages/retail/professional/in-store-digital-displays.webp' },
      { number: '07', caption: 'Frosted Window Privacy Film', fullDescription: 'Sleek frosted graphics for stockroom or fitting areas while keeping natural light through the storefront.', image: '/assets/packages/retail/professional/frosted-window-privacy-film.webp' },
      { number: '08', caption: 'Custom Multi-Page Website + Catalogue', fullDescription: 'Fast, modern site with dedicated pages for your range, story, and store locator.', image: '/assets/packages/retail/professional/custom-multi-page-website-catalogue.webp' },
      { number: '09', caption: 'Photography & Local Search Launch', fullDescription: 'A half-day in-store photo session plus Google Search Ads and local SEO to drive foot traffic in week one.', image: '/assets/packages/retail/professional/photography-and-local-search-launch.webp' },
    ],
  },
  {
    name: 'Premium',
    subheadline: 'The complete flagship retail experience.',
    description: 'Everything in Professional, taken to the highest level — custom illuminated letters, click-and-collect ordering, full social media management, and AI search optimisation.',
    includesNote: 'Includes everything in Professional, plus:',
    items: [
      { number: '01', caption: 'Full Social Media Management', fullDescription: 'Complete handling of your Instagram, Facebook, and TikTok — product-led graphics, reels, copywriting, and active publishing.', image: '/assets/packages/retail/premium/full-social-media-management.webp' },
      { number: '02', caption: 'Custom 3D Fabricated Illuminated Letters', fullDescription: 'Built exactly to your style and space — front-lit, halo-lit, or open-face for 24/7 visibility.', image: '/assets/packages/retail/premium/custom-3d-fabricated-illuminated-letters.webp' },
      { number: '03', caption: 'Under-Awning Blade Sign', fullDescription: 'Double-sided projecting sign so shoppers spot your store from both directions on the strip.', image: '/assets/packages/retail/premium/under-awning-blade-sign.webp' },
      { number: '04', caption: 'Custom Interior LED Neon Sign', fullDescription: 'Eye-catching LED neon on clear acrylic backing — a photo-friendly in-store focal point.', image: '/assets/packages/retail/premium/custom-interior-led-neon-sign.webp' },
      { number: '05', caption: 'Full Store Sign & Uniform Suite', fullDescription: 'Extended branded uniforms plus matching fitting room, till, and directional signage.', image: '/assets/packages/retail/premium/full-store-sign-and-uniform-suite.webp' },
      { number: '06', caption: 'Custom Online Store + Click-and-Collect', fullDescription: 'Zero commissions. A fast web platform with full product catalogue, checkout, and in-store pickup.', image: '/assets/packages/retail/premium/custom-online-store-click-and-collect.webp' },
      { number: '07', caption: 'Video Reel & Full Product Photo Shoot', fullDescription: 'A full-day shoot delivering high-energy social reels and a full product photography library.', image: '/assets/packages/retail/premium/video-reel-and-full-product-photo-shoot.webp' },
      { number: '08', caption: 'AEO & Local Search Dominance', fullDescription: 'AI Engine Optimisation so your store appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/retail/premium/aeo-and-local-search-dominance.webp' },
      { number: '09', caption: 'Meta & Google Ads Engine', fullDescription: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search/Shopping to keep foot traffic and online orders steady.', image: '/assets/packages/retail/premium/meta-and-google-ads-engine.webp' },
    ],
  },
];

// Tier 4 — shown as the "Customized" tab: a dedicated write-up plus a pick-your-own
// checklist, since a bespoke scope is defined with the client rather than sold off a shelf.
export const retailCustomTier = {
  name: 'Customized',
  tagline: 'Built entirely around your store.',
  summary: 'For large-format stores, multi-site retailers, and unique fitouts needing custom fabrication, high-performance software, and a dedicated team.',
  ctaLabel: 'Build Your Custom Scope',
  items: [
    { title: 'Bespoke Brand & Material Styling', description: 'Complete custom design from the ground up: scaled sign placement mockups, custom font/colour matching, material sample boards, production-ready specs.' },
    { title: 'Bespoke Fitout Signage', description: 'Large-scale illuminated signs, custom metal finishes, unique dimensional lettering, or full storefront facade wraps.' },
    { title: 'Custom Software & Multi-Site Sync', description: 'Tailored platforms with real-time content sync across multiple stores and POS integrations.' },
    { title: 'Full-Scale Video & Photo Campaigns', description: 'Multi-day productions built for major seasonal launches.' },
    { title: 'Dedicated Growth Retainer', description: 'Ongoing multi-suburb SEO and paid ad management across Google and Meta.' },
    { title: 'Dedicated Project Lead', description: 'One direct contact coordinating manufacturing, engineering, and timelines start to finish.' },
  ],
};

export const retailFaqs = [
  {
    question: "What's the difference between the three packages?",
    answer: 'Starter covers what you need to open with a clean, consistent look. Professional adds a stronger shopfront presence using more affordable signage types like PVC letters or neon. Premium adds higher-end illuminated signage, interior branding, and launch-day production. All three include design.',
  },
  {
    question: 'What is included in the Retail Starter package?',
    answer: 'The Starter package covers a brand-ready design pass, a front fascia sign, a light box face swap, window vinyl and decals, price tags and shelf talkers, business cards and counter boards, opening promotion flyers, a 1-page launch website, and Google Maps setup.',
  },
  {
    question: 'How is Retail Professional different from Starter?',
    answer: 'Professional includes everything in Starter, plus a complete brand and signage restyle, a brand-new fabricated LED light box, 3D storefront letters, a footpath A-frame, branded staff uniforms, in-store digital displays, frosted window film, a custom multi-page website with catalogue, and a photography and local search launch.',
  },
  {
    question: 'What does the Retail Premium package add?',
    answer: 'Premium includes everything in Professional, plus full social media management, custom 3D fabricated illuminated letters, an under-awning blade sign, a custom interior LED neon sign, a full store sign and uniform suite, a custom online store with click-and-collect, a video reel and product photo shoot, AI Engine Optimisation, and a coordinated Meta and Google ads engine.',
  },
  {
    question: 'Can we mix and match items from different tiers?',
    answer: 'Yes — the tiers are a starting point. If you want neon from Professional but skip staff apparel, or add vehicle signage without the rest of Premium, tell us and we will scope it to your business.',
  },
  {
    question: 'Can you match our existing brand colours and logo?',
    answer: 'Yes — if you already have a logo or brand colours, we design to them across every item in your package. If you are still finalising your branding, we help develop it as part of the design service included at every tier.',
  },
  {
    question: 'How fast can you turn everything around before opening day?',
    answer: 'Timelines depend on scope and tier, but because one team coordinates every element, we can move faster than briefing separate suppliers individually. Talk to us early with your opening date and we will build a schedule around it.',
  },
  {
    question: 'Do you handle permits for illuminated shopfront signage?',
    answer: 'Council requirements vary by location. We can advise on what is needed for neon or illuminated 3D letters as part of your Professional or Premium package.',
  },
  {
    question: 'Can I order just a neon sign or a banner without the full package?',
    answer: 'Yes — neon and illuminated signage are available individually at quickneons.com.au, and banners are available individually at bannerguru.com.au.',
  },
  {
    question: 'Do we need to know exactly what we want before talking to you?',
    answer: 'No — most retail owners come to us with a fitout and a rough idea. Part of the consultation is working out which tier and which items fit your business.',
  },
];

export const retailProof = [
  { src: '/assets/webimages/office-building.webp', alt: 'Quick Signage building fascia signage and vehicle branding', label: 'Retail storefront signage' },
  { src: '/assets/work/lightbox.jpg', alt: 'Illuminated retail signage detail', label: 'Illuminated feature signage' },
  { src: '/assets/webimages/uv-printer-custom-art.webp', alt: 'Large-format UV print production for retail signage and graphics', label: 'In-house print production' },
];
