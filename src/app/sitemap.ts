import type { MetadataRoute } from "next";

const host = "https://www.shelfseo.com";

/** Public marketing + free-tool URLs only — no authenticated app routes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/free-url-test",
    "/features",
    "/pricing",
    "/tools",
    "/compare",
    "/integrations",
    "/methodology",
    "/solutions/ecommerce",
    "/solutions/shopify",
    "/solutions/agencies",
    "/solutions/brands",
    "/competitive-audit",
    "/prospect-pitch",
    "/security",
    "/privacy",
  ];

  const now = new Date();
  return paths.map((path) => ({
    url: `${host}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/pricing" || path === "/free-url-test" ? 0.9 : 0.7,
  }));
}
