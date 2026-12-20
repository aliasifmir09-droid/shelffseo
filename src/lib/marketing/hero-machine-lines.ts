/** Build per-page service lines from the route + page slogan. */

import { detectHeroStoryKind, type HeroStoryKind } from "@/lib/marketing/hero-story";

function cleanSlogan(text: string, max = 56): string {
  const one = text.replace(/\s+/g, " ").trim();
  if (one.length <= max) return one;
  return `${one.slice(0, max - 1).trim()}…`;
}

const PACKS: Record<HeroStoryKind, { label: string; lines: string[] }> = {
  apps: {
    label: "ShelfSEO · App development",
    lines: [
      "Scope the product and screens",
      "Build the app and handoff",
      "Apps from $8,000",
    ],
  },
  websites: {
    label: "ShelfSEO · Website development",
    lines: [
      "Plan pages for search and calls",
      "Design, launch, and recheck",
      "Websites from $1,000",
    ],
  },
  local: {
    label: "ShelfSEO · Local SEO",
    lines: [
      "Align listings and service pages",
      "Help nearby customers find you",
      "Jackson Heights office",
    ],
  },
  national: {
    label: "ShelfSEO · Nationwide SEO",
    lines: [
      "Map services to U.S. markets",
      "Build pages for each priority search",
      "One New York team",
    ],
  },
  ai: {
    label: "ShelfSEO · AI search",
    lines: [
      "Publish clear brand and service facts",
      "Prepare pages for AI answers",
      "No placement promises",
    ],
  },
  contact: {
    label: "ShelfSEO · Contact",
    lines: [
      "Tell us the website and the goal",
      "We call back within one business day",
      "Jackson Heights, New York",
    ],
  },
  proof: {
    label: "ShelfSEO · Live work",
    lines: [
      "Open the real project sites",
      "See shipped websites and SEO work",
      "Ask for a similar plan",
    ],
  },
  seo: {
    label: "ShelfSEO · SEO",
    lines: [
      "Check titles, pages, and speed",
      "Fix what is blocking search",
      "Recheck after the work ships",
    ],
  },
  default: {
    label: "ShelfSEO",
    lines: [
      "SEO, websites, and apps",
      "Based in Jackson Heights, NYC",
      "Serving businesses across the U.S.",
    ],
  },
};

function categoryPack(pathname: string): { label: string; lines: string[] } {
  return PACKS[detectHeroStoryKind(pathname)];
}

export type HeroMachineConfig = {
  label: string;
  lines: string[];
  slogan: string;
};

export function heroMachineConfig(
  pathname: string,
  eyebrow?: string | null,
  headline?: string | null,
): HeroMachineConfig {
  const pack = categoryPack(pathname);
  const sloganSource = (eyebrow || headline || "").trim();
  const slogan = sloganSource
    ? cleanSlogan(sloganSource)
    : "ShelfSEO · New York · Nationwide";

  const lines = [slogan, ...pack.lines];

  const seen = new Set<string>();
  const unique = lines.filter((line) => {
    if (seen.has(line)) return false;
    seen.add(line);
    return true;
  });

  return {
    label: pack.label,
    lines: unique.slice(0, 8),
    slogan,
  };
}
