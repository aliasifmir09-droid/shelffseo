import type { MetadataRoute } from "next";

const host = "https://www.shelfseo.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/app/",
          "/projects",
          "/workspace",
          "/settings",
          "/reports",
          "/api/",
        ],
      },
    ],
    sitemap: `${host}/sitemap.xml`,
    host,
  };
}
