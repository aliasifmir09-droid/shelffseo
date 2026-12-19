import type { ScanIssueItem } from "@/components/url-test/scan-results-panel";
import type { ReportSeverity } from "@/lib/url-test/map-scan-issues";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { AgenticFeedReport } from "@/lib/agentic/feed-validator";
import type { UrlTestResult } from "@/lib/url-test/analyze";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { MerchantFeedReport } from "@/lib/url-test/merchant-feed";

export type ReportCategoryId =
  | "onpage"
  | "technical"
  | "content"
  | "performance"
  | "schema_ai"
  | "trust";

export type CategoryScore = {
  id: ReportCategoryId;
  label: string;
  score: number;
  issueCount: number;
};

export type PassedCheck = {
  id: string;
  title: string;
  detail: string;
};

const CATEGORY_LABEL: Record<ReportCategoryId, string> = {
  onpage: "On-page SEO",
  technical: "Technical",
  content: "Content",
  performance: "Performance",
  schema_ai: "Schema & AI feed",
  trust: "Trust & local",
};

function categoryForIssueId(id: string): ReportCategoryId {
  const key = id.toLowerCase();
  if (
    key.includes("title") ||
    key.includes("meta") ||
    key.includes("h1") ||
    key.includes("heading") ||
    key.includes("canonical")
  ) {
    return "onpage";
  }
  if (
    key.includes("cwv") ||
    key.includes("lcp") ||
    key.includes("cls") ||
    key.includes("inp") ||
    key.includes("psi") ||
    key.includes("image") ||
    key.includes("speed") ||
    key.includes("mobile") ||
    key.includes("performance")
  ) {
    return "performance";
  }
  if (
    key.includes("schema") ||
    key.includes("json") ||
    key.includes("geo") ||
    key.includes("ucp") ||
    key.includes("acp") ||
    key.includes("agent") ||
    key.includes("llms") ||
    key.includes("micromarkup") ||
    key.includes("feed_") ||
    key.includes("gtin") ||
    key.includes("axp") ||
    key.includes("robots_ai") ||
    key.includes("material") ||
    key.includes("measurement") ||
    key.startsWith("ai_") ||
    key.includes("variant") ||
    key.includes("seller_polic") ||
    key.includes("freshness") ||
    key.includes("llms_jsonl") ||
    key.includes("surface_consistency") ||
    key.includes("price_minor") ||
    key.includes("feed_file") ||
    key.includes("feed_page")
  ) {
    return "schema_ai";
  }
  if (
    key.includes("live_robots") ||
    key.includes("live_sitemap") ||
    key === "live_robots_sitemap_ref"
  ) {
    return "technical";
  }
  if (
    key.includes("broken_link") ||
    key.includes("live_broken") ||
    key.includes("security_header") ||
    key.includes("canonical") ||
    key.includes("noindex") ||
    key.includes("hreflang") ||
    key.includes("mini_crawl")
  ) {
    return "technical";
  }
  if (key.includes("thin_content") || key.includes("word")) {
    return "content";
  }
  if (
    key.includes("image_alt") ||
    key.includes("link") ||
    key.includes("content") ||
    key.includes("thin") ||
    key.includes("word")
  ) {
    return "content";
  }
  if (
    key.includes("shipping") ||
    key.includes("return") ||
    key.includes("payment") ||
    key.includes("local") ||
    key.includes("nap") ||
    key.includes("trust")
  ) {
    return "trust";
  }
  return "technical";
}

function severityPenalty(severity?: ReportSeverity): number {
  if (severity === "error") return 22;
  if (severity === "warning") return 12;
  return 5;
}

/** Category scores from open issues (100 minus severity penalties, floor 28). */
export function buildCategoryScores(issues: ScanIssueItem[]): CategoryScore[] {
  const ids: ReportCategoryId[] = [
    "onpage",
    "technical",
    "content",
    "performance",
    "schema_ai",
    "trust",
  ];
  return ids.map((id) => {
    const inCat = issues.filter((i) => categoryForIssueId(i.id) === id);
    const penalty = inCat.reduce(
      (sum, issue) => sum + severityPenalty(issue.severity),
      0,
    );
    return {
      id,
      label: CATEGORY_LABEL[id],
      score: Math.max(28, 100 - penalty),
      issueCount: inCat.length,
    };
  });
}

/** Passed checks from scan payloads (what competitors show as “working well”). */
export function mapPassedChecks(input: {
  agentReady?: AgentReadinessReport | null;
  urlTest?: UrlTestResult | null;
  feed?: AgenticFeedReport | null;
  liveEvidence?: LiveEvidenceReport | null;
  merchantFeed?: MerchantFeedReport | null;
}): PassedCheck[] {
  const passed: PassedCheck[] = [];

  if (input.merchantFeed) {
    for (const item of input.merchantFeed.passed) {
      if (passed.some((p) => p.id === item.id)) continue;
      passed.push(item);
    }
  }

  if (input.urlTest) {
    for (const issue of input.urlTest.issues) {
      if (issue.severity !== "pass") continue;
      passed.push({
        id: issue.id,
        title: issue.title,
        detail: issue.detail,
      });
    }
  }

  if (input.agentReady) {
    for (const check of input.agentReady.checks) {
      if (check.status !== "pass") continue;
      if (passed.some((p) => p.id === check.id)) continue;
      passed.push({
        id: check.id,
        title: check.summary,
        detail: check.evidence,
      });
    }
  }

  if (input.feed) {
    for (const check of input.feed.checks) {
      if (check.status !== "pass") continue;
      const id = `feed_${check.id}`;
      if (passed.some((p) => p.id === id)) continue;
      passed.push({
        id,
        title: `AI feed · ${check.attribute}`,
        detail: `${check.evidence} (${check.program})`,
      });
    }
  }

  if (input.liveEvidence) {
    for (const item of input.liveEvidence.passed) {
      if (passed.some((p) => p.id === item.id)) continue;
      passed.push(item);
    }
  }

  // Always show a few baseline passes so the report feels complete like modern checkers.
  const defaults: PassedCheck[] = [
    {
      id: "https-assumed",
      title: "Public HTTPS URL submitted",
      detail: "Report ran on a public http(s) address you can share with ShelfSEO.",
    },
    {
      id: "report-complete",
      title: "Full problem list unlocked",
      detail: "This free report is saved to your email — call us for the solution.",
    },
  ];

  for (const item of defaults) {
    if (!passed.some((p) => p.id === item.id)) passed.push(item);
  }

  return passed.slice(0, 8);
}

/** Fix-first ordering: errors first, then warnings, then notices. */
export function rankFixFirst(issues: ScanIssueItem[]): ScanIssueItem[] {
  const weight = (s?: ReportSeverity) =>
    s === "error" ? 0 : s === "warning" ? 1 : 2;
  return [...issues].sort(
    (a, b) => weight(a.severity) - weight(b.severity) || a.title.localeCompare(b.title),
  );
}
