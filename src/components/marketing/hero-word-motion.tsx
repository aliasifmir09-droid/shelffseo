"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const HERO_BITS =
  ".ss-page-hero .ss-container > .ss-dual-pills, .ss-page-hero .ss-container > .ss-eyebrow, .ss-page-hero .ss-container > .ss-page-hero-eyebrow, .ss-page-hero .ss-container > p, .ss-page-hero .ss-container > .mt-8, .ss-page-hero .ss-container > .flex.flex-wrap:not(.ss-dual-pills), .ss-page-hero .ss-container > .ss-dev-terminal, .ss-page-hero .ss-container > dl";

/**
 * Soft reveal for hero copy blocks. Headlines use letter-stagger instead.
 */
export function HeroWordMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname === "/") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(HERO_BITS)).filter(
      (node) => !node.classList.contains("ss-story-headline"),
    );
    if (!nodes.length) return;

    const delays = [80, 160, 240, 340, 440, 540, 640];

    for (const [index, node] of nodes.entries()) {
      node.style.animation = "none";
      node.classList.remove("ss-reveal-visible");
      node.classList.add("ss-reveal", "ss-reveal-pop");
      node.style.setProperty(
        "--ss-reveal-delay",
        `${delays[Math.min(index, delays.length - 1)]}ms`,
      );
    }

    void document.body.offsetHeight;
    const timer = window.setTimeout(() => {
      for (const node of nodes) node.classList.add("ss-reveal-visible");
    }, 40);

    return () => {
      window.clearTimeout(timer);
      for (const node of nodes) {
        node.classList.remove("ss-reveal", "ss-reveal-pop", "ss-reveal-visible");
        node.style.removeProperty("--ss-reveal-delay");
        node.style.removeProperty("animation");
      }
    };
  }, [pathname]);

  return null;
}
