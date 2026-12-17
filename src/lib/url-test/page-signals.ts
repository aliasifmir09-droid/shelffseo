import type { LiveEvidenceIssue } from "@/lib/url-test/live-evidence";

export type SecurityHeaderCheck = {
  id: string;
  name: string;
  present: boolean;
  value: string | null;
};

export type IndexabilitySignals = {
  canonical: string | null;
  robotsMeta: string | null;
  noindex: boolean;
  hreflangCount: number;
  hreflangSample: string[];
};

export type ContentMetrics = {
  wordCount: number;
  textToHtmlRatio: number;
  thinContent: boolean;
};

export type PageSignalsReport = {
  mode: "live" | "demo";
  securityHeaders: SecurityHeaderCheck[];
  securityScore: number;
  indexability: IndexabilitySignals;
  content: ContentMetrics;
  issues: LiveEvidenceIssue[];
  passed: { id: string; title: string; detail: string }[];
};

const SECURITY_KEYS = [
  { id: "strict-transport-security", name: "HSTS" },
  { id: "content-security-policy", name: "CSP" },
  { id: "x-content-type-options", name: "X-Content-Type-Options" },
  { id: "x-frame-options", name: "X-Frame-Options" },
  { id: "referrer-policy", name: "Referrer-Policy" },
  { id: "permissions-policy", name: "Permissions-Policy" },
] as const;

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseIndexability(
  html: string,
  pageUrl: string,
): IndexabilitySignals {
  let canonical: string | null = null;
  const canonMatch = html.match(
    /<link[^>]+rel=["']canonical["'][^>]*>/i,
  );
  if (canonMatch) {
    const href =
      canonMatch[0].match(/href=["']([^"']+)["']/i)?.[1] ||
      canonMatch[0].match(/href=([^\s>]+)/i)?.[1];
    if (href) {
      try {
        canonical = new URL(href, pageUrl).toString();
      } catch {
        canonical = href;
      }
    }
  }

  let robotsMeta: string | null = null;
  const metaRe =
    /<meta[^>]+name=["']robots["'][^>]*>/gi;
  let mm: RegExpExecArray | null;
  while ((mm = metaRe.exec(html))) {
    const content =
      mm[0].match(/content=["']([^"']*)["']/i)?.[1] ||
      mm[0].match(/content=([^\s>]+)/i)?.[1];
    if (content) {
      robotsMeta = content;
      break;
    }
  }

  const noindex = Boolean(
    robotsMeta && /noindex/i.test(robotsMeta),
  );

  const hreflangSample: string[] = [];
  const hfRe = /<link[^>]+hreflang=["']([^"']+)["'][^>]*>/gi;
  let hm: RegExpExecArray | null;
  while ((hm = hfRe.exec(html))) {
    hreflangSample.push(hm[1]);
    if (hreflangSample.length >= 6) break;
  }

  return {
    canonical,
    robotsMeta,
    noindex,
    hreflangCount: hreflangSample.length,
    hreflangSample,
  };
}

export function parseContentMetrics(html: string): ContentMetrics {
  const text = stripTags(html);
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const htmlLen = Math.max(html.length, 1);
  const textToHtmlRatio = Math.round((text.length / htmlLen) * 1000) / 1000;
  return {
    wordCount,
    textToHtmlRatio,
    thinContent: wordCount > 0 && wordCount < 200,
  };
}

export function gradeSecurityHeaders(
  headers: Record<string, string>,
): {
  checks: SecurityHeaderCheck[];
  score: number;
} {
  const checks: SecurityHeaderCheck[] = SECURITY_KEYS.map((key) => {
    const value = headers[key.id] || null;
    return {
      id: key.id,
      name: key.name,
      present: Boolean(value),
      value,
    };
  });
  const present = checks.filter((c) => c.present).length;
  const score = Math.round((present / checks.length) * 100);
  return { checks, score };
}

export function buildPageSignalsFromHtml(input: {
  html: string;
  pageUrl: string;
  headers: Record<string, string>;
  mode: "live" | "demo";
}): PageSignalsReport {
  const { checks, score } = gradeSecurityHeaders(input.headers);
  const indexability = parseIndexability(input.html, input.pageUrl);
  const content = parseContentMetrics(input.html);
  const issues: LiveEvidenceIssue[] = [];
  const passed: PageSignalsReport["passed"] = [];

  const missingHeaders = checks.filter((c) => !c.present);
  if (missingHeaders.length >= 3) {
    issues.push({
      id: "live_security_headers",
      title: `${missingHeaders.length} security headers missing`,
      detail: `Missing: ${missingHeaders.map((h) => h.name).join(", ")}.`,
      rankingImpact:
        "Weak security headers don’t rank directly but hurt trust and technical audits.",
      fix: "Add HSTS, CSP, X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.",
      severity: missingHeaders.length >= 5 ? "error" : "warning",
      status: missingHeaders.length >= 5 ? "fail" : "warn",
    });
  } else if (missingHeaders.length) {
    issues.push({
      id: "live_security_headers",
      title: `Security headers incomplete (${score}/100)`,
      detail: `Missing: ${missingHeaders.map((h) => h.name).join(", ")}.`,
      rankingImpact:
        "Incomplete headers show up in technical trust checks buyers expect.",
      fix: "Fill remaining security response headers on the origin/CDN.",
      severity: "notice",
      status: "warn",
    });
  } else {
    passed.push({
      id: "live_security_headers_pass",
      title: "Core security headers present",
      detail: `Score ${score}/100`,
    });
  }

  if (indexability.noindex) {
    issues.push({
      id: "live_noindex",
      title: "Page has noindex robots meta",
      detail: `robots meta: ${indexability.robotsMeta}`,
      rankingImpact: "noindex blocks Google from ranking this URL.",
      fix: "Remove noindex on money pages you want indexed.",
      severity: "error",
      status: "fail",
    });
  } else if (indexability.robotsMeta) {
    passed.push({
      id: "live_robots_meta_pass",
      title: "Robots meta allows indexing",
      detail: indexability.robotsMeta,
    });
  }

  if (!indexability.canonical) {
    issues.push({
      id: "live_canonical_missing",
      title: "Canonical link missing",
      detail: "No rel=canonical found in the HTML head.",
      rankingImpact:
        "Without a canonical, duplicate URL variants can dilute ranking signals.",
      fix: "Add a self-referencing canonical on indexable templates.",
      severity: "warning",
      status: "warn",
    });
  } else {
    try {
      const pageHost = new URL(input.pageUrl).hostname;
      const canonHost = new URL(indexability.canonical).hostname;
      if (pageHost !== canonHost) {
        issues.push({
          id: "live_canonical_cross_host",
          title: "Canonical points to another host",
          detail: indexability.canonical,
          rankingImpact:
            "Cross-host canonicals can consolidate rankings away from this URL.",
          fix: "Confirm the canonical host is intentional (migration/CDN).",
          severity: "warning",
          status: "warn",
        });
      } else {
        passed.push({
          id: "live_canonical_pass",
          title: "Canonical present",
          detail: indexability.canonical,
        });
      }
    } catch {
      passed.push({
        id: "live_canonical_pass",
        title: "Canonical present",
        detail: indexability.canonical,
      });
    }
  }

  if (content.thinContent) {
    issues.push({
      id: "live_thin_content",
      title: `Thin content (~${content.wordCount} words)`,
      detail: `Text-to-HTML ratio ${content.textToHtmlRatio}. Pages under ~200 words often underperform.`,
      rankingImpact:
        "Thin pages struggle to rank for competitive queries and AI citations.",
      fix: "Add unique, useful copy bound to real services/products — never invent facts.",
      severity: content.wordCount < 80 ? "error" : "warning",
      status: content.wordCount < 80 ? "fail" : "warn",
    });
  } else if (content.wordCount > 0) {
    passed.push({
      id: "live_content_pass",
      title: "Content word count looks solid",
      detail: `${content.wordCount} words · ratio ${content.textToHtmlRatio}`,
    });
  }

  if (indexability.hreflangCount > 0) {
    passed.push({
      id: "live_hreflang_pass",
      title: "Hreflang tags detected",
      detail: indexability.hreflangSample.join(", "),
    });
  }

  return {
    mode: input.mode,
    securityHeaders: checks,
    securityScore: score,
    indexability,
    content,
    issues,
    passed,
  };
}

export function samplePageSignals(pageUrl: string): PageSignalsReport {
  const hostname = (() => {
    try {
      return new URL(pageUrl).hostname;
    } catch {
      return "website";
    }
  })();
  return buildPageSignalsFromHtml({
    mode: "demo",
    pageUrl,
    headers: {
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    },
    html: `<!doctype html><html><head>
      <title>${hostname}</title>
      <meta name="description" content="Sample page for ${hostname}">
      <link rel="canonical" href="${pageUrl}">
    </head><body>
      <h1>Welcome</h1>
      <p>${"Sample content for demo scan. ".repeat(8)}</p>
      <img src="/hero.jpg" loading="lazy">
    </body></html>`,
  });
}
