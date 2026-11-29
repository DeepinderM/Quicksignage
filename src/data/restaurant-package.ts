export type RestaurantTierItem = {
  title: string;
  description: string;
  /** Real supplied photo; falls back to a generic stock image when omitted. */
  image?: string;
};

export type RestaurantTier = {
  name: string;
  tagline: string;
  summary: string;
  items: RestaurantTierItem[];
};

export const restaurantTiers: RestaurantTier[] = [
  {
    name: 'Starter',
    tagline: 'The essentials. Clean, clear, and ready to open.',
    summary: 'Built for fast launches and businesses needing essential signage, print collateral, and front-of-house basics to open with a professional presence.',
    items: [
      { title: 'Brand-Ready Design Pass', description: 'We refine your logo, lock in your colour palette, and format every printed and signed item so your whole opening presents as one clean, consistent brand — not mismatched pieces.', image: '/assets/packages/restaurant/starter/brand-ready-design-pass.webp' },
      { title: 'Front Fascia Sign', description: 'Solid aluminium composite panels with a sun-resistant protective coat, built tough for heat and rain.' },
      { title: 'Lightbox Face Swap', description: 'A fresh, bright front panel for your existing light box using UV inks that stay vibrant day and night.', image: '/assets/packages/restaurant/starter/lightbox-face-swap.webp' },
      { title: 'Window Decals', description: 'Clean cut-vinyl lettering on your front glass displaying your trading name, hours, and contact info.', image: '/assets/packages/restaurant/starter/window-decals.webp' },
      { title: 'Printed Collateral Pack', description: 'Flyers, folding brochures, and wipeable counter/table displays ready for customer-facing use.', image: '/assets/packages/restaurant/starter/printed-collateral-pack.webp' },
      { title: 'Business Cards & A5 Counter Boards', description: 'Premium matte business cards alongside rigid A5 foam board stands for offers and promotions.', image: '/assets/packages/restaurant/starter/business-cards-and-a5-counter-boards.webp' },
      { title: 'Corflute Promotional Signs', description: 'Lightweight, weather-ready signs for grand-opening announcements or roadside visibility.' },
      { title: '1-Page Launch Website', description: 'Custom-built on Next.js. Loads instantly on phones with your services, hours, and tap-to-call button.', image: '/assets/packages/restaurant/starter/1-page-launch-website.webp' },
      { title: 'Google Maps Setup', description: 'Set up and verified so nearby customers can find you immediately on Google Maps.', image: '/assets/packages/restaurant/starter/google-maps-setup.webp' },
    ],
  },
  {
    name: 'Professional',
    tagline: 'Stand out on the block. Dominate the search.',
    summary: 'Everything in Starter, upgraded with a brand-new light box, custom 3D letters, roadside signage, staff branding, and local search visibility.',
    items: [
      { title: 'Complete Brand & Signage Styling', description: 'Full layout design across all your signs, staff branding, and true-to-scale building mockups.', image: '/assets/packages/restaurant/professional/complete-brand-and-signage-styling.webp' },
      { title: 'Complete Fabricated LED Lightbox', description: 'Brand-new, Australian-made aluminium light box with bright, energy-saving commercial LEDs. (Replaces the basic face swap.)', image: '/assets/packages/restaurant/professional/complete-fabricated-led-lightbox.webp' },
      { title: '3D Storefront Letters', description: 'Clean dimensional letters cut on our CNC machines to give your shopfront real depth.', image: '/assets/packages/restaurant/professional/3d-storefront-letters.webp' },
      { title: 'Roadside Metal A-Frame', description: 'Heavy-duty pavement sign with two printed faces to stop foot traffic.', image: '/assets/packages/restaurant/professional/roadside-metal-a-frame.webp' },
      { title: 'Branded Staff Uniforms', description: 'Printed or embroidered staff wear so your team looks sharp and consistent.', image: '/assets/packages/restaurant/professional/branded-staff-uniforms.webp' },
      { title: 'Interactive Digital Table/Counter Displays', description: 'Laser-cut, UV-printed acrylic stands linking customers directly to your digital menu, booking system, or review page.', image: '/assets/packages/restaurant/professional/interactive-digital-table-counter-displays.webp' },
      { title: 'Frosted Window Privacy Film', description: 'Sleek frosted graphics for indoor privacy while letting in natural light.', image: '/assets/packages/restaurant/professional/frosted-window-privacy-film.webp' },
      { title: 'Custom Multi-Page Website', description: 'Fast, modern site with dedicated pages for your story, services, and booking inquiries.', image: '/assets/packages/restaurant/professional/custom-multi-page-website.webp' },
      { title: 'Photography & Local Search Launch', description: 'A half-day on-site photo session plus Google Search Ads and local SEO to drive customers through the door in week one.', image: '/assets/packages/restaurant/professional/photography-and-local-search-launch.webp' },
    ],
  },
  {
    name: 'Premium',
    tagline: 'The complete flagship experience.',
    summary: 'Everything in Professional, taken to the highest level — custom illuminated letters, direct online ordering/booking, full social media management, and AI search optimisation.',
    items: [
      { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok. Branded post graphics, stories, short-form reels, copywriting, and active publishing.', image: '/assets/packages/restaurant/premium/full-social-media-management-and-creative-production.webp' },
      { title: 'Custom 3D Fabricated Illuminated Letters', description: 'Built exactly to your style and space. Front-lit, halo-lit, front-and-back lit, or open-face for bright 24/7 visibility.', image: '/assets/packages/restaurant/premium/custom-3d-fabricated-illuminated-letters.webp' },
      { title: 'Under-Awning Blade Sign', description: 'Double-sided projecting sign hung under the awning so people spot your business from both directions.', image: '/assets/packages/restaurant/premium/under-awning-blade-sign.webp' },
      { title: 'Custom Interior LED Neon Sign', description: 'Eye-catching LED neon on clear acrylic backing — a photo-friendly focal point.', image: '/assets/packages/restaurant/premium/custom-interior-led-neon-sign.webp' },
      { title: 'Full Venue Sign & Uniform Suite', description: 'Extended branded uniforms plus matching bathroom and counter signage.', image: '/assets/packages/restaurant/premium/full-venue-sign-and-uniform-suite.webp' },
      { title: 'Custom Direct-Ordering/Booking Platform', description: 'Zero commissions. A fast web platform where customers book or order directly.', image: '/assets/packages/restaurant/premium/custom-direct-ordering-booking-platform.webp' },
      { title: 'Video Reel & Full Photo Shoot', description: 'A full-day shoot delivering high-energy social video reels and an extensive photo library.', image: '/assets/packages/restaurant/premium/video-reel-and-full-photo-shoot.webp' },
      { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your business appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/restaurant/premium/aeo-and-local-search-dominance.webp' },
      { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search to keep demand steady all week.', image: '/assets/packages/restaurant/premium/meta-and-google-ads-engine.webp' },
    ],
  },
];

// Tier 4 — shown as the "Customized" tab: a dedicated write-up plus a pick-your-own
// checklist (built from these same bespoke offerings) instead of a fixed item grid,
// since a bespoke scope is defined with the client rather than sold off a shelf.
export const restaurantCustomTier = {
  name: 'Customized',
  tagline: 'Built entirely around your vision.',
  summary: 'For large venues, multi-site groups, and unique architectural projects needing custom fabrication, high-performance software, and a dedicated team.',
  ctaLabel: 'Build Your Custom Scope',
  items: [
    { title: 'Bespoke Brand & Material Styling', description: 'Complete custom design from the ground up: scaled sign placement mockups, custom font/colour matching, material sample boards, production-ready specs.' },
    { title: 'Bespoke Architectural Signage', description: 'Large-scale illuminated signs, custom metal finishes, unique dimensional lettering, or full building facade wraps.' },
    { title: 'Custom Software & Multi-Site Sync', description: 'Tailored platforms with real-time content sync across multiple branches and POS integrations.' },
    { title: 'Full-Scale Video & Photo Campaigns', description: 'Multi-day productions built for major seasonal launches.' },
    { title: 'Dedicated Growth Retainer', description: 'Ongoing multi-suburb SEO and paid ad management across Google and Meta.' },
    { title: 'Dedicated Project Lead', description: 'One direct contact coordinating manufacturing, engineering, and timelines start to finish.' },
  ],
};

export const restaurantFaqs = [
  { question: "What's the difference between the three packages?", answer: 'Starter covers the core launch assets for a clean, consistent opening. Professional adds stronger frontage, website and opening marketing, and extra customer touchpoints. Premium adds illuminated and feature signage, interior branding, and digital launch support. All three include design.' },
  { question: 'Can we mix and match items from different tiers?', answer: 'Yes. The tiers are a starting point. We can add an A-frame, website support, or menu signage without taking on the full package, or shape the scope around your actual fitout.' },
  { question: 'Can you match our existing brand colours and logo?', answer: 'Yes. We design to your existing identity across every item. If your branding is still forming, we help establish it as part of the design service included at every tier.' },
  { question: 'How fast can you turn everything around before opening day?', answer: 'Timelines depend on scope and tier. Talk to us early with your opening date and we will coordinate a practical schedule across design, production, delivery, and installation.' },
  { question: 'Do you handle permits for illuminated shopfront signage?', answer: 'Council requirements vary by location. We can advise on what is needed for neon or illuminated 3D letters as part of your Professional or Premium solution.' },
  { question: 'Can I request just a neon sign or a banner?', answer: 'Yes. Neon and illuminated signage can be explored with our QuickNeons specialist team, and banners with BannerGuru, while your main relationship stays with Quick Signage.' },
  { question: 'Do we need to know exactly what we want before talking to you?', answer: 'No. Most restaurant owners come with a fitout and a rough idea. The consultation is where we work out which tier and which elements fit your venue.' },
  { question: 'Do you include website and marketing support in the packages?', answer: 'Yes. Professional and Premium packages can include website and marketing support depending on your launch goals. Starter focuses on the physical brand assets needed to open, while the higher tiers extend into digital launches and campaign creative.' },
];

export const restaurantProof = [
  { src: '/assets/webimages/shopfront-bakery.webp', alt: 'Afghan Bakery storefront signage at dusk', label: 'Afghan Bakery storefront' },
  { src: '/assets/work/lightbox.jpg', alt: 'Quick Signage illuminated signage work', label: 'Illuminated feature detail' },
  { src: '/assets/webimages/neon-letters-gold.webp', alt: 'Brushed gold illuminated 3D letters on the production bench', label: 'Illuminated letter fabrication' },
];
