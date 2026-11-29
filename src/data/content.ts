export type Brand = {
  name: string;
  kicker: string;
  description: string;
  url: string;
  // Optional: cards without a logo file fall back to a text wordmark.
  logo?: string;
  // 'team' = a specialist team inside the wider group; 'partner' = a separate
  // business we work with both ways. This drives the card's link wording.
  relationship: 'team' | 'partner';
};

export const brands: Brand[] = [
  { name: 'QuickNeons', kicker: 'Illuminated specialists', description: 'Feature neon, illuminated letters, and glow that makes a space memorable.', url: 'https://quickneons.com.au', logo: '/assets/brands/quickneons-logo.png', relationship: 'team' },
  { name: 'BannerGuru', kicker: 'Display specialists', description: 'Banners, mesh, corflutes, and portable displays for campaigns and sites.', url: 'https://bannerguru.com.au', logo: '/assets/brands/bannerguru-logo.png', relationship: 'team' },
  { name: "Signs N' Wraps", kicker: 'Vehicle wrap & PPF partner', description: 'Vehicle wraps, fleet graphics, and paint protection film. They are our vehicle wrap and PPF partner, and we are their signage partner.', url: 'https://signsnwraps.com.au', relationship: 'partner' },
];

export const testimonials = [
  { quote: 'The team understood the whole job, not just the sign. Our storefront, menus, and staff shirts all feel like one brand.', name: 'Local hospitality client', detail: 'Geelong cafe fitout' },
  { quote: 'Having one point of contact made our rebrand much easier. The vans and office now look like the same business.', name: 'Growing trade business', detail: 'Vehicle and workplace branding' },
];

export const siteContent = {
  positioning: 'Quick Signage is an Australian-owned signage and printing business providing design, print, signage, and installation solutions from one team.',
  promise: 'Always doing more for less.',
  contact: {
    address: '12 Greta Street, North Shore, VIC 3214',
    phone: '1300 15 16 16',
    mobile: '0450 045 952',
    email: 'info@quicksignage.com.au',
    salesEmail: 'enquires@quicksignage.com.au',
    hours: 'Monday-Friday, 9:00am-5:00pm. Saturday and Sunday closed.',
  },
  proofPoints: ['100% in-house production', 'Certified installers', '4-5 day turnaround on many projects', '10+ years of experience', '2-7 year product warranty'],
  artwork: {
    software: 'Illustrator CS5, Photoshop CS5, InDesign CS5, or Acrobat PDF with fonts outlined or supplied and CMYK artwork.',
    largeFormat: 'For large format over 3sqm, set up at 1:10 scale and scan CMYK at 300 DPI.',
    smallFormat: 'For posters and small or medium format under 3sqm, set up at 1:1 scale and scan CMYK at 100 DPI.',
    bleed: 'Allow 50-100mm bleed beyond the final size where possible.',
    colour: 'Supply files as CMYK. Pantone references or colour samples help us match the closest printer equivalent.',
    fileSize: 'Artwork supplied by email should be under 5MB; CD, DVD, FTP, or similar files should be under 100MB.',
  },
  faq: [
    { question: 'Why make payment before uploading files?', answer: 'Orders are reviewed for security and artwork issues before production. If a file cannot be corrected, design support or a refund can be discussed.' },
    { question: 'Can I get a proof before printing?', answer: 'Yes. We can provide a digital proof or mockup so you can review the direction before production.' },
    { question: 'Can I make changes after placing an order?', answer: 'Contact the team as soon as possible. Changes depend on whether production has started and may affect timing or cost.' },
    { question: 'Do you offer samples?', answer: 'Sample and material options can be discussed for the project, finish, and product you are considering.' },
    { question: 'How do turnaround times work?', answer: 'Timing depends on artwork, material, quantity, installation, and site access. Many projects can be turned around in days rather than weeks.' },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/deepinder-mann-36699355/',
    instagram: 'https://www.instagram.com/quick_signageau/',
    tiktok: 'https://www.tiktok.com/@quicksignage',
    facebook: 'https://www.facebook.com/QuickSignage',
  },
};
