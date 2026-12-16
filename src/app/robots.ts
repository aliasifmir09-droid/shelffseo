import type { MetadataRoute } from "next";
import { privateAppRoutes } from "@/lib/seo/private-routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/audit",
        "/websites/starter",
        "/contact",
        "/seo",
        "/national-seo",
        "/ai-search-visibility",
        "/seo-fix-sprint",
        "/case-studies",
        "/company",
        "/about",
        "/why-shelfseo",
        "/faq",
        "/sample-report",
      ],
      disallow: [
        ...privateAppRoutes,
        "/api/",
        "/thank-you",
        "/start-project",
        "/tools/",
        "/free-url-test",
      ],
    },
    sitemap: "https://www.shelfseo.com/sitemap.xml",
    host: "https://www.shelfseo.com",
  };
}
