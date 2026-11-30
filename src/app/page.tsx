import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CarFront,
  Check,
  ChevronRight,
  Dumbbell,
  HardHat,
  HeartPulse,
  KeyRound,
  MapPin,
  Megaphone,
  RefreshCw,
  Scissors,
  Sparkles,
  Store,
  Truck,
  Utensils,
} from 'lucide-react';
import { allPackages } from '@/data/businesses';
import { brands, testimonials, siteContent } from '@/data/content';
import { caseStudies } from '@/data/case-studies';
import { capabilityPillars, selectedWork, showreel } from '@/data/work-gallery';
import { ChatWidget } from '@/components/chat-widget';
import './page-home.css';

// Featured real projects for the homepage preview — a mix across signs and
// vehicle wraps. The full set lives at /gallery.
const featuredWork = [
  caseStudies.find((study) => study.slug === 'bombay-real-estate-truganina-signage'),
  caseStudies.find((study) => study.slug === 'lentils-indian-cuisine-armstrong-creek-signage'),
  caseStudies.find((study) => study.slug === 'southern-services-group-byd-shark-6-ute-fleet-graphics'),
  caseStudies.find((study) => study.slug === 'car-pro-automotive-3d-signage-geelong'),
].filter((study): study is NonNullable<typeof study> => Boolean(study));

const startingPackages = allPackages.filter((item) => item.stage === 'starting');
const growingPackages = allPackages.filter((item) => item.stage === 'growing');

const businessIcons: Record<string, typeof Utensils> = {
  utensils: Utensils,
  store: Store,
  'hard-hat': HardHat,
  scissors: Scissors,
  'heart-pulse': HeartPulse,
  'key-round': KeyRound,
  dumbbell: Dumbbell,
  'car-front': CarFront,
  'refresh-cw': RefreshCw,
  truck: Truck,
  'building-2': Building2,
  megaphone: Megaphone,
};

export default function Home() {
  return (
    <main className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container nav">
          <Link href="/" className="logo" aria-label="Quick Signage home"><span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b></Link>
          <svg className="nav-kangaroo" aria-hidden="true" viewBox="0 0 100 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path className="nav-kangaroo-tail" d="M46 62C34 66 22 64 16 52C12 44 14 36 20 33C18 42 22 50 30 54C36 57 41 58 46 57Z" fill="currentColor" />
            <path className="nav-kangaroo-body" d="M38 78C30 78 25 72 26 64C27 54 33 44 44 38C42 32 44 25 49 20C50 26 49 31 47 35C58 32 68 37 71 47C79 46 87 51 88 59C89 65 85 70 78 70C79 75 75 79 69 78C67 82 60 83 57 79C52 81 45 80 43 76C41 78 40 78 38 78Z" fill="currentColor" />
            <circle className="nav-kangaroo-ear" cx="50" cy="18" r="5" fill="currentColor" />
            <path className="nav-kangaroo-legs" d="M40 76C36 84 28 86 22 82C26 80 30 77 32 72C35 73 38 74 40 76Z" fill="currentColor" />
            <path className="nav-kangaroo-arm" d="M42 60C38 64 33 64 30 60C34 59 38 58 41 55C42 57 42 59 42 60Z" fill="currentColor" />
          </svg>
          <nav aria-label="Main navigation">
            <Link href="#businesses">Business packages</Link>
            <Link href="#process">How it works</Link>
            <Link href="/about">About us</Link>
            <Link href="#brands">Teams &amp; partners</Link>
            <Link href="#work">Gallery</Link>
          </nav>
          <Link className="btn btn-primary nav-quote" href="/quote">Talk to us <ArrowRight size={16} /></Link>
          <button className="menu-button" aria-label="Open menu">Menu</button>
        </div>
      </header>

      <div id="main">
        <section className="hero">
          <div className="hero-wash" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Solutions for businesses in motion</p>
              <h1 className="display">We build the brand your business needs to <em>launch, look right, and grow.</em></h1>
              <p className="lede">We do not just make signs. We bring your shopfront, vehicles, windows, print, uniforms, and launch details together as one solution, with one advisor responsible for the whole picture.</p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="#businesses">Find your business package <ArrowRight size={16} /></Link>
                <Link className="text-link" href="/quote">Talk to us about your situation <ChevronRight size={16} /></Link>
              </div>
              <div className="hero-proof"><span><Sparkles size={16} /> One point of contact</span><span><MapPin size={16} /> Geelong, Melbourne + beyond</span></div>
            </div>
            <div className="hero-visual">
              {/* One looping clip filling the frame. It lives in the markup (rather
                  than being injected by GSAP) so it is positioned by CSS from the
                  first paint, and the poster covers the gap before it loads. */}
              <video
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/assets/video/hero-signage.webp"
                aria-label="Quick Signage illuminated shopfront signage"
              >
                <source src="/assets/video/hero-signage.mp4" type="video/mp4" />
              </video>
              <div className="visual-stamp">REAL WORK<br /><strong>MAKES A<br />BUSINESS</strong><br />FEEL REAL</div>
            </div>
          </div>
        </section>

        <section className="business-section" id="businesses">
          <div className="container">
            <div className="section-intro"><div><p className="eyebrow">Business packages</p><h2 className="section-title">Start with the situation your business is in.</h2></div><p className="lede">The scope changes with the moment. The relationship stays simple: one advisor, one joined-up solution.</p></div>
            <div className="package-group"><div className="package-group-heading"><span>01</span><div><h3>Starting a new business</h3><p>Everything you need to open looking considered and ready.</p></div></div><div className="business-grid">{startingPackages.map((business) => { const Icon = businessIcons[business.icon]; return <Link className={`business-tile tile-${business.accent}`} href={`/business/${business.slug}`} key={business.slug}><span className="tile-icon">{Icon && <Icon size={18} />}</span><span className="tile-name">{business.name}</span><ArrowRight className="tile-arrow" size={16} /></Link>; })}</div></div>
            <div className="package-group package-group-growing"><div className="package-group-heading"><span>02</span><div><h3>Growing or refreshing an existing business</h3><p>Make the next chapter feel as coherent as the first.</p></div></div><div className="business-grid">{growingPackages.map((business) => { const Icon = businessIcons[business.icon]; return <Link className={`business-tile tile-${business.accent}`} href={`/business/${business.slug}`} key={business.slug}><span className="tile-icon">{Icon && <Icon size={18} />}</span><span className="tile-name">{business.name}</span><ArrowRight className="tile-arrow" size={16} /></Link>; })}</div></div>
            <Link className="custom-package" href="/quote?business=custom">Not sure which situation fits? Start with a conversation <ArrowRight size={17} /></Link>
          </div>
        </section>

        <section className="trust-band"><div className="container trust-grid"><div><strong>1</strong><span>advisor for the whole solution</span></div><div><strong>4</strong><span>steps from brief to install</span></div><div><strong>3</strong><span>specialist capabilities together</span></div><div><strong>10+</strong><span>years making businesses visible</span></div></div></section>

        <section className="pillar-section" id="capabilities"><div className="container"><div className="section-intro"><div><p className="eyebrow">What we make</p><h2 className="section-title">One partner for the whole picture.</h2></div><p className="lede">Signs, print, neon, and vehicles all come out of the same team — so the brand on your building matches the one on your van and the one on your menu.</p></div><div className="pillar-grid">{capabilityPillars.map((pillar) => <figure className="pillar-card" key={pillar.name}><img src={pillar.src} alt={pillar.alt} loading="lazy" /><figcaption><strong>{pillar.name}</strong><span>{pillar.description}</span></figcaption></figure>)}</div></div></section>

        <section className="bundle-section"><div className="container split"><div><p className="eyebrow">The Quick Signage difference</p><h2 className="section-title">One solution, not a pile of separate suppliers.</h2><p className="lede">Your brand should not fragment between the person making the sign, the team printing the cards, and someone else handling the vehicles. We coordinate the full picture and bring in specialist production when the brief needs it.</p><Link className="btn btn-secondary" href="/about">Meet the team <ArrowRight size={16} /></Link><div className="bundle-photos"><img src="/assets/webimages/office-building.webp" alt="Quick Signage building fascia signage" /><img src="/assets/webimages/fleet-trailer-iga.webp" alt="Branded fleet trailer signage" /><img src="/assets/webimages/uv-printer-custom-art.webp" alt="In-house large-format UV printing" /></div></div><div className="benefits">{['One advisor from first conversation to final install', 'One consistent brand file across every touchpoint', 'Coordinated timing for launches, refreshes, and rollouts', 'Specialist production behind the scenes when needed'].map((benefit) => <div className="benefit" key={benefit}><Check size={18} /><span>{benefit}</span></div>)}</div></div></section>

        <section className="process-section" id="process"><div className="container"><p className="eyebrow">How it works</p><h2 className="section-title">One process for every solution.</h2><div className="process-grid">{['Consult', 'Design', 'Produce', 'Install'].map((step, index) => <div className="process-step" key={step}><span>0{index + 1}</span><h3>{step}</h3><p>{['We understand what you are building, changing, or opening.', 'We create one clear direction for every customer touchpoint.', 'Our team coordinates the right materials, makers, and finish.', 'We deliver or install, with one person keeping the details together.'][index]}</p></div>)}</div></div></section>

        <section className="selected-work-section"><div className="container"><div className="gallery-heading"><div><p className="eyebrow">Selected projects</p><h2 className="section-title">Built to stand out.</h2></div><Link className="text-link" href="/gallery">See more work <ChevronRight size={16} /></Link></div><div className="selected-work-grid">{selectedWork.map((item) => <figure className="selected-work-card" key={item.src}><img src={item.src} alt={item.alt} loading="lazy" /><figcaption><span>{item.work}</span><strong>{item.client}</strong></figcaption></figure>)}</div></div></section>

        <section className="showreel-section"><div className="container"><div className="gallery-heading"><div><p className="eyebrow">On site and on the road</p><h2 className="section-title">See the work moving.</h2></div><Link className="text-link" href="/gallery">Browse the gallery <ChevronRight size={16} /></Link></div><div className="showreel-grid">{showreel.map((clip) => <figure className="showreel-card" key={clip.src}><video controls preload="none" playsInline poster={clip.poster}><source src={clip.src} type="video/mp4" /></video><figcaption><span>{clip.label}</span><strong>{clip.caption}</strong></figcaption></figure>)}</div></div></section>

        <section className="gallery-section" id="work"><div className="container"><div className="gallery-heading"><div><p className="eyebrow">Real businesses we have branded</p><h2 className="section-title">Proof lives in the places people actually see.</h2></div><Link className="text-link" href="/gallery">View the gallery <ChevronRight size={16} /></Link></div><div className="gallery-grid">{featuredWork.map((study) => <Link className="gallery-item" href={`/gallery/${study.slug}`} key={study.slug}><img src={study.heroImage.src} alt={study.heroImage.alt} /><span>{study.industry}</span><strong>{study.client}</strong></Link>)}</div></div></section>

        <section className="brands-section" id="brands"><div className="container"><div className="section-intro"><div><p className="eyebrow">Specialist teams and partners</p><h2 className="section-title">More depth when your brief needs it.</h2></div><p className="lede">QuickNeons and BannerGuru are specialist teams within the wider group, covering illuminated signage, banners, mesh, and corflutes. Signs N&apos; Wraps is our vehicle wrap and paint protection partner — and we are their signage partner.</p></div><div className="brand-grid">{brands.map((brand, index) => <a href={brand.url} className={`brand-card brand-${index}`} key={brand.name} target="_blank" rel="noopener noreferrer"><span className="brand-logo">{brand.logo ? <img src={brand.logo} alt={`${brand.name} logo`} /> : <em className="brand-wordmark">{brand.name}</em>}</span><span>{brand.kicker}</span><h3>{brand.name}</h3><p>{brand.description}</p><span className="brand-link">{brand.relationship === 'partner' ? 'Visit partner site' : 'Visit specialist team'} <ArrowRight size={16} /></span></a>)}</div></div></section>

        <section className="testimonial-section"><div className="container testimonial-grid"><div><p className="eyebrow">The relationship matters</p><h2 className="section-title">A better experience for the person coordinating the job.</h2></div><div className="testimonial-list">{testimonials.map((testimonial) => <figure key={testimonial.name}><blockquote>“{testimonial.quote}”</blockquote><figcaption><strong>{testimonial.name}</strong><span>{testimonial.detail}</span></figcaption></figure>)}</div></div></section>

        <section className="service-area"><div className="container service-area-inner"><div><p className="eyebrow">Where we work</p><h2 className="section-title">Local thinking, room to grow.</h2></div><p className="lede">Based in Geelong and working across Melbourne and beyond, we help businesses build a consistent presence wherever their customers find them.</p></div></section>
        <section className="chat-section" id="chat"><div className="container"><div className="chat-intro"><p className="eyebrow">Talk to us now</p><h2 className="section-title">Got a question? Ask us here.</h2><p className="lede">Ask about pricing, materials or timing and our team will answer. Outside business hours, leave your details and we will get back to you.</p></div><ChatWidget /></div></section>

        <section className="cta-section"><div className="container cta-inner"><p className="eyebrow">Your next chapter</p><h2 className="section-title">Tell us what your business needs to look like next.</h2><Link className="btn btn-primary" href="/quote">Talk to us about a solution <ArrowRight size={16} /></Link></div></section>
      </div>

      <footer className="site-footer"><div className="container footer-grid"><div><Link href="/" className="logo footer-logo"><span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b></Link><p>{siteContent.positioning}</p></div><div><strong>Explore</strong><Link href="#businesses">Business packages</Link><Link href="#process">How it works</Link><Link href="/about">About us</Link><Link href="/faq">FAQs</Link><Link href="/contact">Contact</Link></div><div><strong>Talk to us</strong><span>{siteContent.contact.address}</span><a href={`tel:${siteContent.contact.phone.replaceAll(' ', '')}`}>{siteContent.contact.phone}</a><a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a><a href="https://quickneons.com.au">QuickNeons</a><a href="https://bannerguru.com.au">BannerGuru</a><a href="https://signsnwraps.com.au">Signs N&apos; Wraps</a></div></div><div className="container footer-bottom"><span>© 2026 Quick Signage</span><span>Solutions for businesses in motion.</span></div></footer>
    </main>
  );
}
