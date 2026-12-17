export type HeroStoryKind =
  | "seo"
  | "websites"
  | "apps"
  | "local"
  | "national"
  | "ai"
  | "contact"
  | "proof"
  | "default";

export type HeroStory = {
  kind: HeroStoryKind;
  code: string;
  chapter: string;
  agent: string;
  ghost: string;
  beat: string;
  mechanic: string;
};

export function detectHeroStoryKind(pathname: string): HeroStoryKind {
  const path = pathname.toLowerCase();

  if (
    path.includes("app") ||
    path.includes("mobile") ||
    path.includes("software") ||
    path.includes("custom-web-app")
  ) {
    return "apps";
  }
  if (
    path.includes("website") ||
    path.includes("web-design") ||
    path.includes("web-development") ||
    path.includes("wordpress") ||
    path.includes("shopify-website") ||
    path.startsWith("/websites")
  ) {
    return "websites";
  }
  if (
    path.includes("local") ||
    path.includes("google-business") ||
    path.includes("nyc") ||
    path.includes("queens") ||
    path.includes("manhattan") ||
    path.includes("brooklyn") ||
    path.includes("near-me") ||
    path.includes("astoria") ||
    path.includes("jackson-heights")
  ) {
    return "local";
  }
  if (
    path.includes("national") ||
    path.includes("nationwide") ||
    path.includes("usa-") ||
    path.includes("how-we-rank")
  ) {
    return "national";
  }
  if (
    path.includes("ai-search") ||
    path.includes("ai-visibility") ||
    path.includes("chatgpt") ||
    path.includes("perplexity") ||
    path.includes("gemini") ||
    path.includes("generative")
  ) {
    return "ai";
  }
  if (
    path.includes("contact") ||
    path.includes("hire") ||
    path.includes("audit") ||
    path.includes("free-seo")
  ) {
    return "contact";
  }
  if (path.includes("portfolio") || path.includes("case-stud") || path.includes("work")) {
    return "proof";
  }
  if (path.includes("seo") || path.startsWith("/seo")) return "seo";
  return "default";
}

const STORIES: Record<HeroStoryKind, Omit<HeroStory, "ghost">> = {
  seo: {
    kind: "seo",
    code: "SEO.01",
    chapter: "RANK SIGNAL",
    agent: "SEO + AI AGENT",
    beat: "Crawl → map intent → fix → verify",
    mechanic: "scan",
  },
  websites: {
    kind: "websites",
    code: "WEB.02",
    chapter: "BUILD + SHIP",
    agent: "WEBSITE BUILD AGENT",
    beat: "Structure → design → launch → rank",
    mechanic: "blueprint",
  },
  apps: {
    kind: "apps",
    code: "APP.03",
    chapter: "PRODUCT MVP",
    agent: "APP BUILD AGENT",
    beat: "Scope → build → ship → own",
    mechanic: "pulse",
  },
  local: {
    kind: "local",
    code: "LOC.04",
    chapter: "MAPS + LOCAL",
    agent: "LOCAL SEO AGENT",
    beat: "GBP → pages → reviews → calls",
    mechanic: "radar",
  },
  national: {
    kind: "national",
    code: "USA.05",
    chapter: "NATIONWIDE",
    agent: "NATIONAL SEO AGENT",
    beat: "Markets → hubs → spokes → scale",
    mechanic: "grid",
  },
  ai: {
    kind: "ai",
    code: "AI.06",
    chapter: "ANSWER REACH",
    agent: "AI VISIBILITY AGENT",
    beat: "Entity → citations → mentions",
    mechanic: "stream",
  },
  contact: {
    kind: "contact",
    code: "IN.07",
    chapter: "CALL REQUEST",
    agent: "INTAKE AGENT",
    beat: "Brief → route → call back",
    mechanic: "signal",
  },
  proof: {
    kind: "proof",
    code: "PR.08",
    chapter: "LIVE WORK",
    agent: "PROOF AGENT",
    beat: "Project → outcome → verify",
    mechanic: "frame",
  },
  default: {
    kind: "default",
    code: "SS.00",
    chapter: "SHELFSEO",
    agent: "SEO + AI AGENT",
    beat: "Detect → build → verify",
    mechanic: "scan",
  },
};

export function buildHeroStory(
  pathname: string,
  eyebrow?: string | null,
  headline?: string | null,
): HeroStory {
  const kind = detectHeroStoryKind(pathname);
  const base = STORIES[kind];
  const ghostSource = (eyebrow || headline || base.chapter).replace(/\s+/g, " ").trim();
  const ghost =
    ghostSource.length > 42
      ? `${ghostSource.slice(0, 41).trim().toUpperCase()}…`
      : ghostSource.toUpperCase();

  return { ...base, ghost };
}
