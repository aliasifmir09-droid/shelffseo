import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";
import {
  buildPagePreview,
  samplePagePreview,
  type PagePreview,
} from "@/lib/url-test/page-preview";

export type UrlTestIssue = {
  id: string;
  severity: "critical" | "high" | "medium" | "pass";
  title: string;
  detail: string;
};

export type UrlTestResult = {
  url: string;
  hostname: string;
  source: "sample" | "dataforseo" | "live-crawl";
  score: number;
  mode: "demo" | "live";
  summary: string;
  issues: UrlTestIssue[];
  nextSteps: string[];
  estimatedCostCents: number;
  pagePreview?: PagePreview;
};

function isValidHttpUrl(raw: string): URL | null {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (!u.hostname.includes(".")) return null;
    return u;
  } catch {
    return null;
  }
}

/** Demo analysis — never fetches the visitor URL (avoids SSRF). Live path uses DataForSEO. */
export function analyzeUrlDemo(rawUrl: string): UrlTestResult {
  const parsed = isValidHttpUrl(rawUrl);
  if (!parsed) {
    return {
      url: rawUrl,
      hostname: "",
      source: "sample",
      score: 0,
      mode: "demo",
      summary: "Enter a valid http(s) URL to run the free on-page SEO test.",
      issues: [
        {
          id: "invalid-url",
          severity: "critical",
          title: "Invalid URL",
          detail: "Use a full URL like https://example.com/products/shoe",
        },
      ],
      nextSteps: ["Paste a public product or collection URL and run again."],
      estimatedCostCents: 0,
    };
  }

  const path = parsed.pathname.toLowerCase();
  const isPdp = path.includes("/product") || path.includes("/p/");
  const isCollection = path.includes("/collection") || path.includes("/category");
  const looksNorthline = parsed.hostname.includes("northline");

  const issues: UrlTestIssue[] = [
    {
      id: "title",
      severity: isPdp ? "high" : "medium",
      title: "Title / meta keyword alignment",
      detail: isPdp
        ? "PDP titles usually need primary commercial keyword + real product name."
        : "Check title length and uniqueness across templates.",
    },
    {
      id: "schema",
      severity: isPdp ? "critical" : "medium",
      title: isPdp ? "Product schema looks incomplete" : "Structured data check",
      detail: isPdp
        ? "Product pages should publish accurate name, price, and availability in schema."
        : "Add Organization or LocalBusiness schema so Google can read who you are.",
    },
    {
      id: "internal-links",
      severity: "medium",
      title: "Internal link depth",
      detail: isCollection
        ? "Category pages should link to the main service or product pages they represent."
        : "Link important service, location, and contact pages from the homepage and nav.",
    },
    {
      id: "geo",
      severity: "high",
      title: "Search and AI visibility",
      detail:
        "Clear titles, headings, and business facts help Google and AI answers cite this site.",
    },
    {
      id: "cwv",
      severity: "medium",
      title: "LCP / image priority",
      detail: "Hero images should be prioritized; avoid lazy-loading the LCP candidate.",
    },
  ];

  if (looksNorthline || rawUrl.includes(meridianTrailShoe.slug)) {
    issues.unshift({
      id: "sample-match",
      severity: "pass",
      title: "Matched ShelfSEO Meridian sample teardown",
      detail: `SKU ${meridianTrailShoe.sku} · price bound to props · open workspace for grounded diffs.`,
    });
  }

  const critical = issues.filter((i) => i.severity === "critical").length;
  const high = issues.filter((i) => i.severity === "high").length;
  const score = Math.max(35, 92 - critical * 18 - high * 8);

  return {
    url: parsed.toString(),
    hostname: parsed.hostname,
    source: "sample",
    score,
    mode: "demo",
    summary: `On-page SEO scan for ${parsed.hostname}. Score and issues below are ready to review on your dashboard.`,
    issues,
    nextSteps: [
      "Fix the highest-severity issues first: titles, headings, and missing schema.",
      "Ask ShelfSEO to implement the fixes if you want them done for you.",
      "Log in anytime to reopen this report. Each email gets one free report for one website.",
    ],
    estimatedCostCents: 0,
    pagePreview: samplePagePreview(parsed.toString()),
  };
}

export function mapOnPageToUrlTestResult(input: {
  url: string;
  statusCode?: number;
  onpageScore?: number | null;
  costUsd?: number;
  meta?: {
    title?: string | null;
    titleLength?: number;
    description?: string | null;
    descriptionLength?: number;
    h1?: string[];
    h2?: string[];
    canonical?: string | null;
    hasMicrodataOrJsonLd?: boolean;
  };
  issues?: {
    noTitle?: boolean;
    noDescription?: boolean;
    noH1Tag?: boolean;
    duplicateH1Tag?: boolean;
    noMicromarkup?: boolean;
    isBroken?: boolean;
  };
  cached?: boolean;
}): UrlTestResult {
  const parsed = isValidHttpUrl(input.url);
  const issues: UrlTestIssue[] = [];
  const raw = input.issues || {};

  if (raw.isBroken) {
    issues.push({
      id: "broken",
      severity: "critical",
      title: "This page did not open",
      detail: `The website answered with status ${input.statusCode ?? "unknown"}.`,
    });
  }
  if (raw.noTitle) {
    issues.push({
      id: "no-title",
      severity: "critical",
      title: "The page has no title",
      detail: "Google uses the page title as the blue headline in search results.",
    });
  }
  if (raw.noDescription) {
    issues.push({
      id: "no-description",
      severity: "high",
      title: "The page has no short description",
      detail: "Google often shows this short description under the page title.",
    });
  }
  if (raw.noH1Tag) {
    issues.push({
      id: "no-h1",
      severity: "high",
      title: "The page has no main heading",
      detail: "The main heading tells visitors and Google what the page is about.",
    });
  }
  if (raw.duplicateH1Tag) {
    issues.push({
      id: "dup-h1",
      severity: "medium",
      title: "The page has more than one main heading",
      detail: "Use one main heading so the page topic is clear.",
    });
  }
  if (raw.noMicromarkup) {
    issues.push({
      id: "no-schema",
      severity: "critical",
      title: "Google cannot read the business details on this page",
      detail: "The page is missing the hidden business details Google uses for richer search results.",
    });
  }
  if (!issues.length) {
    issues.push({
      id: "live-ok",
      severity: "pass",
      title: "Core on-page checks passed",
      detail: `Title: ${input.meta?.title || "—"}. Canonical: ${input.meta?.canonical || "—"}.`,
    });
  }

  const score =
    typeof input.onpageScore === "number"
      ? Math.round(input.onpageScore)
      : Math.max(40, 95 - issues.filter((i) => i.severity === "critical").length * 18);

  return {
    url: parsed?.toString() || input.url,
    hostname: parsed?.hostname || "",
    source: "dataforseo",
    score,
    mode: "live",
    summary: `Live DataForSEO On-Page${input.cached ? " (cached 24h)" : ""} for ${parsed?.hostname || input.url}.`,
    issues,
    nextSteps: [
      "Fix the serious page problems first.",
      "Contact ShelfSEO or call ShelfSEO at (917) 460-5550 for the solution.",
    ],
    estimatedCostCents: Math.round((input.costUsd || 0) * 100),
    pagePreview: buildPagePreview({
      url: parsed?.toString() || input.url,
      title: input.meta?.title,
      description: input.meta?.description,
      canonical: input.meta?.canonical,
      ogTitle: null,
      ogDescription: null,
      ogImage: null,
      twitterCard: null,
      source: "live",
    }),
  };
}

export async function analyzeUrl(rawUrl: string): Promise<UrlTestResult> {
  const { hasDataForSeoSecrets, fetchOnPageInstant } = await import(
    "@/lib/server/dataforseo"
  );
  const { getCachedAudit, setCachedAudit } = await import(
    "@/lib/server/audit-cache"
  );

  const { analyzeUrlLive } = await import("@/lib/url-test/live-onpage");

  if (!hasDataForSeoSecrets()) {
    return analyzeUrlLive(rawUrl);
  }

  const parsed = isValidHttpUrl(rawUrl);
  if (!parsed) return analyzeUrlLive(rawUrl);

  const { resolveScanUrl } = await import("@/lib/url-test/resolve-scan-url");
  const normalizedUrl = await resolveScanUrl(parsed.toString());
  const cached = getCachedAudit<UrlTestResult>(`onpage:${normalizedUrl}`);
  if (cached) {
    return { ...cached, summary: cached.summary.replace("(cached 24h)", "").trim() + " (cached 24h)" };
  }

  try {
    const live = await fetchOnPageInstant(normalizedUrl);
    const meta = live.item.meta || {};
    const checks = live.item.checks || {};
    const mapped = mapOnPageToUrlTestResult({
      url: normalizedUrl,
      statusCode: live.item.status_code,
      onpageScore: live.item.onpage_score ?? null,
      costUsd: live.costUsd,
      meta: {
        title: meta.title || null,
        titleLength: meta.title_length ?? 0,
        description: meta.description || null,
        descriptionLength: meta.description_length ?? 0,
        h1: meta.htags?.h1 || [],
        h2: meta.htags?.h2 || [],
        canonical: meta.canonical || null,
        hasMicrodataOrJsonLd: Boolean(checks.has_micromarkup),
      },
      issues: {
        noTitle: Boolean(checks.no_title),
        noDescription: Boolean(checks.no_description),
        noH1Tag: Boolean(checks.no_h1_tag),
        duplicateH1Tag: Boolean(checks.duplicate_h1_tag),
        noMicromarkup: !checks.has_micromarkup,
        isBroken: Boolean(checks.is_broken),
      },
      cached: false,
    });
    const { livePageHasStructuredData, withoutFalseSchemaIssue } = await import(
      "@/lib/url-test/resolve-scan-url"
    );
    const hasSchema = await livePageHasStructuredData(normalizedUrl);
    mapped.issues = withoutFalseSchemaIssue(mapped.issues, hasSchema);
    if (!mapped.issues.length) {
      mapped.issues.push({
        id: "live-ok",
        severity: "pass",
        title: "The page has the basic details Google looks for",
        detail: "The live page includes a title, heading, and business details Google can read.",
      });
    }
    setCachedAudit(`onpage:${normalizedUrl}`, mapped);
    return mapped;
  } catch {
    const { analyzeUrlLive } = await import("@/lib/url-test/live-onpage");
    return analyzeUrlLive(normalizedUrl);
  }
}
