"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import type { ReportSeverity } from "@/lib/url-test/map-scan-issues";
import type { AiFeedSummary } from "@/lib/url-test/ai-feed-summary";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { PagePreview } from "@/lib/url-test/page-preview";
import { downloadFreeReportCsv } from "@/lib/url-test/download-report-csv";
import { downloadFreeReportPdf } from "@/lib/url-test/download-report-pdf";
import {
  buildCategoryScores,
  rankFixFirst,
  type PassedCheck,
} from "@/lib/url-test/report-categories";
import { SerpSocialPreview } from "@/components/url-test/serp-social-preview";
import {
  DigitalKpi,
  DigitalScoreBar,
  DigitalScoreRing,
} from "@/components/url-test/digital-score";

export interface ScanIssueItem {
  id: string;
  title: string;
  rankingImpact: string;
  freeSummary: string;
  aiFixPreview: string;
  unlockedFixText: string;
  unlockedDevNote: string;
  isResolved?: boolean;
  severity?: ReportSeverity;
}

interface ScanResultsPanelProps {
  url: string;
  score: number;
  isSampleMode?: boolean;
  onRescanClick?: () => void;
  issues: ScanIssueItem[];
  passedChecks?: PassedCheck[];
  aiFeed?: AiFeedSummary | null;
  liveEvidence?: LiveEvidenceReport | null;
  pagePreview?: PagePreview | null;
  compareUrl?: string | null;
}

const SEVERITY_ORDER: ReportSeverity[] = ["error", "warning", "notice"];

const SEVERITY_LABEL: Record<ReportSeverity, string> = {
  error: "Errors",
  warning: "Warnings",
  notice: "Notices",
};

const SEVERITY_TONE: Record<ReportSeverity, string> = {
  error: "border-red-200 bg-red-50 text-red-800",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
  notice: "border-sky-200 bg-sky-50 text-sky-900",
};

function severityOf(issue: ScanIssueItem): ReportSeverity {
  return issue.severity || "warning";
}

export function ScanResultsPanel({
  url,
  score,
  isSampleMode = true,
  onRescanClick,
  issues,
  passedChecks = [],
  aiFeed = null,
  liveEvidence = null,
  pagePreview = null,
  compareUrl = null,
}: ScanResultsPanelProps) {
  const [filter, setFilter] = useState<ReportSeverity | "all">("all");
  const [pdfBusy, setPdfBusy] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const counts = useMemo(() => {
    const next = { error: 0, warning: 0, notice: 0 };
    for (const issue of issues) {
      next[severityOf(issue)] += 1;
    }
    return next;
  }, [issues]);

  const categories = useMemo(() => buildCategoryScores(issues), [issues]);
  const fixFirst = useMemo(() => rankFixFirst(issues).slice(0, 5), [issues]);

  const visible = issues.filter((issue) =>
    filter === "all" ? true : severityOf(issue) === filter,
  );

  const healthLabel =
    score >= 80 ? "Strong" : score >= 55 ? "Needs work" : "Critical gaps";

  async function downloadPdf() {
    setPdfBusy(true);
    try {
      downloadFreeReportPdf({
        url,
        score,
        isSampleMode,
        issues,
        passedChecks,
        aiFeed,
        liveEvidence,
        pagePreview,
      });
    } finally {
      window.setTimeout(() => setPdfBusy(false), 400);
    }
  }

  function downloadCsv() {
    downloadFreeReportCsv({
      url,
      score,
      isSampleMode,
      issues,
      aiFeed,
      liveEvidence,
      pagePreview,
    });
  }

  async function copyShareLink() {
    try {
      const share = new URL("/free-seo-report", window.location.origin);
      share.searchParams.set("url", url);
      share.searchParams.set("scan", "1");
      if (compareUrl?.trim()) {
        share.searchParams.set("compare", compareUrl.trim());
      }
      await navigator.clipboard.writeText(share.toString());
      setShareNote("Share link copied");
      window.setTimeout(() => setShareNote(null), 2000);
    } catch {
      setShareNote("Could not copy — copy the address bar URL");
      window.setTimeout(() => setShareNote(null), 2500);
    }
  }

  return (
    <div
      id="shelfseo-full-report"
      className="ss-report-dashboard overflow-hidden rounded-2xl border border-white/10 text-white shadow-[0_24px_60px_rgba(0,0,0,0.28)] print:shadow-none"
    >
      <div className="ss-report-hero relative isolate overflow-hidden border-b border-white/10 px-5 py-6 sm:px-6 sm:py-7">
        <div className="ss-scan-band-grid absolute inset-0 opacity-70" aria-hidden />
        <div className="ss-scan-band-scan absolute inset-0" aria-hidden />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ss-scan-live inline-flex items-center gap-2 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#86EFAC]">
                <i aria-hidden /> Scan complete
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                {isSampleMode ? "Sample mode" : "Live SEO API"}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                {healthLabel}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Digital scoreboard · your website problems
            </h2>
            <p className="mt-1 break-all font-mono text-[11px] text-white/45">{url}</p>
            <p className="mt-3 max-w-xl text-sm text-white/65">
              Live system readout — scores, gaps, and what to fix first. Call ShelfSEO when you want
              the fixes shipped.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 print:hidden">
              <button
                type="button"
                onClick={() => void downloadPdf()}
                disabled={pdfBusy}
                className="inline-flex min-h-10 items-center rounded-md bg-white px-3.5 text-xs font-semibold text-[var(--ss-near-black)] disabled:opacity-60"
              >
                {pdfBusy ? "Preparing PDF…" : "Download PDF"}
              </button>
              <button
                type="button"
                onClick={downloadCsv}
                className="inline-flex min-h-10 items-center rounded-md border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white"
              >
                CSV
              </button>
              <button
                type="button"
                onClick={() => void copyShareLink()}
                className="inline-flex min-h-10 items-center rounded-md border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white"
              >
                {shareNote || "Copy share link"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-10 items-center rounded-md border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white"
              >
                Print
              </button>
              {onRescanClick ? (
                <button
                  type="button"
                  onClick={onRescanClick}
                  className="inline-flex min-h-10 items-center rounded-md border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white"
                >
                  Re-scan
                </button>
              ) : null}
            </div>
          </div>
          <DigitalScoreRing score={score} label="SEO score" size={148} />
        </div>
      </div>

      {/* AI feed readiness — digital KPI board */}
      {aiFeed ? (
        <div className="ss-report-panel border-b border-white/10 px-5 py-6 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
                AI feed readiness
              </p>
              <p className="mt-1 max-w-2xl text-sm text-white/60">
                System check for AI answers and agent shopping paths — schema, feeds, and discovery
                signals.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                  aiFeed.agentCanBuy
                    ? "border-[#22C55E]/40 bg-[#22C55E]/15 text-[#86EFAC]"
                    : "border-amber-300/40 bg-amber-400/15 text-amber-100"
                }`}
              >
                {aiFeed.agentCanBuy
                  ? "Agents can buy · ready"
                  : "Agents can buy · blocked"}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                Profile: {aiFeed.siteKind}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                {aiFeed.protocolTargets.join(" · ")}
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <DigitalKpi label="AI readiness" value={aiFeed.agentScore} hint="UCP / ACP / schema" />
            <DigitalKpi
              label="AI feed score"
              value={aiFeed.feedScore}
              hint={`${aiFeed.openFeedGaps} open gap${aiFeed.openFeedGaps === 1 ? "" : "s"}`}
            />
            <DigitalKpi
              label="Site / app AI"
              value={aiFeed.siteScore}
              hint={aiFeed.schemaTypes.slice(0, 3).join(", ") || "JSON-LD profile"}
            />
            <DigitalKpi
              label="Merchant file"
              value={aiFeed.merchantScore}
              hint={`Format: ${aiFeed.merchantFormat}`}
            />
            <DigitalKpi
              label="Combined AI"
              value={aiFeed.combinedScore}
              hint={aiFeed.mode === "live" ? "Live signals" : "Sample scan"}
            />
          </div>

          {aiFeed.parityNotes.length ? (
            <ul className="mt-4 space-y-1 text-xs text-white/55">
              {aiFeed.parityNotes.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          ) : null}

          {aiFeed.programs.length > 0 ? (
            <div className="mt-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
                Program feed scores
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {aiFeed.programs.map((program) => (
                  <DigitalScoreBar
                    key={program.name}
                    label={program.name}
                    score={program.score}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <p className="mt-4 text-xs text-white/55">
            Feed gaps also appear in the problem list below. Call{" "}
            <a
              href={companyContact.phoneHref}
              className="font-semibold text-[#93C5FD] hover:underline"
            >
              {companyContact.phone}
            </a>{" "}
            when you want ShelfSEO to fix discovery, schema, and feed markup.
          </p>
        </div>
      ) : null}

      {/* Category scores — digital meters */}
      <div className="ss-report-panel border-b border-white/10 px-5 py-6 sm:px-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
          Category scores
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <DigitalScoreBar
              key={cat.id}
              label={cat.label}
              score={cat.score}
              hint={
                cat.issueCount === 0
                  ? "No open issues in this area"
                  : `${cat.issueCount} open issue${cat.issueCount === 1 ? "" : "s"}`
              }
            />
          ))}
        </div>
      </div>

      {/* Live evidence — CWV + crawl discovery */}
      {liveEvidence ? (
        <div className="ss-report-panel border-b border-white/10 px-5 py-6 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                Live evidence · Core Web Vitals
              </p>
              <p className="mt-1 max-w-2xl text-sm text-white/60">
                Mobile performance plus robots.txt, XML sitemap, and /llms.txt probes.
              </p>
            </div>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                liveEvidence.mode === "live"
                  ? "border-[#22C55E]/40 bg-[#22C55E]/15 text-[#86EFAC]"
                  : "border-white/15 bg-white/5 text-white/55"
              }`}
            >
              {liveEvidence.mode === "live"
                ? "Live probes"
                : "Sample / demo probes"}
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Perf score",
                value:
                  liveEvidence.performance.performanceScore != null
                    ? `${liveEvidence.performance.performanceScore}`
                    : "—",
                hint: "Mobile PageSpeed",
              },
              {
                label: "LCP",
                value:
                  liveEvidence.performance.lcpMs != null
                    ? `${liveEvidence.performance.lcpMs}ms`
                    : "—",
                hint: liveEvidence.performance.lcpRating,
              },
              {
                label: "INP",
                value:
                  liveEvidence.performance.inpMs != null
                    ? `${liveEvidence.performance.inpMs}ms`
                    : "—",
                hint: liveEvidence.performance.inpRating,
              },
              {
                label: "CLS",
                value:
                  liveEvidence.performance.cls != null
                    ? String(liveEvidence.performance.cls)
                    : "—",
                hint: liveEvidence.performance.clsRating,
              },
            ].map((metric) => (
              <div key={metric.label} className="ss-score-kpi">
                <p className="ss-score-kpi-label">{metric.label}</p>
                <p className="ss-score-kpi-value !text-2xl">{metric.value}</p>
                <p className="ss-score-kpi-hint capitalize">
                  {metric.hint.replace(/-/g, " ")}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {[
              {
                label: "robots.txt",
                ok: liveEvidence.robots.found,
                detail: liveEvidence.robots.found
                  ? `HTTP ${liveEvidence.robots.status ?? "ok"}`
                  : "Missing / unreachable",
              },
              {
                label: "XML sitemap",
                ok: liveEvidence.sitemap.found,
                detail: liveEvidence.sitemap.found
                  ? `HTTP ${liveEvidence.sitemap.status ?? "ok"}`
                  : "Missing / invalid",
              },
              {
                label: "/llms.txt",
                ok: liveEvidence.llmsTxt.found,
                detail: liveEvidence.llmsTxt.found
                  ? `${liveEvidence.llmsTxt.bytes} bytes`
                  : "Missing / empty",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-xl border px-3 py-2.5 ${
                  item.ok
                    ? "border-[#22C55E]/30 bg-[#22C55E]/10"
                    : "border-amber-300/30 bg-amber-400/10"
                }`}
              >
                <p className="text-xs font-semibold text-white">
                  {item.label}{" "}
                  <span className="font-bold">
                    {item.ok ? "· found" : "· gap"}
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-white/55">{item.detail}</p>
              </div>
            ))}
          </div>

          {liveEvidence.pageAssets ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  Internal links
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {liveEvidence.pageAssets.brokenInternal.length} broken ·{" "}
                  {liveEvidence.pageAssets.linksChecked} checked
                </p>
                {liveEvidence.pageAssets.brokenInternal.length ? (
                  <ul className="mt-2 space-y-1 text-[11px] text-white/55">
                    {liveEvidence.pageAssets.brokenInternal
                      .slice(0, 3)
                      .map((link) => (
                        <li key={link.url} className="truncate">
                          {link.status ?? "fail"} · {link.url}
                        </li>
                      ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[11px] text-[#86EFAC]">
                    No broken same-host links in the sample.
                  </p>
                )}
              </div>
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  Images
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {liveEvidence.pageAssets.missingAltCount} missing alt ·{" "}
                  {liveEvidence.pageAssets.lazyLcpRiskCount} lazy-LCP risk
                </p>
                <p className="mt-2 text-[11px] text-white/55">
                  {liveEvidence.pageAssets.images.length} images scanned ·{" "}
                  {liveEvidence.pageAssets.missingDimensionsCount} missing
                  dimensions · mode {liveEvidence.pageAssets.mode}
                </p>
              </div>
            </div>
          ) : null}

          {liveEvidence.pageSnapshot ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-white/12 bg-white/[0.04]">
              <div className="grid gap-0 lg:grid-cols-[220px_1fr]">
                <div className="flex min-h-[120px] items-center justify-center border-b border-white/10 bg-white/[0.03] text-xs text-white/45 lg:border-b-0 lg:border-r">
                  {liveEvidence.pageSnapshot.ogImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={liveEvidence.pageSnapshot.ogImage}
                      alt=""
                      className="h-full max-h-40 w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="px-4 text-center">
                      No og:image — title/H1 proof only
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                    Page snapshot
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {liveEvidence.pageSnapshot.title || "(no title)"}
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    H1: {liveEvidence.pageSnapshot.h1 || "—"}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs text-white/55">
                    {liveEvidence.pageSnapshot.description || "—"}
                  </p>
                  <p className="mt-2 text-[10px] text-white/40">
                    {liveEvidence.pageSnapshot.note}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {liveEvidence.miniCrawl ? (
            <div className="mt-4 rounded-xl border border-white/12 bg-white/[0.04] p-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                Mini-crawl (sitemap · up to 12 URLs)
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {liveEvidence.miniCrawl.pagesBroken} broken ·{" "}
                {liveEvidence.miniCrawl.pagesOk} OK ·{" "}
                {liveEvidence.miniCrawl.pagesChecked} checked
              </p>
              {liveEvidence.miniCrawl.pages.length ? (
                <ul className="mt-2 max-h-28 space-y-1 overflow-y-auto text-[11px] text-white/55">
                  {liveEvidence.miniCrawl.pages.slice(0, 8).map((page) => (
                    <li key={page.url} className="truncate">
                      <span
                        className={
                          page.ok ? "text-[#86EFAC]" : "text-amber-200"
                        }
                      >
                        {page.status ?? "fail"}
                      </span>{" "}
                      · {page.url}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[11px] text-white/55">
                  No sitemap URLs available for mini-crawl.
                </p>
              )}
            </div>
          ) : null}

          {liveEvidence.pageSignals ? (
            <div className="mt-4 grid gap-3 lg:grid-cols-3">
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  Security headers
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-white">
                  {liveEvidence.pageSignals.securityScore}
                  <span className="text-sm font-semibold text-white/45">
                    /100
                  </span>
                </p>
                <ul className="mt-2 space-y-1 text-[11px] text-white/55">
                  {liveEvidence.pageSignals.securityHeaders.map((h) => (
                    <li key={h.id}>
                      {h.present ? "✓" : "·"} {h.name}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  Indexability
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {liveEvidence.pageSignals.indexability.noindex
                    ? "noindex set"
                    : "Indexable (no noindex)"}
                </p>
                <p className="mt-2 break-all text-[11px] text-white/55">
                  Canonical:{" "}
                  {liveEvidence.pageSignals.indexability.canonical || "missing"}
                </p>
                <p className="mt-1 text-[11px] text-white/55">
                  Hreflang:{" "}
                  {liveEvidence.pageSignals.indexability.hreflangCount || 0}{" "}
                  tags
                </p>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  Content
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-white">
                  {liveEvidence.pageSignals.content.wordCount}
                  <span className="text-sm font-semibold text-white/45">
                    {" "}
                    words
                  </span>
                </p>
                <p className="mt-2 text-[11px] text-white/55">
                  Text/HTML ratio{" "}
                  {liveEvidence.pageSignals.content.textToHtmlRatio}
                  {liveEvidence.pageSignals.content.thinContent
                    ? " · thin content flag"
                    : ""}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {pagePreview ? <SerpSocialPreview preview={pagePreview} /> : null}

      <div className="ss-report-panel border-b border-white/10 px-5 py-5 sm:px-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { key: "all" as const, label: "Problems", value: String(issues.length) },
            {
              key: "error" as const,
              label: "Errors",
              value: String(counts.error),
            },
            {
              key: "warning" as const,
              label: "Warnings",
              value: String(counts.warning),
            },
            {
              key: "notice" as const,
              label: "Notices",
              value: String(counts.notice),
            },
          ].map((metric) => (
            <button
              key={metric.label}
              type="button"
              onClick={() =>
                setFilter(metric.key === filter ? "all" : metric.key)
              }
              className={`rounded-xl border px-4 py-3 text-left transition-colors print:pointer-events-none ${
                filter === metric.key
                  ? "border-[#5EEAD4]/45 bg-[#5EEAD4]/10"
                  : "border-white/12 bg-white/[0.04] hover:bg-white/[0.07]"
              }`}
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                {metric.label}
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold tabular-nums tracking-tight text-white">
                {metric.value}
              </p>
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm font-bold text-white">
          {issues.length} problems found — call us for the solution
        </p>
        <p className="mt-1 text-xs text-white/60">
          {freeReportSlogans.vsSoftware}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 print:hidden">
          <a
            href={companyContact.phoneHref}
            className="inline-flex h-11 items-center rounded-md bg-white px-4 text-sm font-semibold text-[#0B1220]"
          >
            Call {companyContact.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-md border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white"
          >
            {freeReportSlogans.ctaContact}
          </Link>
          <a
            href={`mailto:${companyContact.email}`}
            className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-sky-300 hover:text-sky-200"
          >
            {companyContact.email}
          </a>
        </div>
      </div>

      <div className="ss-report-light bg-white text-[#0B1220]">

      {/* Fix these first */}
      {fixFirst.length > 0 ? (
        <div className="border-b border-[#E6EDF7] px-5 py-5 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7C94]">
            Fix these first
          </p>
          <p className="mt-1 text-sm text-[#4A5B73]">
            Ranked by severity so you know what matters most before you call.
          </p>
          <ol className="mt-4 space-y-2">
            {fixFirst.map((issue, index) => (
              <li
                key={`fix-${issue.id}`}
                className="flex flex-wrap items-start gap-3 rounded-lg border border-[#E6EDF7] bg-[#FCFDFE] px-3 py-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0B1220] text-[11px] font-bold text-white">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#0B1220]">
                      {issue.title}
                    </span>
                    <span
                      className={`rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase ${SEVERITY_TONE[severityOf(issue)]}`}
                    >
                      {SEVERITY_LABEL[severityOf(issue)]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A5B73]">
                    {issue.freeSummary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {/* What’s working */}
      {passedChecks.length > 0 ? (
        <div className="border-b border-[#E6EDF7] bg-[#F3FBF6] px-5 py-5 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
            What you&apos;re already doing well
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {passedChecks.map((item) => (
              <li
                key={item.id}
                className="rounded-md border border-emerald-100 bg-white px-3 py-2.5"
              >
                <p className="text-sm font-semibold text-[#0B1220]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[#4A5B73]">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="space-y-3 p-4 sm:p-5">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7C94]">
          Full problem list
        </p>
        {SEVERITY_ORDER.filter(
          (sev) =>
            (filter === "all" || filter === sev) &&
            visible.some((i) => severityOf(i) === sev),
        ).map((sev) => (
          <div key={sev} className="space-y-3">
            <div className="flex items-center gap-2 pt-1">
              <span
                className={`rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${SEVERITY_TONE[sev]}`}
              >
                {SEVERITY_LABEL[sev]}
              </span>
              <span className="font-mono text-[11px] text-[#6B7C94]">
                {counts[sev]}
              </span>
            </div>
            {visible
              .filter((i) => severityOf(i) === sev)
              .map((issue) => (
                <article
                  key={issue.id}
                  className="rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-4 sm:p-5"
                >
                  <h3 className="text-base font-bold tracking-tight text-[#0B1220]">
                    {issue.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {issue.freeSummary}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#008CA3]">
                    Why it matters: {issue.rankingImpact}
                  </p>
                  <div className="mt-4 rounded-md border border-[#D7E0EE] bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#008CA3]">
                      What to fix
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#0B1220]">
                      {issue.unlockedFixText}
                    </p>
                    <p className="mt-3 text-xs text-[#4A5B73] print:hidden">
                      Need this done for you?{" "}
                      <a
                        href={companyContact.phoneHref}
                        className="font-semibold text-[#008CA3] hover:underline"
                      >
                        Call {companyContact.phone}
                      </a>
                      {" · "}
                      <Link
                        href="/contact"
                        className="font-semibold text-[#008CA3] hover:underline"
                      >
                        Contact ShelfSEO
                      </Link>
                    </p>
                  </div>
                </article>
              ))}
          </div>
        ))}

        {visible.length === 0 ? (
          <p className="rounded-md border border-[#D7E0EE] bg-[#F8FAFD] px-4 py-6 text-center text-sm text-[#4A5B73]">
            No issues in this filter. Switch filters or re-scan.
          </p>
        ) : null}
      </div>
      </div>
    </div>
  );
}
