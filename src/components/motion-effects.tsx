"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Global motion layer:
 * - Lenis buttery smooth scrolling, synced to GSAP's ticker
 * - ScrollTrigger reveals for [data-reveal] elements
 * - Hero intro timeline for [data-hero] elements
 * - Smooth anchor navigation (accounts for the fixed header)
 * Fully disabled for prefers-reduced-motion users.
 */
export default function MotionEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor links
    const anchorHandler = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -84 });
      history.pushState(null, "", id);
    };
    document.addEventListener("click", anchorHandler);

    // Hero entrance
    gsap.fromTo(
      "[data-hero]",
      { y: 36, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.1 }
    );

    // Scroll reveals
    const revealEls = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    revealEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    });

    // Scroll progress bar
    gsap.to("#scroll-progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });

    return () => {
      document.removeEventListener("click", anchorHandler);
      gsap.ticker.remove(tick);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenis.destroy();
    };
  }, []);

  return <div id="scroll-progress" className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-accent" aria-hidden="true" />;
}
