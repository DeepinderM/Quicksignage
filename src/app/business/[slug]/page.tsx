import type { Metadata } from "next";
import type { ReactNode } from "react";
import PackageSplitView, {
  type PackageSplitViewTier,
} from "@/components/package-split-view";
import type { CustomPackageItem } from "@/components/custom-package-builder";
import CustomPackageBuilder from "@/components/custom-package-builder";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CircleCheck,
} from "lucide-react";
import { allPackages, getBusiness } from "@/data/businesses";
import { businessPackageTiers } from "@/data/business-package-tiers";
import { siteContent } from "@/data/content";
import {
  retailCustomTier,
  retailFaqs,
  retailProof,
  retailTiers,
} from "@/data/retail-package";
import {
  restaurantCustomTier,
  restaurantFaqs,
  restaurantProof,
  restaurantTiers,
} from "@/data/restaurant-package";
import {
  tradiesCustomTier,
  tradiesFaqs,
  tradiesProof,
  tradiesTiers,
} from "@/data/tradies-package";
import "./business.css";
import "./restaurant.css";

export function generateStaticParams() {
  return allPackages.map((business) => ({ slug: business.slug }));
}

// Titles here deliberately omit "| Quick Signage" — the root layout's title
// template (`%s | Quick Signage`) appends that automatically.
const metadataBySlug: Record<string, { title: string; description: string }> = {
  "retail-shops": {
    title: "Retail Shop Signage & Branding Packages",
    description:
      "Retail shopfront signage, branding packages, and shop signage for Geelong and Melbourne retailers. Starter, Professional, Premium, and fully customized retail packages — all designed and produced in-house.",
  },
  "restaurants-cafes": {
    title: "Restaurant & Cafe Signage and Branding Packages",
    description:
      "Restaurant and cafe signage packages for Geelong and Melbourne — front fascia signage, menu boards, illuminated letters, and branding packages from Starter to a fully customized scope.",
  },
  tradies: {
    title: "Tradie Branding & Vehicle Signage Packages",
    description:
      "Tradie branding packages and vehicle signage for tradesmen across Geelong and Melbourne — ute and van decals, fleet wraps, site signage, and branding packages from Starter to a fully customized scope.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const override = metadataBySlug[slug];
  if (override) return override;
  const business = getBusiness(slug);
  if (!business) return {};
  return {
    title: `${business.name} Signage & Branding Packages`,
    description: business.heroDescription,
  };
}

// Shared across every package section on this page: picks one of the handful of
// real work photos we have based on keywords in the item's title. Many items
// necessarily share an image given the limited asset pool.
function imageForPackageItem(title: string): string {
  const key = title.toLowerCase();
  if (key.includes("fascia") || key.includes("wayfinding")) return "/assets/webimages/work-stella-pizza.webp";
  if (key.includes("website") || key.includes("google maps") || key.includes("search") || key.includes("ads") || key.includes("aeo") || key.includes("booking platform") || key.includes("software") || key.includes("sync")) return "/assets/webimages/office-building.webp";
  if (key.includes("lightbox") || key.includes("light box") || key.includes("3d") || key.includes("letters") || key.includes("blade sign") || key.includes("illuminated")) return "/assets/webimages/neon-letters-gold.webp";
  if (key.includes("wall")) return "/assets/webimages/office-wall-print.webp";
  if (key.includes("corflute") || key.includes("banner") || key.includes("flag") || key.includes("folder")) return "/assets/webimages/work-magic-minds.webp";
  if (key.includes("a-frame") || key.includes("vehicle") || key.includes("fleet") || key.includes("trailer")) return "/assets/webimages/work-aclass-building.webp";
  if (key.includes("neon") || key.includes("digital") || key.includes("social media") || key.includes("video") || key.includes("photo")) return "/assets/webimages/work-lah-lah-land.webp";
  if (key.includes("print") || key.includes("menu") || key.includes("card") || key.includes("brochure") || key.includes("sticker") || key.includes("label")) return "/assets/webimages/uv-printer-custom-art.webp";
  if (key.includes("apparel") || key.includes("uniform") || key.includes("shirt") || key.includes("merch")) return "/assets/webimages/work-wrap-shop.webp";
  return "/assets/webimages/shopfront-bakery.webp";
}

type SimplePackageTierItem = { title: string; description: string; image?: string };
type SimplePackageTier = { name: string; tagline: string; summary: string; items: SimplePackageTierItem[] };

// Restaurant's tiers (and every generic business's tiers) store items as plain
// {title, description} pairs and derive number/caption from them. `image` is a
// real photo where one has been supplied (see public/assets/packages/), falling
// back to a generic keyword-matched stock photo otherwise.
function toVisualTiers(tiers: SimplePackageTier[]): PackageSplitViewTier[] {
  return tiers.map((tier) => ({
    name: tier.name,
    description: `${tier.tagline} ${tier.summary}`,
    items: tier.items.map((item, index) => ({
      number: String(index + 1).padStart(2, "0"),
      caption: item.title,
      image: item.image ?? imageForPackageItem(item.title),
      fullDescription: `${item.title}. ${item.description}`,
      span: index === 0 ? "hero" : index === 2 || index === 5 ? "wide" : "normal",
    })),
  }));
}

type RichPackageTierItem = { number: string; caption: string; fullDescription: string; image?: string };
type RichPackageTier = { name: string; subheadline: string; description: string; includesNote?: string; items: RichPackageTierItem[] };

// Retail and Tradies' tiers already carry their own number/caption/fullDescription
// per item (rather than deriving them), so they share this direct mapping instead of
// going through toVisualTiers. `image` falls back the same way as above when a real
// photo hasn't been supplied for that item yet.
function toRichVisualTiers(tiers: RichPackageTier[]): PackageSplitViewTier[] {
  return tiers.map((tier) => ({
    name: tier.name,
    description: [tier.subheadline, tier.description, tier.includesNote]
      .filter(Boolean)
      .join(" "),
    items: tier.items.map((item, index) => ({
      number: item.number,
      caption: item.caption,
      image: item.image ?? imageForPackageItem(item.caption),
      fullDescription: item.fullDescription,
      span: index === 0 ? "hero" : index === 2 || index === 5 ? "wide" : "normal",
    })),
  }));
}

// Service/Product structured data per tier, plus an FAQPage schema — both eligible
// for rich results, and both a strong signal for AI answer engines since the tier
// summary and Q&A pairs are self-contained factual text.
function tierOfferingsSchema(businessName: string, tiers: RichPackageTier[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: tiers.map((tier, index) => ({
      "@type": "Service",
      position: index + 1,
      name: `${businessName} ${tier.name} Package`,
      description: [tier.subheadline, tier.description].filter(Boolean).join(" "),
      provider: { "@type": "Organization", name: "Quick Signage" },
      areaServed: ["Geelong", "Melbourne"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${tier.name} inclusions`,
        itemListElement: tier.items.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item.caption, description: item.fullDescription },
        })),
      },
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          description: "Quote-based — scoped to your business before pricing",
        },
      },
    })),
  };
}

function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

// ---------------------------------------------------------------------------
// Shared vertical package page — Restaurants, Retail, and Tradies all render
// through this one component with only a config object swapped, instead of
// duplicating the header/hero/tier-section/difference/proof/process/FAQ/CTA/
// footer markup, GSAP-backed PackageSplitView, and SEO/AEO wiring per vertical.
// ---------------------------------------------------------------------------

type VerticalPageConfig = {
  pageClassName: string;
  heroAccentClassName: string;
  quoteBaseUrl: string;
  heroEyebrow: string;
  heroTitle: string;
  heroLede: string;
  heroCtaLabel: string;
  heroArtLabel: string;
  heroArtLines: string[];
  heroArtSmall: string;
  tierSectionH2: string;
  tierSectionLede: string;
  imageContext: string;
  visualTiers: PackageSplitViewTier[];
  customItems: CustomPackageItem[];
  customDescription: string;
  customCtaLabel: string;
  differenceEyebrow: string;
  differenceH2: string;
  differenceLede: string;
  differenceBullets: string[];
  proofH2: string;
  proofLabel: string;
  proof: { src: string; alt: string; label: string }[];
  processCopy: [string, string, string, string];
  faqEyebrow: string;
  faqH2: string;
  faqs: { question: string; answer: string }[];
  ctaEyebrow: string;
  ctaH2: ReactNode;
  jsonLd: object[];
};

function VerticalPackagePage({ config }: { config: VerticalPageConfig }) {
  return (
    <main className={config.pageClassName}>
      {config.jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <header className="package-nav">
        <div className="container">
          <Link href="/" className="logo">
            <span>QUICK</span>
            <b>SIGN</b>
            <i>A</i>
            <b>GE</b>
          </Link>
          <Link className="text-link" href={config.quoteBaseUrl}>
            Talk to us <ArrowRight size={16} />
          </Link>
        </div>
      </header>
      <section className={`package-hero ${config.heroAccentClassName}`}>
        <div className="container package-hero-grid">
          <div>
            <p className="eyebrow">{config.heroEyebrow}</p>
            <h1 className="display">{config.heroTitle}</h1>
            <p className="lede">{config.heroLede}</p>
            <Link className="btn btn-primary" href={config.quoteBaseUrl}>
              {config.heroCtaLabel} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="package-art">
            <span>{config.heroArtLabel}</span>
            <strong>
              {config.heroArtLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < config.heroArtLines.length - 1 && <br />}
                </span>
              ))}
            </strong>
            <small>{config.heroArtSmall}</small>
          </div>
        </div>
      </section>
      <section className="tier-section">
        <div className="container">
          <div className="tier-heading">
            <p className="eyebrow">The solution</p>
            <h2 className="section-title">{config.tierSectionH2}</h2>
            <p className="lede">{config.tierSectionLede}</p>
          </div>
          <PackageSplitView
            tiers={config.visualTiers}
            quoteBaseUrl={config.quoteBaseUrl}
            customItems={config.customItems}
            customDescription={config.customDescription}
            customCtaLabel={config.customCtaLabel}
            imageContext={config.imageContext}
          />
          <p className="tier-note">
            Just need one item, not a full package? Illuminated and neon
            signage are also available individually at{" "}
            <a href="https://quickneons.com.au">QuickNeons</a>, banners at{" "}
            <a href="https://bannerguru.com.au">BannerGuru</a>, and vehicle
            wraps or paint protection at{" "}
            <a href="https://signsnwraps.com.au">Signs N&apos; Wraps</a>.
          </p>
        </div>
      </section>
      <section className="restaurant-difference">
        <div className="container package-split">
          <div>
            <p className="eyebrow">{config.differenceEyebrow}</p>
            <h2 className="section-title">{config.differenceH2}</h2>
            <p className="lede">{config.differenceLede}</p>
          </div>
          <div className="include-list">
            {config.differenceBullets.map((item) => (
              <div key={item}>
                <CircleCheck size={19} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="restaurant-proof">
        <div className="container">
          <p className="eyebrow">Real businesses we have branded</p>
          <h2 className="section-title">{config.proofH2}</h2>
          <div className="proof-gallery">
            {config.proof.map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} />
                <figcaption>
                  {item.label} <span>{config.proofLabel}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="package-process">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title">
            One process, built around your opening date.
          </h2>
          <div className="package-process-grid">
            {["Consult", "Design", "Produce", "Install"].map((step, index) => (
              <div key={step}>
                <span>0{index + 1}</span>
                <h3>{step}</h3>
                <p>{config.processCopy[index]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="package-faq">
        <div className="container package-split">
          <div>
            <p className="eyebrow">{config.faqEyebrow}</p>
            <h2 className="section-title">{config.faqH2}</h2>
          </div>
          <div>
            {config.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <ChevronDown size={18} />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="package-cta">
        <div className="container">
          <p className="eyebrow">{config.ctaEyebrow}</p>
          <h2 className="section-title">{config.ctaH2}</h2>
          <Link className="btn btn-primary" href={config.quoteBaseUrl}>
            {config.heroCtaLabel} <ArrowRight size={16} />
          </Link>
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
            <Link href="/#process">How it works</Link>
            <Link href="/about">About us</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Talk to us</strong>
            <span>{siteContent.contact.address}</span>
            <a href={`tel:${siteContent.contact.phone.replaceAll(" ", "")}`}>
              {siteContent.contact.phone}
            </a>
            <a href={`mailto:${siteContent.contact.email}`}>
              {siteContent.contact.email}
            </a>
            <a href="https://quickneons.com.au">QuickNeons</a>
            <a href="https://bannerguru.com.au">BannerGuru</a>
            <a href="https://signsnwraps.com.au">Signs N&apos; Wraps</a>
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

function restaurantConfig(): VerticalPageConfig {
  return {
    pageClassName: "package-page restaurant-package",
    heroAccentClassName: "hero-orange",
    quoteBaseUrl: "/quote?business=restaurants-cafes",
    heroEyebrow: "Starting a new business",
    heroTitle: "Restaurant and cafe signage and branding packages — Quick Signage",
    heroLede:
      "Quick Signage designs and produces everything a new restaurant or cafe needs to open — front fascia signage, menu panels, light box replacement, window branding, menus, marketing support, and launch-day materials — coordinated by one team.",
    heroCtaLabel: "Talk to us about your launch",
    heroArtLabel: "RESTAURANT / CAFE",
    heroArtLines: ["OPEN", "READY", "TO SERVE"],
    heroArtSmall: "One launch. One advisor.",
    tierSectionH2: "Restaurant and cafe launch packages: Starter, Professional, and Premium",
    tierSectionLede:
      "Quick Signage offers three restaurant and cafe launch packages. The Starter package covers the core opening essentials — brand design, front fascia signage, a light box refresh, window decals, printed collateral, and a launch website. The Professional package adds a brand-new LED light box, 3D storefront letters, roadside signage, staff branding, and local search visibility. The Premium package adds custom illuminated letters, direct online ordering, full social media management, and AI search optimisation. All three include design. Prefer to pick your own mix? Use the Customized tab to build a bespoke scope instead.",
    imageContext: "restaurant venue",
    visualTiers: toVisualTiers(restaurantTiers),
    customItems: restaurantCustomTier.items,
    customDescription: `${restaurantCustomTier.tagline} ${restaurantCustomTier.summary}`,
    customCtaLabel: restaurantCustomTier.ctaLabel,
    differenceEyebrow: "The Quick Signage difference",
    differenceH2: "One adviser. One brand system. Less stress before opening day.",
    differenceLede:
      "Using several suppliers means multiple designs, timings, and delays. Quick Signage keeps your signage, menus, print, marketing, and launch details aligned from the start so your venue opens with a consistent look and no last-minute uncertainty.",
    differenceBullets: [
      "One advisor from first discussion to final install",
      "One design direction across all signage and print",
      "Timing coordinated around your opening date",
      "Marketing and launch materials built into the plan",
    ],
    proofH2: "A more memorable opening starts with a consistent visual identity.",
    proofLabel: "Restaurants & cafes",
    proof: restaurantProof,
    processCopy: [
      "We understand your fitout, timeline, opening date, and which tier fits your venue.",
      "We create one clear brand direction across every item in your chosen tier.",
      "Our team coordinates production and printing for the full launch scope.",
      "We deliver and install all final elements with one clear timeline before you open.",
    ],
    faqEyebrow: "Frequently asked questions",
    faqH2: "Restaurant signage and branding questions answered clearly.",
    faqs: restaurantFaqs,
    ctaEyebrow: "Your next chapter",
    ctaH2: "Tell us when you're opening — we'll scope the right package around it.",
    jsonLd: [faqPageSchema(restaurantFaqs), tierOfferingsSchema("Restaurant", restaurantTiers.map((tier) => ({
      name: tier.name,
      subheadline: tier.tagline,
      description: tier.summary,
      items: tier.items.map((item, index) => ({
        number: String(index + 1).padStart(2, "0"),
        caption: item.title,
        fullDescription: item.description,
        image: imageForPackageItem(item.title),
      })),
    })))],
  };
}

function retailConfig(): VerticalPageConfig {
  return {
    pageClassName: "package-page retail-package",
    heroAccentClassName: "hero-blue",
    quoteBaseUrl: "/quote?business=retail-shops",
    heroEyebrow: "Starting a new business",
    heroTitle: "Opening a retail shop? We handle everything your brand needs to open ready.",
    heroLede:
      "From the shopfront to the price tag on the shelf, one advisor coordinates every piece of your launch — so nothing is rushed, mismatched, or left until the week before you open.",
    heroCtaLabel: "Talk to us about your launch",
    heroArtLabel: "RETAIL SHOP",
    heroArtLines: ["OPEN", "READY", "TO SELL"],
    heroArtSmall: "One launch. One advisor.",
    tierSectionH2: "Three levels of coverage — all fully designed, all delivered by one team.",
    tierSectionLede:
      "Every tier includes design as part of the service, not billed separately. Pick the level of coverage that matches your fitout and budget — items can flex between tiers based on what your business actually needs.",
    imageContext: "retail shopfront",
    visualTiers: toRichVisualTiers(retailTiers),
    customItems: retailCustomTier.items,
    customDescription: `${retailCustomTier.tagline} ${retailCustomTier.summary}`,
    customCtaLabel: retailCustomTier.ctaLabel,
    differenceEyebrow: "The Quick Signage difference",
    differenceH2: "One brand, coordinated by one person — not five separate suppliers racing your opening date.",
    differenceLede:
      "A retail launch has more moving parts than most people expect — a sign maker, a printer, a uniform supplier, and someone doing the window displays, all working to different timelines. When one falls behind, your opening date is the thing that slips.",
    differenceBullets: [
      "One advisor from your first conversation to final install",
      "One consistent brand file across every touchpoint, at every tier",
      "Timing coordinated around your opening date",
      "Design included at every level, not billed separately",
    ],
    proofH2: "A local retailer, done as one job — not five.",
    proofLabel: "Retail shops",
    proof: retailProof,
    processCopy: [
      "We understand your fitout, your timeline, your opening date, and which tier fits.",
      "We create one clear brand direction across every item in your chosen package.",
      "Our team coordinates the right materials and production for your tier.",
      "We deliver and install, with one person keeping every detail on track before you open.",
    ],
    faqEyebrow: "Questions for your launch",
    faqH2: "Useful clarity before you open.",
    faqs: retailFaqs,
    ctaEyebrow: "Your next chapter",
    ctaH2: "Tell us when you're opening — we'll scope the right package around it.",
    jsonLd: [faqPageSchema(retailFaqs), tierOfferingsSchema("Retail Shop", retailTiers)],
  };
}

function tradiesConfig(): VerticalPageConfig {
  return {
    pageClassName: "package-page retail-package",
    heroAccentClassName: "hero-pink",
    quoteBaseUrl: "/quote?business=tradies",
    heroEyebrow: "Starting a new business",
    heroTitle: "Signage & Branding Packages for Tradies",
    heroLede:
      "From the ute to the job site, one advisor coordinates every piece of your brand — vehicle decals, uniforms, site signage, and a launch website — so you look established from your very first quote.",
    heroCtaLabel: "Talk to us about your launch",
    heroArtLabel: "TRADIES",
    heroArtLines: ["JOB", "SITE", "READY"],
    heroArtSmall: "One launch. One advisor.",
    tierSectionH2: "Tradie branding packages: Starter, Professional, and Premium",
    tierSectionLede:
      "Quick Signage offers three tradie branding packages built around vehicle signage for tradesmen. The Starter package covers the essentials — brand design, vehicle decals, site signage, business cards, and a launch website. The Professional package adds a full vehicle wrap, illuminated yard signage, embroidered uniforms, and local search visibility. The Premium package adds a full fleet wrap program, a custom quoting platform, full social media management, and AI search optimisation. All three include design. Prefer to pick your own mix? Use the Customized tab to build a bespoke scope instead.",
    imageContext: "tradie vehicle and job site",
    visualTiers: toRichVisualTiers(tradiesTiers),
    customItems: tradiesCustomTier.items,
    customDescription: `${tradiesCustomTier.tagline} ${tradiesCustomTier.summary}`,
    customCtaLabel: tradiesCustomTier.ctaLabel,
    differenceEyebrow: "The Quick Signage difference",
    differenceH2: "One adviser, one brand system, from the ute to the job site.",
    differenceLede:
      "Briefing a sign writer, an embroiderer, and a printer separately means mismatched colours and slipping timelines. Quick Signage keeps your vehicle, uniforms, site signage, and marketing aligned from the start so every job site looks like the same trusted business.",
    differenceBullets: [
      "One advisor from your first conversation to final install",
      "One consistent brand file across every vehicle and site",
      "Timing coordinated around your availability, not ours",
      "Marketing and local search built into every tier",
    ],
    proofH2: "A trade business branded as one job — not five.",
    proofLabel: "Tradies",
    proof: tradiesProof,
    processCopy: [
      "We understand your trade, your vehicles, your service area, and which tier fits.",
      "We create one clear brand direction across every vehicle, uniform, and sign.",
      "Our team coordinates production and installation around your work schedule.",
      "We deliver and install with one clear timeline, with minimal disruption to your jobs.",
    ],
    faqEyebrow: "Questions for your launch",
    faqH2: "Useful clarity before you brand your fleet.",
    faqs: tradiesFaqs,
    ctaEyebrow: "Your next chapter",
    ctaH2: "Tell us about your fleet — we'll scope the right package around it.",
    jsonLd: [faqPageSchema(tradiesFaqs), tierOfferingsSchema("Tradies", tradiesTiers)],
  };
}

const verticalPageConfigs: Record<string, () => VerticalPageConfig> = {
  "restaurants-cafes": restaurantConfig,
  "retail-shops": retailConfig,
  tradies: tradiesConfig,
};

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const buildVerticalConfig = verticalPageConfigs[slug];
  if (buildVerticalConfig) return <VerticalPackagePage config={buildVerticalConfig()} />;

  const business = getBusiness(slug);
  if (!business)
    return (
      <main className="not-found">
        <h1>Solution not found</h1>
        <Link href="/">Back home</Link>
      </main>
    );

  const packageTiers = businessPackageTiers[slug];
  const businessVisualTiers = packageTiers ? toVisualTiers(packageTiers.tiers) : null;
  const businessCustomTierDescription = packageTiers
    ? `${packageTiers.customTier.tagline} ${packageTiers.customTier.summary}`
    : "";

  return (
    <main className="package-page">
      <header className="package-nav">
        <div className="container">
          <Link href="/" className="logo">
            <span>QUICK</span>
            <b>SIGN</b>
            <i>A</i>
            <b>GE</b>
          </Link>
          <Link className="text-link" href="/quote">
            Talk to us <ArrowRight size={16} />
          </Link>
        </div>
      </header>
      <section className={`package-hero hero-${business.accent}`}>
        <div className="container package-hero-grid">
          <div>
            <p className="eyebrow">{business.eyebrow} solution</p>
            <h1 className="display">{business.heroTitle}</h1>
            <p className="lede">{business.heroDescription}</p>
            <Link
              className="btn btn-primary"
              href={`/quote?business=${business.slug}`}
            >
              Talk to us about your situation <ArrowRight size={16} />
            </Link>
          </div>
          <div className="package-art">
            <span>ONE SOLUTION</span>
            <strong>
              {business.name.split(" ").map((word, index) => (
                <span key={`${word}-${index}`}>
                  {word}
                  <br />
                </span>
              ))}
            </strong>
            <small>Built around your next chapter.</small>
          </div>
        </div>
      </section>
      {businessVisualTiers && packageTiers ? (
        <section className="tier-section">
          <div className="container">
            <div className="tier-heading">
              <p className="eyebrow">The solution</p>
              <h2 className="section-title">
                {business.name} launch packages: Starter, Professional, and
                Premium
              </h2>
              <p className="lede">
                These are the touchpoints we can coordinate around your
                situation, grouped into three levels of coverage. Prefer to
                pick your own mix? Use the Customized tab to build a bespoke
                scope instead.
              </p>
            </div>
            <PackageSplitView
              tiers={businessVisualTiers}
              quoteBaseUrl={`/quote?business=${business.slug}`}
              customItems={packageTiers.customTier.items}
              customDescription={businessCustomTierDescription}
              customCtaLabel={packageTiers.customTier.ctaLabel}
            />
          </div>
        </section>
      ) : (
        <>
          <section className="package-includes">
            <div className="container package-split">
              <div>
                <p className="eyebrow">What we will handle</p>
                <h2 className="section-title">
                  A joined-up scope for the moment your business is in.
                </h2>
                <p className="lede">
                  These are the touchpoints we can coordinate around your situation.
                  The final scope is shaped with you, not pulled from a catalogue.
                </p>
              </div>
              <div className="include-list">
                {business.inclusions.map((item) => (
                  <div key={item}>
                    <CircleCheck size={19} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className="package-custom">
            <div className="container">
              <CustomPackageBuilder
                items={business.inclusions}
                quoteBaseUrl={`/quote?business=${business.slug}`}
                heading={`Build a customized ${business.name.toLowerCase()} package`}
                description="Tick exactly what you need from the list above — we'll scope and quote it as one coordinated package."
              />
            </div>
          </section>
        </>
      )}
      <section className="case-study">
        <div className="container case-grid">
          <div className="case-art">
            <span>REAL BUSINESS / {business.eyebrow.toUpperCase()}</span>
            <strong>
              Make the
              <br />
              whole picture
              <br />
              <em>count.</em>
            </strong>
          </div>
          <div>
            <p className="eyebrow">Proof in the real world</p>
            <h2 className="section-title">
              One relationship. More of the details working together.
            </h2>
            <p className="lede">{business.caseStudy}</p>
            <Link className="text-link" href="/gallery">
              See the businesses we have branded <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="package-process">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title">
            The same clear process, whatever the solution.
          </h2>
          <div className="package-process-grid">
            {["Consult", "Design", "Produce", "Install"].map((step, index) => (
              <div key={step}>
                <span>0{index + 1}</span>
                <h3>{step}</h3>
                <p>
                  {
                    [
                      "We understand what you are building, changing, or opening.",
                      "We create one clear direction for every customer touchpoint.",
                      "Our team coordinates the right materials, makers, and finish.",
                      "We deliver or install, with one person keeping the details together.",
                    ][index]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="package-faq">
        <div className="container package-split">
          <div>
            <p className="eyebrow">Questions for this situation</p>
            <h2 className="section-title">Useful clarity before you start.</h2>
          </div>
          <div>
            {business.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <ChevronDown size={18} />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="package-cta">
        <div className="container">
          <p className="eyebrow">Next step</p>
          <h2 className="section-title">
            Talk to us about your {business.name.toLowerCase()} solution.
          </h2>
          <Link
            className="btn btn-primary"
            href={`/quote?business=${business.slug}`}
          >
            Start the conversation <ArrowRight size={16} />
          </Link>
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
            <Link href="/#process">How it works</Link>
            <Link href="/about">About us</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Talk to us</strong>
            <span>{siteContent.contact.address}</span>
            <a href={`tel:${siteContent.contact.phone.replaceAll(" ", "")}`}>
              {siteContent.contact.phone}
            </a>
            <a href={`mailto:${siteContent.contact.email}`}>
              {siteContent.contact.email}
            </a>
            <a href="https://quickneons.com.au">QuickNeons</a>
            <a href="https://bannerguru.com.au">BannerGuru</a>
            <a href="https://signsnwraps.com.au">Signs N&apos; Wraps</a>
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
