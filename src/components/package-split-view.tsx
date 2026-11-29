"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomPackageBuilder, { type CustomPackageItem } from "@/components/custom-package-builder";

gsap.registerPlugin(ScrollTrigger);

export type PackageSplitViewItem = {
  number: string;
  image: string;
  caption: string;
  fullDescription: string;
  span?: "hero" | "wide" | "normal";
};

export type PackageSplitViewTier = {
  name: string;
  description: string;
  items: PackageSplitViewItem[];
};

const CUSTOM_TIER_NAME = "Customized";

type PackageSplitViewProps = {
  tiers: PackageSplitViewTier[];
  quoteBaseUrl: string;
  /** Items offered in the "Customized" tab's checklist. */
  customItems?: CustomPackageItem[];
  /** Paragraph shown under the "Customized" tab heading. */
  customDescription?: string;
  /** CTA button label for the "Customized" tab (defaults to the builder's own default). */
  customCtaLabel?: string;
  /**
   * Short noun phrase describing what these images are photos of (e.g. "retail
   * shopfront", "restaurant venue"), used to build descriptive, unique alt text
   * per image instead of the caption alone.
   */
  imageContext?: string;
};

export default function PackageSplitView({ tiers, quoteBaseUrl, customItems, customDescription, customCtaLabel, imageContext }: PackageSplitViewProps) {
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [openGridIndex, setOpenGridIndex] = useState<number | null>(null);
  const [openListIndex, setOpenListIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabIndicatorRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const gridCardRefs = useRef<(HTMLElement | null)[]>([]);
  const gridImageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const gridPanelRefs = useRef<(HTMLElement | null)[]>([]);
  const listRowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const listPanelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const listChevronRefs = useRef<(SVGSVGElement | null)[]>([]);
  const listAccentRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const gridPlusRefs = useRef<(SVGSVGElement | null)[]>([]);
  const ctaArrowRef = useRef<SVGSVGElement>(null);
  const allTiers: PackageSplitViewTier[] =
    customItems && customItems.length > 0
      ? [
          ...tiers,
          {
            name: CUSTOM_TIER_NAME,
            description: customDescription ?? "Pick exactly what your business needs across every tier below — we'll scope and quote it as one coordinated package.",
            items: [],
          },
        ]
      : tiers;
  const activeTier = allTiers[activeTierIndex];
  const isCustomTier = activeTier.name === CUSTOM_TIER_NAME;
  const altFor = (caption: string) =>
    imageContext
      ? `${caption} for ${imageContext} – Quick Signage ${activeTier.name} package`
      : caption;

  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const indicator = tabIndicatorRef.current;
    if (!tabs || !indicator) return;
    const move = () => {
      const tab = tabRefs.current[activeTierIndex];
      if (!tab) return;
      const tabBox = tab.getBoundingClientRect();
      const tabsBox = tabs.getBoundingClientRect();
      gsap.to(indicator, { x: tabBox.left - tabsBox.left, width: tabBox.width, duration: 0.3, ease: "power2.out" });
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [activeTierIndex]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;
    const context = gsap.context(() => {
      const gridCards = content.querySelectorAll<HTMLElement>(".package-split-grid-card");
      const listRows = content.querySelectorAll<HTMLElement>(".package-split-list-row");
      if (process.env.NODE_ENV !== "production") {
        console.debug("[PackageSplitView] active tier items", { tier: activeTier.name, count: activeTier.items.length });
      }
      const timeline = gsap.timeline({ paused: true });
      timeline.fromTo(gridCards, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" });
      timeline.fromTo(listRows, { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.035, ease: "power2.out" }, "-=0.2");
      const trigger = ScrollTrigger.create({
        trigger: content,
        start: "top 80%",
        end: "bottom top",
        once: true,
        onEnter: () => timeline.play(),
      });
      const rect = content.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) timeline.play();
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => trigger.kill();
    }, section);
    return () => context.revert();
  }, [activeTierIndex, activeTier]);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if ((event.target as Element).closest(".package-split-grid-card, .package-split-list-row")) return;
      closeGridPanel(openGridIndex);
      setOpenGridIndex(null);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [openGridIndex]);

  const closeGridPanel = (index: number | null) => {
    if (index === null) return;
    gsap.to(gridPanelRefs.current[index], { yPercent: 100, duration: 0.3, ease: "power3.out" });
    gsap.to(gridImageRefs.current[index], { scale: 1, duration: 0.25, ease: "power2.out" });
  };

  const showGridPanel = (index: number) => {
    gsap.to(gridImageRefs.current[index], { scale: 1.04, duration: 0.3, ease: "power2.out" });
    gsap.to(gridPanelRefs.current[index], { yPercent: 0, duration: 0.35, delay: 0.03, ease: "power3.out" });
  };

  const toggleGridPanel = (index: number) => {
    if (openGridIndex === index) {
      closeGridPanel(index);
      setOpenGridIndex(null);
    } else {
      closeGridPanel(openGridIndex);
      setOpenGridIndex(index);
      showGridPanel(index);
    }
    // Clicking an image also opens its matching description in the side list.
    toggleListRow(index);
    listRowRefs.current[index]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const toggleListRow = (index: number) => {
    const previous = openListIndex;
    if (previous !== null && previous !== index) {
      gsap.to(listPanelRefs.current[previous], { height: 0, duration: 0.35, ease: "power2.out" });
      gsap.to(listChevronRefs.current[previous], { rotation: 0, duration: 0.2 });
      gsap.to(listAccentRefs.current[previous], { scaleY: 0, duration: 0.2, transformOrigin: "top center" });
    }
    const next = previous === index ? null : index;
    setOpenListIndex(next);
    gsap.to(listPanelRefs.current[index], { height: next === index ? listPanelRefs.current[index]?.scrollHeight ?? 0 : 0, duration: 0.4, ease: "power2.out" });
    gsap.to(listChevronRefs.current[index], { rotation: next === index ? 180 : 0, duration: 0.25 });
    gsap.to(listAccentRefs.current[index], { scaleY: next === index ? 1 : 0, duration: 0.2, transformOrigin: "top center" });
  };

  const highlightRow = (index: number, active: boolean) => {
    setHoveredIndex(active ? index : null);
    gsap.to(listAccentRefs.current[index], { scaleY: active || openListIndex === index ? 1 : 0, duration: 0.2, transformOrigin: "top center" });
    gsap.to(gridImageRefs.current[index], { scale: active ? 1.12 : 1, duration: 0.4, ease: "power3.out" });
    gsap.to(gridPlusRefs.current[index], { rotation: active ? 45 : 0, duration: 0.2, ease: "power2.out" });
  };

  const selectTier = (index: number) => {
    if (index === activeTierIndex) return;
    closeGridPanel(openGridIndex);
    setOpenGridIndex(null);
    setOpenListIndex(null);
    if (!contentRef.current) return setActiveTierIndex(index);
    gsap
      .timeline()
      .to(contentRef.current, {
        opacity: 0,
        scale: 0.98,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => setActiveTierIndex(index),
      })
      .to(contentRef.current, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out" });
  };

  return (
    <section className="package-split-view" ref={sectionRef}>
      <div className="package-split-tabs" ref={tabsRef} role="tablist" aria-label="Package tiers">
        <div className="package-split-tab-indicator" ref={tabIndicatorRef} />
        {allTiers.map((tier, index) => <button className={index === activeTierIndex ? "is-active" : ""} key={tier.name} onClick={() => selectTier(index)} ref={(element) => { tabRefs.current[index] = element; }} role="tab" aria-selected={index === activeTierIndex} type="button">{tier.name}</button>)}
      </div>
      <div className="package-split-heading"><p className="eyebrow">Package inclusions</p><h2>{activeTier.name}</h2><p>{activeTier.description}</p></div>
      <div className="package-split-content" ref={contentRef}>
        {isCustomTier ? (
          <CustomPackageBuilder items={customItems ?? []} quoteBaseUrl={quoteBaseUrl} ctaLabel={customCtaLabel} />
        ) : (
          <>
            <div className="package-split-visual-grid">
              {activeTier.items.map((item, index) => <article className={`package-split-grid-card ${item.span === "hero" ? "is-hero" : ""} ${item.span === "wide" ? "is-wide" : ""} ${hoveredIndex === index ? "is-highlighted" : ""}`} key={`${activeTier.name}-${item.number}-${item.caption}`} ref={(element) => { gridCardRefs.current[index] = element; }} onMouseEnter={() => highlightRow(index, true)} onMouseLeave={() => highlightRow(index, false)} onClick={() => toggleGridPanel(index)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") toggleGridPanel(index); }} role="button" tabIndex={0}>
                <img ref={(element) => { gridImageRefs.current[index] = element; }} src={item.image} alt={altFor(item.caption)} /><span>{item.number}</span><div><strong>{item.caption}</strong><span className="package-split-plus-chip"><Plus ref={(element) => { gridPlusRefs.current[index] = element; }} size={15} /></span></div><aside ref={(element) => { gridPanelRefs.current[index] = element; }}><strong>{item.caption}</strong><p>{item.fullDescription}</p></aside>
              </article>)}
            </div>
            {activeTier.items.length === 0 && <div className="package-split-empty">NO ITEMS</div>}
            <ol className="package-split-list">
              {activeTier.items.map((item, index) => <li className={`package-split-list-row ${hoveredIndex === index ? "is-highlighted" : ""} ${openListIndex === index ? "is-open" : ""}`} key={`${activeTier.name}-list-${item.number}`} ref={(element) => { listRowRefs.current[index] = element; }} onMouseEnter={() => highlightRow(index, true)} onMouseLeave={() => highlightRow(index, false)}>
                <span>{item.number}</span><span className="package-split-list-accent" ref={(element) => { listAccentRefs.current[index] = element; }} /><div><button type="button" onClick={() => toggleListRow(index)}><strong>{item.caption}</strong><ChevronDown ref={(element) => { listChevronRefs.current[index] = element; }} size={16} /></button><div className="package-split-list-panel" ref={(element) => { listPanelRefs.current[index] = element; }}><p>{item.fullDescription}</p></div></div>
              </li>)}
            </ol>
          </>
        )}
      </div>
      {!isCustomTier && (
        <a className="package-split-cta" href={`${quoteBaseUrl}&tier=${activeTier.name.toLowerCase()}`} onMouseEnter={() => gsap.to(ctaArrowRef.current, { x: 5, duration: 0.2 })} onMouseLeave={() => gsap.to(ctaArrowRef.current, { x: 0, duration: 0.2 })}>Talk to us about {activeTier.name} <ArrowRight ref={ctaArrowRef} size={16} /></a>
      )}
    </section>
  );
}
