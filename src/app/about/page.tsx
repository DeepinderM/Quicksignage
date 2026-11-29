import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import '../simple.css';

const aboutGallery = [
  { src: '/assets/webimages/shopfront-bakery.webp', alt: 'Afghan Bakery storefront signage at dusk', label: 'Shopfront signage' },
  { src: '/assets/webimages/neon-letters-gold.webp', alt: 'Brushed gold illuminated 3D letters on the production bench', label: 'Illuminated letters' },
  { src: '/assets/webimages/fleet-trailer-iga.webp', alt: 'IGA branded semi-trailer signage', label: 'Fleet signage' },
  { src: '/assets/webimages/uv-printer-custom-art.webp', alt: 'Large-format UV printing in production', label: 'In-house printing' },
  { src: '/assets/webimages/fleet-detail.webp', alt: 'Dhillon Charter branded coach', label: 'Vehicle branding' },
  { src: '/assets/webimages/office-building.webp', alt: 'Quick Signage building fascia signage', label: 'Our workshop' },
];

export default function AboutPage() {
  return <main className="simple-page"><header className="package-nav"><div className="container"><Link href="/" className="logo"><span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b></Link><Link className="text-link" href="/quote">Get a quote <ArrowRight size={16} /></Link></div></header><section className="simple-hero"><div className="container"><p className="eyebrow">Why us</p><h1 className="display">A local team for the whole picture.</h1><p className="lede">Quick Signage helps Geelong and Melbourne businesses look considered wherever customers meet them. One team, practical advice, and a finish that holds together.</p></div></section><section className="simple-body"><div className="container simple-grid"><div><p className="eyebrow">The useful difference</p><h2 className="section-title">You do not need four suppliers to make one brand.</h2></div><div>{['One point of contact from brief to install', 'In-house production and real material advice', 'Packages shaped around how your business operates'].map((item) => <div className="simple-point" key={item}><Check size={18} />{item}</div>)}</div></div></section><section className="simple-gallery"><div className="container"><p className="eyebrow">Real work, not stock photos</p><h2 className="section-title">A look at what one team coordinates.</h2><div className="about-gallery-grid">{aboutGallery.map((item) => <figure key={item.src}><img src={item.src} alt={item.alt} loading="lazy" /><figcaption>{item.label}</figcaption></figure>)}</div></div></section></main>;
}
