"use client";

import { useEffect } from "react";

const HERO_BITS =
  ".ss-page-hero .ss-container > .ss-dual-pills, .ss-page-hero .ss-container > .ss-eyebrow, .ss-page-hero .ss-container > .ss-page-hero-eyebrow, .ss-page-hero .ss-container > h1, .ss-page-hero .ss-container > p, .ss-page-hero .ss-container > .mt-8, .ss-page-hero .ss-container > .flex.flex-wrap:not(.ss-dual-pills), .ss-page-hero .ss-container > .ss-dev-terminal, .ss-page-hero .ss-container > dl";

/**
 * Replays hero word motion on every visit / client navigation.
 * CSS alone can finish before you look, or skip on soft nav / cache.
 */
export function HeroWordMotion() {
  useEffect(() => {
    // Other marketing pages only — homepage uses the Observatory, not this.
    if (window.location.pathname === "/") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(HERO_BITS));
    if (!nodes.length) return;

    const delays = [80, 180, 300, 460, 560, 680, 800, 880];

    // Kill CSS keyframe so we control the replay with the same ss-reveal motion.
    for (const [index, node] of nodes.entries()) {
      node.style.animation = "none";
      node.classList.remove("ss-reveal-visible");
      node.classList.add("ss-reveal", "ss-reveal-pop");
      node.style.setProperty(
        "--ss-reveal-delay",
        `${delays[Math.min(index, delays.length - 1)]}ms`,
      );
    }

    // Force a reflow, then reveal — guarantees a visible stagger.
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
  }, []);

  return null;
}
