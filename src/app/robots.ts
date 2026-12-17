import type { MetadataRoute } from "next";
import { privateAppRoutes } from "@/lib/seo/private-routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/audit",
        "/free-seo-report",
        "/free-seo-checker",
        "/learn/free-seo-report",
        "/learn/website-seo-audit",
        "/learn/seo-score-explained",
        "/learn/fix-seo-errors",
        "/learn/free-website-seo-test",
        "/learn/free-seo-checker-comparison",
        "/tools",
        "/websites/starter",
        "/contact",
        "/seo",
        "/national-seo",
        "/locations",
        "/nyc-seo-agency",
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
        "/workspace",
      ],
    },
    sitemap: "https://www.shelfseo.com/sitemap.xml",
    host: "https://www.shelfseo.com",
  };
}
