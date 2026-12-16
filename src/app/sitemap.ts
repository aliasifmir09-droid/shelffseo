import type { MetadataRoute } from "next";
import { allMarketingPaths } from "@/lib/content";

const host = "https://www.shelfseo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return allMarketingPaths().map((path) => ({
    url: `${host}${path === "/" ? "" : path}`,
    lastModified: new Date("2026-03-16T00:00:00.000Z"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/"
        ? 1
        : path === "/pricing" || path === "/audit" || path === "/contact"
          ? 0.9
          : 0.7,
  }));
}
