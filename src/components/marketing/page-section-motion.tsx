"use client";

import { useEffect } from "react";

const TARGET =
  "main#main-content section > .ss-container > h2, main#main-content section.ss-container > h2, main#main-content section > .ss-container > .max-w-2xl, main#main-content section.ss-container > .max-w-2xl, main#main-content section > .ss-container > p.mt-3, main#main-content section.ss-container > p.mt-3, main#main-content .ss-card, main#main-content section .grid > a, main#main-content section .grid > article, main#main-content section .grid > li, main#main-content section .space-y-2 > li, main#main-content section .space-y-4 > div";

/**
 * Soft scroll motion for marketing page words/cards — same language as home,
 * kept light. Text stays in the DOM; only opacity/transform animate.
 */
export function PageSectionMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(TARGET));
    if (!nodes.length) return;

    const prepared: HTMLElement[] = [];
    for (const node of nodes) {
      if (node.closest(".ss-page-hero")) continue;
      if (node.closest(".ss-obs-stage, [data-no-section-motion]")) continue;
      if (node.classList.contains("ss-reveal")) continue;
      prepared.push(node);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("ss-reveal-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    const pending: HTMLElement[] = [];
    let stagger = 0;

    for (const node of prepared) {
      const rect = node.getBoundingClientRect();
      const mostlyVisible = rect.top < window.innerHeight * 0.42;

      // Skip motion for content already clearly on screen (avoids hide→show flash).
      if (mostlyVisible) continue;

      node.style.setProperty("--ss-reveal-delay", `${(stagger % 5) * 50}ms`);
      stagger += 1;
      pending.push(node);
    }

    // Apply hidden state in one frame, then observe — reduces flash.
    requestAnimationFrame(() => {
      for (const node of pending) {
        node.classList.add("ss-reveal");
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
      for (const node of pending) {
        node.classList.remove("ss-reveal", "ss-reveal-visible");
        node.style.removeProperty("--ss-reveal-delay");
      }
    };
  }, []);

  return null;
}
