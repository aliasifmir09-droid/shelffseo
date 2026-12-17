"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import type { ReportSeverity } from "@/lib/url-test/map-scan-issues";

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
  isSubscribed: boolean;
  isSampleMode?: boolean;
  onSubscribeClick: () => void;
  onRescanClick?: () => void;
  onSendToBuilder?: (issue: ScanIssueItem) => void;
  issues: ScanIssueItem[];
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
  isSubscribed,
  isSampleMode = true,
  onSubscribeClick,
  onRescanClick,
  onSendToBuilder,
  issues,
}: ScanResultsPanelProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [resolvedIds, setResolvedIds] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<ReportSeverity | "all">("all");

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard may be blocked.
    }
  }

  function toggleResolved(id: string) {
    setResolvedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const counts = useMemo(() => {
    const next = { error: 0, warning: 0, notice: 0 };
    for (const issue of issues) {
      next[severityOf(issue)] += 1;
    }
    return next;
  }, [issues]);

  const openCount = issues.filter(
    (issue) => !(resolvedIds[issue.id] ?? issue.isResolved),
  ).length;

  const visible = issues.filter((issue) =>
    filter === "all" ? true : severityOf(issue) === filter,
  );

  const healthLabel =
    score >= 80 ? "Strong" : score >= 55 ? "Needs work" : "Critical gaps";

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7E0EE] bg-white text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6EDF7] bg-[#F8FAFD] px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#00B8D4] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#04131A]">
              Free SEO report
            </span>
            {isSampleMode ? (
              <span className="rounded-md border border-[#D7E0EE] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4A5B73]">
                Sample mode
              </span>
            ) : (
              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                Live SEO API
              </span>
            )}
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight">
            Site health score · {healthLabel}
          </h2>
          <p className="mt-1 break-all font-mono text-[11px] text-[#6B7C94]">
            {url}
          </p>
          <p className="mt-2 max-w-xl text-sm text-[#4A5B73]">
            {freeReportSlogans.vsSoftware}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="min-w-[120px] rounded-lg border border-[#D7E0EE] bg-white px-4 py-2.5 text-right">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              SEO score
            </div>
            <div className="text-3xl font-bold tabular-nums text-[#008CA3]">
              {score}
              <span className="text-sm font-semibold text-[#6B7C94]">/100</span>
            </div>
          </div>
          {onRescanClick ? (
            <button
              type="button"
              onClick={onRescanClick}
              className="rounded-md border border-[#D7E0EE] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0B1220] hover:border-[#00B8D4]"
            >
              Re-scan
            </button>
          ) : null}
        </div>
      </div>

      {/* Severity strip: Errors / Warnings / Notices */}
      <div className="grid grid-cols-2 gap-px border-b border-[#E6EDF7] bg-[#E6EDF7] sm:grid-cols-5">
        {[
          { key: "all" as const, label: "Issues open", value: String(openCount) },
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
          {
            key: "all" as const,
            label: "Total",
            value: String(issues.length),
            static: true,
          },
        ].map((metric, idx) => (
          <button
            key={`${metric.label}-${idx}`}
            type="button"
            disabled={"static" in metric && metric.static}
            onClick={() => {
              if ("static" in metric && metric.static) return;
              setFilter(metric.key === filter ? "all" : metric.key);
            }}
            className={`bg-white px-4 py-3 text-left transition-colors ${
              filter === metric.key && !("static" in metric && metric.static)
                ? "ring-2 ring-inset ring-[#00B8D4]"
                : "hover:bg-[#F8FAFD]"
            } ${"static" in metric && metric.static ? "cursor-default" : ""}`}
          >
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              {metric.label}
            </p>
            <p className="mt-0.5 text-lg font-bold tabular-nums tracking-tight">
              {metric.value}
            </p>
          </button>
        ))}
      </div>

      {/* Dual conversion CTAs — websites + SEO */}
      <div className="border-b border-[#E6EDF7] bg-[#0B1220] px-5 py-5 sm:px-6">
        <p className="text-sm font-bold text-white">
          {counts.error + counts.warning} ranking problems found — we can fix
          them
        </p>
        <p className="mt-1 text-xs text-white/60">
          {freeReportSlogans.support}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/seo"
            className="inline-flex h-11 items-center rounded-md bg-white px-4 text-sm font-semibold text-[#0B1220]"
          >
            {freeReportSlogans.ctaSeo}
          </Link>
          <Link
            href="/websites/starter"
            className="inline-flex h-11 items-center rounded-md border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white"
          >
            {freeReportSlogans.ctaWebsite}
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-sky-300 hover:text-sky-200"
          >
            Talk to ShelfSEO
          </Link>
          {!isSubscribed ? (
            <button
              type="button"
              onClick={onSubscribeClick}
              className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-white/55 hover:text-white"
            >
              Unlock DIY fix steps
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-3 p-4 sm:p-5">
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
              .map((issue) => {
                const done = Boolean(resolvedIds[issue.id] ?? issue.isResolved);
                return (
                  <article
                    key={issue.id}
                    className="rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-base font-bold tracking-tight text-[#0B1220]">
                        {issue.title}
                      </h3>
                      {isSubscribed ? (
                        <button
                          type="button"
                          onClick={() => toggleResolved(issue.id)}
                          className={`rounded-md border px-3 py-1 text-xs font-semibold ${
                            done
                              ? "border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]"
                              : "border-[#D7E0EE] bg-white text-[#4A5B73]"
                          }`}
                        >
                          {done ? "Marked applied" : "Mark fix applied"}
                        </button>
                      ) : null}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {issue.freeSummary}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[#008CA3]">
                      Why it matters: {issue.rankingImpact}
                    </p>

                    {!isSubscribed ? (
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-dashed border-[#7AD4E4] bg-[#F0FBFD] p-3.5">
                        <div className="text-xs text-[#0B1220]">
                          <span className="font-bold text-[#008CA3]">
                            Fix path:{" "}
                          </span>
                          {issue.aiFixPreview}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Link
                            href="/contact"
                            className="rounded-md bg-[#0B1220] px-3 py-1.5 text-xs font-bold text-white"
                          >
                            Have us fix it
                          </Link>
                          <button
                            type="button"
                            onClick={onSubscribeClick}
                            className="rounded-md border border-[#D7E0EE] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220]"
                          >
                            DIY steps
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 rounded-md border border-[#D7E0EE] bg-white p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-[#008CA3]">
                            Guided fix
                          </span>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(issue.id, issue.unlockedFixText)
                              }
                              className="rounded-md border border-[#D7E0EE] bg-white px-2.5 py-1 text-xs font-semibold text-[#0B1220] hover:border-[#00B8D4]"
                            >
                              {copiedId === issue.id ? "Copied" : "Copy fix"}
                            </button>
                            {onSendToBuilder ? (
                              <button
                                type="button"
                                onClick={() => onSendToBuilder(issue)}
                                className="rounded-md bg-[#0B1220] px-2.5 py-1 text-xs font-semibold text-[#7AD4E4] hover:bg-[#152036]"
                              >
                                Send to builder
                              </button>
                            ) : null}
                          </div>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#0B1220]">
                          {issue.unlockedFixText}
                        </p>
                        <p className="mt-2 text-xs text-[#6B7C94]">
                          <span className="font-semibold text-[#4A5B73]">
                            Developer note:
                          </span>{" "}
                          {issue.unlockedDevNote}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
          </div>
        ))}

        {visible.length === 0 ? (
          <p className="rounded-md border border-[#D7E0EE] bg-[#F8FAFD] px-4 py-6 text-center text-sm text-[#4A5B73]">
            No issues in this severity. Switch filters or re-scan.
          </p>
        ) : null}
      </div>
    </div>
  );
}
