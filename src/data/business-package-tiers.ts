export type BusinessTierItem = {
  title: string;
  description: string;
  /** Real supplied photo; falls back to a generic stock image when omitted. */
  image?: string;
};

export type BusinessTier = {
  name: string;
  tagline: string;
  summary: string;
  items: BusinessTierItem[];
};

export type BusinessCustomTier = {
  name: string;
  tagline: string;
  summary: string;
  ctaLabel: string;
  items: BusinessTierItem[];
};

export type BusinessPackageTiers = {
  tiers: BusinessTier[];
  customTier: BusinessCustomTier;
};

const customTier = (noun: string, signatureTitle: string, signatureDescription: string): BusinessCustomTier => ({
  name: 'Customized',
  tagline: 'Built entirely around your vision.',
  summary: `For large ${noun}s, multi-site groups, and unique projects needing custom fabrication, high-performance software, and a dedicated team.`,
  ctaLabel: 'Build Your Custom Scope',
  items: [
    { title: 'Bespoke Brand & Material Styling', description: 'Complete custom design from the ground up: scaled placement mockups, custom font/colour matching, material sample boards, production-ready specs.' },
    { title: signatureTitle, description: signatureDescription },
    { title: 'Custom Software & Multi-Site Sync', description: 'Tailored platforms with real-time content sync across multiple branches and CRM or POS integrations.' },
    { title: 'Full-Scale Video & Photo Campaigns', description: 'Multi-day productions built for major seasonal launches or brand campaigns.' },
    { title: 'Dedicated Growth Retainer', description: 'Ongoing multi-suburb SEO and paid ad management across Google and Meta.' },
    { title: 'Dedicated Project Lead', description: 'One direct contact coordinating manufacturing, engineering, and timelines start to finish.' },
  ],
});

// Note: 'tradies' is not listed here — it now has its own dedicated vertical
// page (src/data/tradies-package.ts), same as restaurants-cafes and retail-shops,
// rendered through the shared VerticalPackagePage rather than this generic path.
export const businessPackageTiers: Record<string, BusinessPackageTiers> = {
  'hair-beauty': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'The essentials. Polished from the street in.',
        summary: 'Built for new salons and studios needing essential window, signage, and appointment-card basics to open with a professional presence.',
        items: [
          { title: 'Brand-Ready Design Pass', description: 'We refine your logo, lock in your colour palette, and format every printed and signed item so your salon presents as one clean, consistent brand.', image: '/assets/packages/hair-beauty/starter/brand-ready-design-pass.webp' },
          { title: 'External Signage', description: 'Solid aluminium composite fascia signage built to present well day and night.', image: '/assets/packages/hair-beauty/starter/external-signage.webp' },
          { title: 'Window Frosting & Vinyl', description: 'Sleek frosted graphics and lettering for privacy, branding, and street presence.', image: '/assets/packages/hair-beauty/starter/window-frosting-and-vinyl.webp' },
          { title: 'Appointment & Loyalty Cards', description: 'Premium cards clients keep and bring back for repeat visits.', image: '/assets/packages/hair-beauty/starter/appointment-and-loyalty-cards.webp' },
          { title: 'Staff Aprons', description: 'Printed or embroidered aprons so your team looks sharp and consistent.', image: '/assets/packages/hair-beauty/starter/staff-aprons.webp' },
          { title: 'Printed Collateral Pack', description: 'Price lists, service menus, and gift cards ready for customer-facing use.', image: '/assets/packages/hair-beauty/starter/printed-collateral-pack.webp' },
          { title: 'Google Maps Setup', description: 'Set up and verified so nearby clients can find you immediately.', image: '/assets/packages/hair-beauty/starter/google-maps-setup.webp' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'A treatment-room-worthy brand.',
        summary: 'Everything in Starter, upgraded with feature wall lettering, a booking website, staff branding, and local search visibility.',
        items: [
          { title: 'Feature Wall Lettering', description: 'Dimensional lettering for a standout reception or feature wall moment.', image: '/assets/packages/hair-beauty/professional/feature-wall-lettering.webp' },
          { title: 'A-Frame Promotional Sign', description: 'A footpath sign for promotions, new services, or daily specials.', image: '/assets/packages/hair-beauty/professional/a-frame-promotional-sign.webp' },
          { title: 'Custom Multi-Page Website', description: 'Fast, modern site with dedicated pages for your services, team, and online booking.', image: '/assets/packages/hair-beauty/professional/custom-multi-page-website.webp' },
          { title: 'Branded Staff Uniforms', description: 'Printed or embroidered staff wear so your whole team looks consistent.', image: '/assets/packages/hair-beauty/professional/branded-staff-uniforms.webp' },
          { title: 'Interactive Digital Counter Display', description: 'A laser-cut, UV-printed acrylic stand linking clients directly to your booking system or review page.', image: '/assets/packages/hair-beauty/professional/interactive-digital-counter-display.webp' },
          { title: 'Social Media & Marketing Asset Pack', description: 'Branded post graphics and copywriting for opening week or a seasonal promotion.', image: '/assets/packages/hair-beauty/professional/social-media-and-marketing-asset-pack.webp' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with your Starter brand file.', image: '/assets/packages/hair-beauty/professional/extended-design-coverage.webp' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete flagship salon experience.',
        summary: 'Everything in Professional, taken to the highest level — illuminated signage, direct online booking, full social media management, and AI search optimisation.',
        items: [
          { title: 'Illuminated 3D Letters', description: 'Custom dimensional letters with internal illumination for a standout shopfront, day or night.', image: '/assets/packages/hair-beauty/premium/illuminated-3d-letters.webp' },
          { title: 'Custom Interior LED Neon Sign', description: 'Eye-catching LED neon on clear acrylic backing — a photo-friendly focal point for clients to share.', image: '/assets/packages/hair-beauty/premium/custom-interior-led-neon-sign.webp' },
          { title: 'Custom Direct-Booking Platform', description: 'Zero commissions. A fast web platform where clients book directly with no third party fees.', image: '/assets/packages/hair-beauty/premium/custom-direct-booking-platform.webp' },
          { title: 'Video Reel & Full Photo Shoot', description: 'A full-day shoot delivering high-energy social video reels and an extensive photo library.', image: '/assets/packages/hair-beauty/premium/video-reel-and-full-photo-shoot.webp' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok — branded graphics, stories, reels, and active publishing.', image: '/assets/packages/hair-beauty/premium/full-social-media-management-and-creative-production.webp' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your salon appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/hair-beauty/premium/aeo-and-local-search-dominance.webp' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search to keep the book full.', image: '/assets/packages/hair-beauty/premium/meta-and-google-ads-engine.webp' },
        ],
      },
    ],
    customTier: customTier('salon', 'Bespoke Interior Signage', 'Large-scale illuminated feature walls, custom metal finishes, or full reception and treatment-room build-outs.'),
  },
  'medical-allied-health': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'Clear, calm, and easy to find.',
        summary: 'Built for new and growing practices needing essential external signage, wayfinding, and patient-facing print to open with confidence.',
        items: [
          { title: 'Brand-Ready Design Pass', description: 'We refine your logo, lock in your colour palette, and format every printed and signed item so your practice presents as one consistent, trustworthy brand.', image: '/assets/packages/medical-allied-health/starter/brand-ready-design-pass.webp' },
          { title: 'External Practice Signage', description: 'Solid aluminium composite fascia signage that reads clearly from the street or car park.', image: '/assets/packages/medical-allied-health/starter/external-practice-signage.webp' },
          { title: 'Accessible Wayfinding', description: 'Clear directional signage meeting contrast and legibility standards for every visitor.' },
          { title: 'Reception & Room Signs', description: 'Consistent internal signage for reception, consult rooms, and amenities.', image: '/assets/packages/medical-allied-health/starter/reception-and-room-signs.webp' },
          { title: 'Appointment Cards & Brochures', description: 'Printed collateral for bookings, referrals, and patient information.', image: '/assets/packages/medical-allied-health/starter/appointment-cards-and-brochures.webp' },
          { title: 'Staff Name Badges', description: 'Printed name badges so patients know who they are speaking with.' },
          { title: 'Google Maps Setup', description: 'Set up and verified so nearby patients can find your practice immediately.', image: '/assets/packages/medical-allied-health/starter/google-maps-setup.webp' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'A practice patients trust before they arrive.',
        summary: 'Everything in Starter, upgraded with window privacy film, a booking website, staff apparel, and local search visibility.',
        items: [
          { title: 'Window Frosting & Privacy Film', description: 'Sleek frosted graphics for consult room privacy while keeping natural light.', image: '/assets/packages/medical-allied-health/professional/window-frosting-and-privacy-film.webp' },
          { title: 'Compliance-Ready Display Boards', description: 'Clear, compliant noticeboards for practice information and required disclosures.', image: '/assets/packages/medical-allied-health/professional/compliance-ready-display-boards.webp' },
          { title: 'Custom Multi-Page Website', description: 'Fast, modern site with dedicated pages for your services, practitioners, and online booking.', image: '/assets/packages/medical-allied-health/professional/custom-multi-page-website.webp' },
          { title: 'Staff Apparel', description: 'Printed or embroidered clinical wear for a consistent, professional look.', image: '/assets/packages/medical-allied-health/professional/staff-apparel.webp' },
          { title: 'Interactive Digital Reception Display', description: 'A laser-cut, UV-printed acrylic stand linking patients to your booking system or intake forms.', image: '/assets/packages/medical-allied-health/professional/interactive-digital-reception-display.webp' },
          { title: 'Local Search Launch', description: 'Google Search Ads and local SEO so new patients can find your practice in week one.', image: '/assets/packages/medical-allied-health/professional/local-search-launch.webp' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with your Starter brand file.', image: '/assets/packages/medical-allied-health/professional/extended-design-coverage.webp' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete flagship practice experience.',
        summary: 'Everything in Professional, taken to the highest level — full interior signage, direct online booking, and AI search optimisation across every consult room and location.',
        items: [
          { title: 'Illuminated Practice Signage', description: 'A brighter, illuminated frontage sign for round-the-clock visibility and after-hours patients.', image: '/assets/packages/medical-allied-health/premium/illuminated-practice-signage.webp' },
          { title: 'Full Interior Wayfinding Suite', description: 'Complete directional and room signage across a multi-practitioner or multi-room practice.' },
          { title: 'Custom Direct-Booking Platform', description: 'A fast, secure web platform where patients book directly with no third-party fees.', image: '/assets/packages/medical-allied-health/premium/custom-direct-booking-platform.webp' },
          { title: 'Photography & Local Search Launch', description: 'An on-site photo session plus Google Search Ads and local SEO to drive new patients from week one.', image: '/assets/packages/medical-allied-health/premium/photography-and-local-search-launch.webp' },
          { title: 'Full Digital Marketing Package', description: 'Coordinated Meta and Google ad campaigns to keep the appointment book full.', image: '/assets/packages/medical-allied-health/premium/full-digital-marketing-package.webp' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your practice appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/medical-allied-health/premium/aeo-and-local-search-dominance.webp' },
          { title: 'Full Brand System Design', description: 'A complete brand system covering every touchpoint above, ready to extend to a second location later.', image: '/assets/packages/medical-allied-health/premium/full-brand-system-design.webp' },
        ],
      },
    ],
    customTier: customTier('practice', 'Bespoke Interior & Wayfinding', 'Large-scale illuminated signage, custom accessible wayfinding systems, or full multi-room fitout branding.'),
  },
  'real-estate': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'Visible from the office to the open home.',
        summary: 'Built for new and growing agencies needing essential office signage, boards, and agent print to present a consistent brand from day one.',
        items: [
          { title: 'Brand-Ready Design Pass', description: 'We refine your logo, lock in your colour palette, and format every printed and signed item so every listing feels like the same trusted agency.', image: '/assets/packages/real-estate/starter/brand-ready-design-pass.webp' },
          { title: 'Office & Window Signage', description: 'Solid aluminium composite fascia signage and window vinyl for a professional office presence.', image: '/assets/packages/real-estate/starter/office-and-window-signage.webp' },
          { title: 'For Sale & Open Home Boards', description: 'Durable, weather-ready boards ready for every listing and open home.', image: '/assets/packages/real-estate/starter/for-sale-and-open-home-boards.webp' },
          { title: 'Corflute Directional Signs', description: 'Lightweight signs directing buyers to open homes and auctions.', image: '/assets/packages/real-estate/starter/corflute-directional-signs.webp' },
          { title: 'Agent Business Cards', description: 'Premium matte cards for every agent, ready for handouts and open homes.', image: '/assets/packages/real-estate/starter/agent-business-cards.webp' },
          { title: 'Brochures & Listing Folders', description: 'Branded print collateral for every listing package.', image: '/assets/packages/real-estate/starter/brochures-and-listing-folders.webp' },
          { title: 'Google Maps Setup', description: 'Set up and verified so buyers and vendors can find your office immediately.', image: '/assets/packages/real-estate/starter/google-maps-setup.webp' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'Dominate every listing, every suburb.',
        summary: 'Everything in Starter, upgraded with flags and event displays, agent branding, a campaign-ready website, and local search visibility.',
        items: [
          { title: 'Flags & Event Displays', description: 'Branded flags and banners for open homes, auctions, and community events.', image: '/assets/packages/real-estate/professional/flags-and-event-displays.webp' },
          { title: 'Vehicle Branding', description: 'Lettering or partial wraps for agent vehicles, turning every drive into visibility.', image: '/assets/packages/real-estate/professional/vehicle-branding.webp' },
          { title: 'Branded Staff Apparel', description: 'Printed or embroidered apparel so agents present consistently at every open home.', image: '/assets/packages/real-estate/professional/branded-staff-apparel.webp' },
          { title: 'Custom Multi-Page Website', description: 'Fast, modern site with dedicated pages for listings, agent profiles, and appraisal requests.', image: '/assets/packages/real-estate/professional/custom-multi-page-website.webp' },
          { title: 'Social Media & Marketing Asset Pack', description: 'Branded post graphics and copywriting for every new listing and sold announcement.', image: '/assets/packages/real-estate/professional/social-media-and-marketing-asset-pack.webp' },
          { title: 'Repeat Board Ordering System', description: 'Master artwork kept on file so repeat campaign boards are quick to order.', image: '/assets/packages/real-estate/professional/repeat-board-ordering-system.webp' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with your Starter brand file.', image: '/assets/packages/real-estate/professional/extended-design-coverage.webp' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete flagship agency experience.',
        summary: 'Everything in Professional, taken to the highest level — illuminated office signage, a full digital campaign engine, and AI search optimisation across every listing.',
        items: [
          { title: 'Illuminated Office Signage', description: 'A brighter, illuminated office frontage for round-the-clock brand visibility.', image: '/assets/packages/real-estate/premium/illuminated-office-signage.webp' },
          { title: 'Full Campaign Display Suite', description: 'A coordinated set of boards, flags, and banners for major auction campaigns.', image: '/assets/packages/real-estate/premium/full-campaign-display-suite.webp' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok — branded post graphics, reels, and active publishing.', image: '/assets/packages/real-estate/premium/full-social-media-management-and-creative-production.webp' },
          { title: 'Video Reel & Full Photo Shoot', description: 'A full-day shoot delivering high-energy listing videos and an extensive photo library.', image: '/assets/packages/real-estate/premium/video-reel-and-full-photo-shoot.webp' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your agency appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/real-estate/premium/aeo-and-local-search-dominance.webp' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search to keep listings in front of buyers.', image: '/assets/packages/real-estate/premium/meta-and-google-ads-engine.webp' },
          { title: 'Full Brand System Design', description: 'A complete brand system covering every touchpoint above, ready to extend to a second office later.', image: '/assets/packages/real-estate/premium/full-brand-system-design.webp' },
        ],
      },
    ],
    customTier: customTier('agency', 'Bespoke Office & Campaign Signage', 'Large-scale illuminated office signage, custom auction display systems, or full multi-office facade branding.'),
  },
  'gyms-fitness': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'The essentials. Energetic from the door in.',
        summary: 'Built for new studios needing essential entrance signage, wall graphics, and membership basics to open with a confident presence.',
        items: [
          { title: 'Brand-Ready Design Pass', description: 'We refine your logo, lock in your colour palette, and format every printed and signed item so your studio presents as one bold, consistent brand.', image: '/assets/packages/gyms-fitness/starter/brand-ready-design-pass.webp' },
          { title: 'External Entrance Signage', description: 'Solid aluminium composite fascia signage built to grab attention from the street.', image: '/assets/packages/gyms-fitness/starter/external-entrance-signage.webp' },
          { title: 'Wall & Motivational Graphics', description: 'Bold wall graphics that set the energy of your training floor.' },
          { title: 'Window Vinyl & Opening Hours', description: 'Clean cut-vinyl lettering displaying your trading name, hours, and contact info.', image: '/assets/packages/gyms-fitness/starter/window-vinyl-and-opening-hours.webp' },
          { title: 'Membership Cards & Flyers', description: 'Printed collateral for sign-ups, referrals, and promotions.', image: '/assets/packages/gyms-fitness/starter/membership-cards-and-flyers.webp' },
          { title: 'Staff Apparel', description: 'Printed or embroidered staff wear for trainers and front-of-house.', image: '/assets/packages/gyms-fitness/starter/staff-apparel.webp' },
          { title: 'Google Maps Setup', description: 'Set up and verified so nearby members can find you immediately.', image: '/assets/packages/gyms-fitness/starter/google-maps-setup.webp' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'Build the whole member experience.',
        summary: 'Everything in Starter, upgraded with a launch website, merchandise, footpath signage, and local search visibility.',
        items: [
          { title: 'A-Frame Launch Banner', description: 'A footpath sign for launch promotions, trial offers, and daily specials.', image: '/assets/packages/gyms-fitness/professional/a-frame-launch-banner.webp' },
          { title: 'Branded Merchandise', description: 'Apparel and accessories members want to wear outside the studio.', image: '/assets/packages/gyms-fitness/professional/branded-merchandise.webp' },
          { title: 'Custom Multi-Page Website', description: 'Fast, modern site with dedicated pages for class timetables, memberships, and trial bookings.', image: '/assets/packages/gyms-fitness/professional/custom-multi-page-website.webp' },
          { title: 'Interactive Digital Front Desk Display', description: 'A laser-cut, UV-printed acrylic stand linking members to your booking app or class schedule.', image: '/assets/packages/gyms-fitness/professional/interactive-digital-front-desk-display.webp' },
          { title: 'Social Media & Marketing Asset Pack', description: 'Branded post graphics and copywriting for opening week or a challenge launch.', image: '/assets/packages/gyms-fitness/professional/social-media-and-marketing-asset-pack.webp' },
          { title: 'Feature Neon Sign', description: 'An eye-catching neon element made with our QuickNeons specialist team.', image: '/assets/packages/gyms-fitness/professional/feature-neon-sign.webp' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with your Starter brand file.', image: '/assets/packages/gyms-fitness/professional/extended-design-coverage.webp' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete flagship studio experience.',
        summary: 'Everything in Professional, taken to the highest level — illuminated signage, direct online booking, full social media management, and AI search optimisation.',
        items: [
          { title: 'Illuminated 3D Letters', description: 'Custom dimensional letters with internal illumination for a standout entrance, day or night.', image: '/assets/packages/gyms-fitness/premium/illuminated-3d-letters.webp' },
          { title: 'Custom Interior LED Neon Sign', description: 'A photo-friendly LED neon focal point members will tag and share.', image: '/assets/packages/gyms-fitness/premium/custom-interior-led-neon-sign.webp' },
          { title: 'Custom Direct-Booking Platform', description: 'Zero commissions. A fast web platform where members book classes directly.', image: '/assets/packages/gyms-fitness/premium/custom-direct-booking-platform.webp' },
          { title: 'Video Reel & Full Photo Shoot', description: 'A full-day shoot delivering high-energy social video reels and an extensive photo library.', image: '/assets/packages/gyms-fitness/premium/video-reel-and-full-photo-shoot.webp' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok — branded graphics, reels, and active publishing.', image: '/assets/packages/gyms-fitness/premium/full-social-media-management-and-creative-production.webp' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your studio appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/gyms-fitness/premium/aeo-and-local-search-dominance.webp' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search to keep trials coming in.', image: '/assets/packages/gyms-fitness/premium/meta-and-google-ads-engine.webp' },
        ],
      },
    ],
    customTier: customTier('studio', 'Bespoke Training Floor Signage', 'Large-scale illuminated feature walls, custom wall wraps, or full multi-studio facade branding.'),
  },
  'automotive-mechanics': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'The essentials. Easy to find, hard to forget.',
        summary: 'Built for workshops and garages needing essential building signage, service reminders, and workwear basics to present a trusted presence.',
        items: [
          { title: 'Brand-Ready Design Pass', description: 'We refine your logo, lock in your colour palette, and format every printed and signed item so your workshop presents as one clean, consistent brand.', image: '/assets/packages/automotive-mechanics/starter/brand-ready-design-pass.webp' },
          { title: 'Building & Fascia Signage', description: 'Solid aluminium composite panels built tough for a workshop frontage.', image: '/assets/packages/automotive-mechanics/starter/building-and-fascia-signage.webp' },
          { title: 'Workshop Safety & Wayfinding', description: 'Clear safety and directional signage across the workshop floor and customer areas.' },
          { title: 'Staff Uniforms & Workwear', description: 'Printed or embroidered workwear for a consistent, professional team look.', image: '/assets/packages/automotive-mechanics/starter/staff-uniforms-and-workwear.webp' },
          { title: 'Service Reminder Cards', description: 'Printed cards that bring customers back for their next service.', image: '/assets/packages/automotive-mechanics/starter/service-reminder-cards.webp' },
          { title: 'Corflute Promotional Signs', description: 'Lightweight, weather-ready signs for promotions and roadside visibility.' },
          { title: 'Google Maps Setup', description: 'Set up and verified so nearby drivers can find your workshop immediately.', image: '/assets/packages/automotive-mechanics/starter/google-maps-setup.webp' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'A workshop brand with the confidence of a finished job.',
        summary: 'Everything in Starter, upgraded with vehicle and fleet graphics, a booking website, and local search visibility.',
        items: [
          { title: 'Vehicle & Fleet Graphics', description: 'Full graphics across courtesy cars, tow trucks, or a growing fleet.', image: '/assets/packages/automotive-mechanics/professional/vehicle-and-fleet-graphics.webp' },
          { title: 'Banners & Promotional Flags', description: 'A durable banner and flag set for service specials and community events.', image: '/assets/packages/automotive-mechanics/professional/banners-and-promotional-flags.webp' },
          { title: 'Custom Multi-Page Website', description: 'Fast, modern site with dedicated pages for services, booking, and reviews.', image: '/assets/packages/automotive-mechanics/professional/custom-multi-page-website.webp' },
          { title: 'Durable Wall & Floor Graphics', description: 'Workshop-grade graphics built to handle daily wear.' },
          { title: 'Social Media & Marketing Asset Pack', description: 'Branded post graphics and copywriting for service specials and seasonal reminders.', image: '/assets/packages/automotive-mechanics/professional/social-media-and-marketing-asset-pack.webp' },
          { title: 'Interactive Digital Reception Display', description: 'A laser-cut, UV-printed acrylic stand linking customers to your booking system or review page.', image: '/assets/packages/automotive-mechanics/professional/interactive-digital-reception-display.webp' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with your Starter brand file.', image: '/assets/packages/automotive-mechanics/professional/extended-design-coverage.webp' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete flagship workshop experience.',
        summary: 'Everything in Professional, taken to the highest level — illuminated signage, direct online booking, full social media management, and AI search optimisation.',
        items: [
          { title: 'Illuminated Workshop Signage', description: 'A brighter, illuminated frontage sign for round-the-clock visibility.', image: '/assets/packages/automotive-mechanics/premium/illuminated-workshop-signage.webp' },
          { title: 'Full Fleet Wrap System', description: 'A unified wrap system across every service and courtesy vehicle.', image: '/assets/packages/automotive-mechanics/premium/full-fleet-wrap-system.webp' },
          { title: 'Custom Booking Platform', description: 'A fast web platform where customers book services directly with no third-party fees.', image: '/assets/packages/automotive-mechanics/premium/custom-booking-platform.webp' },
          { title: 'Photography & Local Search Launch', description: 'An on-site photo session plus Google Search Ads and local SEO to drive customers in week one.', image: '/assets/packages/automotive-mechanics/premium/photography-and-local-search-launch.webp' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok — branded graphics, reels, and active publishing.', image: '/assets/packages/automotive-mechanics/premium/full-social-media-management-and-creative-production.webp' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your workshop appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.', image: '/assets/packages/automotive-mechanics/premium/aeo-and-local-search-dominance.webp' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search to keep bookings steady all week.', image: '/assets/packages/automotive-mechanics/premium/meta-and-google-ads-engine.webp' },
        ],
      },
    ],
    customTier: customTier('workshop', 'Bespoke Workshop & Fleet Signage', 'Large-scale illuminated signage, custom fleet wrap systems, or full workshop facade branding.'),
  },
  'rebrand-shopfront-refresh': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'A sharper look, without starting over.',
        summary: 'Built for established businesses needing a focused refresh of the shopfront and window presence customers see first.',
        items: [
          { title: 'Brand Direction & Artwork Refresh', description: 'We refine your existing logo and colours into a clean, production-ready brand file across every item.' },
          { title: 'Shopfront & Window Graphics', description: 'Updated fascia signage and window vinyl for an immediate street-level refresh.' },
          { title: 'Interior Signage', description: 'Refreshed reception, wall, or counter signage matching the new direction.' },
          { title: 'Updated Business Print', description: 'Refreshed business cards, brochures, and customer-facing collateral.' },
          { title: 'A-Frame Promotional Sign', description: 'A footpath sign announcing the refresh or a re-opening promotion.' },
          { title: 'Printed Collateral Pack', description: 'Flyers and counter displays ready for customer-facing use.' },
          { title: 'Google Maps Update', description: 'Business listing refreshed to match the new branding.' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'The refresh, extended through the team and the street.',
        summary: 'Everything in Starter, upgraded with vehicle and team branding, campaign-ready displays, and a refreshed website.',
        items: [
          { title: 'Vehicle & Team Branding', description: 'Updated vehicle graphics and staff apparel matching the refreshed brand.' },
          { title: 'Campaign-Ready Display Pieces', description: 'Banners and pull-up displays ready to announce the relaunch.' },
          { title: 'Custom Multi-Page Website Refresh', description: 'Updated website pages reflecting the new brand direction and offering.' },
          { title: 'Wayfinding Update', description: 'Refreshed directional signage across the site or building.' },
          { title: 'Social Media & Marketing Asset Pack', description: 'Branded post graphics and copywriting to announce the refresh.' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with the refreshed brand file.' },
          { title: 'Local Search Update', description: 'Local SEO and listings refreshed to match the new brand.' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete flagship relaunch.',
        summary: 'Everything in Professional, taken to the highest level — illuminated signage, a full digital relaunch campaign, and AI search optimisation.',
        items: [
          { title: 'Illuminated Feature Signage', description: 'An illuminated shopfront or feature wall element as the centrepiece of the relaunch.' },
          { title: 'Full Interior Rebrand', description: 'Complete interior signage and wall graphics matching the new direction.' },
          { title: 'Photography & Relaunch Campaign', description: 'An on-site photo session plus Google Search Ads and local SEO to relaunch with momentum.' },
          { title: 'Video Reel & Full Photo Shoot', description: 'A full-day shoot delivering high-energy relaunch video reels and an extensive photo library.' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok through the relaunch and beyond.' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your refreshed brand appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search to drive relaunch momentum.' },
        ],
      },
    ],
    customTier: customTier('business', 'Bespoke Rebrand & Facade Refresh', 'Large-scale illuminated signage, custom metal finishes, or a full building facade refresh.'),
  },
  'fleet-vehicle-branding-rollout': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'One brand, moving as one fleet.',
        summary: 'Built for growing operations needing a repeatable vehicle branding system for the first handful of vehicles.',
        items: [
          { title: 'Fleet Artwork System', description: 'A single, repeatable artwork file designed to scale as vehicles are added.' },
          { title: 'Vehicle Lettering', description: 'Cut-vinyl lettering for cars, utes, or vans in the current fleet.' },
          { title: 'Business Cards & Folders', description: 'Premium cards and folders for drivers and site staff.' },
          { title: 'Magnetic & Temporary Signs', description: 'Removable signage for hired or subcontractor vehicles.' },
          { title: 'Work Shirts', description: 'Printed or embroidered shirts for a consistent driver and crew look.' },
          { title: 'Site Signage', description: 'Corflute or A-frame signage for depots and job sites.' },
          { title: 'Google Maps Setup', description: 'Set up and verified so customers can find your depot immediately.' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'Scale the system as the fleet grows.',
        summary: 'Everything in Starter, upgraded with trailer branding, uniforms, and site signage for a larger, growing fleet.',
        items: [
          { title: 'Trailer & Equipment Branding', description: 'Graphics extended across trailers and site equipment for a unified look.' },
          { title: 'Uniforms & Workwear', description: 'Branded uniforms across drivers, crew, and depot staff.' },
          { title: 'Safety & Wayfinding Signage', description: 'Site and safety signage for depots and yards.' },
          { title: 'Cards, Folders & Leave-Behinds', description: 'A full print set for every customer touchpoint on the road.' },
          { title: 'Custom Multi-Page Website', description: 'Fast, modern site with dedicated pages for your services and fleet capability.' },
          { title: 'Social Media & Marketing Asset Pack', description: 'Branded post graphics and copywriting to showcase the growing fleet.' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with your Starter brand file.' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete fleet-wide brand system.',
        summary: 'Everything in Professional, taken to the highest level — full vehicle wraps, illuminated depot signage, and AI search optimisation across every location.',
        items: [
          { title: 'Full Fleet Wrap System', description: 'Full or partial wraps applied consistently across every vehicle type as the fleet scales.' },
          { title: 'Illuminated Depot Signage', description: 'An illuminated sign for a depot or yard frontage for round-the-clock visibility.' },
          { title: 'Photography & Local Search Launch', description: 'A fleet photo session plus Google Search Ads and local SEO to support growth.' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok — branded graphics, reels, and active publishing.' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your business appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search to support fleet-wide growth.' },
          { title: 'Full Brand System Design', description: 'A complete brand system covering every touchpoint above, ready to extend to new vehicles and depots.' },
        ],
      },
    ],
    customTier: customTier('fleet', 'Bespoke Fleet & Depot Signage', 'Large-scale illuminated depot signage, custom fleet wrap systems, or full facility facade branding.'),
  },
  'multi-location-consistency': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'One brand, ready for the next site.',
        summary: 'Built for businesses opening a second location needing a master brand file and repeatable signage standards.',
        items: [
          { title: 'Master Brand & Artwork Files', description: 'A single production-ready brand file every future location works from.' },
          { title: 'Location Signage Standards', description: 'A documented standard for fascia, window, and interior signage across sites.' },
          { title: 'Window & Interior Systems', description: 'A repeatable window and interior graphics system for each location.' },
          { title: 'Coordinated Print Collateral', description: 'Consistent business cards, brochures, and in-store print across every site.' },
          { title: 'Corflute & A-Frame Signage', description: 'Site signage ready to roll out to each new location.' },
          { title: 'Staff Apparel', description: 'Printed or embroidered apparel consistent across every team.' },
          { title: 'Google Maps Setup', description: 'Each location set up and verified so customers can find every site.' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'A rollout system, not a one-off job.',
        summary: 'Everything in Starter, upgraded with rollout planning, repeatable campaign templates, and a location-ready website.',
        items: [
          { title: 'Rollout Planning & Installation', description: 'A practical installation schedule coordinated across every new location.' },
          { title: 'Repeatable Campaign Templates', description: 'Campaign artwork templates ready to localise for every site.' },
          { title: 'Custom Multi-Page Website', description: 'Fast, modern site with a dedicated page for each location.' },
          { title: 'Vehicle Branding', description: 'A repeatable vehicle branding system across every location.' },
          { title: 'Social Media & Marketing Asset Pack', description: 'Branded post graphics and copywriting for every new location launch.' },
          { title: 'Local Search Setup', description: 'Local SEO and listings set up correctly for every location from day one.' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with your master brand file.' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete multi-site brand system.',
        summary: 'Everything in Professional, taken to the highest level — illuminated signage standards, full digital marketing, and AI search optimisation across every location.',
        items: [
          { title: 'Illuminated Signage Standard', description: 'An illuminated signage standard rolled out consistently across every location.' },
          { title: 'Full Interior Fitout Standard', description: 'A complete interior signage and wayfinding standard for every new site.' },
          { title: 'Photography & Local Search Launch', description: 'A photo session per location plus Google Search Ads and local SEO for each site.' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok across every location.' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so every location appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated ad campaigns across Instagram, Facebook, and Google Search for every location.' },
          { title: 'Full Brand System Design', description: 'A complete brand system covering every touchpoint above, ready to extend to future locations.' },
        ],
      },
    ],
    customTier: customTier('location', 'Bespoke Multi-Site Signage Standard', 'Large-scale illuminated signage standards, custom fabrication, or full facade branding rolled out across every location.'),
  },
  'seasonal-campaign-signage': {
    tiers: [
      {
        name: 'Starter',
        tagline: 'A campaign that arrives as one message.',
        summary: 'Built for a single promotion, launch, or seasonal moment needing coordinated window, print, and footpath signage.',
        items: [
          { title: 'Campaign Concept & Artwork', description: 'A clear campaign concept applied consistently across every printed and signed item.' },
          { title: 'Window & Promotional Graphics', description: 'Removable window vinyl for the length of the campaign.' },
          { title: 'Corflute & Footpath Signage', description: 'Lightweight, weather-ready signs for directions and promotions.' },
          { title: 'Posters & Printed Collateral', description: 'Posters and flyers ready for in-store or letterbox distribution.' },
          { title: 'A-Frame Promotional Sign', description: 'A footpath sign announcing the campaign or seasonal offer.' },
          { title: 'Social Media Asset Pack', description: 'Branded post graphics ready for the campaign launch.' },
          { title: 'Campaign Installation', description: 'Installation coordinated around your campaign start date.' },
        ],
      },
      {
        name: 'Professional',
        tagline: 'A bigger campaign, fully coordinated.',
        summary: 'Everything in Starter, upgraded with event displays, banners, and a dedicated campaign landing page.',
        items: [
          { title: 'Banners & Event Displays', description: 'A durable banner set for events, launches, or in-store activations.' },
          { title: 'Pull-Up Banner Suite', description: 'Portable banners for entrances, counters, or event spaces.' },
          { title: '1-Page Campaign Website', description: 'A fast, custom-built landing page for the campaign with a clear call to action.' },
          { title: 'Extended Window Campaign', description: 'A larger, full-storefront window campaign for maximum visibility.' },
          { title: 'Social Media & Marketing Asset Pack', description: 'A full set of branded graphics and copywriting across the campaign length.' },
          { title: 'Campaign Pack-Down', description: 'Clean removal and pack-down once the campaign ends.' },
          { title: 'Extended Design Coverage', description: 'Design applied across every added item, kept consistent with the campaign concept.' },
        ],
      },
      {
        name: 'Premium',
        tagline: 'The complete flagship campaign.',
        summary: 'Everything in Professional, taken to the highest level — illuminated feature signage, a full paid ad engine, and AI search optimisation for the campaign period.',
        items: [
          { title: 'Illuminated Feature Signage', description: 'An illuminated shopfront or feature element as the centrepiece of the campaign.' },
          { title: 'Full Event Display Suite', description: 'A coordinated set of boards, flags, and banners for a major campaign event.' },
          { title: 'Video Reel & Full Photo Shoot', description: 'A full-day shoot delivering high-energy campaign video reels and an extensive photo library.' },
          { title: 'Full Social Media Management & Creative Production', description: 'Complete handling of your Instagram, Facebook, and TikTok for the length of the campaign.' },
          { title: 'AEO & Local Search Dominance', description: 'AI Engine Optimisation so your campaign appears directly in AI answers across ChatGPT, Gemini, and Apple Intelligence.' },
          { title: 'Meta & Google Ads Engine', description: 'Coordinated paid ad campaigns across Instagram, Facebook, and Google Search for the campaign period.' },
          { title: 'Full Campaign Installation & Pack-Down', description: 'End-to-end installation and pack-down across every campaign touchpoint.' },
        ],
      },
    ],
    customTier: customTier('campaign', 'Bespoke Large-Format Campaign Build', 'Large-scale illuminated campaign signage, custom event structures, or a full facade takeover for a major launch.'),
  },
};
