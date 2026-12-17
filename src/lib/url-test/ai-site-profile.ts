/** Website + app AI visibility profile — schema and discovery beyond ecommerce feeds. */

import type { LiveEvidenceIssue } from "@/lib/url-test/live-evidence";

export type SiteKind = "commerce" | "website" | "app" | "mixed";

export type AiSiteProfile = {
  mode: "live" | "demo";
  kind: SiteKind;
  schemaTypes: string[];
  hasOrganization: boolean;
  hasLocalBusiness: boolean;
  hasService: boolean;
  hasFaq: boolean;
  hasProduct: boolean;
  hasSoftwareApplication: boolean;
  hasMobileApplication: boolean;
  hasWebApplication: boolean;
  appStoreLinks: string[];
  deepLinkHints: string[];
  issues: LiveEvidenceIssue[];
  passed: { id: string; title: string; detail: string }[];
  score: number;
};

function detectKind(url: string, types: string[]): SiteKind {
  const u = url.toLowerCase();
  const hasProduct = types.some((t) => /product|offer/i.test(t));
  const hasApp = types.some((t) =>
    /softwareapplication|mobileapplication|webapplication/i.test(t),
  );
  const looksApp =
    /app|ios|android|mobile|play\.google|apps\.apple/i.test(u) || hasApp;
  const looksCommerce =
    /shop|store|product|cart|checkout|commerce/i.test(u) || hasProduct;
  if (looksApp && looksCommerce) return "mixed";
  if (looksApp) return "app";
  if (looksCommerce) return "commerce";
  return "website";
}

export function extractJsonLdTypes(html: string): string[] {
  const types: string[] = [];
  const scriptRe =
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = scriptRe.exec(html))) {
    try {
      const raw = m[1].trim();
      if (!raw) continue;
      const data = JSON.parse(raw) as unknown;
      const walk = (node: unknown) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach(walk);
          return;
        }
        const obj = node as Record<string, unknown>;
        const t = obj["@type"];
        if (typeof t === "string") types.push(t);
        if (Array.isArray(t)) {
          for (const x of t) if (typeof x === "string") types.push(x);
        }
        if (obj["@graph"]) walk(obj["@graph"]);
        for (const v of Object.values(obj)) {
          if (v && typeof v === "object") walk(v);
        }
      };
      walk(data);
    } catch {
      /* ignore bad JSON-LD */
    }
  }
  return [...new Set(types)];
}

function extractAppStoreLinks(html: string): string[] {
  const links: string[] = [];
  const re =
    /https?:\/\/(?:apps\.apple\.com|play\.google\.com)\/[^\s"'<>]+/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    links.push(m[0].replace(/[),.;]+$/, ""));
    if (links.length >= 4) break;
  }
  return [...new Set(links)];
}

export function buildAiSiteProfile(input: {
  html: string;
  pageUrl: string;
  mode: "live" | "demo";
  deepLinkHints?: string[];
}): AiSiteProfile {
  const schemaTypes = extractJsonLdTypes(input.html);
  const kind = detectKind(input.pageUrl, schemaTypes);
  const lower = schemaTypes.map((t) => t.toLowerCase());
  const has = (name: string) => lower.some((t) => t.includes(name));

  const hasOrganization = has("organization");
  const hasLocalBusiness = has("localbusiness") || has("store") || has("dentist") || has("attorney") || has("restaurant");
  const hasService = has("service");
  const hasFaq = has("faqpage") || has("question");
  const hasProduct = has("product");
  const hasSoftwareApplication = has("softwareapplication");
  const hasMobileApplication = has("mobileapplication");
  const hasWebApplication = has("webapplication");
  const appStoreLinks = extractAppStoreLinks(input.html);
  const deepLinkHints = input.deepLinkHints || [];

  const issues: LiveEvidenceIssue[] = [];
  const passed: AiSiteProfile["passed"] = [];

  if (!schemaTypes.length) {
    issues.push({
      id: "ai_schema_missing",
      title: "No JSON-LD schema detected",
      detail: "AI crawlers and search rely on structured facts; none found on this page.",
      rankingImpact:
        "Without schema, answer engines and shopping agents must guess from HTML.",
      fix: "Add Organization + Service/LocalBusiness (websites) or Product/Offer (stores) or SoftwareApplication (apps).",
      severity: "error",
      status: "fail",
    });
  } else {
    passed.push({
      id: "ai_schema_present",
      title: "JSON-LD present",
      detail: schemaTypes.slice(0, 8).join(", "),
    });
  }

  if (kind === "website" || kind === "mixed") {
    if (!hasOrganization && !hasLocalBusiness) {
      issues.push({
        id: "ai_org_local",
        title: "Missing Organization / LocalBusiness schema",
        detail: "Service sites need entity identity for AI citations and Maps-adjacent answers.",
        rankingImpact:
          "AI Overviews and local answers prefer clear entity schema.",
        fix: "Publish Organization (and LocalBusiness when you have a physical location).",
        severity: "warning",
        status: "warn",
      });
    }
    if (!hasService && !hasProduct) {
      issues.push({
        id: "ai_service_schema",
        title: "Missing Service (or Offer) schema",
        detail: "No Service schema for the work you sell.",
        rankingImpact:
          "Agents struggle to quote what you offer without Service/Offer facts.",
        fix: "Add Service + Offer with real price floors when published.",
        severity: "warning",
        status: "warn",
      });
    }
    if (!hasFaq) {
      issues.push({
        id: "ai_faq_schema",
        title: "No FAQ schema",
        detail: "FAQPage helps AI answer engines cite clear Q&A.",
        rankingImpact: "Missing FAQ reduces citation chances for common buyer questions.",
        fix: "Add FAQPage JSON-LD from real buyer questions — never invent answers.",
        severity: "notice",
        status: "warn",
      });
    }
  }

  if (kind === "app" || kind === "mixed") {
    if (!hasSoftwareApplication && !hasMobileApplication && !hasWebApplication) {
      issues.push({
        id: "ai_app_schema",
        title: "Missing SoftwareApplication / MobileApplication schema",
        detail: "App/product pages lack machine-readable app entity markup.",
        rankingImpact:
          "AI assistants and search need SoftwareApplication facts to recommend apps accurately.",
        fix: "Add SoftwareApplication or MobileApplication JSON-LD with real name, OS, and offers.",
        severity: "error",
        status: "fail",
      });
    } else {
      passed.push({
        id: "ai_app_schema_pass",
        title: "App schema present",
        detail: schemaTypes.filter((t) => /application/i.test(t)).join(", "),
      });
    }
    if (!appStoreLinks.length) {
      issues.push({
        id: "ai_app_store_links",
        title: "No App Store / Play Store links found",
        detail: "Page HTML did not include apps.apple.com or play.google.com URLs.",
        rankingImpact:
          "Agents and users need canonical store URLs to install or verify the app.",
        fix: "Link official store listings and bind them in schema sameAs / installUrl.",
        severity: "warning",
        status: "warn",
      });
    } else {
      passed.push({
        id: "ai_app_store_pass",
        title: "Store listing links found",
        detail: appStoreLinks.join(" · "),
      });
    }
    if (!deepLinkHints.length) {
      issues.push({
        id: "ai_deep_links",
        title: "Deep-link association files not verified",
        detail:
          "apple-app-site-association / assetlinks.json not confirmed on this host.",
        rankingImpact:
          "Without deep-link files, agents and OS handoff from web → app is weaker.",
        fix: "Publish /.well-known/apple-app-site-association and/or assetlinks.json when you ship apps.",
        severity: "notice",
        status: "warn",
      });
    } else {
      passed.push({
        id: "ai_deep_links_pass",
        title: "Deep-link files found",
        detail: deepLinkHints.join(", "),
      });
    }
  }

  if (kind === "commerce" || kind === "mixed") {
    if (!hasProduct) {
      issues.push({
        id: "ai_product_schema",
        title: "Commerce page missing Product JSON-LD",
        detail: "Shopping agents expect Product + Offer on PDPs.",
        rankingImpact: "Missing Product schema blocks rich results and AI shopping citations.",
        fix: "Emit Product + Offer bound to live catalog props.",
        severity: "error",
        status: "fail",
      });
    }
  }

  const fails = issues.filter((i) => i.status === "fail").length;
  const warns = issues.filter((i) => i.status === "warn").length;
  const score = Math.max(28, 100 - fails * 18 - warns * 8);

  return {
    mode: input.mode,
    kind,
    schemaTypes,
    hasOrganization,
    hasLocalBusiness,
    hasService,
    hasFaq,
    hasProduct,
    hasSoftwareApplication,
    hasMobileApplication,
    hasWebApplication,
    appStoreLinks,
    deepLinkHints,
    issues,
    passed,
    score,
  };
}

export function sampleAiSiteProfile(pageUrl: string): AiSiteProfile {
  const kind = detectKind(pageUrl, []);
  const html =
    kind === "app"
      ? `<script type="application/ld+json">{"@type":"WebPage","name":"App"}</script><a href="https://apps.apple.com/app/id000">iOS</a>`
      : kind === "commerce"
        ? `<script type="application/ld+json">{"@type":"WebPage"}</script>`
        : `<script type="application/ld+json">{"@type":"WebPage","name":"Site"}</script>`;
  return buildAiSiteProfile({
    html,
    pageUrl,
    mode: "demo",
    deepLinkHints: [],
  });
}
