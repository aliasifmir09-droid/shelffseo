import { commercialLandings } from "@/lib/content/commercial-landings";
import { industries } from "@/lib/content/industries";
import { nationalLandings } from "@/lib/content/national-landings";
import { seoServices } from "@/lib/content/seo-services";
import { blueprintSitemapEntries } from "@/lib/content/site-blueprint";
import { websiteServices } from "@/lib/content/website-services";

/**
 * Canonical public marketing routes for sitemap.xml.
 * Built from the curated content system (distinct purposes), plus
 * service catalogs — not mass-generated near-identical clones.
 */
export function canonicalSitemapPaths(): {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
}[] {
  const seen = new Set<string>();
  const out: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }[] = [];

  function add(
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" = "monthly",
  ) {
    if (seen.has(path)) return;
    seen.add(path);
    out.push({ path, priority, changeFrequency });
  }

  for (const page of blueprintSitemapEntries()) {
    add(page.path, page.priority, page.wave === 1 ? "weekly" : "monthly");
  }

  // Prefer top-level commercial winners over /seo/* and /websites/* duplicates.
  const seoHubSkip = new Set([
    "enterprise-seo",
    "ecommerce-seo",
    "saas-seo",
    "b2b-seo",
    "ai-search-visibility",
    "nyc-local-seo",
    "national-seo",
    "shopify-seo",
    "wordpress-seo",
    "google-business-profile",
  ]);
  for (const service of seoServices) {
    if (seoHubSkip.has(service.slug)) continue;
    add(`/seo/${service.slug}`, 0.75);
  }

  const websiteHubSkip = new Set(["website-redesign", "shopify-websites", "wordpress-websites"]);
  for (const service of websiteServices) {
    if (websiteHubSkip.has(service.slug)) continue;
    add(`/websites/${service.slug}`, 0.7);
  }

  for (const industry of industries) {
    add(`/industries/${industry.slug}`, 0.7);
  }

  for (const landing of nationalLandings) {
    add(landing.path, 0.75);
  }

  for (const landing of commercialLandings) {
    add(landing.path, 0.92, "weekly");
  }
  add("/commercial-seo-websites", 0.9, "weekly");

  // Geo ranking hubs — NYC / New York / Nationwide first.
  add("/locations", 0.95, "weekly");
  add("/nyc-seo-agency", 0.95, "weekly");
  add("/queens-seo", 0.9, "weekly");
  add("/manhattan-seo", 0.9, "weekly");
  add("/nyc-website-from-1000", 0.85, "weekly");
  add("/seo-for-nyc-law-firms", 0.9, "weekly");
  add("/seo-for-nyc-medical-practices", 0.8, "weekly");
  add("/seo-for-nyc-contractors", 0.8, "weekly");
  for (const path of [
    "/midtown-seo",
    "/upper-east-side-seo",
    "/upper-west-side-seo",
    "/tribeca-seo",
    "/soho-seo",
    "/chelsea-seo",
    "/west-village-seo",
    "/financial-district-seo",
    "/brooklyn-heights-seo",
  ]) {
    add(path, 0.8, "weekly");
  }
  add("/seo/new-york", 0.95, "weekly");
  add("/national-seo", 0.95, "weekly");
  add("/usa-seo-services", 0.9, "weekly");
  add("/about", 0.85, "monthly");
  add("/what-is-shelfseo", 1, "weekly");
  add("/company-facts", 1, "weekly");
  add("/ai-search-visibility", 0.95, "weekly");
  add("/contact", 0.85, "monthly");
  add("/seo", 0.9, "weekly");
  add("/free-seo-checker", 1, "weekly");
  add("/learn/free-seo-report", 0.9, "weekly");
  add("/learn/website-seo-audit", 0.88, "weekly");
  add("/learn/seo-score-explained", 0.88, "weekly");
  add("/learn/fix-seo-errors", 0.88, "weekly");
  add("/learn/free-website-seo-test", 0.88, "weekly");
  add("/learn/free-seo-checker-comparison", 0.88, "weekly");
  add("/learn", 0.9, "weekly");
  add("/learn/google-people-first-content", 0.9, "monthly");
  add("/learn/google-spam-policies", 0.9, "monthly");
  add("/learn/ai-shopping-agent-readiness", 0.8, "monthly");
  add("/learn/product-schema-rich-results", 0.8, "monthly");
  add("/learn/ucp-acp-feed-validation", 0.8, "monthly");
  add("/industries", 0.85, "weekly");
  add("/services", 0.9, "weekly");
  add("/ecommerce", 0.8, "monthly");
  add("/branding", 0.75, "monthly");
  add("/maintenance", 0.75, "monthly");
  add("/resources", 0.75, "monthly");
  add("/website-architecture", 0.75, "monthly");
  add("/seo-implementation", 0.8, "monthly");
  add("/performance", 0.75, "monthly");
  add("/integrations", 0.7, "monthly");
  add("/accessibility", 0.5, "monthly");
  add("/corporate-website-development", 0.85, "weekly");
  add("/enterprise-ai-visibility", 0.8, "weekly");
  add("/manhattan-seo-agency", 0.85, "weekly");
  add("/manhattan-website-development", 0.85, "weekly");
  for (const path of [
    "/cookies",
    "/refund-policy",
    "/data-processing",
    "/project-change-policy",
    "/maintenance-policy",
    "/business-continuity",
    "/backup-disaster-recovery",
    "/incident-response",
    "/vendor-policy",
    "/support-policy",
    "/data-retention",
    "/sla",
    "/service-agreement",
  ]) {
    add(path, 0.4, "monthly");
  }
  add("/audit", 0.9, "weekly");
  add("/tools", 0.9, "weekly");
  add("/sample-report", 0.75, "monthly");
  add("/compare", 0.8, "monthly");
  add("/compare/website-app-agency", 0.85, "weekly");
  add("/websites", 0.95, "weekly");
  add("/websites/starter", 0.95, "weekly");
  add("/websites/growth", 0.9, "weekly");
  add("/websites/corporate", 0.9, "weekly");
  add("/mobile-apps", 0.92, "weekly");
  add("/software-development", 0.88, "weekly");
  add("/website-cost-estimator", 0.9, "weekly");
  add("/website-design-for-restaurants", 0.85, "monthly");
  add("/website-design-for-contractors", 0.85, "monthly");
  add("/website-design-for-dentists", 0.85, "monthly");
  add("/website-design-for-real-estate", 0.85, "monthly");

  // Selective city pages already in product — keep a focused set, not every auto city.
  for (const path of [
    "/seo/new-york",
    "/seo/los-angeles",
    "/seo/chicago",
    "/seo/miami",
    "/seo/boston",
    "/seo/dallas",
    "/seo/houston",
    "/seo/atlanta",
    "/seo/philadelphia",
    "/seo/washington-dc",
    "/seo/san-francisco",
  ]) {
    add(path, path === "/seo/new-york" ? 0.95 : 0.7);
  }

  for (const path of [
    "/case-studies/stevdan-prints",
    "/case-studies/petshiwu-ecommerce",
    "/case-studies/petalswift-nyc-local",
    "/case-studies/jetaeris-national-charter",
    "/portfolio/stevdan-prints",
    "/portfolio/petshiwu",
    "/portfolio/petalswift",
    "/portfolio/jetaeris",
    "/corporate-proof",
  ]) {
    add(path, 0.75);
  }

  return out;
}
