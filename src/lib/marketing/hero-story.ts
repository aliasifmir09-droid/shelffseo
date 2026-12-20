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
  index: string;
  ctaHint: string;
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
  if (path.includes("contact") || path.includes("hire")) {
    return "contact";
  }
  if (path.includes("audit") || path.includes("free-seo")) {
    return "seo";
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
    chapter: "SEO",
    agent: "SEO services",
    beat: "Find the issue, fix it, recheck",
    mechanic: "scan",
    index: "001 / 009",
    ctaHint: "See SEO services",
  },
  websites: {
    kind: "websites",
    code: "WEB.02",
    chapter: "Websites",
    agent: "Website development",
    beat: "Plan, design, launch, and rank",
    mechanic: "blueprint",
    index: "002 / 009",
    ctaHint: "See website packages",
  },
  apps: {
    kind: "apps",
    code: "APP.03",
    chapter: "Apps",
    agent: "App development",
    beat: "Scope, build, launch, and hand off",
    mechanic: "pulse",
    index: "003 / 009",
    ctaHint: "See app development",
  },
  local: {
    kind: "local",
    code: "LOC.04",
    chapter: "Local SEO",
    agent: "Local search",
    beat: "Listings, pages, reviews, and calls",
    mechanic: "radar",
    index: "004 / 009",
    ctaHint: "See local SEO",
  },
  national: {
    kind: "national",
    code: "USA.05",
    chapter: "Nationwide",
    agent: "Nationwide SEO",
    beat: "Markets, service pages, and coverage",
    mechanic: "grid",
    index: "005 / 009",
    ctaHint: "See nationwide SEO",
  },
  ai: {
    kind: "ai",
    code: "AI.06",
    chapter: "AI search",
    agent: "AI search visibility",
    beat: "Brand facts, pages, and mentions",
    mechanic: "stream",
    index: "006 / 009",
    ctaHint: "See AI search",
  },
  contact: {
    kind: "contact",
    code: "IN.07",
    chapter: "Contact",
    agent: "Request a call",
    beat: "Tell us the goal and we call back",
    mechanic: "signal",
    index: "007 / 009",
    ctaHint: "Request a call",
  },
  proof: {
    kind: "proof",
    code: "PR.08",
    chapter: "Live work",
    agent: "Client projects",
    beat: "Open the real project sites",
    mechanic: "frame",
    index: "008 / 009",
    ctaHint: "See live work",
  },
  default: {
    kind: "default",
    code: "SS.00",
    chapter: "ShelfSEO",
    agent: "SEO, websites, and apps",
    beat: "Find, fix, and recheck",
    mechanic: "scan",
    index: "000 / 009",
    ctaHint: "See services",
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
