import type { MetadataRoute } from "next";
import { privateAppRoutes } from "@/lib/seo/private-routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/audit",
        "/free-seo-checker",
        "/learn/free-seo-report",
        "/learn/website-seo-audit",
        "/learn/seo-score-explained",
        "/learn/fix-seo-errors",
        "/learn/free-website-seo-test",
        "/learn/free-seo-checker-comparison",
        "/learn/google-people-first-content",
        "/learn/google-spam-policies",
        "/tools",
        "/websites/starter",
        "/contact",
        "/seo",
        "/national-seo",
        "/locations",
        "/nyc-seo-agency",
        "/ai-search-visibility",
        "/company-facts",
        "/company-facts.json",
        "/what-is-shelfseo",
        "/llms.txt",
        "/llms-full.txt",
        "/seo-fix-sprint",
        "/case-studies",
        "/company",
        "/about",
        "/why-shelfseo",
        "/faq",
        "/sample-report",
      ],
      // Allow /tools and /tools/* (public toolkit). Do not Disallow /tools/ —
      // that would block every tool detail URL while Allow:/tools only covers the hub.
      disallow: [
        ...privateAppRoutes,
        "/ops",
        "/login",
        "/copy-code",
        "/account",
        "/api/",
        "/thank-you",
        "/start-project",
      ],
    },
    sitemap: "https://www.shelfseo.com/sitemap.xml",
    host: "https://www.shelfseo.com",
  };
}
