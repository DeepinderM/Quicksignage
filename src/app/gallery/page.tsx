import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { caseStudies } from '@/data/case-studies';
import { moreWork } from '@/data/work-gallery';
import '../simple.css';
import './gallery-case-studies.css';

export const metadata = {
  title: 'Our Work: Signage Case Studies',
  description:
    'Real signage and vehicle graphics projects completed by Quick Signage — shopfronts, 3D illuminated letters, office fit-outs and vehicle fleets across Geelong and Melbourne.',
};

export default function GalleryPage() {
  return (
    <main className="simple-page">
      <header className="package-nav">
        <div className="container">
          <Link href="/" className="logo">
            <span>QUICK</span>
            <b>SIGN</b>
            <i>A</i>
            <b>GE</b>
          </Link>
          <Link className="text-link" href="/quote">
            Get a quote <ArrowRight size={16} />
          </Link>
        </div>
      </header>
      <section className="simple-hero">
        <div className="container">
          <p className="eyebrow">Gallery / case studies</p>
          <h1 className="display">Built to be seen in the real world.</h1>
          <p className="lede">
            Real projects, start to finish — the brief, the mockups, the production, and the
            finished signage, for businesses across Geelong and Melbourne.
          </p>
        </div>
      </section>
      <section className="case-study-grid-section">
        <div className="container">
          <div className="case-study-grid">
            {caseStudies.map((study) => (
              <Link className="case-study-card" href={`/gallery/${study.slug}`} key={study.slug}>
                <div className="case-study-card-image">
                  <img src={study.heroImage.src} alt={study.heroImage.alt} />
                  <span className="case-study-card-category">{study.category}</span>
                </div>
                <div className="case-study-card-body">
                  <span className="case-study-card-industry">{study.industry}</span>
                  <h3>{study.client}</h3>
                  <p>{study.cardSummary}</p>
                  <span className="case-study-card-link">
                    Read the case study <ChevronRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="more-work-section">
        <div className="container">
          <p className="eyebrow">More recent work</p>
          <h2 className="section-title">Signs, shopfronts, neon, print, and fleets.</h2>
          <p className="lede more-work-lede">
            A wider look at jobs we have delivered across Geelong, Melbourne&apos;s west, and beyond
            — from a single ute decal through to a full shopfront fit-out.
          </p>
          <div className="more-work-grid">
            {moreWork.map((item) => (
              <figure className="more-work-card" key={item.src}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>
                  <strong>{item.client}</strong>
                  <span>{item.work}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="more-work-cta">
            <Link className="btn btn-primary" href="/quote">
              Talk to us about your project <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
