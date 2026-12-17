import {
  isFictionalOrDemoHost,
  safeOriginPathFetch,
} from "@/lib/server/safe-origin-fetch";
import type { AgenticFeedReport } from "@/lib/agentic/feed-validator";
import {
  fetchPagespeedEvidence,
  samplePerformanceEvidence,
  type PerformanceEvidence,
} from "@/lib/url-test/pagespeed";
import {
  collectPageAssets,
  samplePageAssets,
  type PageAssetsReport,
} from "@/lib/url-test/page-assets";
import {
  collectMiniCrawl,
  sampleMiniCrawl,
  type MiniCrawlReport,
} from "@/lib/url-test/mini-crawl";
import type { ReportSeverity } from "@/lib/url-test/map-scan-issues";

export type LiveEvidenceIssue = {
  id: string;
  title: string;
  detail: string;
  rankingImpact: string;
  fix: string;
  severity: ReportSeverity;
  status: "fail" | "warn" | "pass";
};

export type LiveEvidenceReport = {
  url: string;
  hostname: string;
  mode: "live" | "demo";
  robots: {
    found: boolean;
    status: number | null;
    aiBotNotes: string[];
  };
  sitemap: {
    found: boolean;
    status: number | null;
    urlHint: string | null;
  };
  llmsTxt: {
    found: boolean;
    status: number | null;
    bytes: number;
  };
  performance: PerformanceEvidence;
  pageAssets: PageAssetsReport;
  /** Convenience alias — same object as pageAssets.signals */
  pageSignals: PageAssetsReport["signals"];
  pageSnapshot: PageAssetsReport["snapshot"];
  aiProfile: PageAssetsReport["aiProfile"];
  miniCrawl: MiniCrawlReport;
  issues: LiveEvidenceIssue[];
  passed: { id: string; title: string; detail: string }[];
};

const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Anthropic",
  "PerplexityBot",
  "Google-Extended",
  "Bytespider",
  "CCBot",
] as const;

function parseRobotsAiAccess(body: string): {
  notes: string[];
  blocked: string[];
  mentioned: string[];
} {
  const lines = body.split(/\r?\n/);
  const notes: string[] = [];
  const blocked: string[] = [];
  const mentioned: string[] = [];
  let currentAgents: string[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const lower = line.toLowerCase();
    if (lower.startsWith("user-agent:")) {
      currentAgents = [line.slice("user-agent:".length).trim()];
      continue;
    }
    if (lower.startsWith("disallow:")) {
      const path = line.slice("disallow:".length).trim() || "/";
      for (const agent of currentAgents) {
        const hit = AI_BOTS.find((b) =>
          agent.toLowerCase().includes(b.toLowerCase()),
        );
        if (hit && (path === "/" || path === "/*")) {
          blocked.push(hit);
          notes.push(`${hit} disallowed at ${path}`);
        } else if (hit) {
          mentioned.push(hit);
        }
        if (agent === "*" && (path === "/" || path === "/*")) {
          notes.push("Wildcard User-agent * disallows site root");
        }
      }
    }
    if (lower.startsWith("allow:")) {
      for (const agent of currentAgents) {
        const hit = AI_BOTS.find((b) =>
          agent.toLowerCase().includes(b.toLowerCase()),
        );
        if (hit) {
          mentioned.push(hit);
          notes.push(`${hit} allow rule present`);
        }
      }
    }
  }

  return {
    notes: [...new Set(notes)].slice(0, 8),
    blocked: [...new Set(blocked)],
    mentioned: [...new Set(mentioned)],
  };
}

function sampleLiveEvidence(pageUrl: string): LiveEvidenceReport {
  const hostname = (() => {
    try {
      return new URL(pageUrl).hostname;
    } catch {
      return "website";
    }
  })();
  const performance = samplePerformanceEvidence(hostname);
  const issues: LiveEvidenceIssue[] = [
    {
      id: "live_robots",
      title: "robots.txt not verified live",
      detail: `Sample mode for ${hostname} — fictional or unreachable hosts skip live probes.`,
      rankingImpact:
        "Without a verified robots.txt, crawl and AI-bot access stay unknown.",
      fix: "Publish a public robots.txt and re-run on a live domain.",
      severity: "warning",
      status: "warn",
    },
    {
      id: "live_sitemap",
      title: "XML sitemap not verified live",
      detail: "Sample scan did not confirm /sitemap.xml on this host.",
      rankingImpact: "Missing sitemaps slow discovery of new and deep pages.",
      fix: "Publish /sitemap.xml (or sitemap index) and reference it in robots.txt.",
      severity: "warning",
      status: "warn",
    },
    {
      id: "live_llms_txt",
      title: "/llms.txt not verified live",
      detail: "Sample AI feed scan assumes /llms.txt is missing until live probe succeeds.",
      rankingImpact:
        "AI crawlers lack a clean machine-readable site summary without /llms.txt.",
      fix: "Publish /llms.txt with accurate site and product summaries.",
      severity: "error",
      status: "fail",
    },
  ];

  if (
    performance.lcpRating === "poor" ||
    performance.lcpRating === "needs-improvement"
  ) {
    issues.push({
      id: "live_cwv_lcp",
      title: "LCP needs improvement (sample)",
      detail: `Sample LCP ~${performance.lcpMs}ms on mobile.`,
      rankingImpact: "Slow LCP hurts experience signals and conversion.",
      fix: "Prioritize the hero image and reduce render-blocking resources.",
      severity: performance.lcpRating === "poor" ? "error" : "warning",
      status: performance.lcpRating === "poor" ? "fail" : "warn",
    });
  }

  const pageAssets = samplePageAssets(pageUrl);
  const miniCrawl = sampleMiniCrawl(pageUrl);
  return {
    url: pageUrl,
    hostname,
    mode: "demo",
    robots: { found: false, status: null, aiBotNotes: ["Sample — not fetched"] },
    sitemap: { found: false, status: null, urlHint: null },
    llmsTxt: { found: false, status: null, bytes: 0 },
    performance,
    pageAssets,
    pageSignals: pageAssets.signals,
    pageSnapshot: pageAssets.snapshot,
    aiProfile: pageAssets.aiProfile,
    miniCrawl,
    issues: [...issues, ...pageAssets.issues, ...miniCrawl.issues],
    passed: [...pageAssets.passed, ...miniCrawl.passed],
  };
}

export async function collectLiveEvidence(
  pageUrl: string,
): Promise<LiveEvidenceReport> {
  let parsed: URL;
  try {
    parsed = new URL(pageUrl);
  } catch {
    return sampleLiveEvidence(pageUrl);
  }

  if (isFictionalOrDemoHost(parsed.hostname)) {
    return sampleLiveEvidence(parsed.toString());
  }

  const issues: LiveEvidenceIssue[] = [];
  const passed: LiveEvidenceReport["passed"] = [];
  let robotsFound = false;
  let robotsStatus: number | null = null;
  let aiBotNotes: string[] = [];
  let sitemapFound = false;
  let sitemapStatus: number | null = null;
  let sitemapXml: string | null = null;
  let llmsFound = false;
  let llmsStatus: number | null = null;
  let llmsBytes = 0;

  // robots.txt
  try {
    const robots = await safeOriginPathFetch({
      pageUrl: parsed.toString(),
      path: "/robots.txt",
    });
    robotsStatus = robots.status;
    robotsFound = robots.ok && robots.bodyText.trim().length > 0;
    if (robotsFound) {
      const parsedRobots = parseRobotsAiAccess(robots.bodyText);
      aiBotNotes = parsedRobots.notes;
      passed.push({
        id: "live_robots_pass",
        title: "robots.txt reachable",
        detail: `HTTP ${robots.status} · ${robots.bodyText.length} bytes`,
      });
      if (parsedRobots.blocked.length) {
        issues.push({
          id: "live_robots_ai_bots",
          title: "AI crawlers blocked in robots.txt",
          detail: `Disallow rules hit: ${parsedRobots.blocked.join(", ")}. ${parsedRobots.notes.slice(0, 2).join(" · ")}`,
          rankingImpact:
            "Blocked AI bots never index your catalog for answer engines or shopping agents.",
          fix: "Allow verified AI shopping/answer crawlers on catalog and policy paths.",
          severity: "error",
          status: "fail",
        });
      } else if (!parsedRobots.mentioned.length) {
        issues.push({
          id: "live_robots_ai_bots",
          title: "No explicit AI crawler rules in robots.txt",
          detail:
            "GPTBot / ClaudeBot / PerplexityBot / Google-Extended are not mentioned. Wildcard rules still apply.",
          rankingImpact:
            "Ambiguous AI crawler policy makes answer-engine access harder to trust.",
          fix: "Add clear Allow rules for verified AI crawlers you want indexing your public pages.",
          severity: "warning",
          status: "warn",
        });
      } else {
        passed.push({
          id: "live_robots_ai_pass",
          title: "AI crawler rules present",
          detail: parsedRobots.mentioned.join(", "),
        });
      }
      if (!/sitemap:\s*https?:\/\//i.test(robots.bodyText)) {
        issues.push({
          id: "live_robots_sitemap_ref",
          title: "robots.txt missing Sitemap: directive",
          detail: "No Sitemap: URL line found in robots.txt.",
          rankingImpact: "Crawlers may miss your sitemap if it is not linked.",
          fix: "Add Sitemap: https://yourdomain.com/sitemap.xml to robots.txt.",
          severity: "notice",
          status: "warn",
        });
      }
    } else {
      issues.push({
        id: "live_robots",
        title: "robots.txt missing or unreachable",
        detail: `Probe returned HTTP ${robots.status}.`,
        rankingImpact: "Missing robots.txt removes a standard crawl control signal.",
        fix: "Publish /robots.txt with Allow/Disallow rules and a Sitemap line.",
        severity: "error",
        status: "fail",
      });
    }
  } catch {
    issues.push({
      id: "live_robots",
      title: "robots.txt probe failed",
      detail: "Safe fetch could not complete (DNS, timeout, or blocked host).",
      rankingImpact: "Crawl policy unknown until robots.txt is publicly readable.",
      fix: "Ensure /robots.txt is publicly reachable over HTTPS.",
      severity: "warning",
      status: "warn",
    });
  }

  // sitemap.xml
  try {
    const sitemap = await safeOriginPathFetch({
      pageUrl: parsed.toString(),
      path: "/sitemap.xml",
    });
    sitemapStatus = sitemap.status;
    sitemapFound =
      sitemap.ok &&
      (sitemap.bodyText.includes("<urlset") ||
        sitemap.bodyText.includes("<sitemapindex") ||
        sitemap.bodyText.includes("<url>"));
    if (sitemapFound) {
      sitemapXml = sitemap.bodyText;
      passed.push({
        id: "live_sitemap_pass",
        title: "XML sitemap reachable",
        detail: `HTTP ${sitemap.status} · ${sitemap.finalUrl}`,
      });
    } else {
      // try sitemap_index.xml
      try {
        const index = await safeOriginPathFetch({
          pageUrl: parsed.toString(),
          path: "/sitemap_index.xml",
        });
        sitemapStatus = index.status;
        sitemapFound =
          index.ok &&
          (index.bodyText.includes("<sitemapindex") ||
            index.bodyText.includes("<urlset"));
        if (sitemapFound) {
          sitemapXml = index.bodyText;
          passed.push({
            id: "live_sitemap_pass",
            title: "XML sitemap index reachable",
            detail: `HTTP ${index.status} · ${index.finalUrl}`,
          });
        }
      } catch {
        // ignore secondary
      }
    }
    if (!sitemapFound) {
      issues.push({
        id: "live_sitemap",
        title: "XML sitemap missing or invalid",
        detail: `Checked /sitemap.xml (HTTP ${sitemapStatus ?? "n/a"}).`,
        rankingImpact: "Without a sitemap, deep pages are discovered more slowly.",
        fix: "Publish a valid XML sitemap and reference it from robots.txt.",
        severity: "warning",
        status: "warn",
      });
    }
  } catch {
    issues.push({
      id: "live_sitemap",
      title: "Sitemap probe failed",
      detail: "Safe fetch could not complete for /sitemap.xml.",
      rankingImpact: "Sitemap availability unknown.",
      fix: "Publish /sitemap.xml on the same host as the page.",
      severity: "warning",
      status: "warn",
    });
  }

  // llms.txt
  try {
    const llms = await safeOriginPathFetch({
      pageUrl: parsed.toString(),
      path: "/llms.txt",
    });
    llmsStatus = llms.status;
    llmsBytes = llms.bodyText.length;
    llmsFound = llms.ok && llms.bodyText.trim().length > 20;
    if (llmsFound) {
      passed.push({
        id: "live_llms_pass",
        title: "/llms.txt reachable",
        detail: `HTTP ${llms.status} · ${llmsBytes} bytes`,
      });
    } else {
      issues.push({
        id: "live_llms_txt",
        title: "/llms.txt missing or empty",
        detail: `Probe returned HTTP ${llms.status}.`,
        rankingImpact:
          "AI crawlers lack a clean site map of facts to cite without /llms.txt.",
        fix: "Publish /llms.txt with accurate site and product summaries from catalog props.",
        severity: "error",
        status: "fail",
      });
    }
  } catch {
    issues.push({
      id: "live_llms_txt",
      title: "/llms.txt probe failed",
      detail: "Safe fetch could not complete for /llms.txt.",
      rankingImpact: "AI feed readiness stays unverified without a live /llms.txt check.",
      fix: "Publish /llms.txt over HTTPS on the site root.",
      severity: "warning",
      status: "warn",
    });
  }

  const performance = await fetchPagespeedEvidence(parsed.toString());
  if (performance.performanceScore !== null && performance.performanceScore < 70) {
    issues.push({
      id: "live_psi_score",
      title: "Mobile performance score needs work",
      detail: `PageSpeed performance ${performance.performanceScore}/100 (${performance.mode}).`,
      rankingImpact: "Weak lab performance often correlates with poor LCP and engagement.",
      fix: "Reduce JS weight, optimize LCP image, and fix render-blocking resources.",
      severity: performance.performanceScore < 50 ? "error" : "warning",
      status: performance.performanceScore < 50 ? "fail" : "warn",
    });
  } else if (performance.performanceScore !== null) {
    passed.push({
      id: "live_psi_pass",
      title: "Mobile performance score acceptable",
      detail: `${performance.performanceScore}/100 via ${performance.source}`,
    });
  }

  if (performance.lcpRating === "poor" || performance.lcpRating === "needs-improvement") {
    issues.push({
      id: "live_cwv_lcp",
      title: `LCP is ${performance.lcpRating.replace("-", " ")}`,
      detail: `LCP ${performance.lcpMs ?? "—"}ms (mobile ${performance.mode}).`,
      rankingImpact: "Slow Largest Contentful Paint hurts page experience signals.",
      fix: "Prioritize the LCP image, compress media, and cut blocking CSS/JS.",
      severity: performance.lcpRating === "poor" ? "error" : "warning",
      status: performance.lcpRating === "poor" ? "fail" : "warn",
    });
  } else if (performance.lcpRating === "good") {
    passed.push({
      id: "live_cwv_lcp_pass",
      title: "LCP looks good",
      detail: `${performance.lcpMs}ms`,
    });
  }

  if (performance.clsRating === "poor" || performance.clsRating === "needs-improvement") {
    issues.push({
      id: "live_cwv_cls",
      title: `CLS is ${performance.clsRating.replace("-", " ")}`,
      detail: `CLS ${performance.cls ?? "—"} (mobile ${performance.mode}).`,
      rankingImpact: "Layout shift frustrates users and weakens experience metrics.",
      fix: "Set image/video dimensions and reserve space for late-loading ads/embeds.",
      severity: performance.clsRating === "poor" ? "error" : "warning",
      status: performance.clsRating === "poor" ? "fail" : "warn",
    });
  }

  if (performance.inpRating === "poor" || performance.inpRating === "needs-improvement") {
    issues.push({
      id: "live_cwv_inp",
      title: `INP is ${performance.inpRating.replace("-", " ")}`,
      detail: `INP ${performance.inpMs ?? "—"}ms (mobile ${performance.mode}).`,
      rankingImpact: "Slow interaction latency hurts mobile usability and conversions.",
      fix: "Break up long tasks and reduce main-thread JavaScript.",
      severity: "warning",
      status: "warn",
    });
  }

  const pageAssets = await collectPageAssets(parsed.toString());
  issues.push(...pageAssets.issues);
  passed.push(...pageAssets.passed);

  const miniCrawl = await collectMiniCrawl({
    pageUrl: parsed.toString(),
    sitemapXml,
  });
  issues.push(...miniCrawl.issues);
  passed.push(...miniCrawl.passed);

  const anyLiveProbe =
    robotsFound ||
    sitemapFound ||
    llmsFound ||
    performance.mode === "live" ||
    pageAssets.mode === "live" ||
    miniCrawl.mode === "live";

  return {
    url: parsed.toString(),
    hostname: parsed.hostname,
    mode: anyLiveProbe ? "live" : "demo",
    robots: { found: robotsFound, status: robotsStatus, aiBotNotes },
    sitemap: {
      found: sitemapFound,
      status: sitemapStatus,
      urlHint: sitemapFound ? `${parsed.origin}/sitemap.xml` : null,
    },
    llmsTxt: { found: llmsFound, status: llmsStatus, bytes: llmsBytes },
    performance,
    pageAssets,
    pageSignals: pageAssets.signals,
    pageSnapshot: pageAssets.snapshot,
    aiProfile: pageAssets.aiProfile,
    miniCrawl,
    issues,
    passed,
  };
}

/** Overlay live robots/llms findings onto the sample feed report. */
export function applyLiveEvidenceToFeed(
  feed: AgenticFeedReport,
  evidence: LiveEvidenceReport,
): AgenticFeedReport {
  const checks = feed.checks.map((check) => {
    if (check.id === "llms_txt") {
      if (evidence.llmsTxt.found) {
        return {
          ...check,
          status: "pass" as const,
          evidence: `/llms.txt reachable (${evidence.llmsTxt.bytes} bytes, HTTP ${evidence.llmsTxt.status}).`,
          fix: "Keep /llms.txt fresh from catalog props.",
        };
      }
      return {
        ...check,
        status: "fail" as const,
        evidence:
          evidence.issues.find((i) => i.id === "live_llms_txt")?.detail ||
          check.evidence,
      };
    }
    if (check.id === "robots_ai_bots") {
      const blocked = evidence.issues.find((i) => i.id === "live_robots_ai_bots");
      if (evidence.robots.found && !blocked) {
        return {
          ...check,
          status: "pass" as const,
          evidence:
            evidence.robots.aiBotNotes.join(" · ") ||
            "robots.txt reachable; no hard AI-bot root blocks detected.",
          fix: "Keep AI crawler allow rules reviewed when CDN rules change.",
        };
      }
      if (blocked) {
        return {
          ...check,
          status: blocked.status === "fail" ? ("fail" as const) : ("warn" as const),
          evidence: blocked.detail,
          fix: blocked.fix,
        };
      }
    }
    return check;
  });

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter(
    (c) => c.status === "warn" || c.status === "todo",
  ).length;
  const readinessScore = Math.max(28, 100 - fails * 12 - warns * 5);

  return {
    ...feed,
    mode: evidence.mode === "live" ? "live" : feed.mode,
    readinessScore,
    checks,
    programs: feed.programs.map((p) => ({
      ...p,
      score: Math.max(28, Math.min(96, readinessScore - (100 - p.score) / 4)),
    })),
  };
}
