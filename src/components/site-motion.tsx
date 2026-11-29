'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SiteMotion() {
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    // The hero video is rendered in the markup (app/page.tsx) rather than being
    // injected here, so CSS positions it from the first paint.
    const context = gsap.context(() => {
      gsap.fromTo('main', { opacity: 0 }, { opacity: 1, duration: 0.65, ease: 'power2.out' });
      gsap.utils.toArray<HTMLElement>('[data-reveal], .business-section, .bundle-section, .pillar-section, .selected-work-section, .showreel-section, .brands-section, .gallery-section, .more-work-section, .process-section, .testimonial-section, .cta-section, .package-includes, .case-study, .package-process, .package-faq, .package-cta, .service-details, .simple-body, .simple-gallery, .faq-body, .contact-body').forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 28 }, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal-group], .business-grid, .brand-grid, .pillar-grid, .selected-work-grid, .showreel-grid, .more-work-grid, .about-gallery-grid, .process-grid, .package-process-grid, .include-list, .service-options').forEach((group) => {
        gsap.fromTo(group.children, { opacity: 0, y: 18 }, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 84%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-drift], .hero-visual, .package-art, .case-art').forEach((element) => {
        gsap.to(element, { y: -16, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
    });

    // Nav kangaroo: hops as you scroll down. Hop frequency (and a little of the
    // hop's own height/speed) scales with how fast you're scrolling — a slow
    // scroll gets an occasional gentle hop, a fast scroll gets rapid hops.
    const kangaroo = document.querySelector<HTMLElement>('.nav-kangaroo');
    let removeScrollListener: (() => void) | undefined;
    if (kangaroo) {
      let lastY = window.scrollY;
      let lastTime = performance.now();
      let accumulated = 0;
      let ticking = false;
      let hopTween: gsap.core.Timeline | null = null;

      const hop = (speed: number) => {
        if (hopTween?.isActive()) return;
        const height = gsap.utils.clamp(10, 26, 8 + speed * 40);
        const duration = gsap.utils.clamp(0.18, 0.42, 0.4 - speed * 0.3);
        hopTween = gsap
          .timeline()
          .to(kangaroo, { y: -height, scaleY: 1.15, scaleX: 0.9, duration: duration * 0.45, ease: 'power2.out' })
          .to(kangaroo, { y: 0, scaleY: 0.85, scaleX: 1.1, duration: duration * 0.35, ease: 'power1.in' })
          .to(kangaroo, { scaleY: 1, scaleX: 1, duration: duration * 0.2, ease: 'power2.out' });
      };

      const measure = () => {
        ticking = false;
        const now = performance.now();
        const y = window.scrollY;
        const deltaY = y - lastY;
        const deltaTime = Math.max(now - lastTime, 1);
        lastY = y;
        lastTime = now;
        if (deltaY <= 0) {
          accumulated = 0;
          return;
        }
        const speed = deltaY / deltaTime; // px per ms
        accumulated += deltaY;
        const threshold = gsap.utils.clamp(30, 90, 90 - speed * 120);
        if (accumulated >= threshold) {
          accumulated = 0;
          hop(speed);
        }
      };

      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(measure);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      removeScrollListener = () => window.removeEventListener('scroll', onScroll);
    }

    return () => {
      removeScrollListener?.();
      context.revert();
    };
  }, []);

  return null;
}
