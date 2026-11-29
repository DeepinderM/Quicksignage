"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type PackageVisualGridItem = {
  number: string;
  image: string;
  caption: string;
  fullDescription: string;
};

export type PackageVisualGridTier = {
  name: string;
  description: string;
  items: PackageVisualGridItem[];
};

type PackageVisualGridProps = {
  tiers: PackageVisualGridTier[];
  quoteBaseUrl: string;
};

export default function PackageDenseGrid({
  tiers,
  quoteBaseUrl,
}: PackageVisualGridProps) {
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const arrowRef = useRef<SVGSVGElement>(null);
  const activeTier = tiers[activeTierIndex];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !indicatorRef.current) return;

    const context = gsap.context(() => {
      const moveIndicator = () => {
        const tab = tabRefs.current[activeTierIndex];
        const tabs = tabsRef.current;
        if (!tab || !tabs) return;
        const tabBox = tab.getBoundingClientRect();
        const tabsBox = tabs.getBoundingClientRect();
        gsap.to(indicatorRef.current, {
          x: tabBox.left - tabsBox.left,
          width: tabBox.width,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      moveIndicator();
      window.addEventListener("resize", moveIndicator);
      return () => window.removeEventListener("resize", moveIndicator);
    }, section);

    return () => context.revert();
  }, [activeTierIndex]);

  useEffect(() => {
    const dismissOverlay = (event: PointerEvent) => {
      if ((event.target as Element).closest(".package-visual-card")) return;
      setExpandedIndex(null);
      overlayRefs.current.forEach((overlay) => {
        if (overlay) gsap.to(overlay, { yPercent: 100, duration: 0.25, ease: "power2.out" });
      });
      imageRefs.current.forEach((image) => {
        if (image) gsap.to(image, { scale: 1, duration: 0.25, ease: "power2.out" });
      });
    };
    document.addEventListener("pointerdown", dismissOverlay);
    return () => document.removeEventListener("pointerdown", dismissOverlay);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll<HTMLElement>(".package-visual-card"),
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.48,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 78%", once: true },
        },
      );
    }, section);
    return () => context.revert();
  }, [activeTierIndex]);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current,
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out" },
        );
      }
    }, sectionRef);
    return () => context.revert();
  }, [activeTierIndex]);

  const selectTier = (nextIndex: number) => {
    if (nextIndex === activeTierIndex) return;
    setExpandedIndex(null);
    if (gridRef.current) {
      gsap.to(gridRef.current, {
        opacity: 0,
        scale: 0.97,
        duration: 0.2,
        ease: "power2.out",
        onComplete: () => setActiveTierIndex(nextIndex),
      });
    } else {
      setActiveTierIndex(nextIndex);
    }
  };

  const showOverlay = (index: number) => {
    const overlay = overlayRefs.current[index];
    const image = imageRefs.current[index];
    if (!overlay || !image) return;
    gsap.to(image, { scale: 1.05, duration: 0.3, ease: "power2.out" });
    gsap.to(overlay, { yPercent: 0, duration: 0.35, delay: 0.06, ease: "power2.out" });
  };

  const hideOverlay = (index: number) => {
    if (expandedIndex === index) return;
    const overlay = overlayRefs.current[index];
    const image = imageRefs.current[index];
    if (!overlay || !image) return;
    gsap.to(image, { scale: 1, duration: 0.25, ease: "power2.out" });
    gsap.to(overlay, { yPercent: 100, duration: 0.25, ease: "power2.out" });
  };

  const toggleOverlay = (index: number) => {
    const nextIndex = expandedIndex === index ? null : index;
    setExpandedIndex(nextIndex);
    if (nextIndex === null) hideOverlay(index);
    else showOverlay(index);
  };

  return (
    <section className="package-visual-grid" ref={sectionRef}>
      <div className="package-visual-tabs" ref={tabsRef} role="tablist" aria-label="Package tiers">
        <div className="package-visual-tab-indicator" ref={indicatorRef} />
        {tiers.map((tier, index) => (
          <button
            className={index === activeTierIndex ? "is-active" : ""}
            key={tier.name}
            onClick={() => selectTier(index)}
            ref={(element) => { tabRefs.current[index] = element; }}
            role="tab"
            aria-selected={index === activeTierIndex}
            type="button"
          >
            {tier.name}
          </button>
        ))}
      </div>

      <div className="package-visual-heading">
        <p className="eyebrow">Package inclusions</p>
        <h2>{activeTier.name}</h2>
        <p>{activeTier.description}</p>
      </div>

      <div className="package-visual-cards-grid" ref={gridRef}>
        {activeTier.items.map((item, index) => (
          <article
            className="package-visual-card"
            key={`${activeTier.name}-${item.number}-${item.caption}`}
            ref={(element) => { cardRefs.current[index] = element; }}
            onClick={() => toggleOverlay(index)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") toggleOverlay(index);
            }}
            onMouseEnter={() => showOverlay(index)}
            onMouseLeave={() => hideOverlay(index)}
            role="button"
            tabIndex={0}
            aria-expanded={expandedIndex === index}
          >
            <img ref={(element) => { imageRefs.current[index] = element; }} src={item.image} alt={item.caption} />
            <span className="package-visual-number">{item.number}</span>
            <div className="package-visual-caption"><strong>{item.caption}</strong><Plus size={16} /></div>
            <div className="package-visual-overlay" ref={(element) => { overlayRefs.current[index] = element; }}>
              <strong>{item.caption}</strong>
              <p>{item.fullDescription}</p>
            </div>
          </article>
        ))}
      </div>

      <a
        className="package-visual-cta"
        href={`${quoteBaseUrl}&tier=${activeTier.name.toLowerCase()}`}
        onMouseEnter={() => gsap.to(arrowRef.current, { x: 5, duration: 0.2, ease: "power2.out" })}
        onMouseLeave={() => gsap.to(arrowRef.current, { x: 0, duration: 0.2, ease: "power2.out" })}
      >
        Talk to us about {activeTier.name} <ArrowRight ref={arrowRef} size={16} />
      </a>
    </section>
  );
}
