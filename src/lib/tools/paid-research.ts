import { getTool, type ShelfSeoTool } from "@/lib/tools/catalog";

const PAID_CATEGORIES = new Set(["keywords", "competitive", "tracking"]);
const OPEN_SLUGS = new Set(["prospect-pitch", "agency-win-digest"]);

const RESEARCH_ENDPOINTS = [
  "serp/",
  "content_analysis/",
  "keywords_data/",
  "backlinks/",
  "dataforseo_labs/",
  "ai_optimization",
];

export function isPaidResearchTool(
  tool:
    | (Pick<ShelfSeoTool, "category"> & {
        slug?: string;
        dataforseo?: string[];
      })
    | null
    | undefined,
) {
  if (!tool || OPEN_SLUGS.has(tool.slug || "")) return false;
  if (PAID_CATEGORIES.has(tool.category)) return true;
  return (tool.dataforseo || []).some((endpoint) =>
    RESEARCH_ENDPOINTS.some((marker) => endpoint.includes(marker)),
  );
}

export function isPaidResearchSlug(slug: string) {
  return isPaidResearchTool(getTool(slug));
}
