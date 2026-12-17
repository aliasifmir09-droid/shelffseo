"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { companyContact } from "@/lib/content/company-contact";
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
  isSampleMode?: boolean;
  onRescanClick?: () => void;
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
  isSampleMode = true,
  onRescanClick,
  issues,
}: ScanResultsPanelProps) {
  const [filter, setFilter] = useState<ReportSeverity | "all">("all");

  const counts = useMemo(() => {
    const next = { error: 0, warning: 0, notice: 0 };
    for (const issue of issues) {
      next[severityOf(issue)] += 1;
    }
    return next;
  }, [issues]);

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
              Free full report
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
            Your website problems · {healthLabel}
          </h2>
          <p className="mt-1 break-all font-mono text-[11px] text-[#6B7C94]">
            {url}
          </p>
          <p className="mt-2 max-w-xl text-sm text-[#4A5B73]">
            Full free report below. For the solution, call ShelfSEO.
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

      <div className="grid grid-cols-2 gap-px border-b border-[#E6EDF7] bg-[#E6EDF7] sm:grid-cols-4">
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
            className={`bg-white px-4 py-3 text-left transition-colors hover:bg-[#F8FAFD] ${
              filter === metric.key ? "ring-2 ring-inset ring-[#00B8D4]" : ""
            }`}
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

      <div className="border-b border-[#E6EDF7] bg-[#0B1220] px-5 py-5 sm:px-6">
        <p className="text-sm font-bold text-white">
          {issues.length} problems found — call us for the solution
        </p>
        <p className="mt-1 text-xs text-white/60">
          {freeReportSlogans.vsSoftware}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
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
                    <p className="mt-3 text-xs text-[#4A5B73]">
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
  );
}
