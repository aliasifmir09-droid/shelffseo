import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/api/", "/overview", "/workspace", "/settings"],
    },
    sitemap: "https://www.shelfseo.com/sitemap.xml",
    host: "https://www.shelfseo.com",
  };
}
