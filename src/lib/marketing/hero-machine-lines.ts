/** Build per-page machine typing lines from the route + page slogan. */

import { detectHeroStoryKind, type HeroStoryKind } from "@/lib/marketing/hero-story";

function cleanSlogan(text: string, max = 56): string {
  const one = text.replace(/\s+/g, " ").trim();
  if (one.length <= max) return one.toUpperCase();
  return `${one.slice(0, max - 1).trim().toUpperCase()}…`;
}

const PACKS: Record<HeroStoryKind, { label: string; lines: string[] }> = {
  apps: {
    label: "ShelfSEO · App build agent",
    lines: [
      "SCOPING MVP FLOWS…",
      "MAPPING SCREENS → API…",
      "CHECKING STORE REQUIREMENTS…",
      "PLANNING OWNERSHIP HANDOFF…",
      "READY · BUILD APP",
    ],
  },
  websites: {
    label: "ShelfSEO · Website build agent",
    lines: [
      "DESIGNING SEO-READY IA…",
      "MAPPING PAGES → CONVERSION…",
      "CHECKING MOBILE CTAS…",
      "PREPARING LAUNCH QA…",
      "READY · SHIP WEBSITE",
    ],
  },
  local: {
    label: "ShelfSEO · Local SEO agent",
    lines: [
      "ALIGNING GBP + NAP…",
      "MAPPING LOCAL INTENT…",
      "CHECKING MAPS SIGNALS…",
      "VERIFYING SERVICE PAGES…",
      "READY · LOCAL GROWTH",
    ],
  },
  national: {
    label: "ShelfSEO · National SEO agent",
    lines: [
      "MAPPING U.S. MARKETS…",
      "PRIORITIZING LONG-TAIL INTENT…",
      "LINKING HUB → SPOKE PAGES…",
      "VERIFYING NATIONAL COVERAGE…",
      "READY · RANK NATIONWIDE",
    ],
  },
  ai: {
    label: "ShelfSEO · AI visibility agent",
    lines: [
      "READING AI ANSWER SURFACES…",
      "CHECKING BRAND ENTITY…",
      "MAPPING CITATION PATHS…",
      "VERIFYING AI MENTIONS…",
      "READY · AI REACH",
    ],
  },
  contact: {
    label: "ShelfSEO · Intake agent",
    lines: [
      "READING YOUR REQUEST…",
      "PRIORITIZING NEXT STEPS…",
      "PREPARING CALL-BACK BRIEF…",
      "ROUTING TO SPECIALIST…",
      "READY · WE'LL CALL YOU",
    ],
  },
  proof: {
    label: "ShelfSEO · Proof agent",
    lines: [
      "LOADING LIVE PROJECTS…",
      "MATCHING OUTCOMES → GOALS…",
      "VERIFYING SHIPPED WORK…",
      "READY · SEE THE PROOF",
    ],
  },
  seo: {
    label: "ShelfSEO · SEO + AI agent",
    lines: [
      "CRAWLING SEO SIGNALS…",
      "SEARCHING KEYWORDS…",
      "ANALYZING PAGES…",
      "READING AI ANSWER SURFACES…",
      "MAPPING INTENT → PAGES…",
      "DETECTED → VERIFIED",
    ],
  },
  default: {
    label: "ShelfSEO · SEO + AI agent",
    lines: [
      "CRAWLING SEO SIGNALS…",
      "SEARCHING KEYWORDS…",
      "ANALYZING PAGES…",
      "READING AI ANSWER SURFACES…",
      "MAPPING INTENT → PAGES…",
      "DETECTED → VERIFIED",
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
  const slogan = sloganSource ? cleanSlogan(sloganSource) : "SHELFSEO · NYC · NATIONWIDE";

  const lines = [
    slogan,
    ...pack.lines,
    slogan.startsWith("READY") ? slogan : `READY · ${slogan.slice(0, 40)}`,
  ];

  // De-dupe while keeping order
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
