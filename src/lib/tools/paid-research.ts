import { getTool, type ShelfSeoTool } from "@/lib/tools/catalog";

const PAID_CATEGORIES = new Set(["keywords", "competitive", "tracking"]);
const OPEN_SLUGS = new Set(["prospect-pitch", "agency-win-digest"]);

export function isPaidResearchTool(
  tool: (Pick<ShelfSeoTool, "category"> & { slug?: string }) | null | undefined,
) {
  if (!tool || OPEN_SLUGS.has(tool.slug || "")) return false;
  return PAID_CATEGORIES.has(tool.category);
}

export function isPaidResearchSlug(slug: string) {
  return isPaidResearchTool(getTool(slug));
}
