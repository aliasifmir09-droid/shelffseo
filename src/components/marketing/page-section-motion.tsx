"use client";

import { useEffect } from "react";

const SECTION_TARGET =
  "main#main-content section > .ss-container > h2, main#main-content section.ss-container > h2, main#main-content section > .ss-container > .max-w-2xl, main#main-content section.ss-container > .max-w-2xl, main#main-content section > .ss-container > p, main#main-content section.ss-container > p, main#main-content .ss-card, main#main-content section .grid > a, main#main-content section .grid > article, main#main-content section .grid > li, main#main-content section .space-y-2 > li, main#main-content section .space-y-4 > div, main#main-content section ol > li, main#main-content section ul > li";

/**
 * Scroll reveals for body copy/cards. Hero word motion is CSS (ss-hero-word)
 * so it plays on first paint and is easy to see.
 */
export function PageSectionMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sectionNodes = Array.from(
      document.querySelectorAll<HTMLElement>(SECTION_TARGET),
    ).filter((node) => !node.closest(".ss-page-hero"));

    const animated: HTMLElement[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("ss-reveal-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    sectionNodes.forEach((node, index) => {
      if (node.classList.contains("ss-reveal")) return;
      // Mark first, then observe next frame so transition can run.
      node.classList.add("ss-reveal");
      node.style.setProperty("--ss-reveal-delay", `${(index % 6) * 60}ms`);
      animated.push(node);
    });

    const frame = window.requestAnimationFrame(() => {
      for (const node of animated) observer.observe(node);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      for (const node of animated) {
        node.classList.remove("ss-reveal", "ss-reveal-visible");
        node.style.removeProperty("--ss-reveal-delay");
      }
    };
  }, []);

  return null;
}
