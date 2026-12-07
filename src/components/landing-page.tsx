import Link from 'next/link';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { siteContent } from '@/data/content';
import type { LandingPage } from '@/data/landing-pages';

// Shared renderer for the Google Ads landing pages. Reuses the existing
// simple-page / package-* styles so these pages need no new CSS.
export function LandingPageView({ page }: { page: LandingPage }) {
  const telHref = `tel:${siteContent.contact.phone.replaceAll(' ', '')}`;

  return (
    <main className="simple-page">
      <header className="package-nav">
        <div className="container">
          <Link href="/" className="logo" aria-label="Quick Signage home">
            <span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b>
          </Link>
          <Link className="text-link" href="/quote">
            Get a quote <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <section className="simple-hero">
        <div className="container">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="display">{page.heading}</h1>
          <p className="lede">{page.lede}</p>
          <div className="hero-actions" style={{ marginTop: 32 }}>
            <Link className="btn btn-primary" href={`/quote?source=${page.slug}`}>
              Get a quote <ArrowRight size={16} />
            </Link>
            {/* Matches the "Request a Call Back" CTA these pages ran on WordPress. */}
            <Link className="text-link" href="/#callback">
              Request a call back <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="simple-body">
        <div className="container simple-grid">
          <div>
            <p className="eyebrow">Why businesses choose Quick Signage</p>
            <h2 className="section-title">{page.detailHeading}</h2>
          </div>
          <div>
            {page.benefits.map((item) => (
              <div className="simple-point" key={item}>
                <Check size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="simple-gallery">
        <div className="container">
          <p className="eyebrow">Recent work</p>
          <h2 className="section-title">{page.detailHeading}</h2>
          <div className="about-gallery-grid">
            {page.gallery.map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="package-process">
        <div className="container">
          <p className="eyebrow">Our process</p>
          <h2 className="section-title">From first call to installed.</h2>
          <div className="package-process-grid">
            {page.details.map((detail, index) => (
              <div key={detail.heading}>
                <span>0{index + 1}</span>
                <h3>{detail.heading}</h3>
                <p>{detail.body}</p>
              </div>
            ))}
            <div>
              <span>0{page.details.length + 1}</span>
              <h3>Install</h3>
              <p>Our own certified installers fit it, with one person keeping the details together.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="package-cta">
        <div className="container">
          <p className="eyebrow">Next step</p>
          <h2 className="section-title">{page.ctaHeading}</h2>
          <div className="hero-actions">
            <Link className="btn btn-primary" href={`/quote?source=${page.slug}`}>
              Get a quote <ArrowRight size={16} />
            </Link>
            <a className="text-link" href={telHref} style={{ color: 'var(--white)' }}>
              <Phone size={16} /> {siteContent.contact.phone}
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link href="/" className="logo footer-logo">
              <span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b>
            </Link>
            <p>{siteContent.positioning}</p>
          </div>
          <div>
            <strong>Explore</strong>
            <Link href="/#businesses">Business packages</Link>
            <Link href="/about">About us</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Talk to us</strong>
            <span>{siteContent.contact.address}</span>
            <a href={telHref}>{siteContent.contact.phone}</a>
            <a href={`tel:${siteContent.contact.mobile.replaceAll(' ', '')}`}>{siteContent.contact.mobile}</a>
            <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Quick Signage</span>
          <span>Solutions for businesses in motion.</span>
        </div>
      </footer>
    </main>
  );
}
