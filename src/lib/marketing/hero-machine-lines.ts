/** Build per-page machine typing lines from the route + page slogan. */

function cleanSlogan(text: string, max = 56): string {
  const one = text.replace(/\s+/g, " ").trim();
  if (one.length <= max) return one.toUpperCase();
  return `${one.slice(0, max - 1).trim().toUpperCase()}…`;
}

function categoryPack(pathname: string): { label: string; lines: string[] } {
  const path = pathname.toLowerCase();

  if (
    path.includes("app") ||
    path.includes("mobile") ||
    path.includes("software") ||
    path.includes("custom-web-app")
  ) {
    return {
      label: "ShelfSEO · App build agent",
      lines: [
        "SCOPING MVP FLOWS…",
        "MAPPING SCREENS → API…",
        "CHECKING STORE REQUIREMENTS…",
        "PLANNING OWNERSHIP HANDOFF…",
        "READY · BUILD APP",
      ],
    };
  }

  if (
    path.includes("website") ||
    path.includes("web-design") ||
    path.includes("web-development") ||
    path.includes("wordpress") ||
    path.includes("shopify-website") ||
    path.startsWith("/websites")
  ) {
    return {
      label: "ShelfSEO · Website build agent",
      lines: [
        "DESIGNING SEO-READY IA…",
        "MAPPING PAGES → CONVERSION…",
        "CHECKING MOBILE CTAS…",
        "PREPARING LAUNCH QA…",
        "READY · SHIP WEBSITE",
      ],
    };
  }

  if (
    path.includes("local") ||
    path.includes("google-business") ||
    path.includes("nyc") ||
    path.includes("queens") ||
    path.includes("manhattan") ||
    path.includes("brooklyn") ||
    path.includes("near-me")
  ) {
    return {
      label: "ShelfSEO · Local SEO agent",
      lines: [
        "ALIGNING GBP + NAP…",
        "MAPPING LOCAL INTENT…",
        "CHECKING MAPS SIGNALS…",
        "VERIFYING SERVICE PAGES…",
        "READY · LOCAL GROWTH",
      ],
    };
  }

  if (
    path.includes("national") ||
    path.includes("nationwide") ||
    path.includes("usa-") ||
    path.includes("how-we-rank")
  ) {
    return {
      label: "ShelfSEO · National SEO agent",
      lines: [
        "MAPPING U.S. MARKETS…",
        "PRIORITIZING LONG-TAIL INTENT…",
        "LINKING HUB → SPOKE PAGES…",
        "VERIFYING NATIONAL COVERAGE…",
        "READY · RANK NATIONWIDE",
      ],
    };
  }

  if (path.includes("ai-search") || path.includes("ai-visibility") || path.includes("chatgpt") || path.includes("perplexity") || path.includes("gemini") || path.includes("generative")) {
    return {
      label: "ShelfSEO · AI visibility agent",
      lines: [
        "READING AI ANSWER SURFACES…",
        "CHECKING BRAND ENTITY…",
        "MAPPING CITATION PATHS…",
        "VERIFYING AI MENTIONS…",
        "READY · AI REACH",
      ],
    };
  }

  if (path.includes("contact") || path.includes("hire") || path.includes("audit") || path.includes("free-seo")) {
    return {
      label: "ShelfSEO · Intake agent",
      lines: [
        "READING YOUR REQUEST…",
        "PRIORITIZING NEXT STEPS…",
        "PREPARING CALL-BACK BRIEF…",
        "ROUTING TO SPECIALIST…",
        "READY · WE'LL CALL YOU",
      ],
    };
  }

  if (path.includes("portfolio") || path.includes("case-stud") || path.includes("work")) {
    return {
      label: "ShelfSEO · Proof agent",
      lines: [
        "LOADING LIVE PROJECTS…",
        "MATCHING OUTCOMES → GOALS…",
        "VERIFYING SHIPPED WORK…",
        "READY · SEE THE PROOF",
      ],
    };
  }

  // Default SEO / marketing
  return {
    label: "ShelfSEO · SEO + AI agent",
    lines: [
      "CRAWLING SEO SIGNALS…",
      "SEARCHING KEYWORDS…",
      "ANALYZING PAGES…",
      "READING AI ANSWER SURFACES…",
      "MAPPING INTENT → PAGES…",
      "DETECTED → VERIFIED",
    ],
  };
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
