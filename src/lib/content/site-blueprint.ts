/**
 * Curated ShelfSEO content system (~100 distinct pages).
 * Each entry has a unique purpose — not a keyword clone.
 * Location pages beyond the first wave stay selective.
 */

export type BlueprintGroup =
  | "core"
  | "seo"
  | "ai"
  | "websites"
  | "development"
  | "industries"
  | "locations"
  | "proof";

export type BlueprintPage = {
  path: string;
  title: string;
  group: BlueprintGroup;
  purpose: string;
  priority: number;
  wave: 1 | 2 | 3;
};

export const siteBlueprint: BlueprintPage[] = [
  // —— Core (1–12) ——
  { path: "/", title: "Homepage", group: "core", purpose: "Primary offer and path selection", priority: 1, wave: 1 },
  { path: "/about", title: "About ShelfSEO", group: "core", purpose: "Who we are", priority: 0.9, wave: 1 },
  { path: "/what-is-shelfseo", title: "What is ShelfSEO?", group: "core", purpose: "Brand entity disambiguation for AI/search", priority: 1, wave: 1 },
  { path: "/company-facts", title: "ShelfSEO company facts", group: "core", purpose: "Maximum verified NAP, offers, and proof for AI citations", priority: 1, wave: 1 },
  { path: "/learn/google-people-first-content", title: "People-first content guide", group: "core", purpose: "Educational guide aligned to Google helpful-content rules", priority: 0.85, wave: 1 },
  { path: "/learn/google-spam-policies", title: "Google spam policies guide", group: "core", purpose: "Educational guide aligned to Google spam policies", priority: 0.85, wave: 1 },
  { path: "/team", title: "Founder and team", group: "core", purpose: "People and delivery ownership", priority: 0.75, wave: 1 },
  { path: "/why-shelfseo", title: "Why ShelfSEO", group: "core", purpose: "Differentiation", priority: 0.85, wave: 1 },
  { path: "/our-process", title: "Our process", group: "core", purpose: "Operating loop", priority: 0.85, wave: 1 },
  { path: "/technology", title: "Our technology", group: "core", purpose: "Platform and tooling", priority: 0.7, wave: 2 },
  { path: "/our-reporting", title: "Our reporting system", group: "core", purpose: "Detected → Verified", priority: 0.85, wave: 1 },
  { path: "/seo-philosophy", title: "Our SEO philosophy", group: "core", purpose: "How we think about search", priority: 0.8, wave: 2 },
  { path: "/ai-visibility-approach", title: "Our AI visibility approach", group: "core", purpose: "AI reach under SEO company model", priority: 0.85, wave: 1 },
  { path: "/contact", title: "Contact ShelfSEO", group: "core", purpose: "Lead capture and booking", priority: 0.95, wave: 1 },
  { path: "/pricing", title: "Pricing overview", group: "core", purpose: "Ranges and packaging", priority: 0.85, wave: 2 },
  { path: "/faq", title: "Frequently asked questions", group: "core", purpose: "Buyer objections", priority: 0.8, wave: 2 },
  { path: "/compare/website-app-agency", title: "Website & app agency checklist", group: "core", purpose: "Buyer comparison without naming competitors", priority: 0.85, wave: 1 },
  { path: "/website-cost-estimator", title: "Website & app cost estimator", group: "websites", purpose: "Free quote-range tool for web/app buyers", priority: 0.9, wave: 1 },
  { path: "/website-design-for-restaurants", title: "Website design for restaurants", group: "websites", purpose: "Restaurant website landing", priority: 0.8, wave: 2 },
  { path: "/website-design-for-contractors", title: "Website design for contractors", group: "websites", purpose: "Contractor website landing", priority: 0.8, wave: 2 },
  { path: "/website-design-for-dentists", title: "Website design for dentists", group: "websites", purpose: "Dental website landing", priority: 0.8, wave: 2 },
  { path: "/website-design-for-real-estate", title: "Website design for real estate", group: "websites", purpose: "Real estate website landing", priority: 0.8, wave: 2 },

  // —— SEO services (13–41) ——
  { path: "/seo", title: "SEO services", group: "seo", purpose: "SEO hub", priority: 0.95, wave: 1 },
  { path: "/seo/seo-audit", title: "SEO audit", group: "seo", purpose: "Paid/diagnostic audit", priority: 0.9, wave: 1 },
  { path: "/audit", title: "Free website and SEO check", group: "seo", purpose: "Acquisition audit", priority: 0.95, wave: 1 },
  { path: "/seo-fix-sprint", title: "SEO Fix Sprint", group: "seo", purpose: "Fixed-scope remediation", priority: 0.9, wave: 1 },
  { path: "/seo/technical-seo", title: "Technical SEO", group: "seo", purpose: "Indexability and CWV foundations", priority: 0.8, wave: 2 },
  { path: "/seo/on-page-seo", title: "On-page SEO", group: "seo", purpose: "Page relevance and structure", priority: 0.8, wave: 2 },
  { path: "/seo/local-seo", title: "Local SEO", group: "seo", purpose: "Maps and local demand", priority: 0.9, wave: 1 },
  { path: "/national-seo", title: "National SEO", group: "seo", purpose: "U.S. organic growth", priority: 0.9, wave: 1 },
  { path: "/how-we-rank-nationwide", title: "How we rank nationwide", group: "seo", purpose: "National SEO method and 90-day plan", priority: 0.9, wave: 1 },
  { path: "/google-business-profile-checklist", title: "Google Business Profile checklist", group: "seo", purpose: "GBP setup checklist for ShelfSEO and clients", priority: 0.85, wave: 1 },
  { path: "/enterprise-seo", title: "Enterprise SEO", group: "seo", purpose: "Corporate SEO programs", priority: 0.85, wave: 2 },
  { path: "/ecommerce-seo", title: "Ecommerce SEO", group: "seo", purpose: "Catalog and template SEO", priority: 0.85, wave: 2 },
  { path: "/seo/shopify-seo", title: "Shopify SEO", group: "seo", purpose: "Shopify-specific SEO", priority: 0.8, wave: 2 },
  { path: "/seo/wordpress-seo", title: "WordPress SEO", group: "seo", purpose: "WordPress-specific SEO", priority: 0.8, wave: 2 },
  { path: "/saas-seo", title: "SaaS SEO", group: "seo", purpose: "Product-led SEO", priority: 0.8, wave: 2 },
  { path: "/b2b-seo", title: "B2B SEO", group: "seo", purpose: "Long-cycle B2B SEO", priority: 0.8, wave: 2 },
  { path: "/multi-location-seo", title: "Multi-location SEO", group: "seo", purpose: "Multi-market location systems", priority: 0.8, wave: 2 },
  { path: "/seo/international-seo", title: "International SEO", group: "seo", purpose: "Multi-country SEO", priority: 0.7, wave: 3 },
  { path: "/seo/website-migration-seo", title: "Website migration SEO", group: "seo", purpose: "SEO-safe migrations", priority: 0.75, wave: 2 },
  { path: "/seo/core-web-vitals", title: "Core Web Vitals optimization", group: "seo", purpose: "Performance SEO", priority: 0.75, wave: 2 },
  { path: "/seo/conversion-rate-optimization", title: "Conversion rate optimization", group: "seo", purpose: "Search-to-lead CRO", priority: 0.75, wave: 2 },
  { path: "/seo/seo-reporting", title: "SEO reporting", group: "seo", purpose: "Reporting offer", priority: 0.75, wave: 2 },
  { path: "/seo/seo-maintenance", title: "SEO maintenance", group: "seo", purpose: "Monthly care", priority: 0.8, wave: 2 },
  { path: "/seo/competitor-seo-analysis", title: "Competitor SEO analysis", group: "seo", purpose: "Competitive gaps", priority: 0.75, wave: 2 },
  { path: "/seo/keyword-research", title: "Keyword research", group: "seo", purpose: "Intent mapping", priority: 0.75, wave: 2 },
  { path: "/seo/content-strategy", title: "Content strategy", group: "seo", purpose: "Topic systems", priority: 0.75, wave: 2 },
  { path: "/seo/content-writing", title: "Content writing", group: "seo", purpose: "Page production", priority: 0.7, wave: 3 },
  { path: "/seo/internal-linking", title: "Internal linking", group: "seo", purpose: "Link architecture", priority: 0.7, wave: 3 },
  { path: "/seo/schema-markup", title: "Schema markup", group: "seo", purpose: "Structured data", priority: 0.75, wave: 2 },
  { path: "/seo/link-building", title: "Link building", group: "seo", purpose: "Earned authority", priority: 0.7, wave: 3 },
  { path: "/seo/digital-pr", title: "Digital PR", group: "seo", purpose: "PR for search", priority: 0.7, wave: 3 },

  // —— AI (42–58) ——
  { path: "/ai-search-visibility", title: "AI search visibility", group: "ai", purpose: "AI reach hub", priority: 0.95, wave: 1 },
  { path: "/seo/google-ai-overview", title: "Google AI Overview visibility", group: "ai", purpose: "AI Overviews", priority: 0.85, wave: 2 },
  { path: "/seo/chatgpt-visibility", title: "ChatGPT visibility", group: "ai", purpose: "ChatGPT readiness", priority: 0.85, wave: 2 },
  { path: "/seo/gemini-visibility", title: "Gemini visibility", group: "ai", purpose: "Gemini readiness", priority: 0.8, wave: 2 },
  { path: "/seo/perplexity-visibility", title: "Perplexity visibility", group: "ai", purpose: "Perplexity citations", priority: 0.8, wave: 2 },
  { path: "/seo/generative-engine-optimization", title: "Generative engine optimization", group: "ai", purpose: "GEO", priority: 0.85, wave: 2 },
  { path: "/seo/ai-citation-tracking", title: "AI citation tracking", group: "ai", purpose: "Citation measurement", priority: 0.8, wave: 2 },
  { path: "/seo/ai-brand-mention-monitoring", title: "AI brand mention monitoring", group: "ai", purpose: "Mention monitoring", priority: 0.8, wave: 2 },
  { path: "/seo/ai-competitor-visibility", title: "AI competitor visibility analysis", group: "ai", purpose: "Competitive AI gaps", priority: 0.8, wave: 2 },
  { path: "/seo/ai-search-audit", title: "AI search audit", group: "ai", purpose: "AI readiness audit", priority: 0.85, wave: 2 },
  { path: "/seo/business-entity-optimization", title: "Business entity optimization", group: "ai", purpose: "Entity clarity", priority: 0.8, wave: 2 },
  { path: "/seo/content-for-ai-answers", title: "Content for AI answers", group: "ai", purpose: "Answer-oriented content", priority: 0.8, wave: 2 },
  { path: "/seo/structured-data-for-ai", title: "Structured data for AI discovery", group: "ai", purpose: "Schema for machines", priority: 0.8, wave: 2 },
  { path: "/seo/ai-vs-google-search", title: "How AI search differs from Google search", group: "ai", purpose: "Education", priority: 0.75, wave: 2 },
  { path: "/seo/measure-ai-visibility", title: "How to measure AI visibility", group: "ai", purpose: "Measurement education", priority: 0.75, wave: 2 },
  { path: "/seo/ai-visibility-pricing", title: "AI search visibility pricing", group: "ai", purpose: "AI pricing", priority: 0.75, wave: 2 },
  { path: "/seo/ai-visibility-reporting", title: "AI visibility reporting", group: "ai", purpose: "AI reporting", priority: 0.75, wave: 2 },

  // —— Websites (59–79) ——
  { path: "/website-development", title: "Website development", group: "websites", purpose: "Dev hub", priority: 0.9, wave: 1 },
  { path: "/usa-website-development", title: "USA website development", group: "websites", purpose: "Nationwide web dev", priority: 0.95, wave: 1 },
  { path: "/usa-app-development", title: "USA app development", group: "development", purpose: "Nationwide apps", priority: 0.95, wave: 1 },
  { path: "/mobile-app-development", title: "Mobile app development", group: "development", purpose: "App hub", priority: 0.9, wave: 1 },
  { path: "/websites/website-design", title: "Website design", group: "websites", purpose: "Design offer", priority: 0.75, wave: 2 },
  { path: "/website-redesign", title: "Website redesign", group: "websites", purpose: "Redesign + SEO continuity", priority: 0.8, wave: 2 },
  { path: "/websites", title: "SEO-first website development", group: "websites", purpose: "Website packages hub", priority: 0.9, wave: 1 },
  { path: "/websites/starter", title: "Starter website from $1,000", group: "websites", purpose: "Entry website", priority: 0.95, wave: 1 },
  { path: "/websites/growth", title: "Growth website", group: "websites", purpose: "Mid-tier website", priority: 0.85, wave: 2 },
  { path: "/websites/corporate", title: "Corporate website", group: "websites", purpose: "Enterprise website", priority: 0.85, wave: 2 },
  { path: "/websites/business-websites", title: "Small-business websites", group: "websites", purpose: "SMB websites", priority: 0.75, wave: 2 },
  { path: "/websites/lead-generation-websites", title: "Lead-generation websites", group: "websites", purpose: "Lead-gen sites", priority: 0.75, wave: 2 },
  { path: "/websites/landing-pages", title: "Landing-page design", group: "websites", purpose: "Landing pages", priority: 0.7, wave: 2 },
  { path: "/websites/ecommerce-websites", title: "Ecommerce websites", group: "websites", purpose: "Ecommerce builds", priority: 0.8, wave: 2 },
  { path: "/websites/shopify-websites", title: "Shopify websites", group: "websites", purpose: "Shopify builds", priority: 0.75, wave: 2 },
  { path: "/websites/wordpress-websites", title: "WordPress websites", group: "websites", purpose: "WordPress builds", priority: 0.7, wave: 2 },
  { path: "/websites/webflow-websites", title: "Webflow websites", group: "websites", purpose: "Webflow builds", priority: 0.65, wave: 3 },
  { path: "/websites/website-speed-optimization", title: "Website speed optimization", group: "websites", purpose: "Speed optimization", priority: 0.7, wave: 2 },
  { path: "/websites/website-accessibility", title: "Website accessibility", group: "websites", purpose: "Accessibility", priority: 0.65, wave: 3 },
  { path: "/websites/website-security", title: "Website security", group: "websites", purpose: "Site security", priority: 0.65, wave: 3 },
  { path: "/websites/website-maintenance", title: "Website maintenance", group: "websites", purpose: "Maintenance", priority: 0.7, wave: 2 },
  { path: "/websites/booking-websites", title: "Booking websites", group: "websites", purpose: "Booking UX sites", priority: 0.7, wave: 2 },
  { path: "/websites/customer-portals", title: "Customer portals", group: "websites", purpose: "Portals", priority: 0.7, wave: 3 },
  { path: "/websites/dashboard-applications", title: "Dashboard applications", group: "websites", purpose: "Dashboards", priority: 0.7, wave: 3 },

  // —— Development (80–89) ——
  { path: "/mobile-app-development", title: "Mobile app development", group: "development", purpose: "Apps", priority: 0.75, wave: 3 },
  { path: "/custom-software-development", title: "Custom software development", group: "development", purpose: "Custom software", priority: 0.8, wave: 2 },
  { path: "/ai-solutions", title: "AI automation & business solutions", group: "development", purpose: "AI solutions hub", priority: 0.7, wave: 3 },
  { path: "/digital-transformation", title: "Digital transformation & integrations", group: "development", purpose: "Integrations and transformation", priority: 0.75, wave: 2 },
  { path: "/enterprise-ecommerce", title: "Ecommerce platform development", group: "development", purpose: "Commerce platforms", priority: 0.75, wave: 3 },

  // —— Industries (90–100) ——
  { path: "/seo-for-law-firms", title: "SEO for law firms", group: "industries", purpose: "Legal SEO", priority: 0.85, wave: 2 },
  { path: "/seo-for-dentists", title: "SEO for dentists", group: "industries", purpose: "Dental SEO", priority: 0.85, wave: 2 },
  { path: "/seo-for-medical-practices", title: "SEO for medical practices", group: "industries", purpose: "Medical SEO", priority: 0.85, wave: 2 },
  { path: "/seo-for-contractors", title: "SEO for contractors", group: "industries", purpose: "Contractor SEO", priority: 0.85, wave: 2 },
  { path: "/seo-for-plumbers", title: "SEO for plumbers", group: "industries", purpose: "Plumbing SEO", priority: 0.8, wave: 2 },
  { path: "/seo-for-electricians", title: "SEO for electricians", group: "industries", purpose: "Electrical SEO", priority: 0.8, wave: 2 },
  { path: "/seo-for-real-estate", title: "SEO for real estate", group: "industries", purpose: "Real estate SEO", priority: 0.85, wave: 2 },
  { path: "/seo-for-restaurants", title: "SEO for restaurants", group: "industries", purpose: "Restaurant SEO", priority: 0.8, wave: 2 },
  { path: "/seo-for-salons", title: "SEO for salons and beauty businesses", group: "industries", purpose: "Salon SEO", priority: 0.8, wave: 2 },
  { path: "/seo-for-professional-services", title: "SEO for professional services", group: "industries", purpose: "Pro services SEO", priority: 0.8, wave: 2 },
  { path: "/seo-for-ecommerce-brands", title: "SEO for ecommerce brands", group: "industries", purpose: "Ecommerce brand SEO", priority: 0.85, wave: 2 },

  // —— Selective locations (first wave only) ——
  { path: "/locations", title: "SEO locations NYC NY Nationwide", group: "locations", purpose: "Geo ranking hub", priority: 0.95, wave: 1 },
  { path: "/nyc-seo-agency", title: "SEO in NYC", group: "locations", purpose: "NYC flagship location", priority: 0.95, wave: 1 },
  { path: "/queens-seo", title: "Queens SEO company", group: "locations", purpose: "HQ borough Queens", priority: 0.9, wave: 1 },
  { path: "/manhattan-seo", title: "Manhattan SEO", group: "locations", purpose: "Manhattan and nearby high-intent neighborhoods", priority: 0.9, wave: 1 },
  { path: "/midtown-seo", title: "Midtown SEO", group: "locations", purpose: "Midtown professional searches", priority: 0.8, wave: 1 },
  { path: "/upper-east-side-seo", title: "Upper East Side SEO", group: "locations", purpose: "Upper East Side practice searches", priority: 0.8, wave: 1 },
  { path: "/upper-west-side-seo", title: "Upper West Side SEO", group: "locations", purpose: "Upper West Side neighborhood searches", priority: 0.8, wave: 1 },
  { path: "/tribeca-seo", title: "Tribeca SEO", group: "locations", purpose: "Tribeca studio and service searches", priority: 0.8, wave: 1 },
  { path: "/soho-seo", title: "SoHo SEO", group: "locations", purpose: "SoHo visit and retail searches", priority: 0.8, wave: 1 },
  { path: "/chelsea-seo", title: "Chelsea SEO", group: "locations", purpose: "Chelsea gallery and service searches", priority: 0.8, wave: 1 },
  { path: "/west-village-seo", title: "West Village SEO", group: "locations", purpose: "West Village local searches", priority: 0.8, wave: 1 },
  { path: "/financial-district-seo", title: "Financial District SEO", group: "locations", purpose: "Financial District commercial searches", priority: 0.8, wave: 1 },
  { path: "/brooklyn-heights-seo", title: "Brooklyn Heights SEO", group: "locations", purpose: "Brooklyn Heights professional searches", priority: 0.8, wave: 1 },
  { path: "/brooklyn-seo", title: "Brooklyn SEO", group: "locations", purpose: "Brooklyn", priority: 0.75, wave: 3 },
  { path: "/nyc-website-development", title: "NYC website development", group: "locations", purpose: "NYC websites", priority: 0.8, wave: 2 },
  { path: "/manhattan-website-design", title: "Manhattan website design", group: "websites", purpose: "Manhattan website hub", priority: 0.85, wave: 1 },
  { path: "/midtown-website-design", title: "Midtown website design", group: "websites", purpose: "Midtown firm websites", priority: 0.8, wave: 1 },
  { path: "/upper-east-side-website-design", title: "Upper East Side website design", group: "websites", purpose: "Upper East Side practice websites", priority: 0.8, wave: 1 },
  { path: "/upper-west-side-website-design", title: "Upper West Side website design", group: "websites", purpose: "Upper West Side websites", priority: 0.8, wave: 1 },
  { path: "/tribeca-website-design", title: "Tribeca website design", group: "websites", purpose: "Tribeca studio websites", priority: 0.8, wave: 1 },
  { path: "/soho-website-design", title: "SoHo website design", group: "websites", purpose: "SoHo visit websites", priority: 0.8, wave: 1 },
  { path: "/chelsea-website-design", title: "Chelsea website design", group: "websites", purpose: "Chelsea gallery and service websites", priority: 0.8, wave: 1 },
  { path: "/west-village-website-design", title: "West Village website design", group: "websites", purpose: "West Village local websites", priority: 0.8, wave: 1 },
  { path: "/financial-district-website-design", title: "Financial District website design", group: "websites", purpose: "Financial District firm websites", priority: 0.8, wave: 1 },
  { path: "/brooklyn-heights-website-design", title: "Brooklyn Heights website design", group: "websites", purpose: "Brooklyn Heights websites", priority: 0.8, wave: 1 },
  { path: "/nyc-app-development", title: "NYC app developer", group: "development", purpose: "NYC app development", priority: 0.85, wave: 1 },
  { path: "/nyc-local-seo", title: "NYC local SEO", group: "locations", purpose: "NYC local", priority: 0.8, wave: 2 },
  { path: "/seo/new-york", title: "New York SEO", group: "locations", purpose: "NY metro SEO", priority: 0.8, wave: 2 },

  // —— Proof / corporate ——
  { path: "/portfolio", title: "Portfolio", group: "proof", purpose: "Live work", priority: 0.9, wave: 1 },
  { path: "/case-studies", title: "Case studies", group: "proof", purpose: "Case study hub", priority: 0.85, wave: 1 },
  { path: "/sample-report", title: "Sample SEO report", group: "proof", purpose: "Sample labeled report", priority: 0.85, wave: 1 },
  { path: "/capability-deck", title: "Capability deck", group: "proof", purpose: "Capabilities", priority: 0.7, wave: 2 },
  { path: "/corporate", title: "Corporate growth assessment", group: "proof", purpose: "Corporate entry", priority: 0.85, wave: 2 },
  { path: "/security", title: "Security", group: "proof", purpose: "Security", priority: 0.65, wave: 3 },
  { path: "/sla", title: "Service-level agreement", group: "proof", purpose: "SLA", priority: 0.55, wave: 3 },
  { path: "/service-agreement", title: "Service agreement", group: "proof", purpose: "Agreement", priority: 0.55, wave: 3 },
  { path: "/privacy", title: "Privacy policy", group: "proof", purpose: "Privacy", priority: 0.5, wave: 3 },
  { path: "/terms", title: "Terms", group: "proof", purpose: "Terms", priority: 0.5, wave: 3 },
  { path: "/company", title: "Content system index", group: "core", purpose: "Crawlable IA of distinct pages", priority: 0.9, wave: 1 },
];

export const blueprintGroups: { id: BlueprintGroup; label: string; summary: string }[] = [
  { id: "core", label: "Core company", summary: "Who we are, process, philosophy, contact, FAQ." },
  { id: "seo", label: "SEO services", summary: "Audits, fixes, local/national, technical, content." },
  { id: "ai", label: "AI visibility", summary: "AI answer reach, measurement, and engine-specific pages." },
  { id: "websites", label: "Website services", summary: "Starter to corporate sites and related web work." },
  { id: "development", label: "Development", summary: "Apps, software, integrations, transformation." },
  { id: "industries", label: "Industries", summary: "Distinct industry problems and SEO packages." },
  { id: "locations", label: "Locations", summary: "Selective location pages — not mass-generated." },
  { id: "proof", label: "Proof and policies", summary: "Portfolio, samples, corporate, legal trust pages." },
];

export function blueprintByGroup(group: BlueprintGroup) {
  const seen = new Set<string>();
  return siteBlueprint.filter((page) => {
    if (page.group !== group) return false;
    if (seen.has(page.path)) return false;
    seen.add(page.path);
    return true;
  });
}

/** Unique paths for sitemap (deduped). */
export function blueprintSitemapEntries() {
  const map = new Map<string, BlueprintPage>();
  for (const page of siteBlueprint) {
    const existing = map.get(page.path);
    if (!existing || page.priority > existing.priority) map.set(page.path, page);
  }
  return [...map.values()];
}
