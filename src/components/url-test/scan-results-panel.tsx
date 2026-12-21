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

const SEVERITY_LABEL: Record<ReportSeverity, string> = {
  error: "Errors",
  warning: "Warnings",
  notice: "Notices",
};

const SEVERITY_TONE: Record<ReportSeverity, string> = {
  error: "border-rose-400/40 bg-rose-500/15 text-rose-100",
  warning: "border-amber-300/40 bg-amber-400/15 text-amber-100",
  notice: "border-sky-300/40 bg-sky-400/15 text-sky-100",
};

const ISSUE_PREVIEW = 8;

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
  const [openIssueId, setOpenIssueId] = useState<string | null>(null);
  const [showAllIssues, setShowAllIssues] = useState(false);
  const [showDeepProbes, setShowDeepProbes] = useState(false);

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
  const listed = showAllIssues ? visible : visible.slice(0, ISSUE_PREVIEW);
  const hiddenCount = Math.max(0, visible.length - listed.length);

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
      const share = new URL("/free-seo-checker", window.location.origin);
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
                {isSampleMode ? "Sample mode" : "Live crawl"}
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
                {liveEvidence.performance.mode === "live"
                  ? "Mobile PageSpeed plus robots.txt, XML sitemap, and /llms.txt probes."
                  : liveEvidence.performance.summary}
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

          {(liveEvidence.pageAssets ||
            liveEvidence.pageSnapshot ||
            liveEvidence.miniCrawl ||
            liveEvidence.pageSignals) && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowDeepProbes((v) => !v)}
                className="inline-flex min-h-9 items-center rounded-md border border-white/15 bg-white/5 px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70"
              >
                {showDeepProbes ? "Hide deep probes" : "Show deep probes"}
              </button>
            </div>
          )}

          {showDeepProbes ? (
            <>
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
                  </div>
                  <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                      Images
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {liveEvidence.pageAssets.missingAltCount} missing alt ·{" "}
                      {liveEvidence.pageAssets.lazyLcpRiskCount} lazy-LCP risk
                    </p>
                  </div>
                </div>
              ) : null}

              {liveEvidence.pageSignals ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                      Security
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-white">
                      {liveEvidence.pageSignals.securityScore}
                      <span className="text-sm text-white/45">/100</span>
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                      Indexability
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {liveEvidence.pageSignals.indexability.noindex
                        ? "noindex set"
                        : "Indexable"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                      Content
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-white">
                      {liveEvidence.pageSignals.content.wordCount}
                      <span className="text-sm text-white/45"> words</span>
                    </p>
                  </div>
                </div>
              ) : null}

              {liveEvidence.miniCrawl ? (
                <div className="mt-4 rounded-xl border border-white/12 bg-white/[0.04] p-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                    Mini-crawl
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {liveEvidence.miniCrawl.pagesBroken} broken ·{" "}
                    {liveEvidence.miniCrawl.pagesOk} OK ·{" "}
                    {liveEvidence.miniCrawl.pagesChecked} checked
                  </p>
                </div>
              ) : null}
            </>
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
              onClick={() => {
                setFilter(metric.key === filter ? "all" : metric.key);
                setShowAllIssues(false);
                setOpenIssueId(null);
              }}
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

      {/* Priority queue + compact problem console */}
      <div className="ss-report-panel px-5 py-6 sm:px-6">
        {fixFirst.length > 0 ? (
          <div className="mb-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
              Priority queue · fix these first
            </p>
            <ol className="mt-3 space-y-2">
              {fixFirst.map((issue, index) => (
                <li
                  key={`fix-${issue.id}`}
                  className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 font-mono text-[11px] font-bold text-[#93C5FD]">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {issue.title}
                      </span>
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${SEVERITY_TONE[severityOf(issue)]}`}
                      >
                        {SEVERITY_LABEL[severityOf(issue)]}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-white/55">
                      {issue.freeSummary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {passedChecks.length > 0 ? (
          <div className="mb-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86EFAC]">
              Passing signals
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {passedChecks.slice(0, 6).map((item) => (
                <span
                  key={item.id}
                  className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-1 text-[11px] text-[#86EFAC]"
                  title={item.detail}
                >
                  {item.title}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              Problem console
            </p>
            <p className="mt-1 text-xs text-white/50">
              Tap a row for the fix note. Call ShelfSEO to ship it.
            </p>
          </div>
          <p className="font-mono text-[11px] text-white/40">
            Showing {listed.length}/{visible.length}
          </p>
        </div>

        <div className="mt-3 space-y-2">
          {listed.map((issue) => {
            const open = openIssueId === issue.id;
            const sev = severityOf(issue);
            return (
              <article
                key={issue.id}
                className="overflow-hidden rounded-xl border border-white/12 bg-white/[0.03]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIssueId((id) => (id === issue.id ? null : issue.id))
                  }
                  className="flex w-full items-start gap-3 px-3 py-3 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <span
                    className={`mt-0.5 rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${SEVERITY_TONE[sev]}`}
                  >
                    {sev}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">
                      {issue.title}
                    </span>
                    {!open ? (
                      <span className="mt-0.5 block line-clamp-1 text-xs text-white/50">
                        {issue.freeSummary}
                      </span>
                    ) : null}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wide text-white/35">
                    {open ? "Close" : "Open"}
                  </span>
                </button>
                {open ? (
                  <div className="space-y-2 border-t border-white/10 px-3 py-3">
                    <p className="text-sm text-white/70">{issue.freeSummary}</p>
                    <p className="text-xs text-[#93C5FD]">
                      Why it matters: {issue.rankingImpact}
                    </p>
                    <div className="rounded-lg border border-white/12 bg-black/20 p-3">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
                        Fix note
                      </p>
                      <p className="mt-1.5 text-sm text-white/85">
                        {issue.unlockedFixText}
                      </p>
                      <p className="mt-2 text-xs text-white/50 print:hidden">
                        Need this done?{" "}
                        <a
                          href={companyContact.phoneHref}
                          className="font-semibold text-[#93C5FD] hover:underline"
                        >
                          Call {companyContact.phone}
                        </a>
                      </p>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}

          {visible.length === 0 ? (
            <p className="rounded-xl border border-white/12 bg-white/[0.03] px-4 py-6 text-center text-sm text-white/55">
              No issues in this filter. Switch filters or re-scan.
            </p>
          ) : null}
        </div>

        {hiddenCount > 0 ? (
          <button
            type="button"
            onClick={() => setShowAllIssues(true)}
            className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-white sm:w-auto sm:px-5"
          >
            Show {hiddenCount} more problems
          </button>
        ) : null}
        {showAllIssues && visible.length > ISSUE_PREVIEW ? (
          <button
            type="button"
            onClick={() => setShowAllIssues(false)}
            className="mt-3 inline-flex min-h-9 items-center text-xs font-semibold text-white/55 hover:text-white"
          >
            Show fewer
          </button>
        ) : null}
      </div>
    </div>
  );
}
