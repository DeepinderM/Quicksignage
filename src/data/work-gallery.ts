// Real project photography supplied by the business, organised the same way the
// group site (signsnwraps.com.au/signs) presents it: a six-capability pillar
// grid, a "Built to stand out" selected-work band, and a long-tail gallery.
// Source files live in assets/webimages/ and are converted into
// public/assets/webimages/ — see that folder for the full set.

export type WorkImage = {
  src: string;
  alt: string;
  client: string;
  work: string;
};

export type ShowreelClip = {
  src: string;
  poster: string;
  label: string;
  caption: string;
};

// Click-to-play clips (preload="none", so nothing downloads until played).
// The hero uses its own single looping clip — see app/page.tsx.
export const showreel: ShowreelClip[] = [
  { src: '/assets/video/neon-signage.mp4', poster: '/assets/video/neon-signage.webp', label: 'Neon & illuminated', caption: 'Neon pizza shopfront after dark' },
  { src: '/assets/video/printing-banners.mp4', poster: '/assets/video/printing-banners.webp', label: 'Print & window graphics', caption: 'Southern Cross Education Institute window wrap' },
  { src: '/assets/video/fleet-coach.mp4', poster: '/assets/video/fleet-coach.webp', label: 'Fleet signage', caption: 'Dhillon Bus Charter coach on the road' },
  { src: '/assets/video/fleet-truck.mp4', poster: '/assets/video/fleet-truck.webp', label: 'Fleet signage', caption: 'Hawk Logistics prime mover and trailer' },
  { src: '/assets/video/workshop-truck.mp4', poster: '/assets/video/workshop-truck.webp', label: 'At the workshop', caption: 'Road train outside our Laverton North workshop' },
];

export type CapabilityPillar = {
  src: string;
  alt: string;
  name: string;
  description: string;
};

export const capabilityPillars: CapabilityPillar[] = [
  {
    src: '/assets/webimages/automotive-carpro.webp',
    alt: 'Car Pro Automotive 3D illuminated building signage against a blue sky',
    name: 'Commercial signage',
    description: 'Building and fascia signs, 3D letters, and pylon signage that make a site easy to find from the road.',
  },
  {
    src: '/assets/webimages/pillar-shopfronts.webp',
    alt: 'Dans Seafood Outlet illuminated shopfront and under-awning signage',
    name: 'Shopfronts',
    description: 'Fascia, under-awning, window, and entry signage designed around your street frontage.',
  },
  {
    src: '/assets/webimages/office-wall-print.webp',
    alt: 'Prime Asia Television printed wall graphic covering an office feature wall',
    name: 'Banners & printing',
    description: 'Wall graphics, banners, posters, corflutes, and large-format print produced in-house.',
  },
  {
    src: '/assets/webimages/pillar-neon.webp',
    alt: 'La Cocina El Bar red neon sign glowing in a restaurant interior',
    name: 'Neon & illuminated',
    description: 'Feature neon, halo-lit letters, and LED light boxes, with QuickNeons behind the build.',
  },
  {
    src: '/assets/webimages/pillar-fleet.webp',
    alt: 'Hawk Logistics branded truck rear door graphics in a warehouse',
    name: 'Fleet signage',
    description: 'Ute and van decals through to full trailer and fleet graphics, kept consistent as you grow.',
  },
  {
    src: '/assets/webimages/work-stella-pizza.webp',
    alt: 'Stella Pizza Taylors Hill illuminated fascia and blade signage',
    name: 'Full fit-outs',
    description: 'Projects where signage, print, and vehicles all land together as one recognisable brand.',
  },
];

// The "Built to stand out" band on the homepage.
export const selectedWork: WorkImage[] = [
  { src: '/assets/webimages/work-bellevue-receptions.webp', alt: 'Bellevue Receptions entry gate signage with 3D lettering', client: 'Bellevue Receptions', work: 'Entry gate signage' },
  { src: '/assets/webimages/work-cosmetic-laneway.webp', alt: 'Cosmetic Laneway 3D fascia lettering on a white building', client: 'Cosmetic Laneway', work: '3D fascia lettering' },
  { src: '/assets/webimages/work-friendly-catering.webp', alt: 'Friendly Catering food trailer wrapped in red branding', client: 'Friendly Catering', work: 'Food trailer wrap' },
  { src: '/assets/webimages/work-sahib-e-swad.webp', alt: 'Sahib e Swad restaurant shopfront with 3D illuminated letters', client: 'Sahib e Swad', work: 'Restaurant shopfront' },
  { src: '/assets/webimages/work-gold-coin-realestate.webp', alt: 'Gold Coin Real Estate branded car with bonnet and door graphics', client: 'Gold Coin Real Estate', work: 'Vehicle branding' },
  { src: '/assets/webimages/work-magic-minds.webp', alt: 'Magic Minds Early Learning Centre printed fence banner', client: 'Magic Minds', work: 'Fence banner' },
  { src: '/assets/webimages/work-punjab-imports.webp', alt: 'Punjab Imports Xpress halo-lit 3D letters on a dark panel facade', client: 'Punjab Imports Xpress', work: 'Halo-lit letters' },
  { src: '/assets/webimages/work-sk-royal-homes.webp', alt: 'SK Royal Homes gold 3D logo sign on a marble wall', client: 'SK Royal Homes', work: '3D logo sign' },
];

// The long-tail grid on /gallery, under the case studies.
export const moreWork: WorkImage[] = [
  { src: '/assets/webimages/work-arty-hair-studio.webp', alt: 'Arty Hair Studio illuminated shopfront signage and window graphics', client: 'Arty Hair Studio', work: 'Salon shopfront' },
  { src: '/assets/webimages/work-your-choice.webp', alt: 'Your Choice halo-lit 3D letters above a glass entrance', client: 'Your Choice', work: 'Illuminated letters' },
  { src: '/assets/webimages/work-propbase.webp', alt: 'Propbase Real Estate 3D shopfront signage on a dark brick facade', client: 'Propbase Real Estate', work: 'Shopfront signage' },
  { src: '/assets/webimages/work-legacy-hub.webp', alt: 'Legacy Hub circular wall sign on dark brickwork', client: 'Legacy Hub', work: 'Circular wall sign' },
  { src: '/assets/webimages/work-healthwest-dental.webp', alt: 'Healthwest Dental 3D fascia signage above a clinic entrance', client: 'Healthwest Dental', work: 'Clinic fascia signage' },
  { src: '/assets/webimages/work-5ab-homes.webp', alt: '5AB Homes backlit blue acrylic office reception sign', client: '5AB Homes', work: 'Backlit office sign' },
  { src: '/assets/webimages/work-ultra-bin-hire.webp', alt: 'Ultra Bin Hire illuminated office wall sign on timber battens', client: 'Ultra Bin Hire', work: 'Illuminated office sign' },
  { src: '/assets/webimages/work-spysar-realestate.webp', alt: 'Spysar Real Estate printed building banners on an office facade', client: 'Spysar Real Estate', work: 'Building banners' },
  { src: '/assets/webimages/work-stella-pizza.webp', alt: 'Stella Pizza Taylors Hill illuminated fascia and blade signage', client: 'Stella Pizza', work: 'Shopfront signage' },
  { src: '/assets/webimages/work-afghan-bakery-twilight.webp', alt: 'Afghan Bakery illuminated gold fascia signage at twilight', client: 'Afghan Bakery', work: 'Illuminated fascia' },
  { src: '/assets/webimages/work-lah-lah-land.webp', alt: 'Lah Lah Land multi-colour neon sign on an acrylic panel', client: 'Lah Lah Land', work: 'Feature neon sign' },
  { src: '/assets/webimages/neon-letters-gold.webp', alt: 'Brushed gold face-lit letters glowing on the production bench', client: 'In-house production', work: 'Letter fabrication' },
  { src: '/assets/webimages/work-qwik-realestate.webp', alt: 'Qwik Real Estate yellow vehicle decals on a black car door', client: 'Qwik Real Estate', work: 'Vehicle decals' },
  { src: '/assets/webimages/work-baaz-painting.webp', alt: 'Baaz Painting Supplies van with a full-colour side wrap', client: 'Baaz Painting Supplies', work: 'Van wrap' },
  { src: '/assets/webimages/work-aclass-building.webp', alt: 'A Class Fencing branded ute parked in front of matching building signage', client: 'A Class Fencing', work: 'Ute and building signage' },
  { src: '/assets/webimages/work-aclass-ute.webp', alt: 'A Class Fencing Solution branded 4x4 ute side graphics', client: 'A Class Fencing', work: 'Ute signage' },
  { src: '/assets/webimages/fleet-detail.webp', alt: 'Dhillon Charter branded coach with side logo graphics', client: 'Dhillon Charter', work: 'Coach branding' },
  { src: '/assets/webimages/work-satisfryd.webp', alt: 'SatisFryd food trailer wrapped in black and red flame graphics', client: 'SatisFryd', work: 'Food trailer wrap' },
  { src: '/assets/webimages/work-iga-trailer-side.webp', alt: 'IGA branded semi-trailer side graphics in a warehouse', client: 'IGA', work: 'Trailer graphics' },
  { src: '/assets/webimages/fleet-trailer-foodland.webp', alt: 'Foodland branded semi-trailer side graphics', client: 'Foodland', work: 'Trailer graphics' },
  { src: '/assets/webimages/work-wrap-shop.webp', alt: 'Wrap Shop storefront signage with a blue wrapped car out front', client: 'Wrap Shop', work: 'Shopfront and vehicle wrap' },
  { src: '/assets/webimages/uv-printer-custom-art.webp', alt: 'Large-format UV printer running a full-colour custom graphic', client: 'In-house production', work: 'Large-format printing' },
  { src: '/assets/webimages/work-uv-printer-led.webp', alt: 'LED UV curing lamps on a flatbed printer carriage', client: 'In-house production', work: 'UV flatbed printing' },
  { src: '/assets/webimages/office-building.webp', alt: 'Quick Signage building fascia signage with a branded Gutter-Vac trailer', client: 'Quick Signage', work: 'Our Laverton North workshop' },
];
