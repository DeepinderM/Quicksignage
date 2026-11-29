"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type PackageBentoGridItem = {
  number: string;
  image: string;
  caption: string;
  fullDescription: string;
  span?: "hero" | "normal";
};

export type PackageBentoGridTier = {
  name: string;
  description: string;
  items: PackageBentoGridItem[];
};

type PackageBentoGridProps = {
  tiers: PackageBentoGridTier[];
  quoteBaseUrl: string;
};

export default function PackageBentoGrid({ tiers, quoteBaseUrl }: PackageBentoGridProps) {
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeView, setActiveView] = useState<"visual" | "list">("visual");
  const [renderedView, setRenderedView] = useState<"visual" | "list">("visual");
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const viewTabsRef = useRef<HTMLDivElement>(null);
  const viewTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const viewIndicatorRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const listPanelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const listChevronRefs = useRef<(SVGSVGElement | null)[]>([]);
  const arrowRef = useRef<SVGSVGElement>(null);
  const activeTier = tiers[activeTierIndex];

  useLayoutEffect(() => {
    const tabs = viewTabsRef.current;
    const indicator = viewIndicatorRef.current;
    if (!indicator || !tabs) return;
    const moveIndicator = () => {
      const tab = viewTabRefs.current[activeView === "visual" ? 0 : 1];
      if (!tab) return;
      const tabBox = tab.getBoundingClientRect();
      const tabsBox = tabs.getBoundingClientRect();
      gsap.to(indicator, { x: tabBox.left - tabsBox.left, width: tabBox.width, duration: 0.25, ease: "power2.out" });
    };
    moveIndicator();
    window.addEventListener("resize", moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [activeView]);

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

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        grid.querySelectorAll<HTMLElement>(".package-bento-card, .package-bento-list-row"),
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.38,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 82%", once: true },
        },
      );
    }, section);
    return () => context.revert();
  }, [activeTierIndex]);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if ((event.target as Element).closest(".package-bento-card, .package-bento-list-row")) return;
      closePanel(openIndex);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [openIndex]);

  const closePanel = (index: number | null) => {
    if (index === null) return;
    const panel = panelRefs.current[index];
    const image = imageRefs.current[index];
    if (panel) gsap.to(panel, { yPercent: 100, duration: 0.3, ease: "power3.out" });
    if (image) gsap.to(image, { scale: 1, duration: 0.3, ease: "power2.out" });
  };

  const showPanel = (index: number) => {
    const panel = panelRefs.current[index];
    const image = imageRefs.current[index];
    if (image) gsap.to(image, { scale: 1.04, duration: 0.3, ease: "power2.out" });
    if (panel) gsap.to(panel, { yPercent: 0, duration: 0.35, delay: 0.03, ease: "power3.out" });
  };

  const openPanel = (index: number) => {
    const previous = openIndex;
    if (previous !== null && previous !== index) closePanel(previous);
    setOpenIndex(index);
    showPanel(index);
  };

  const togglePanel = (index: number) => {
    if (openIndex === index) {
      closePanel(index);
      setOpenIndex(null);
    } else {
      openPanel(index);
    }
  };

  const toggleListItem = (index: number) => {
    const previous = openIndex;
    if (previous !== null && previous !== index) {
      gsap.to(listPanelRefs.current[previous], { height: 0, duration: 0.35, ease: "power2.out" });
      gsap.to(listChevronRefs.current[previous], { rotation: 0, duration: 0.25 });
    }
    const next = previous === index ? null : index;
    setOpenIndex(next);
    gsap.to(listPanelRefs.current[index], { height: next === index ? listPanelRefs.current[index]?.scrollHeight ?? 0 : 0, duration: 0.4, ease: "power2.out" });
    gsap.to(listChevronRefs.current[index], { rotation: next === index ? 180 : 0, duration: 0.25 });
  };

  const switchView = (nextView: "visual" | "list") => {
    if (nextView === activeView) return;
    const content = gridRef.current;
    setActiveView(nextView);
    setOpenIndex(null);
    if (!content) {
      setRenderedView(nextView);
      return;
    }
    gsap.timeline({
      onComplete: () => {
        setRenderedView(nextView);
        requestAnimationFrame(() => {
          if (gridRef.current) gsap.fromTo(gridRef.current, { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out", stagger: nextView === "list" ? 0.04 : 0.05 });
        });
      },
    }).to(content, { opacity: 0, scale: 0.98, duration: 0.2, ease: "power2.in" });
  };

  const selectTier = (index: number) => {
    if (index === activeTierIndex) return;
    closePanel(openIndex);
    setOpenIndex(null);
    if (!gridRef.current) return setActiveTierIndex(index);
    gsap.to(gridRef.current, {
      opacity: 0,
      scale: 0.97,
      duration: 0.18,
      ease: "power2.out",
      onComplete: () => setActiveTierIndex(index),
    });
  };

  return (
    <section className="package-bento-grid" ref={sectionRef}>
      <div className="package-bento-tabs" ref={tabsRef} role="tablist" aria-label="Package tiers">
        <div className="package-bento-tab-indicator" ref={indicatorRef} />
        {tiers.map((tier, index) => (
          <button
            className={index === activeTierIndex ? "is-active" : ""}
            key={tier.name}
            onClick={() => selectTier(index)}
            ref={(element) => { tabRefs.current[index] = element; }}
            role="tab"
            aria-selected={index === activeTierIndex}
            type="button"
          >{tier.name}</button>
        ))}
        <div className="package-bento-view-tabs" ref={viewTabsRef} role="group" aria-label="Package view">
          <div className="package-bento-view-indicator" ref={viewIndicatorRef} />
          {(["visual", "list"] as const).map((view, index) => <button className={activeView === view ? "is-active" : ""} key={view} onClick={() => switchView(view)} ref={(element) => { viewTabRefs.current[index] = element; }} type="button">{view === "visual" ? "Visual" : "List"}</button>)}
        </div>
      </div>
      <div className="package-bento-heading">
        <p className="eyebrow">Package inclusions</p>
        <h2>{activeTier.name}</h2>
        <p>{activeTier.description}</p>
      </div>
      <div className={renderedView === "visual" ? "package-bento-cards" : "package-bento-list"} ref={gridRef}>
        {renderedView === "list" && <span className="package-bento-list-line" />}
        {activeTier.items.map((item, index) => (
          renderedView === "list" ? (
            <article className="package-bento-list-row" key={`${activeTier.name}-${item.number}-${item.caption}`}>
              <span className="package-bento-list-number">{item.number}</span>
              <img src={item.image} alt="" />
              <div><strong>{item.caption}</strong><div className="package-bento-list-panel" ref={(element) => { listPanelRefs.current[index] = element; }}><p>{item.fullDescription}</p></div></div>
              <button type="button" aria-label={`Expand ${item.caption}`} onClick={() => toggleListItem(index)}><ChevronDown ref={(element) => { listChevronRefs.current[index] = element; }} size={18} /></button>
            </article>
          ) : (
          <article
            className={`package-bento-card ${item.span === "hero" ? "is-hero" : ""} ${openIndex === index ? "is-open" : ""}`}
            key={`${activeTier.name}-${item.number}-${item.caption}`}
            ref={(element) => { cardRefs.current[index] = element; }}
            onClick={() => togglePanel(index)}
            onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") togglePanel(index); }}
            onMouseEnter={() => showPanel(index)}
            onMouseLeave={() => { if (openIndex !== index) closePanel(index); }}
            role="button"
            tabIndex={0}
            aria-expanded={openIndex === index}
          >
            <img ref={(element) => { imageRefs.current[index] = element; }} src={item.image} alt={item.caption} />
            <span className="package-bento-number">{item.number}</span>
            <div className="package-bento-caption"><strong>{item.caption}</strong><Plus size={17} /></div>
            <div className="package-bento-panel" ref={(element) => { panelRefs.current[index] = element; }}>
              <strong>{item.caption}</strong>
              <p>{item.fullDescription}</p>
            </div>
          </article>
          )
        ))}
      </div>
      <a
        className="package-bento-cta"
        href={`${quoteBaseUrl}&tier=${activeTier.name.toLowerCase()}`}
        onMouseEnter={() => gsap.to(arrowRef.current, { x: 5, duration: 0.2, ease: "power2.out" })}
        onMouseLeave={() => gsap.to(arrowRef.current, { x: 0, duration: 0.2, ease: "power2.out" })}
      >Talk to us about {activeTier.name} <ArrowRight ref={arrowRef} size={16} /></a>
    </section>
  );
}
