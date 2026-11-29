"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type PackageTierItem = {
  number: string;
  title: string;
  image: string;
  description?: string;
};

export type PackageTier = {
  name: string;
  description: string;
  items: PackageTierItem[];
};

type PackageTierAccordionProps = {
  tiers: PackageTier[];
  quoteBaseUrl: string;
};

export default function PackageTierAccordion({
  tiers,
  quoteBaseUrl,
}: PackageTierAccordionProps) {
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [openItemIndex, setOpenItemIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const tabTrackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabIndicatorRef = useRef<HTMLSpanElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const chevronRefs = useRef<(SVGSVGElement | null)[]>([]);
  const activeRowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const ctaArrowRef = useRef<SVGSVGElement>(null);
  const activeTier = tiers[activeTierIndex];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !tabIndicatorRef.current) return;

    const context = gsap.context(() => {
      const moveIndicator = () => {
        const tab = tabRefs.current[activeTierIndex];
        const track = tabTrackRef.current;
        if (!tab || !track) return;
        const tabBox = tab.getBoundingClientRect();
        const trackBox = track.getBoundingClientRect();
        gsap.to(tabIndicatorRef.current, {
          x: tabBox.left - trackBox.left,
          width: tabBox.width,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      moveIndicator();
      const handleResize = () => moveIndicator();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, section);

    return () => context.revert();
  }, [activeTierIndex]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const context = gsap.context(() => {
      const connector = section.querySelector<HTMLElement>("[data-tier-connector]");
      if (connector) {
        gsap.fromTo(
          connector,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 72%", once: true },
          },
        );
      }
    }, section);
    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (descriptionRef.current) {
        gsap.fromTo(
          descriptionRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
        );
      }

      panelRefs.current.forEach((panel, index) => {
        if (!panel) return;
        const isOpen = index === openItemIndex;
        const naturalHeight = isOpen ? panel.scrollHeight : 0;
        gsap.to(panel, {
          height: naturalHeight,
          duration: 0.4,
          ease: "power2.out",
        });
        gsap.to(chevronRefs.current[index], {
          rotation: isOpen ? 180 : 0,
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(activeRowRefs.current[index], {
          backgroundColor: isOpen ? "#f6edef" : "transparent",
          duration: 0.25,
          ease: "power2.out",
        });
        if (isOpen && imageRefs.current[index]) {
          gsap.fromTo(
            imageRefs.current[index],
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.3, delay: 0.12, ease: "power2.out" },
          );
        }
      });
    }, sectionRef);

    return () => context.revert();
  }, [activeTierIndex, openItemIndex]);

  const selectTier = (index: number) => {
    setActiveTierIndex(index);
    setOpenItemIndex(0);
  };

  const toggleItem = (index: number) => {
    setOpenItemIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section className="package-tier-accordion" ref={sectionRef}>
      <div className="package-tier-tabs" ref={tabTrackRef} role="tablist" aria-label="Package tiers">
        <span className="package-tier-tab-indicator" ref={tabIndicatorRef} />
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

      <div className="package-tier-heading">
        <p className="eyebrow">Package inclusions</p>
        <h2>{activeTier.name}</h2>
        <p ref={descriptionRef}>{activeTier.description}</p>
      </div>

      <div className="package-tier-body">
        <span className="package-tier-connector" data-tier-connector />
        <ol className="package-tier-accordion-list">
          {activeTier.items.map((item, index) => (
            <li
              className={index === openItemIndex ? "is-open" : ""}
              key={`${activeTier.name}-${item.number}-${item.title}`}
              ref={(element) => { activeRowRefs.current[index] = element; }}
            >
              <span className="package-tier-number">{item.number}</span>
              <button className="package-tier-row-button" onClick={() => toggleItem(index)} type="button" aria-expanded={index === openItemIndex}>
                <span className="package-tier-row-title">{item.title}</span>
                <ChevronDown ref={(element) => { chevronRefs.current[index] = element; }} size={18} />
              </button>
              <div className="package-tier-row-panel" ref={(element) => { panelRefs.current[index] = element; }}>
                <div className="package-tier-row-content">
                  <img ref={(element) => { imageRefs.current[index] = element; }} src={item.image} alt="" />
                  <p>{item.description ?? `A considered ${item.title.toLowerCase()} solution, prepared around your venue and opening requirements.`}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <a
        className="package-tier-cta"
        href={`${quoteBaseUrl}&tier=${activeTier.name.toLowerCase()}`}
        onMouseEnter={() => gsap.to(ctaArrowRef.current, { x: 5, duration: 0.2, ease: "power2.out" })}
        onMouseLeave={() => gsap.to(ctaArrowRef.current, { x: 0, duration: 0.2, ease: "power2.out" })}
      >
        Talk to us about {activeTier.name} <ArrowRight ref={ctaArrowRef} size={16} />
      </a>
    </section>
  );
}
