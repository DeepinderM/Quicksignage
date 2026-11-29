import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { siteContent } from "@/data/content";
import "../gallery-case-studies.css";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.seoTitle,
    description: study.metaDescription,
    openGraph: { images: [study.heroImage.src] },
  };
}

function articleAndFaqSchema(study: NonNullable<ReturnType<typeof getCaseStudy>>) {
  const graph: object[] = [
    {
      "@type": "Article",
      headline: study.title,
      description: study.metaDescription,
      image: `https://quicksignage.com.au${study.heroImage.src}`,
      author: { "@type": "Organization", name: "Quick Signage", url: "https://quicksignage.com.au" },
      publisher: { "@type": "Organization", name: "Quick Signage", url: "https://quicksignage.com.au" },
      mainEntityOfPage: `https://quicksignage.com.au/gallery/${study.slug}`,
      about: { "@type": "Service", name: study.services[0] ?? study.industry, areaServed: study.location },
    },
    {
      "@type": "FAQPage",
      mainEntity: study.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study)
    return (
      <main className="not-found">
        <h1>Case study not found</h1>
        <Link href="/gallery">Back to the gallery</Link>
      </main>
    );

  const schema = articleAndFaqSchema(study);

  return (
    <main className="simple-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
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
      <section className="case-study-hero">
        <div className="container">
          <Link className="case-study-back" href="/gallery">
            <ArrowLeft size={15} /> Back to the gallery
          </Link>
          <div className="case-study-hero-copy">
            <p className="eyebrow">{study.industry}</p>
            <h1>{study.title}</h1>
            <p>{study.summary}</p>
          </div>
          <div className="case-study-hero-image">
            <img src={study.heroImage.src} alt={study.heroImage.alt} />
          </div>
        </div>
      </section>
      <section className="case-study-body">
        <div className="container case-study-layout">
          <div className="case-study-main">
            <section>
              <h2>{study.challengeHeading}</h2>
              {study.challengeBody.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {study.challengeBullets && (
                <ul>
                  {study.challengeBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {study.before.length > 0 && (
                <div className="case-study-gallery">
                  {study.before.map((image) => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                    </figure>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2>{study.designHeading}</h2>
              {study.designBody.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {study.mockup.length > 0 && (
                <div className="case-study-gallery">
                  {study.mockup.map((image) => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                    </figure>
                  ))}
                </div>
              )}
            </section>

            {study.specs && (
              <section>
                <h2>Sign specifications</h2>
                <div className="case-study-table-wrap">
                  <table className="case-study-table">
                    <thead>
                      <tr>
                        {study.specs.columns.map((column) => (
                          <th key={column}>{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {study.specs.rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {row.map((cell, cellIndex) => (
                            <td key={cellIndex}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {(study.productionHeading || (study.production && study.production.length > 0)) && (
              <section>
                {study.productionHeading && <h2>{study.productionHeading}</h2>}
                {study.productionBody?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {study.production && study.production.length > 0 && (
                  <div className="case-study-gallery">
                    {study.production.map((image) => (
                      <figure key={image.src}>
                        <img src={image.src} alt={image.alt} loading="lazy" />
                      </figure>
                    ))}
                  </div>
                )}
              </section>
            )}

            <section>
              <h2>{study.resultHeading}</h2>
              {study.resultBody.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {study.final.length > 0 && (
                <div className="case-study-gallery">
                  {study.final.map((image) => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                    </figure>
                  ))}
                </div>
              )}
              {study.videos && study.videos.length > 0 && (
                <div className="case-study-video-row">
                  {study.videos.map((video) => (
                    <video key={video.src} controls playsInline preload="none">
                      <source src={video.src} type="video/quicktime" />
                      {video.caption}
                    </video>
                  ))}
                </div>
              )}
              {study.instagramUrl && (
                <p>
                  <a className="text-link" href={study.instagramUrl} target="_blank" rel="noreferrer">
                    Watch the project on Instagram <ArrowRight size={16} />
                  </a>
                </p>
              )}
            </section>

            {study.testimonial && (
              <section>
                <h2>What the client says</h2>
                <blockquote className="case-study-testimonial">
                  <p>&ldquo;{study.testimonial.quote}&rdquo;</p>
                  <cite>
                    <strong>{study.testimonial.name}</strong>, {study.testimonial.role}
                  </cite>
                </blockquote>
              </section>
            )}

            <section>
              <h2>{study.whyItWorks.heading}</h2>
              <ul>
                {study.whyItWorks.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {study.deliveredBy === "QuickNeons" && (
              <section>
                <div className="case-study-partner">
                  <div>
                    <strong>Delivered by our specialist team, QuickNeons</strong>
                    <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: ".85rem" }}>
                      QuickNeons is Quick Signage&apos;s specialist illuminated-signage and large-format
                      print team — part of one group, so you get the right specialists with the same
                      measure, mockup and installation process from start to finish.
                    </p>
                  </div>
                </div>
              </section>
            )}

            <section>
              <h2>Frequently asked questions</h2>
              <div className="case-study-faq">
                {study.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>
                      {faq.question}
                      <ChevronDown size={18} />
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="case-study-sidebar">
            <div className="case-study-snapshot">
              <h3>Project snapshot</h3>
              <dl>
                {study.snapshot.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="case-study-cta-box">
              <p>See mockups of your own signage before anything is made.</p>
              <Link className="btn btn-primary" href={study.ctaHref}>
                {study.ctaLabel} <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="case-study-final-cta">
        <div className="container">
          <div className="case-study-final-cta-inner">
            <h2>Planning signage for your business?</h2>
            <p style={{ color: "rgba(255,255,255,.85)", margin: 0 }}>
              Book a free consultation and see mockups of your own signage before anything is made.
            </p>
            <Link className="btn btn-primary" href={study.ctaHref}>
              {study.ctaLabel} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link href="/" className="logo footer-logo">
              <span>QUICK</span>
              <b>SIGN</b>
              <i>A</i>
              <b>GE</b>
            </Link>
            <p>{siteContent.positioning}</p>
          </div>
          <div>
            <strong>Explore</strong>
            <Link href="/#businesses">Business packages</Link>
            <Link href="/gallery">Our work</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Talk to us</strong>
            <span>{siteContent.contact.address}</span>
            <a href={`tel:${siteContent.contact.phone.replaceAll(" ", "")}`}>{siteContent.contact.phone}</a>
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
