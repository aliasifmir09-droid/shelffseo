import { companyKnowledgePages } from "@/lib/content/company-knowledge";
import { industries } from "@/lib/content/industries";
import { nationalLandings } from "@/lib/content/national-landings";

/**
 * Canonical public marketing routes for sitemap.xml.
 * Private app shells are excluded. Low-value policy pages stay off the map
 * unless they have a deliberate SEO purpose (privacy/terms/security).
 */
export function canonicalSitemapPaths(): {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
}[] {
  const core: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/audit", priority: 0.95, changeFrequency: "weekly" },
    { path: "/websites/starter", priority: 0.95, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.95, changeFrequency: "weekly" },
    { path: "/seo", priority: 0.9, changeFrequency: "weekly" },
    { path: "/seo/local-seo", priority: 0.85, changeFrequency: "monthly" },
    { path: "/seo/nyc-local-seo", priority: 0.85, changeFrequency: "monthly" },
    { path: "/seo/seo-audit", priority: 0.85, changeFrequency: "monthly" },
    { path: "/seo/technical-seo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/national-seo", priority: 0.9, changeFrequency: "monthly" },
    { path: "/seo-fix-sprint", priority: 0.9, changeFrequency: "monthly" },
    { path: "/seo/ai-search-visibility", priority: 0.9, changeFrequency: "weekly" },
    { path: "/ai-search-visibility", priority: 0.95, changeFrequency: "weekly" },
    { path: "/enterprise-ai-visibility", priority: 0.85, changeFrequency: "monthly" },
    { path: "/websites", priority: 0.85, changeFrequency: "monthly" },
    { path: "/websites/growth", priority: 0.8, changeFrequency: "monthly" },
    { path: "/websites/corporate", priority: 0.8, changeFrequency: "monthly" },
    { path: "/sample-report", priority: 0.7, changeFrequency: "monthly" },
    { path: "/case-studies", priority: 0.85, changeFrequency: "monthly" },
    { path: "/case-studies/stevdan-prints", priority: 0.8, changeFrequency: "monthly" },
    { path: "/case-studies/petshiwu-ecommerce", priority: 0.8, changeFrequency: "monthly" },
    { path: "/case-studies/petalswift-nyc-local", priority: 0.8, changeFrequency: "monthly" },
    { path: "/case-studies/jetaeris-national-charter", priority: 0.8, changeFrequency: "monthly" },
    { path: "/portfolio/stevdan-prints", priority: 0.75, changeFrequency: "monthly" },
    { path: "/portfolio/petshiwu", priority: 0.75, changeFrequency: "monthly" },
    { path: "/portfolio/petalswift", priority: 0.75, changeFrequency: "monthly" },
    { path: "/portfolio/jetaeris", priority: 0.75, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.75, changeFrequency: "monthly" },
    { path: "/corporate", priority: 0.85, changeFrequency: "monthly" },
    { path: "/corporate-proof", priority: 0.75, changeFrequency: "monthly" },
    { path: "/enterprise-seo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.75, changeFrequency: "monthly" },
    { path: "/about", priority: 0.85, changeFrequency: "monthly" },
    { path: "/company", priority: 0.9, changeFrequency: "weekly" },
    { path: "/team", priority: 0.7, changeFrequency: "monthly" },
    { path: "/technology", priority: 0.65, changeFrequency: "monthly" },
    { path: "/security", priority: 0.65, changeFrequency: "monthly" },
    { path: "/capability-deck", priority: 0.65, changeFrequency: "monthly" },
    { path: "/service-agreement", priority: 0.55, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.5, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.5, changeFrequency: "monthly" },
    { path: "/nyc-seo-agency", priority: 0.85, changeFrequency: "monthly" },
    { path: "/nyc-website-development", priority: 0.8, changeFrequency: "monthly" },
    { path: "/nyc-local-seo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/nyc-website-from-1000", priority: 0.85, changeFrequency: "monthly" },
    { path: "/usa-seo-services", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.75, changeFrequency: "monthly" },
  ];

  const seen = new Set(core.map((item) => item.path));

  for (const industry of industries) {
    const path = `/industries/${industry.slug}`;
    if (!seen.has(path)) {
      core.push({ path, priority: 0.7, changeFrequency: "monthly" });
      seen.add(path);
    }
  }

  for (const landing of nationalLandings) {
    if (!seen.has(landing.path)) {
      core.push({ path: landing.path, priority: 0.75, changeFrequency: "monthly" });
      seen.add(landing.path);
    }
  }

  for (const path of [
    "/seo-for-nyc-law-firms",
    "/seo-for-nyc-medical-practices",
    "/seo-for-nyc-contractors",
    "/manhattan-seo",
    "/brooklyn-seo",
  ]) {
    if (!seen.has(path)) {
      core.push({ path, priority: 0.75, changeFrequency: "monthly" });
      seen.add(path);
    }
  }

  if (!seen.has("/company")) {
    core.push({ path: "/company", priority: 0.9, changeFrequency: "weekly" });
    seen.add("/company");
  }

  for (const page of companyKnowledgePages) {
    const path = `/company/${page.slug}`;
    if (!seen.has(path)) {
      core.push({ path, priority: 0.7, changeFrequency: "monthly" });
      seen.add(path);
    }
  }

  return core;
}
