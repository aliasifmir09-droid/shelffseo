import type { MetadataRoute } from "next";
import { canonicalSitemapPaths } from "@/lib/seo/sitemap-paths";

const host = "https://www.shelfseo.com";

/**
 * Material content dates only — not “today on every deploy”.
 * Paths missing from this map omit lastmod rather than faking freshness.
 */
const MATERIAL_LASTMOD: Record<string, string> = {
  "/": "2026-12-22",
  "/what-is-shelfseo": "2026-12-23",
  "/company-facts": "2026-12-23",
  "/ai-search-visibility": "2026-12-21",
  "/about": "2026-12-21",
  "/contact": "2026-12-17",
  "/faq": "2026-12-17",
  "/national-seo": "2026-12-17",
  "/how-we-rank-nationwide": "2026-12-17",
  "/google-business-profile-checklist": "2026-12-17",
  "/case-studies": "2026-12-17",
  "/case-studies/stevdan-prints": "2026-12-17",
  "/case-studies/petshiwu-ecommerce": "2026-12-17",
  "/case-studies/petalswift-nyc-local": "2026-12-17",
  "/case-studies/jetaeris-national-charter": "2026-12-17",
  "/commercial-seo-websites": "2026-12-17",
  "/websites": "2026-12-22",
  "/websites/starter": "2026-12-17",
  "/website-development": "2026-12-17",
  "/usa-website-development": "2026-12-22",
  "/usa-app-development": "2026-12-17",
  "/mobile-apps": "2026-12-22",
  "/mobile-app-development": "2026-12-22",
  "/software-development": "2026-12-17",
  "/hire-web-developer": "2026-12-22",
  "/hire-app-developer": "2026-12-22",
  "/nationwide-website-development": "2026-12-17",
  "/nationwide-app-development": "2026-12-17",
  "/usa-web-development": "2026-12-17",
  "/custom-web-app-development": "2026-12-17",
  "/pricing": "2026-12-21",
  "/learn": "2026-12-24",
  "/learn/google-people-first-content": "2026-12-21",
  "/learn/google-spam-policies": "2026-12-21",
  "/free-seo-checker": "2026-12-26",
  "/queens-seo": "2026-12-26",
  "/locations": "2026-12-22",
  "/brooklyn-seo": "2026-12-22",
  "/manhattan-seo": "2026-12-22",
  "/midtown-seo": "2026-12-22",
  "/upper-east-side-seo": "2026-12-22",
  "/upper-west-side-seo": "2026-12-22",
  "/tribeca-seo": "2026-12-22",
  "/soho-seo": "2026-12-22",
  "/chelsea-seo": "2026-12-22",
  "/west-village-seo": "2026-12-22",
  "/financial-district-seo": "2026-12-22",
  "/brooklyn-heights-seo": "2026-12-22",
  "/seo-company-nyc": "2026-12-26",
  "/seo-for-nyc-law-firms": "2026-12-26",
  "/seo-for-nyc-medical-practices": "2026-12-24",
  "/seo-for-nyc-contractors": "2026-12-24",
  "/nyc-website-from-1000": "2026-12-24",
  "/industries": "2026-12-26",
  "/industries/law-firms": "2026-12-26",
  "/services": "2026-12-24",
  "/manhattan-seo-agency": "2026-12-24",
  "/manhattan-website-development": "2026-12-24",
  "/seo-for-law-firms": "2026-12-22",
  "/nyc-website-development": "2026-12-22",
  "/nyc-app-development": "2026-12-22",
  "/website-design-nyc": "2026-12-22",
  "/manhattan-website-design": "2026-12-22",
  "/midtown-website-design": "2026-12-22",
  "/upper-east-side-website-design": "2026-12-22",
  "/upper-west-side-website-design": "2026-12-22",
  "/tribeca-website-design": "2026-12-22",
  "/soho-website-design": "2026-12-22",
  "/chelsea-website-design": "2026-12-22",
  "/west-village-website-design": "2026-12-22",
  "/financial-district-website-design": "2026-12-22",
  "/brooklyn-heights-website-design": "2026-12-22",
  "/audit": "2026-12-22",
  "/seo/detroit": "2026-12-21",
  "/seo/washington-dc": "2026-12-21",
  "/seo/tampa": "2026-12-21",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return canonicalSitemapPaths().map((item) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${host}${item.path === "/" ? "" : item.path}`,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    };
    const lastmod = MATERIAL_LASTMOD[item.path];
    if (lastmod) {
      entry.lastModified = new Date(`${lastmod}T12:00:00.000Z`);
    }
    return entry;
  });
}
