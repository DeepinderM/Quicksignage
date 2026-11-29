export type TradiesTierItem = {
  number: string;
  caption: string;
  fullDescription: string;
  image: string;
};

export type TradiesTier = {
  name: string;
  subheadline: string;
  description: string;
  /** Shown for Professional/Premium: "Includes everything in X, plus:" */
  includesNote?: string;
  items: TradiesTierItem[];
};

// Real supplied photography, copied in from assets/packages-images/ into
// public/assets/packages/tradies/ — see ../../assets/packages-images/README
// (or git history) for provenance if these ever need re-matching.
export const tradiesTiers: TradiesTier[] = [
  {
    name: 'Starter',
    subheadline: 'The essentials. Clean, clear, and ready to work.',
    description: 'Everything you need to look established and trustworthy from day one — fully designed, not just printed. Built for tradies and mobile service businesses needing essential branding and vehicle presence.',
    items: [
      { number: '01', caption: 'Brand-Ready Design Pass', fullDescription: 'We refine your logo, lock in your colour palette, and format every printed and signed item so every job site and vehicle presents one clean, consistent brand.', image: '/assets/packages/tradies/starter/brand-ready-design-pass.webp' },
      { number: '02', caption: 'Vehicle Door & Panel Decals', fullDescription: 'Cut-vinyl business name, phone number, and trade licence details applied cleanly to your ute or van doors.', image: '/assets/packages/tradies/starter/vehicle-door-and-panel-decals.webp' },
      { number: '03', caption: 'Magnetic Signs', fullDescription: 'Removable vehicle magnets for personal or second vehicles — swap between jobs or vehicles as needed.', image: '/assets/packages/tradies/starter/magnetic-signs.webp' },
      { number: '04', caption: 'Site & Safety Signage', fullDescription: 'Corflute site ID boards and basic safety signage for active job sites.', image: '/assets/packages/tradies/starter/site-and-safety-signage.webp' },
      { number: '05', caption: 'Business Cards & Quote Sheets', fullDescription: 'Premium matte business cards alongside printed quote/invoice sheet templates.', image: '/assets/packages/tradies/starter/business-cards-and-quote-sheets.webp' },
      { number: '06', caption: 'Uniform Name & Logo Print', fullDescription: 'Basic printed name/logo application on shirts or hi-vis for a professional on-site look.', image: '/assets/packages/tradies/starter/uniform-name-and-logo-print.webp' },
      { number: '07', caption: 'Yard/Storage Sign', fullDescription: 'Corflute or ACP sign for your yard, shed, or storage unit entrance.', image: '/assets/packages/tradies/starter/yard-storage-sign.webp' },
      { number: '08', caption: '1-Page Launch Website', fullDescription: 'Custom-built on Next.js. Loads instantly on phones with your services, service area, and tap-to-call button.', image: '/assets/packages/tradies/starter/1-page-launch-website.webp' },
      { number: '09', caption: 'Google Maps & Business Profile Setup', fullDescription: 'Set up and verified so local customers searching for your trade can find and call you immediately.', image: '/assets/packages/tradies/starter/google-maps-and-business-profile-setup.webp' },
    ],
  },
  {
    name: 'Professional',
    subheadline: 'Look bigger. Book more jobs.',
    description: 'Everything in Starter, upgraded with a full vehicle wrap, illuminated yard signage, embroidered uniforms, and local search visibility.',
    includesNote: 'Includes everything in Starter, plus:',
    items: [
      { number: '01', caption: 'Complete Brand & Fleet Styling', fullDescription: 'Full layout design across your fleet, uniforms, and site signage with true-to-scale vehicle mockups.', image: '/assets/packages/tradies/professional/complete-brand-and-fleet-styling.webp' },
      { number: '02', caption: 'Full Vehicle Wrap or Part-Wrap', fullDescription: 'Partial or full vehicle wrap with premium vinyl, laminated for durability against weather and wash wear.', image: '/assets/packages/tradies/professional/full-vehicle-wrap-or-part-wrap.webp' },
      { number: '03', caption: 'Illuminated Yard/Office Sign', fullDescription: 'Lightbox or illuminated fascia sign for your workshop, yard, or office entrance.', image: '/assets/packages/tradies/professional/illuminated-yard-office-sign.webp' },
      { number: '04', caption: 'Job Site A-Frame & Barrier Signage', fullDescription: 'Heavy-duty A-frame and printed barrier mesh for active site branding and safety compliance.', image: '/assets/packages/tradies/professional/job-site-a-frame-and-barrier-signage.webp' },
      { number: '05', caption: 'Embroidered Uniform Suite', fullDescription: 'Embroidered polos, jackets, and hi-vis — durable, premium branding that survives job-site wear.', image: '/assets/packages/tradies/professional/embroidered-uniform-suite.webp' },
      { number: '06', caption: 'Vehicle Fleet Roll-Out', fullDescription: 'Consistent decal/wrap application across multiple vehicles so your whole fleet reads as one business.', image: '/assets/packages/tradies/professional/vehicle-fleet-roll-out.webp' },
      { number: '07', caption: 'Site Hoarding/Fence Wrap', fullDescription: 'Printed mesh or corflute fencing wrap for larger job sites, turning site perimeter into brand exposure.', image: '/assets/packages/tradies/professional/site-hoarding-fence-wrap.webp' },
      { number: '08', caption: 'Custom Multi-Page Website with Service Pages', fullDescription: 'Fast, modern site with dedicated pages per trade/service, service area coverage, and quote request form.', image: '/assets/packages/tradies/professional/custom-multi-page-website-with-service-pages.webp' },
      { number: '09', caption: 'Photography & Local Search Launch', fullDescription: 'On-site work photography plus Google Search Ads and local SEO targeting your trade and service area.', image: '/assets/packages/tradies/professional/photography-and-local-search-launch.webp' },
    ],
  },
  {
    name: 'Premium',
    subheadline: 'The complete flagship trade business.',
    description: 'Everything in Professional, taken to the highest level — full fleet wrap program, custom quoting platform, full social media management, and AI search optimisation.',
    includesNote: 'Includes everything in Professional, plus:',
    items: [
      { number: '01', caption: 'Full Social Media Management', fullDescription: 'Complete handling of your Instagram, Facebook, and TikTok — before/after job content, reels, copywriting, and active publishing.', image: '/assets/packages/tradies/premium/full-social-media-management.webp' },
      { number: '02', caption: 'Custom Illuminated Building/Workshop Signage', fullDescription: 'Custom-fabricated illuminated letters or lightbox for your workshop or head office, built to your style.', image: '/assets/packages/tradies/premium/custom-illuminated-building-workshop-signage.webp' },
      { number: '03', caption: 'Under-Awning/Entry Blade Sign', fullDescription: 'Double-sided projecting sign for workshop or office street visibility.', image: '/assets/packages/tradies/premium/under-awning-entry-blade-sign.webp' },
      { number: '04', caption: 'Premium Full Fleet Wrap Program', fullDescription: 'Full-wrap design and application across your entire fleet with a unified premium finish.', image: '/assets/packages/tradies/premium/premium-full-fleet-wrap-program.webp' },
      { number: '05', caption: 'Full Uniform & PPE Branding Suite', fullDescription: 'Complete embroidered/printed range across uniforms, PPE, and site equipment.', image: '/assets/packages/tradies/premium/full-uniform-and-ppe-branding-suite.webp' },
      { number: '06', caption: 'Custom Quoting & Booking Platform', fullDescription: 'Zero commissions. A fast web platform where customers request quotes, book jobs, and track status directly.', image: '/assets/packages/tradies/premium/custom-quoting-and-booking-platform.webp' },
      { number: '07', caption: 'Video Reel & Full Job Photo Library', fullDescription: 'A full-day shoot capturing job-site footage and photos for ongoing marketing and proof-of-work content.', image: '/assets/packages/tradies/premium/video-reel-and-full-job-photo-library.webp' },
      { number: '08', caption: 'AEO & Local Search Dominance', fullDescription: 'AI Engine Optimisation so your trade business appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/tradies/premium/aeo-and-local-search-dominance.webp' },
      { number: '09', caption: 'Meta & Google Ads Engine', fullDescription: 'Coordinated local ad campaigns across Facebook, Instagram, and Google Search to keep quote requests flowing.', image: '/assets/packages/tradies/premium/meta-and-google-ads-engine.webp' },
    ],
  },
];

// Tier 4 — shown as the "Customized" tab: a dedicated write-up plus a pick-your-own
// checklist, since a bespoke scope is defined with the client rather than sold off a shelf.
export const tradiesCustomTier = {
  name: 'Customized',
  tagline: 'Built entirely around your fleet.',
  summary: 'For multi-vehicle operations, franchise groups, and unique trade businesses needing custom fabrication, high-performance software, and a dedicated team.',
  ctaLabel: 'Build Your Custom Scope',
  items: [
    { title: 'Bespoke Brand & Material Styling', description: 'Complete custom design from the ground up: scaled vehicle and site mockups, custom font/colour matching, material sample boards, production-ready specs.' },
    { title: 'Bespoke Fleet & Depot Signage', description: 'Large-scale illuminated depot signage, custom fleet wrap systems, or full workshop facade branding.' },
    { title: 'Custom Software & Multi-Site Sync', description: 'Tailored quoting/booking platforms with real-time sync across multiple depots and CRM integrations.' },
    { title: 'Full-Scale Video & Photo Campaigns', description: 'Multi-day productions built for major fleet launches or brand campaigns.' },
    { title: 'Dedicated Growth Retainer', description: 'Ongoing multi-suburb SEO and paid ad management across Google and Meta.' },
    { title: 'Dedicated Project Lead', description: 'One direct contact coordinating manufacturing, engineering, and timelines start to finish.' },
  ],
};

export const tradiesFaqs = [
  {
    question: "What's included in the Tradies Starter package?",
    answer: 'The Starter package covers a brand-ready design pass, vehicle door and panel decals, magnetic signs, site and safety signage, business cards and quote sheets, uniform name and logo print, a yard/storage sign, a 1-page launch website, and Google Maps and business profile setup.',
  },
  {
    question: 'Do you wrap the whole fleet or just one vehicle?',
    answer: 'Either — Starter and Professional both work for a single vehicle, and Professional and Premium both scale to a full fleet roll-out with consistent decal or wrap application across every vehicle so it reads as one business.',
  },
  {
    question: 'How is Tradies Professional different from Starter?',
    answer: 'Professional includes everything in Starter, plus a complete brand and fleet restyle, a full or partial vehicle wrap, illuminated yard or office signage, job site A-frame and barrier signage, an embroidered uniform suite, fleet roll-out across multiple vehicles, site hoarding wrap, a custom multi-page website with service pages, and a photography and local search launch.',
  },
  {
    question: 'What does the Tradies Premium package add?',
    answer: 'Premium includes everything in Professional, plus full social media management, custom illuminated building or workshop signage, an under-awning blade sign, a premium full fleet wrap program, a full uniform and PPE branding suite, a custom quoting and booking platform, a video reel and job photo library, AI Engine Optimisation, and a coordinated Meta and Google ads engine.',
  },
  {
    question: 'Can you match our existing brand colours and logo?',
    answer: 'Yes — if you already have a logo or brand colours, we design to them across every item in your package. If you are still finalising your branding, we help develop it as part of the design service included at every tier.',
  },
  {
    question: 'How fast can you turn a vehicle around?',
    answer: 'Timelines depend on scope and tier, but because one team coordinates design, production, and installation, we can usually move faster than briefing separate suppliers. Talk to us early with your timeline and we will build a schedule around it.',
  },
  {
    question: 'Do you handle permits for illuminated yard or workshop signage?',
    answer: 'Council requirements vary by location. We can advise on what is needed for illuminated signage as part of your Professional or Premium package.',
  },
  {
    question: 'Do we need to know exactly what we want before talking to you?',
    answer: 'No — most tradies come to us with a vehicle or two and a rough idea. Part of the consultation is working out which tier and which items fit your business.',
  },
];

export const tradiesProof = [
  { src: '/assets/work/hawk-trucks.jpg', alt: 'Branded tradie fleet vehicle signage', label: 'Hawk Logistics fleet signage' },
  { src: '/assets/work/hawk-truck-detail.jpg', alt: 'Vehicle decal and wrap detail for a trade business', label: 'Vehicle branding detail' },
  { src: '/assets/webimages/fleet-trailer-iga.webp', alt: 'IGA branded semi-trailer signage', label: 'Fleet trailer graphics' },
];
