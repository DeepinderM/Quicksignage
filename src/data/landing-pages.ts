// Landing pages for the three URLs Google Ads sends paid traffic to. These
// paths existed on the WordPress site and carry the campaign spend, so they
// must keep working after the DNS cutover rather than 301 to something
// generic — a mismatched destination costs Quality Score and conversion rate.
//
// Titles and descriptions are adapted from the live WordPress pages so search
// listings stay recognisable. Titles deliberately omit "| Quick Signage": the
// root layout's title template appends it.

export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lede: string;
  benefits: string[];
  detailHeading: string;
  details: { heading: string; body: string }[];
  gallery: { src: string; alt: string; label: string }[];
  ctaHeading: string;
};

export const landingPages: Record<string, LandingPage> = {
  '3d-raised-signs': {
    slug: '3d-raised-signs',
    title: '3D Raised Signs',
    description:
      'Custom 3D CNC cut logos and raised letter signs for shopfronts, offices and receptions. Designed, fabricated and installed in-house across Geelong and Melbourne.',
    eyebrow: '3D raised signage',
    heading: 'Make your business impossible to miss.',
    lede:
      'Dimensional letters and CNC cut logos give a shopfront real depth — the kind of finish people notice from the footpath and remember afterwards. We design, fabricate and install the whole thing in-house.',
    benefits: [
      'CNC cut in-house, so the logo matches your brand exactly',
      'Acrylic, foam, PVC, brushed or painted metal finishes',
      'Face-lit, halo-lit or non-illuminated options',
      'Certified installers and a 2-7 year product warranty',
    ],
    detailHeading: 'Where 3D signs work best',
    details: [
      { heading: 'Shopfronts and fascias', body: 'Raised letters read clearly from the street and hold their shape in sun and rain, unlike printed panels that fade.' },
      { heading: 'Reception and office walls', body: 'A dimensional logo behind the front desk is the first thing visitors see. Halo lighting lifts it further.' },
      { heading: 'Buildings and warehouses', body: 'Large-format letters sized for the distance people actually see them from, mounted on stand-offs or a backing panel.' },
    ],
    gallery: [
      { src: '/assets/webimages/neon-letters-gold.webp', alt: 'Brushed gold face-lit 3D letters on the production bench', label: 'Face-lit letters' },
      { src: '/assets/webimages/work-punjab-imports.webp', alt: 'Punjab Imports Xpress halo-lit 3D letters on a dark panel facade', label: 'Halo-lit letters' },
      { src: '/assets/webimages/work-sk-royal-homes.webp', alt: 'SK Royal Homes gold 3D logo sign on a marble wall', label: '3D logo sign' },
      { src: '/assets/webimages/automotive-carpro.webp', alt: 'Car Pro Automotive 3D illuminated building signage', label: 'Building signage' },
      { src: '/assets/webimages/work-cosmetic-laneway.webp', alt: 'Cosmetic Laneway 3D fascia lettering', label: 'Fascia lettering' },
      { src: '/assets/webimages/work-your-choice.webp', alt: 'Your Choice halo-lit 3D letters above a glass entrance', label: 'Entrance signage' },
    ],
    ctaHeading: 'Tell us what your shopfront needs and we will scope it.',
  },

  'signage-geelong': {
    slug: 'signage-geelong',
    title: 'Geelong Signage Experts',
    description:
      'Custom signage designed and built locally for Geelong businesses — shopfronts, illuminated signs, vehicle graphics and print, all made in-house and installed by our own certified team.',
    eyebrow: 'Geelong signage',
    heading: "Geelong's local signage specialists.",
    lede:
      'We are based in Geelong and work across Melbourne and the wider region. Shopfronts, illuminated signs, vehicle graphics, print and apparel all come out of one team, so the brand on your building matches the one on your van.',
    benefits: [
      'Local team, based at our North Shore workshop',
      '100% in-house production — design, print, fabrication and install',
      'One advisor from first conversation through to installation',
      '10+ years branding businesses across Geelong and Melbourne',
    ],
    detailHeading: 'What we handle for Geelong businesses',
    details: [
      { heading: 'Shopfront and building signage', body: 'Fascias, 3D letters, light boxes and under-awning blade signs, sized and lit for your street frontage.' },
      { heading: 'Vehicle and fleet graphics', body: 'From a single ute decal to a coordinated fleet, kept consistent as you add vehicles.' },
      { heading: 'Print, windows and apparel', body: 'Window graphics, banners, corflutes, menus, business print and branded workwear.' },
    ],
    gallery: [
      { src: '/assets/webimages/office-building.webp', alt: 'Quick Signage building fascia signage in Geelong', label: 'Our workshop' },
      { src: '/assets/webimages/shopfront-bakery.webp', alt: 'Afghan Bakery illuminated storefront signage', label: 'Shopfront signage' },
      { src: '/assets/webimages/pillar-shopfronts.webp', alt: 'Dans Seafood Outlet illuminated shopfront signage', label: 'Illuminated fascia' },
      { src: '/assets/webimages/work-aclass-building.webp', alt: 'A Class Fencing branded ute and matching building signage', label: 'Vehicle + building' },
      { src: '/assets/webimages/uv-printer-custom-art.webp', alt: 'Large-format UV printing in production', label: 'In-house printing' },
      { src: '/assets/webimages/work-stella-pizza.webp', alt: 'Stella Pizza illuminated fascia and blade signage', label: 'Hospitality signage' },
    ],
    ctaHeading: 'Talk to a local team about your signage.',
  },

  'car-signage': {
    slug: 'car-signage',
    title: 'Car Signage',
    description:
      'Grow your business with custom car signage. Vehicle decals, partial and full wraps for cars, utes, vans and fleets — designed, printed and fitted in-house across Geelong and Melbourne.',
    eyebrow: 'Vehicle signage',
    heading: 'Grow your business using car signage.',
    lede:
      'Your vehicle is already on the road every day. Branded properly it works as a moving billboard — one of the cheapest ways to be seen repeatedly in the area you actually service.',
    benefits: [
      'Single vehicle or a whole fleet, kept visually consistent',
      'Cut vinyl lettering, partial wraps or full colour-change wraps',
      'Cast vinyl rated for Australian sun, professionally fitted',
      'Artwork prepared from your existing logo files',
    ],
    detailHeading: 'Options for every budget',
    details: [
      { heading: 'Cut vinyl lettering and decals', body: 'The most cost-effective option. Your logo, services and contact details applied cleanly to doors and rear panels.' },
      { heading: 'Partial wraps', body: 'Printed panels across the lower body or rear, giving far more presence than lettering without the cost of a full wrap.' },
      { heading: 'Full wraps', body: 'Complete coverage, including colour change. The highest impact, and it protects the paint underneath.' },
    ],
    gallery: [
      { src: '/assets/webimages/work-aclass-ute.webp', alt: 'A Class Fencing branded 4x4 ute side graphics', label: 'Ute signage' },
      { src: '/assets/webimages/work-qwik-realestate.webp', alt: 'Qwik Real Estate yellow vehicle decals on a black car door', label: 'Car decals' },
      { src: '/assets/webimages/work-baaz-painting.webp', alt: 'Baaz Painting Supplies van with a full-colour side wrap', label: 'Van wrap' },
      { src: '/assets/webimages/work-wrap-shop.webp', alt: 'Wrap Shop storefront with a blue wrapped car', label: 'Full wraps' },
      { src: '/assets/webimages/fleet-detail.webp', alt: 'Dhillon Charter branded coach with side graphics', label: 'Coach branding' },
      { src: '/assets/webimages/fleet-trailer-iga.webp', alt: 'IGA branded semi-trailer graphics', label: 'Fleet graphics' },
    ],
    ctaHeading: 'Tell us about your vehicle and we will quote it.',
  },
};
