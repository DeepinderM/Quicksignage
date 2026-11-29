export type CaseStudyImage = { src: string; alt: string };

export type CaseStudy = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  client: string;
  clientUrl?: string;
  industry: string;
  location?: string;
  category: 'Signs' | 'Wraps';
  services: string[];
  heroImage: CaseStudyImage;
  /** Shown on the gallery/listing card. */
  cardSummary: string;
  summary: string;
  snapshot: { label: string; value: string }[];
  challengeHeading: string;
  challengeBody: string[];
  challengeBullets?: string[];
  before: CaseStudyImage[];
  designHeading: string;
  designBody: string[];
  mockup: CaseStudyImage[];
  specs?: { columns: string[]; rows: string[][] };
  productionHeading?: string;
  productionBody?: string[];
  production?: CaseStudyImage[];
  resultHeading: string;
  resultBody: string[];
  final: CaseStudyImage[];
  videos?: { src: string; poster?: string; caption: string }[];
  instagramUrl?: string;
  testimonial?: { quote: string; name: string; role: string };
  whyItWorks: { heading: string; items: string[] };
  /** Who actually delivered the work, for the "built by" section and schema. */
  deliveredBy: 'Quick Signage' | 'QuickNeons';
  faqs: { question: string; answer: string }[];
  ctaLabel: string;
  ctaHref: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'bombay-real-estate-truganina-signage',
    title: 'Bombay Real Estate: Complete Office Signage for a New Truganina Location',
    seoTitle: 'Bombay Real Estate Truganina Signage | Case Study',
    metaDescription: "3D illuminated logos, a lightbox, halo-lit and acrylic signs and door vinyl for Bombay Real Estate's new Truganina office. See the full fit-out from Quick Signage.",
    client: 'Bombay Real Estate Pty Ltd',
    industry: 'Real estate agency',
    location: 'Truganina VIC',
    category: 'Signs',
    services: [
      '3D illuminated logo signs (front and side)',
      'Double-sided cantilever lightbox',
      'Halo-lit ACP push-through logo',
      'Acrylic sign on stand-offs',
      'Glass door vinyl',
      'Design, fabrication and installation',
    ],
    heroImage: { src: '/assets/projects/bombay-real-estate-truganina-signage/final-1.webp', alt: "Bombay Real Estate's 3D illuminated logo sign on the Truganina office facade against a blue sky" },
    cardSummary: 'Six signs, one brand — 3D illuminated logos, a lightbox and halo-lit interior signage for a new office.',
    summary:
      "When Bombay Real Estate opened its new office in Truganina, Quick Signage delivered the full signage package, inside and out. It included front and side 3D illuminated logos with a purple halo glow, a double-sided cantilever lightbox, a halo-lit ACP push-through logo for the lounge, an acrylic \"Bombay Group\" directory sign and a printed glass door vinyl. Bombay Real Estate is a long-standing client — we've handled their signage for a few years.",
    snapshot: [
      { label: 'Client', value: 'Bombay Real Estate Pty Ltd' },
      { label: 'Industry', value: 'Real estate agency' },
      { label: 'Location', value: 'Truganina VIC' },
      { label: 'Scope', value: '6 signs: exterior, entrance and interior' },
      { label: 'Sign types', value: '3D illuminated logos, cantilever lightbox, halo-lit ACP logo, acrylic on stand-offs, door vinyl' },
      { label: 'Service', value: 'Design, mockups, fabrication and installation' },
    ],
    challengeHeading: 'The challenge: one brand, a sixth office',
    challengeBody: [
      "Bombay Real Estate sells residential property and provides leasing services for its landlords. Part of the Bombay Group, it has offices across Melbourne's north and has now opened its first office in Melbourne's west, in Truganina. After a few years of working with our team on their signage, they came back for the new office.",
      'As director Jatin Mehta put it, standing out is one thing, but how to stand out is another. The team had a clear vision for the new office, and our job was to deliver it. The building was a brand-new, two-storey commercial unit with no branding at all.',
    ],
    challengeBullets: [
      'Make the office easy to spot from the road and car park',
      'Match the look of the other Bombay offices',
      'Guide visitors from the front door, up the stairs and into the office',
      'Give the reception and lounge a premium, finished feel',
    ],
    before: [
      { src: '/assets/projects/bombay-real-estate-truganina-signage/before-1.webp', alt: "Bombay Real Estate's new Truganina building before signage" },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/before-2.webp', alt: 'Corner of the new Truganina commercial building before signage' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/before-3.webp', alt: 'Blank stairwell wall before signage' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/before-4.webp', alt: 'Unbranded office interior before signage' },
    ],
    designHeading: 'Design and mockups: six signs, one look',
    designBody: [
      'We mapped out every spot a client would see the brand and prepared a mockup for each sign on photos of the real site, so the client could see exactly how each sign would look before anything was made.',
      'The package covered a front 3D illuminated logo, a side 3D illuminated logo, a double-sided cantilever lightbox at the entrance, glass door vinyl with a QR code and contact details, a halo-lit ACP push-through logo for the arched lounge wall, and a "Bombay Group" directory sign listing all office locations.',
    ],
    mockup: [
      { src: '/assets/projects/bombay-real-estate-truganina-signage/mockup-1.webp', alt: 'Mockup of Bombay Real Estate front 3D illuminated logo sign' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/mockup-2.webp', alt: 'Mockup of Bombay Real Estate side 3D illuminated logo sign' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/mockup-3.webp', alt: 'Mockup of the double-sided cantilever lightbox' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/mockup-4.webp', alt: 'Mockup of printed vinyl on the glass entrance door' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/mockup-5.webp', alt: 'Mockup of the halo-lit ACP push-through logo on an arched wall' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/mockup-6.webp', alt: 'Mockup of the Bombay Group acrylic directory sign' },
    ],
    specs: {
      columns: ['Sign', 'Construction', 'Lighting'],
      rows: [
        ['Front & side 3D logo', '50 mm fabricated acrylic, white face, satin black returns, on stand-offs', 'Illuminated face + RGB LED purple halo glow'],
        ['Cantilever lightbox', 'Double-sided, opal acrylic faces, wall bracket', 'Internally lit'],
        ['Door vinyl', 'Printed vinyl on clear, applied inside the glass', 'Non-lit'],
        ['Lounge logo', 'ACP push-through, matte finish', 'Halo-lit'],
        ['Group directory', '10 mm acrylic on stand-offs, matte finish', 'Non-lit'],
      ],
    },
    productionHeading: 'Production and installation',
    productionBody: [
      'The two building logos are 50 mm fabricated acrylic with white illuminated faces and satin black returns. They sit on stand-offs, with RGB LEDs on the back that throw a purple glow onto the facade, matching the brand colour after dark. Both were installed high on the metal-clad facade using a lift.',
      'Inside, the lounge logo was fitted to the arched feature wall as an ACP push-through sign with a halo glow behind it. The acrylic directory sign went up in the stairwell, and the door vinyl was applied to the inside of the glass so it stays protected from the weather.',
    ],
    resultHeading: 'The result: a finished office from street to lounge',
    resultBody: [
      "Bombay Real Estate's Truganina office now carries its brand all the way through. The 3D logos make the building easy to find from the road, the lightbox marks the entrance, and the door vinyl gives visitors every contact detail and a QR code before they step inside. Upstairs, the halo-lit lounge logo and the Bombay Group directory make the office feel as established as the group behind it.",
    ],
    final: [
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-1.webp', alt: "Bombay Real Estate's 3D illuminated logo sign on the Truganina office facade against a blue sky" },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-11.webp', alt: 'Front view of the Bombay Real Estate building with its 3D illuminated logo sign, seen from the car park' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-4.webp', alt: 'Bombay Real Estate double-sided cantilever lightbox at the office entrance' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-6.webp', alt: 'Bombay Real Estate projecting blade sign at street level' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-9.webp', alt: 'Printed vinyl on the glass entrance door of Bombay Real Estate Truganina' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-8.webp', alt: 'Halo-lit Bombay Real Estate logo on the arched lounge wall' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-10.webp', alt: 'Halo-lit Bombay Real Estate lounge logo, alternate view' },
      { src: '/assets/projects/bombay-real-estate-truganina-signage/final-7.webp', alt: 'Bombay Group acrylic directory sign listing every office location in the stairwell' },
    ],
    instagramUrl: 'https://www.instagram.com/reel/DfnnJX8BBWL/',
    testimonial: {
      quote:
        "What we were really looking for, standing out is one thing, but how to stand out is another thing. We had a vision, and Deepinder and his team definitely delivered on it. My overall experience with Deepinder and his team from Quick Signage has been tremendous. Me and my business partner, Ravi, have been using them for a long time, and we're very happy with the service. I really recommend them to anyone looking to do anything in the signage space.",
      name: 'Jatin Mehta',
      role: 'Director, Bombay Real Estate',
    },
    whyItWorks: {
      heading: 'Why this signage works for a real estate agency',
      items: [
        'Seen from the road. Large illuminated logos on two sides of the building catch both passing traffic and the car park.',
        'Branded after dark. The purple halo glow keeps the office visible in the evening, when many buyers and renters drive past.',
        'Details at the door. The door vinyl answers the first questions (hours, phone, website) and the QR code takes people straight online.',
        'One look across every office. Matching signs across the Bombay Group make each new branch feel established from day one.',
      ],
    },
    deliveredBy: 'Quick Signage',
    faqs: [
      { question: 'What signage does a real estate office need?', answer: "Most real estate offices need a large building sign that can be seen from the road, a smaller sign at the entrance, door or window graphics with contact details and trading hours, and branded signs inside for reception and meeting areas. Bombay Real Estate's Truganina office used all four." },
      { question: 'What is a halo-lit sign?', answer: "A halo-lit sign has LEDs behind it that shine back onto the wall, creating a soft glow around the edges. It looks premium and works well in receptions and lounges. Bombay Real Estate's lounge logo is an ACP push-through sign with a halo glow." },
      { question: 'What is a cantilever lightbox sign?', answer: "A cantilever lightbox sticks out from the wall on a bracket, so people walking along the shopfront can see it from both directions. Bombay Real Estate's is a 500 x 500 mm double-sided lightbox with opal acrylic faces that light up evenly." },
      { question: 'Can you match signage across multiple office locations?', answer: 'Yes. Bombay Real Estate has worked with our team for a few years, across more than one of their offices. Keeping the same logo files, colours and sign styles means every location looks like part of one brand.' },
      { question: "Do you install signage in Melbourne's west?", answer: "Yes. We design, fabricate and install business signage across Melbourne's west and Geelong." },
    ],
    ctaLabel: 'Talk to us about your launch',
    ctaHref: '/quote?business=real-estate',
  },
  {
    slug: 'dans-seafood-outlet-williamstown-signage',
    title: 'Dans Seafood Outlet: Bold Shopfront Signage for a New Williamstown Store',
    seoTitle: 'Dans Seafood Outlet Williamstown Signage | Case Study',
    metaDescription: 'Lightbox, ACP entrance sign and a 3.25 m printed frosted-glass graphic for Dans Seafood Outlet in Williamstown, delivered by our specialist neon and print team, QuickNeons.',
    client: 'Dans Seafood Outlet',
    industry: 'Retail seafood',
    location: 'Williamstown VIC',
    category: 'Signs',
    services: [
      'Lightbox sign (1500 x 600 mm)',
      'Vinyl print on white frosted glass (1410 x 3250 mm)',
      'ACP vinyl print sign over main entrance (1800 x 600 mm)',
      'ACP vinyl print sign over rear entry',
      'Design, print and installation',
    ],
    heroImage: { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/final-1.webp', alt: 'Dans Seafood Outlet shopfront in Williamstown with a lightbox and ACP sign over the entrance' },
    cardSummary: 'A lightbox, ACP entrance signs and a 3.25 m printed glass graphic for a new seafood shopfront.',
    summary:
      'Dans Seafood Outlet opened a new store in Williamstown. Our specialist illuminated-signage and print team, QuickNeons, designed, printed and installed the full shopfront package: a 1500 x 600 mm lightbox, an 1800 x 600 mm ACP sign over the main entrance, a matching ACP sign over the rear entry and a 1410 x 3250 mm full-colour print on white frosted glass.',
    snapshot: [
      { label: 'Client', value: 'Dans Seafood Outlet' },
      { label: 'Industry', value: 'Retail seafood' },
      { label: 'Location', value: 'Williamstown VIC' },
      { label: 'Scope', value: 'Lightbox, 2 ACP signs, frosted-glass graphic' },
      { label: 'Print', value: 'Full-colour (CMYK) on polymeric hi-tack vinyl with over-laminate' },
      { label: 'Delivered by', value: 'QuickNeons, our specialist illuminated-signage team' },
    ],
    challengeHeading: 'The challenge: turning an empty shop into a seafood destination',
    challengeBody: [
      'The tenancy had been sitting empty, with a blank lightbox under the awning, a plain entrance and a bare frosted-glass panel on the side of the building. Dans Seafood Outlet needed customers to know, at a glance, that a fresh seafood shop had opened.',
    ],
    challengeBullets: [
      'Catch people walking along the footpath from both directions',
      'Mark the main entrance clearly',
      'Use the large side wall to tell people what Dans is about',
      "Carry one strong look in Dans' navy, white and blue brand colours",
    ],
    before: [
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/before-1.webp', alt: 'Blank lightbox under the awning before signage' },
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/before-2.webp', alt: 'Empty shopfront entrance before Dans Seafood Outlet signage' },
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/before-3.webp', alt: 'Plain wall above the rear entry before signage' },
    ],
    designHeading: 'Design and mockups',
    designBody: [
      'After measuring the site, we prepared a mockup of every sign on photos of the actual shopfront, with exact dimensions, so the client could approve each one before printing.',
      'The design uses Dans’ bold navy and blue branding with the tuna logo. On the tall glass panel, we added the message that sums up the business: Fresh. Local. Sustainable. Premium Quality. From ocean to your table.',
    ],
    mockup: [
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/mockup-1.webp', alt: 'Mockup of the Dans Seafood Outlet lightbox' },
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/mockup-2.webp', alt: 'Mockup of the ACP sign over the main entrance' },
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/mockup-3.webp', alt: 'Mockup of the print on white frosted glass' },
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/mockup-4.webp', alt: 'Mockup of the ACP sign over the rear entry' },
    ],
    specs: {
      columns: ['Sign', 'Size (W x H)', 'Construction'],
      rows: [
        ['Lightbox (under awning)', '1500 x 600 mm', 'Lightbox with full-colour printed vinyl face'],
        ['Frosted-glass graphic (side wall)', '1410 x 3250 mm', 'Full-colour vinyl print applied to white frosted glass'],
        ['Main entrance sign', '1800 x 600 mm', 'ACP with full-colour vinyl print and laminate'],
        ['Rear entry sign', 'Wide-format, to suit wall', 'ACP with full-colour vinyl print and laminate'],
      ],
    },
    resultHeading: 'The result: a shopfront that sells fresh seafood',
    resultBody: [
      'Dans Seafood Outlet now stands out on the street. The lightbox catches people walking under the awning, the ACP sign marks the entrance, and the 3.25 m frosted-glass graphic turns a plain side wall into a billboard for the business. Inside, the matching ACP sign over the rear entry keeps the brand consistent throughout.',
      'All prints use full-colour (CMYK) printing on polymeric hi-tack vinyl, finished with a polymeric over-laminate to protect against sun, rain and cleaning.',
    ],
    final: [
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/final-1.webp', alt: 'Dans Seafood Outlet shopfront with lightbox and ACP sign' },
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/final-2.webp', alt: 'Dans Seafood Outlet full-colour print on white frosted glass' },
      { src: '/assets/projects/dans-seafood-outlet-williamstown-signage/final-3.webp', alt: 'Dans Seafood Outlet ACP sign above the rear entry' },
    ],
    testimonial: {
      quote:
        "We needed the new shop to look the part from day one, and the team delivered. They measured everything, showed us mockups of every sign on photos of our shop, and the finished signs looked exactly like the designs. The big glass sign on the side gets noticed by everyone walking past. Great service from start to finish, and I'd recommend them to any business opening a new store.",
      name: 'Abdo Abawajii',
      role: 'Dans Seafood Outlet',
    },
    whyItWorks: {
      heading: 'Why this signage works for a retail food shop',
      items: [
        'Seen from the footpath. The lightbox sticks out under the awning, where shoppers are already walking.',
        'The message, not just the name. The glass graphic tells people what makes Dans different before they walk in.',
        'Built to last. Laminated polymeric vinyl resists fading and handles regular cleaning, which matters for a food business.',
        'Cost-effective impact. Printed ACP and vinyl deliver full-colour branding at a lower cost than fabricated letters, which suits a new store.',
      ],
    },
    deliveredBy: 'QuickNeons',
    faqs: [
      { question: 'What signage does a new retail shop need?', answer: 'Most new shops need a main sign over the entrance, a projecting or lightbox sign that people can see while walking along the footpath, and window or glass graphics that say what the business sells. Dans Seafood Outlet used all three.' },
      { question: 'What is an ACP vinyl print sign?', answer: 'An ACP vinyl print sign is an aluminium composite panel covered with a full-colour printed vinyl and a protective laminate. It is rigid, weatherproof and cost-effective, and it reproduces logos and photos in full colour.' },
      { question: 'Can you print signage onto frosted glass?', answer: 'Yes. For Dans Seafood Outlet we printed a 1410 x 3250 mm full-colour graphic on hi-tack polymeric vinyl with a protective laminate and applied it to a white frosted glass panel, turning a blank side wall into a large branded billboard.' },
      { question: 'How do you make sure a sign fits before it is made?', answer: 'We measure the site, then prepare a mockup of every sign on photos of the real shopfront with exact dimensions. The client approves the mockups before anything goes into production.' },
      { question: "Do you install signage in Melbourne's west?", answer: "Yes. We design, print and install business signage across Melbourne's west, including through our specialist illuminated-signage team, QuickNeons." },
    ],
    ctaLabel: 'Talk to us about your launch',
    ctaHref: '/quote?business=restaurants-cafes',
  },
  {
    slug: 'car-pro-automotive-3d-signage-geelong',
    title: 'Car Pro Automotive: 3D Illuminated Signage for a New South Geelong Workshop',
    seoTitle: 'Car Pro Automotive 3D Signage Geelong | Case Study',
    metaDescription: 'How Quick Signage designed, built and installed 3D illuminated and non-lit signage for Car Pro Automotive’s new South Geelong workshop in just 8 days.',
    client: 'Car Pro Automotive',
    industry: 'Automotive repair and servicing workshop',
    location: 'South Geelong VIC',
    category: 'Signs',
    services: ['3D illuminated letters', '3D non-lit letters', 'Vinyl trim lines', 'Design, fabrication and installation'],
    heroImage: { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/final-1.webp', alt: 'Car Pro Automotive workshop in South Geelong with illuminated red 3D letters and non-lit 3D service signage' },
    cardSummary: 'Illuminated and non-lit 3D letters, designed, built and installed in 8 days.',
    summary:
      "Quick Signage designed, fabricated and installed a complete set of 3D illuminated and non-lit building signage for Car Pro Automotive's new South Geelong workshop. The whole job, from first design to final installation, took just 8 days. It included illuminated 3D \"CAR PRO AUTOMOTIVE\" signs on the main fascia and corner, non-lit 3D service lists on two elevations, a non-lit entrance sign for the workshop's Euro and Land Rover specialty, and red vinyl trim lines across the facade.",
    snapshot: [
      { label: 'Client', value: 'Car Pro Automotive' },
      { label: 'Industry', value: 'Automotive repair and servicing workshop' },
      { label: 'Location', value: 'South Geelong VIC' },
      { label: 'Service', value: '3D building signage: design, fabrication and installation' },
      { label: 'Signage types', value: '3D illuminated letters, 3D non-lit letters, vinyl trim lines' },
      { label: 'Timeline', value: '8 days, from design to installation' },
    ],
    challengeHeading: 'The challenge: a new address and a blank building',
    challengeBody: [
      'Car Pro Automotive has been a Quick Signage customer for a while. When the workshop moved to a new site in South Geelong, the building had no branding at all. It was blank cladding, and the roadside pylon frame was empty.',
      'For a mechanic, a move is risky. Regular customers need to find the new workshop easily, and drivers passing by need to know who is there and what services they offer.',
    ],
    challengeBullets: [
      'Worked on a busy road, readable from a moving car',
      'Named their services clearly, not just their brand',
      'Stood out at night as well as during the day',
      "Went up fast, so the move didn't cost them trade",
    ],
    before: [
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/before-1.webp', alt: "Blank white facade of Car Pro Automotive's new workshop before signage" },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/before-2.webp', alt: "Unbranded entrance of Car Pro Automotive's building before signage installation" },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/before-3.webp', alt: "Blank side wall of Car Pro Automotive's workshop before 3D lettering" },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/before-4.webp', alt: 'Corner of the Car Pro Automotive building before signage' },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/before-5.webp', alt: 'Empty roadside pylon sign frame before signage' },
    ],
    designHeading: 'Design: making every wall work',
    designBody: [
      'We planned the signage around how people actually see the building: drivers approaching from both directions, customers pulling into the car park, and people walking to the front door.',
      'The main fascia carries illuminated red "CAR PRO" 3D letters with illuminated "AUTOMOTIVE" lettering underneath — the hero sign, built to be seen from a distance. The corner tower carries the illuminated logo above non-lit "ROADWORTHY" and "EV & TYRES" lettering. Service lists in bold non-lit 3D letters run across the street-facing walls, and a non-lit entrance sign calls out the workshop’s Euro and Land Rover specialty. Red vinyl trim lines finish the look along the roofline and fascia edges.',
    ],
    mockup: [],
    specs: {
      columns: ['Sign type', 'Construction'],
      rows: [
        ['Illuminated (front-lit) 3D letters', 'LEDs inside each letter light the face, keeping the brand visible after dark'],
        ['Non-lit 3D letters', 'Solid raised letters for service lists and secondary signage, at a lower cost'],
        ['Red vinyl trim lines', 'Cut and applied along facade edges for a sharp brand accent'],
      ],
    },
    productionHeading: 'Installation: done in 8 days',
    productionBody: [
      'Our installation team fitted every sign using an elevated work platform, positioning each letter precisely on the facade panels so the lines sat level and evenly spaced. That’s 8 days from first design to a finished building.',
    ],
    resultHeading: "The result: a workshop you can't miss",
    resultBody: [
      "Car Pro Automotive's new workshop now explains itself at a glance. The illuminated signs stay visible at night, red vinyl trim lines frame the building, every key service is spelled out in 3D letters, and the Euro and Land Rover specialty is clear the moment customers arrive.",
    ],
    final: [
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/final-1.webp', alt: 'Car Pro Automotive illuminated 3D signage, corner view' },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/final-2.webp', alt: "Front view of Car Pro Automotive's illuminated 3D fascia sign" },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/final-3.webp', alt: 'Car Pro Automotive signage with the Quick Signage installation team on site' },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/final-4.webp', alt: 'Euro and Land Rover Specialist 3D entrance sign at Car Pro Automotive' },
      { src: '/assets/projects/car-pro-automotive-3d-signage-geelong/final-5.webp', alt: 'Close-up of non-lit 3D service lettering at Car Pro Automotive' },
    ],
    testimonial: {
      quote:
        'Moving into a new workshop is stressful enough, so we needed our signage done fast and done right. Quick Signage designed, built and installed everything in just over a week. Now the building tells people exactly who we are and what we do, and the lit CAR PRO letters stand out day and night. Our customers keep telling us how good the new place looks.',
      name: 'Karam Singh',
      role: 'Director, Car Pro Automotive',
    },
    whyItWorks: {
      heading: 'Why this signage works for an automotive workshop',
      items: [
        'Services on the building = more of the right enquiries. Drivers searching for a roadworthy or log book service see it straight from the road.',
        'Lighting extends visibility. Illuminated letters keep advertising after hours, when many people drive past.',
        'Multiple viewing angles. Signs on the corner, fascia and entrance mean the building is branded from every direction.',
        '3D letters look premium. The depth and shadow of raised lettering signal an established, trustworthy business.',
      ],
    },
    deliveredBy: 'Quick Signage',
    faqs: [
      { question: 'How long does 3D signage take to design and install?', answer: 'For Car Pro Automotive, design, fabrication and installation took 8 days. Timelines depend on the size of the job, the number of signs, whether council permits are needed and site access. We give you a clear timeline at your consultation.' },
      { question: 'What is the difference between illuminated and non-lit 3D letters?', answer: 'Illuminated (front-lit) 3D letters have LEDs inside, and the light shines through a translucent face so the letters glow at night. Non-lit 3D letters are solid raised letters with no lighting. They cost less and suit service lists, secondary signs and areas that are well lit.' },
      { question: 'What signage does a mechanic or automotive workshop need?', answer: 'Most workshops benefit from a main illuminated brand sign, a list of key services such as roadworthy, log book servicing, diagnostics and EV and hybrid servicing, entrance or specialty signage, and a roadside pylon sign if the site has one.' },
      { question: 'Do I need a council permit for business signage in Geelong?', answer: 'Some signs need a planning permit from the City of Greater Geelong, especially illuminated signs, large signs and pylon signs. It depends on your zone and the sign type. We check permit requirements during your consultation.' },
      { question: 'Do you install signage in Geelong?', answer: 'Yes. Quick Signage designs, fabricates and installs business signage for clients across Geelong and Melbourne.' },
    ],
    ctaLabel: 'Talk to us about your launch',
    ctaHref: '/quote?business=automotive-mechanics',
  },
  {
    slug: 'lentils-indian-cuisine-armstrong-creek-signage',
    title: 'Lentils Indian Cuisine: Gold 3D Illuminated Signage for a New Armstrong Creek Restaurant',
    seoTitle: 'Lentils Indian Cuisine Armstrong Creek Signage | Case Study',
    metaDescription: 'Gold front-lit 3D letters on a 7.2 m black ACP panel, an outdoor lightbox and acrylic interior signage for Lentils Indian Cuisine in Armstrong Creek.',
    client: 'Lentils Indian Cuisine',
    industry: 'Restaurant (Indian cuisine)',
    location: 'Armstrong Creek VIC',
    category: 'Signs',
    services: [
      'Front-lit 3D illuminated letters',
      'Black ACP sign panel',
      'Outdoor lightbox',
      '10 mm laser-cut acrylic 3D sign (interior)',
      'Design, fabrication and installation',
    ],
    heroImage: { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/final-1.webp', alt: 'Lentils Indian Cuisine front-lit gold 3D letter sign glowing at night in Armstrong Creek' },
    cardSummary: 'Gold front-lit 3D letters on a 7.2 m panel, an outdoor lightbox and an interior feature sign.',
    summary:
      'Lentils Indian Cuisine expanded with a second restaurant in Armstrong Creek. Quick Signage designed, built and installed the new restaurant’s signage: 800 mm high front-lit 3D letters with gold-finish returns on a 7200 mm black ACP panel, an outdoor lightbox, and a 10 mm laser-cut acrylic 3D sign for the dining room.',
    snapshot: [
      { label: 'Client', value: 'Lentils Indian Cuisine' },
      { label: 'Industry', value: 'Restaurant (Indian cuisine)' },
      { label: 'Location', value: 'Armstrong Creek VIC' },
      { label: 'Scope', value: 'Main shopfront sign, outdoor lightbox, interior feature sign' },
      { label: 'Finish', value: 'Gold-finish letter returns on black' },
      { label: 'Service', value: 'Site measure, design, mockups, fabrication, wiring and installation' },
    ],
    challengeHeading: 'The challenge: a second restaurant that feels premium from day one',
    challengeBody: [
      "Lentils Indian Cuisine has built a loyal following at its original restaurant in Torquay. Their second branch opened into a brand-new building in the Armstrong Creek shopping precinct that was still under construction when we started.",
    ],
    challengeBullets: [
      'Make the restaurant stand out on a new strip of shops',
      'Look premium, to match the dining experience inside',
      'Glow at night, when most diners are choosing where to eat',
      'Carry the brand inside, onto the arched feature wall in the dining room',
    ],
    before: [
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/before-1.webp', alt: 'Lentils Indian Cuisine Armstrong Creek shopfront under construction before signage' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/before-2.webp', alt: 'Blank facade during the site measure' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/before-3.webp', alt: 'Site measurement for the Lentils signage' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/before-4.webp', alt: 'Empty outdoor lightbox frame before signage' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/before-5.webp', alt: 'Arched interior feature wall before signage' },
    ],
    designHeading: 'Design and mockups: gold on black',
    designBody: [
      'We started with a full site measure: the facade, the outdoor lightbox frame and the interior arched wall. We then prepared mockups showing different sign options on photos of the actual shopfront, so the client could compare them before choosing.',
      'The final design uses gold-finish returns (the sides of each letter) against a black ACP panel. Gold on black gives a rich, upmarket look that suits a restaurant and stays readable from a distance.',
    ],
    mockup: [
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/mockup-1.webp', alt: 'Lentils Indian Cuisine signage mockup showing design options' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/mockup-2.webp', alt: 'Mockup of the chosen Lentils Indian Cuisine sign on the shopfront' },
    ],
    specs: {
      columns: ['Sign', 'Size', 'Lighting'],
      rows: [
        ['Main shopfront sign', '800 mm high letters on a 7200 mm wide panel', 'Front-lit (LED)'],
        ['Outdoor lightbox', '800 x 800 mm', 'Illuminated'],
        ['Interior feature sign', 'Custom, to suit arched wall', 'Non-lit'],
      ],
    },
    productionHeading: 'Production: built and wired in the workshop',
    productionBody: [
      'Each letter was fabricated with gold-finish returns, then fitted with LED modules and wired by hand so the faces light up evenly. The letters were then mounted on the black ACP panel in the workshop, so the whole sign could be checked before it went to site. The interior sign was laser-cut on a CNC machine from 10 mm acrylic, giving crisp, clean edges.',
    ],
    production: [
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-1.webp', alt: 'Gold-finish 3D letters for Lentils Indian Cuisine during fabrication' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-2.webp', alt: 'Assembling the Lentils 3D letter sign in the workshop' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-3.webp', alt: 'LED modules wired inside a Lentils 3D illuminated letter' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-4.webp', alt: 'Technician fitting LEDs into a 3D letter in the workshop' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-5.webp', alt: 'Wiring the Lentils illuminated letters' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-6.webp', alt: 'Close-up of gold 3D letters for the Lentils sign' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-7.webp', alt: 'Lentils gold 3D letters assembled on a black ACP panel' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/production-8.webp', alt: 'Lentils Indian Cuisine ACP panel sign being assembled in the workshop' },
    ],
    resultHeading: 'Installation and result: a shopfront that glows',
    resultBody: [
      'Once installed, the sign was wired up so the letters glow at night. The gold returns catch the light by day, and after dark the letters glow warmly across the car park. The outdoor lightbox marks the entrance for people walking past, and the acrylic sign brings the brand inside, onto the dining room’s arched feature wall.',
    ],
    final: [
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/final-1.webp', alt: 'Lentils Indian Cuisine 3D illuminated letter sign glowing at night' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/final-2.webp', alt: 'Lentils Indian Cuisine outdoor lightbox sign at the entrance' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/final-3.webp', alt: 'Lentils Indian Cuisine gold 3D letters, daytime view' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/final-4.webp', alt: 'Lentils Indian Cuisine interior acrylic feature sign' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/final-5.webp', alt: 'Lentils Indian Cuisine finished shopfront signage' },
    ],
    videos: [
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/workshop-video-1.mov', caption: 'Gold 3D letters mounted on a black ACP panel, before installation.' },
      { src: '/assets/projects/lentils-indian-cuisine-armstrong-creek-signage/workshop-video-2.mov', caption: 'Workshop production of the Lentils Indian Cuisine signage.' },
    ],
    whyItWorks: {
      heading: 'Why this signage works for a restaurant',
      items: [
        'Lit when it matters. Most diners choose where to eat in the evening, and front-lit letters keep the name visible after dark.',
        'Premium look. Gold on black signals quality before a customer walks in.',
        'Signs for drivers and walkers. The large panel sign reaches the car park and road, while the lightbox catches people on foot.',
        'The brand continues inside. The acrylic feature sign carries the same identity into the dining room, which makes a great backdrop for customer photos.',
      ],
    },
    deliveredBy: 'Quick Signage',
    faqs: [
      { question: 'What is the best sign for a restaurant shopfront?', answer: 'For most restaurants, front-lit 3D letters on a backing panel work best. They are easy to read from the road, light up at night when diners are deciding where to eat, and the backing panel gives a clean, finished look. A smaller lightbox at the entrance helps people on foot.' },
      { question: 'What is a front-lit 3D letter sign?', answer: "Front-lit 3D letters have LED modules inside each letter, and the light shines out through the face so the letters glow. Lentils Indian Cuisine's 800 mm letters are front-lit with gold-finish returns, mounted on a 7200 mm black ACP panel." },
      { question: 'What is an ACP sign panel?', answer: 'ACP (aluminium composite panel) is a rigid, weatherproof sheet made of two thin aluminium skins with a solid core. It is a popular backing for 3D letters because it stays flat over long lengths and gives a smooth, high-contrast background.' },
      { question: 'Can you match signage for a second restaurant location?', answer: 'Yes. When a business opens a new branch, we match its logo, colours and finishes so the new site feels instantly familiar to existing customers, while sizing every sign to suit the new building.' },
      { question: 'Do you install signage in Armstrong Creek and Geelong?', answer: 'Yes. We design, fabricate and install business signage in Armstrong Creek, Geelong, the Surf Coast and across Melbourne.' },
    ],
    ctaLabel: 'Talk to us about your launch',
    ctaHref: '/quote?business=restaurants-cafes',
  },
  {
    slug: 'southern-services-group-byd-shark-6-ute-fleet-graphics',
    title: 'Southern Services Group: Fleet Graphics for Three BYD Shark 6 Utes',
    seoTitle: 'BYD Shark 6 Ute Fleet Graphics | Case Study',
    metaDescription: "Door logos, icon graphics and tailgate decals for Southern Services Group's three BYD Shark 6 utes, for a repeat customer in Melbourne's west.",
    client: 'Southern Services Group',
    clientUrl: 'https://southernsg.com.au',
    industry: 'Electrical contracting',
    location: 'Melbourne VIC',
    category: 'Wraps',
    services: [
      'Door logo graphics (1400 x 375 mm)',
      'Icon graphics (350 x 350 mm)',
      'Tailgate safety slogan decals (950 x 60 mm)',
      'Design, print and installation',
    ],
    heroImage: { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/final-1.webp', alt: 'Southern Services Group BYD Shark 6 utes with door logos, icon graphics and tailgate decals' },
    cardSummary: 'Door logos, icon graphics and tailgate decals across a 3-ute fleet, matched to the existing brand.',
    summary:
      'Southern Services Group, an electrical contracting company and repeat customer, added three new BYD Shark 6 utes to its fleet. Quick Signage branded all three with 1400 x 375 mm door logos, 350 x 350 mm icon graphics and the company’s safety slogan, "Work Safe, Home Safe, Everyday.", on every tailgate.',
    snapshot: [
      { label: 'Client', value: 'Southern Services Group' },
      { label: 'Industry', value: 'Electrical contracting' },
      { label: 'Vehicles', value: '3 x BYD Shark 6 utes' },
      { label: 'Graphics', value: 'Door logos, icon graphics, tailgate slogan decals' },
      { label: 'Material', value: 'Full-colour (CMYK) print on polymeric hi-tack vinyl with over-laminate' },
      { label: 'Service', value: 'Design, mockups, print and installation' },
    ],
    challengeHeading: 'The challenge: three new utes, one recognisable fleet',
    challengeBody: [
      'Southern Services Group provides electrical installations, high-voltage infrastructure, communications and maintenance across Melbourne and regional Victoria. Their utes are on the road and on job sites every day, so every vehicle works as a moving billboard.',
      'When they added three brand-new, plain white BYD Shark 6 utes, Southern Services came back to us because we already knew their brand.',
    ],
    challengeBullets: [
      'Match the look of the rest of the fleet',
      'Show the company name clearly on both sides',
      'Carry the company’s safety message to drivers behind them',
      'Be on the road quickly, without a full wrap',
    ],
    before: [
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/before-1.webp', alt: 'Plain white BYD Shark 6 ute before fleet signage' },
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/before-2.webp', alt: 'Three new BYD Shark 6 utes before graphics' },
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/before-3.webp', alt: 'BYD Shark 6 tailgate before signage' },
    ],
    designHeading: 'Design and mockups',
    designBody: [
      'We prepared a mockup for each ute showing exactly where every graphic would go and its size. Utes 1 and 2 received matching door logos and tailgate slogans. Ute 3 also received the Southern Services icon on each rear quarter panel for extra visibility.',
    ],
    mockup: [
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/mockup-1.webp', alt: 'Ute signage mockup for utes 1 and 2' },
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/mockup-2.webp', alt: 'Ute signage mockup for ute 3 with icon graphics' },
    ],
    specs: {
      columns: ['Graphic', 'Size (W x H)', 'Placement'],
      rows: [
        ['"Southern Services Group" door logo', '1400 x 375 mm', 'Both sides, all 3 utes'],
        ['Southern Services icon', '350 x 350 mm', 'Both rear quarters, ute 3'],
        ['"Work Safe, Home Safe, Everyday." slogan', '950 x 60 mm', 'Tailgate, all 3 utes'],
      ],
    },
    resultHeading: 'The result: a fleet that looks like one team',
    resultBody: [
      'All three BYD Shark 6 utes now carry the Southern Services Group brand clearly on both sides, and the tailgate slogan reminds everyone behind them of the company’s safety-first values. With white utes and clean navy and blue graphics, the fleet looks professional on every job site and road across Melbourne.',
    ],
    final: [
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/final-1.webp', alt: 'Southern Services Group logo on the door of a BYD Shark 6 ute' },
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/final-2.webp', alt: 'Work Safe, Home Safe, Everyday tailgate decal on a BYD Shark 6' },
      { src: '/assets/projects/southern-services-group-byd-shark-6-ute-fleet-graphics/final-3.webp', alt: 'Southern Services Group branded ute fleet' },
    ],
    testimonial: {
      quote:
        "We've used the team before, so when our three new BYD Shark 6 utes arrived, we knew who to call. They already had our artwork, showed us a mockup for each ute, and had them branded and back on the road quickly. The graphics match the rest of our fleet perfectly and look sharp on site. Easy to deal with and great quality every time.",
      name: 'Sam Sherwood',
      role: 'Manager, Southern Services Group',
    },
    whyItWorks: {
      heading: 'Why ute signage works for trade businesses',
      items: [
        'Advertising every day. A branded ute is seen by other drivers, neighbours and clients on every job.',
        'Instant trust on site. A clearly signed vehicle tells clients the right contractor has arrived.',
        'Values on show. A safety slogan on the tailgate tells the public what the business stands for.',
        'Easy to expand. With artwork and sizes on file, new vehicles can be matched to the fleet quickly.',
      ],
    },
    deliveredBy: 'Quick Signage',
    faqs: [
      { question: 'Can you put signage on a BYD Shark 6?', answer: "Yes. For Southern Services Group we branded three BYD Shark 6 utes with 1400 x 375 mm door logos, 350 x 350 mm icon graphics and 950 x 60 mm tailgate decals, sized to suit the Shark 6's doors and tailgate." },
      { question: 'What is the difference between ute signage and a full wrap?', answer: "Ute signage, also called decals or part graphics, places logos and text on key panels such as the doors and tailgate. A full wrap covers the whole vehicle in printed or coloured film. Signage costs less and suits white work vehicles; a full wrap changes the vehicle's whole look." },
      { question: 'How do you keep a work fleet looking consistent?', answer: 'We keep each client’s artwork and graphic sizes on file and prepare a mockup for every vehicle. When a business adds new vehicles, the graphics match the rest of the fleet exactly, even when the vehicle model changes.' },
      { question: 'What material is used for vehicle logos and decals?', answer: "Southern Services Group's graphics are printed in full colour (CMYK) on polymeric hi-tack vinyl with a polymeric over-laminate, which protects them from sun, weather and washing." },
      { question: "Do you do fleet graphics in Melbourne's west?", answer: "Yes. Quick Signage designs and installs vehicle signage and wraps across Melbourne's west." },
    ],
    ctaLabel: 'Talk to us about your fleet',
    ctaHref: '/quote?business=tradies',
  },
  {
    slug: 'a-class-fencing-toyota-hilux-ute-signage',
    title: 'A Class Fencing Solution: Ute Signage That Works as a Mobile Billboard',
    seoTitle: 'Toyota Hilux Ute Signage | A Class Fencing Case Study',
    metaDescription: 'Door and bonnet signage on a new Toyota Hilux tray ute for A Class Fencing Solution, a long-time client whose fleet and shopfronts Quick Signage has branded.',
    client: 'A Class Fencing Solution',
    clientUrl: 'https://aclassfencingsolution.com.au',
    industry: 'Fencing and gates',
    location: 'Ravenhall VIC / Geelong VIC',
    category: 'Wraps',
    services: ['Door signage with logo, tagline and contact details (both sides)', 'Bonnet logo decal', 'Design, print and installation'],
    heroImage: { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/final-1.webp', alt: 'A Class Fencing Solution Toyota Hilux tray ute with door signage, logo and contact details' },
    cardSummary: 'Door and bonnet signage for a new tray ute, matched to an existing fleet and shopfront brand.',
    summary:
      'A Class Fencing Solution, a long-time client, added a new Toyota Hilux single cab tray ute to its fleet. Quick Signage branded it with door signage on both sides, featuring the logo, the "Trusted Name in Quality" tagline, phone numbers and email, plus a bonnet logo decal — matching the fleet and shopfront signage we’ve already delivered in Geelong and Ravenhall.',
    snapshot: [
      { label: 'Client', value: 'A Class Fencing Solution' },
      { label: 'Industry', value: 'Fencing and gates' },
      { label: 'Vehicle', value: 'Toyota Hilux single cab tray ute' },
      { label: 'Graphics', value: 'Door signage (both sides), bonnet logo' },
      { label: 'Service', value: 'Measure, design, print and installation' },
      { label: 'Relationship', value: 'Long-time client: fleet and shopfront signage in Geelong and Ravenhall' },
    ],
    challengeHeading: 'Why vehicle signage matters for a trade business',
    challengeBody: [
      'For a fencing company, the ute is the most visible thing the business owns. It is on the road every day, parked outside clients’ homes for hours, and seen by every neighbour who might need a new fence or gate next.',
      'A Class Fencing Solution installs residential, commercial and industrial fencing, gates, landscaping and retaining walls across Victoria. When a brand-new, plain white Hilux joined the fleet, it was a missed opportunity until it carried the brand.',
    ],
    before: [
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/before-1.webp', alt: 'New Toyota Hilux tray ute before vehicle signage' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/before-2.webp', alt: 'Plain Toyota Hilux door before signage' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/before-3.webp', alt: 'Rear of the new Toyota Hilux tray ute before signage' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/before-4.webp', alt: 'Toyota Hilux bonnet before signage' },
    ],
    designHeading: 'Design: everything a customer needs, at a glance',
    designBody: [
      'We measured the Hilux’s doors and bonnet first, so every graphic would sit neatly around the door handles, the HILUX badge and the body lines.',
      'The layout follows the rules that make ute signage work: the logo and name first, big enough to read from across the road; a "Trusted Name in Quality" tagline on a dark banner for contrast; two ways to call, office and mobile numbers in large red figures; an email for quotes; and a bonnet logo visible from the front, in mirrors and when parked nose-out on site.',
    ],
    mockup: [],
    resultHeading: 'Installation and result: a new ute that sells fences',
    resultBody: [
      'Our installers applied every graphic by hand, using a squeegee to lay the vinyl smooth and bubble-free across the door panels and bonnet. The new Hilux now carries the A Class Fencing brand on both sides and across the bonnet. Every job it drives to, every street it parks in and every set of traffic lights it stops at is now a chance to win the next customer.',
      'Beyond this ute, we’ve delivered fleet signage across their work vehicles and shopfront signage for both their Geelong and Ravenhall premises. Because we keep their artwork, colours and sizes on file, every new vehicle can be matched to the rest of the fleet quickly, with no need to start the design from scratch.',
    ],
    final: [
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/final-1.webp', alt: 'A Class Fencing Solution Toyota Hilux with door signage and bonnet logo' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/final-2.webp', alt: 'Close-up of A Class Fencing Solution door signage' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/final-3.webp', alt: 'A Class Fencing logo decal on the Toyota Hilux bonnet' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/final-4.webp', alt: 'Branded A Class Fencing Toyota Hilux, front angle' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/final-5.webp', alt: 'A Class Fencing bonnet graphic, side angle' },
    ],
    videos: [
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/video-1.mov', caption: "Vinyl contact details being applied to the Hilux's door." },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/video-2.mov', caption: 'Installing the bonnet logo decal.' },
      { src: '/assets/projects/a-class-fencing-toyota-hilux-ute-signage/video-3.mov', caption: 'Walk-around of the finished A Class Fencing Toyota Hilux.' },
    ],
    whyItWorks: {
      heading: 'Five reasons to put signage on your work ute',
      items: [
        "It advertises 24/7. Your ute promotes your business while you're driving, working and even when it's parked at home.",
        'One-off cost, years of exposure. Unlike paid ads, you pay once and quality vinyl signage keeps working for years.',
        'Local reach where you work. Your ute is seen by homeowners and businesses in the exact suburbs you service.',
        "Instant credibility. A professionally signed vehicle tells clients you're an established, trustworthy business.",
        "Easy to call. Large phone numbers mean people can call while they're still looking at your ute.",
      ],
    },
    deliveredBy: 'Quick Signage',
    faqs: [
      { question: 'Is ute signage worth it for a small business?', answer: 'Yes. A signed ute advertises your business everywhere it goes: on the road, parked at job sites and outside your clients’ homes. Unlike online ads, you pay once and the signage keeps working every day for years.' },
      { question: 'What should go on a work ute?', answer: 'Keep it simple: your logo, what you do, a phone number and a website or email, in large, high-contrast text that can be read from a distance. A bonnet logo adds visibility from the front, in mirrors and when parked nose-out.' },
      { question: 'Can you put signage on a new Toyota Hilux?', answer: 'Yes. For A Class Fencing Solution we branded a new Toyota Hilux tray ute with door signage on both sides and a bonnet logo. We measure each panel first so the graphics sit neatly around the door handles, badges and body lines.' },
      { question: 'How long does it take to put signage on a ute?', answer: 'Door and bonnet signage on a single ute is usually fitted within a day once the artwork is approved, so the vehicle is back at work quickly. Larger graphics, part wraps and full wraps take longer.' },
      { question: "Do you do vehicle signage in Melbourne's west and Geelong?", answer: "Yes. Quick Signage designs and installs vehicle signage, fleet graphics and wraps across Melbourne's west and Geelong." },
    ],
    ctaLabel: 'Talk to us about your fleet',
    ctaHref: '/quote?business=tradies',
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
