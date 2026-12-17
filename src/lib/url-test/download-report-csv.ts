import type { ScanIssueItem } from "@/components/url-test/scan-results-panel";
import type { AiFeedSummary } from "@/lib/url-test/ai-feed-summary";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { PagePreview } from "@/lib/url-test/page-preview";
import { buildCategoryScores, rankFixFirst } from "@/lib/url-test/report-categories";

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function downloadFreeReportCsv(input: {
  url: string;
  score: number;
  isSampleMode?: boolean;
  issues: ScanIssueItem[];
  aiFeed?: AiFeedSummary | null;
  liveEvidence?: LiveEvidenceReport | null;
  pagePreview?: PagePreview | null;
}) {
  const rows: string[][] = [
    ["field", "value"],
    ["url", input.url],
    ["score", String(input.score)],
    ["mode", input.isSampleMode ? "sample" : "live"],
    ["generated_at", new Date().toISOString()],
  ];

  if (input.liveEvidence) {
    const e = input.liveEvidence;
    rows.push(
      ["perf_score", String(e.performance.performanceScore ?? "")],
      ["lcp_ms", String(e.performance.lcpMs ?? "")],
      ["inp_ms", String(e.performance.inpMs ?? "")],
      ["cls", String(e.performance.cls ?? "")],
      ["robots_found", String(e.robots.found)],
      ["sitemap_found", String(e.sitemap.found)],
      ["llms_found", String(e.llmsTxt.found)],
      [
        "broken_links",
        String(e.pageAssets?.brokenInternal.length ?? ""),
      ],
      ["missing_alt", String(e.pageAssets?.missingAltCount ?? "")],
      [
        "security_score",
        String(e.pageSignals?.securityScore ?? ""),
      ],
      [
        "word_count",
        String(e.pageSignals?.content.wordCount ?? ""),
      ],
      [
        "canonical",
        e.pageSignals?.indexability.canonical || "",
      ],
      [
        "noindex",
        String(e.pageSignals?.indexability.noindex ?? ""),
      ],
      [
        "mini_crawl_broken",
        String(e.miniCrawl?.pagesBroken ?? ""),
      ],
      [
        "mini_crawl_checked",
        String(e.miniCrawl?.pagesChecked ?? ""),
      ],
      ["snapshot_title", e.pageSnapshot?.title || ""],
      ["snapshot_og_image", e.pageSnapshot?.ogImage || ""],
    );
  }

  if (input.pagePreview) {
    rows.push(
      ["title", input.pagePreview.title],
      ["meta_description", input.pagePreview.description],
      ["og_complete", String(input.pagePreview.ogComplete)],
    );
  }

  if (input.aiFeed) {
    rows.push(
      ["ai_feed_score", String(input.aiFeed.combinedScore)],
      ["agent_can_buy", String(input.aiFeed.agentCanBuy)],
    );
  }

  rows.push(["", ""]);
  rows.push(["category", "score", "open_issues"]);
  for (const cat of buildCategoryScores(input.issues)) {
    rows.push([cat.label, String(cat.score), String(cat.issueCount)]);
  }

  rows.push(["", ""]);
  rows.push(["severity", "id", "title", "summary", "fix"]);
  for (const issue of input.issues) {
    rows.push([
      issue.severity || "warning",
      issue.id,
      issue.title,
      issue.freeSummary,
      issue.unlockedFixText,
    ]);
  }

  rows.push(["", ""]);
  rows.push(["fix_first_rank", "id", "title"]);
  rankFixFirst(input.issues)
    .slice(0, 5)
    .forEach((issue, i) => {
      rows.push([String(i + 1), issue.id, issue.title]);
    });

  const body = rows.map((r) => r.map((c) => csvEscape(String(c))).join(",")).join("\n");
  const blob = new Blob([body], { type: "text/csv;charset=utf-8" });
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  let host = "website";
  try {
    host = new URL(input.url).hostname.replace(/\W+/g, "-");
  } catch {
    /* keep */
  }
  a.href = href;
  a.download = `shelfseo-seo-report-${host}.csv`;
  a.click();
  URL.revokeObjectURL(href);
}
