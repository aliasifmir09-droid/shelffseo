import type { MetadataRoute } from "next";
import { canonicalSitemapPaths } from "@/lib/seo/sitemap-paths";

const host = "https://www.shelfseo.com";

/** Content registry last rebuilt for commercial sitemap accuracy. */
const REGISTRY_UPDATED = new Date("2026-12-16T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return canonicalSitemapPaths().map((item) => ({
    url: `${host}${item.path === "/" ? "" : item.path}`,
    lastModified: REGISTRY_UPDATED,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));
}
