import { aiServices } from "./ai-services";
import { brandingServices } from "./branding-services";
import { ecommerceServices } from "./ecommerce-services";
import { industries } from "./industries";
import { maintenanceServices } from "./maintenance-services";
import { mobileServices } from "./mobile-services";
import { nationalLandings } from "./national-landings";
import { seoServices } from "./seo-services";
import { softwareServices } from "./software-services";
import { websiteServices } from "./website-services";
import type { ServiceItem } from "./types";

export * from "./types";
export * from "./company";
export * from "./services-overview";
export * from "./seo-services";
export * from "./website-services";
export * from "./ecommerce-services";
export * from "./mobile-services";
export * from "./software-services";
export * from "./ai-services";
export * from "./branding-services";
export * from "./maintenance-services";
export * from "./industries";
export * from "./pricing";
export * from "./website-packages";
export * from "./corporate";
export * from "./legal";
export * from "./national-landings";
export * from "./proof";
export * from "./technology";
export * from "./integrations";
export * from "./portfolio";
export * from "./nyc-landings";
export {
  caseStudies as proofCaseStudies,
  getCaseStudy,
  type CaseStudy,
} from "./case-studies";
export * from "./company-contact";

export const serviceCollections = {
  seo: { path: "/seo", label: "SEO", items: seoServices },
  websites: { path: "/websites", label: "Websites", items: websiteServices },
  ecommerce: { path: "/ecommerce", label: "Ecommerce", items: ecommerceServices },
  "mobile-apps": { path: "/mobile-apps", label: "Mobile apps", items: mobileServices },
  "software-development": {
    path: "/software-development",
    label: "Software development",
    items: softwareServices,
  },
  "ai-solutions": { path: "/ai-solutions", label: "AI solutions", items: aiServices },
  branding: { path: "/branding", label: "Branding", items: brandingServices },
  maintenance: { path: "/maintenance", label: "Maintenance", items: maintenanceServices },
} as const;

export type ServiceCollectionKey = keyof typeof serviceCollections;

export function getService(collection: ServiceCollectionKey, slug: string): ServiceItem | undefined {
  return serviceCollections[collection].items.find((item) => item.slug === slug);
}

export function allMarketingPaths(): string[] {
  const paths = [
    "/",
    "/services",
    "/seo",
    "/websites",
    "/ecommerce",
    "/mobile-apps",
    "/software-development",
    "/ai-solutions",
    "/branding",
    "/maintenance",
    "/industries",
    "/work",
    "/pricing",
    "/resources",
    "/contact",
    "/about",
    "/audit",
    "/seo-fix-sprint",
    "/usa-seo-services",
    "/ai-search-visibility",
    "/multi-location-seo",
    "/website-development",
    "/website-redesign",
    "/mobile-app-development",
    "/websites/starter",
    "/websites/growth",
    "/websites/corporate",
    "/portfolio",
    "/case-studies",
    "/case-studies/stevdan-prints",
    "/case-studies/petshiwu-ecommerce",
    "/case-studies/petalswift-nyc-local",
    "/case-studies/jetaeris-national-charter",
    "/portfolio/stevdan-prints",
    "/portfolio/petshiwu",
    "/portfolio/petalswift",
    "/portfolio/jetaeris",
    "/corporate-proof",
    "/sample-report",
    "/team",
    "/technology",
    "/website-architecture",
    "/seo-implementation",
    "/performance",
    "/integrations",
    "/accessibility",
    "/corporate",
    "/capability-deck",
    "/enterprise-seo",
    "/custom-software-development",
    "/corporate-website-development",
    "/enterprise-ecommerce",
    "/enterprise-ai-visibility",
    "/custom-software-development",
    "/digital-transformation",
    "/manhattan-digital-agency",
    "/manhattan-seo-agency",
    "/manhattan-website-development",
    "/nyc-enterprise-seo",
    "/nyc-corporate-website-development",
    "/nyc-ecommerce-development",
    "/nyc-custom-software-development",
    "/nyc-ai-visibility-consulting",
    "/nyc-mobile-app-development",
    "/privacy",
    "/terms",
    "/cookies",
    "/security",
    "/data-processing",
    "/refund-policy",
    "/accessibility",
    "/service-agreement",
    "/project-change-policy",
    "/maintenance-policy",
    "/business-continuity",
    "/backup-disaster-recovery",
    "/incident-response",
    "/vendor-policy",
    "/sla",
    "/support-policy",
    "/data-retention",
  ];
  for (const collection of Object.values(serviceCollections)) {
    for (const item of collection.items) {
      paths.push(`${collection.path}/${item.slug}`);
    }
  }
  for (const industry of industries) {
    paths.push(`/industries/${industry.slug}`);
  }
  for (const landing of nationalLandings) {
    if (!paths.includes(landing.path)) paths.push(landing.path);
  }
  for (const landing of [
    "/locations",
    "/nyc-seo-agency",
    "/nyc-website-development",
    "/manhattan-seo",
    "/brooklyn-seo",
    "/nyc-local-seo",
    "/nyc-website-from-1000",
    "/seo-for-nyc-law-firms",
    "/seo-for-nyc-medical-practices",
    "/seo-for-nyc-contractors",
  ]) {
    if (!paths.includes(landing)) paths.push(landing);
  }
  return paths;
}
