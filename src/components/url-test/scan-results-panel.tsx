"use client";

import { useState } from "react";

export interface ScanIssueItem {
  id: string;
  title: string;
  rankingImpact: string;
  freeSummary: string;
  aiFixPreview: string;
  unlockedFixText: string;
  unlockedDevNote: string;
  isResolved?: boolean;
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

  const openCount = issues.filter(
    (issue) => !(resolvedIds[issue.id] ?? issue.isResolved),
  ).length;

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7E0EE] bg-white text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6EDF7] bg-[#F8FAFD] px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#00B8D4] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#04131A]">
              {isSubscribed
                ? "Subscribed · fixes unlocked"
                : "Free scan · issues found"}
            </span>
            {isSampleMode ? (
              <span className="rounded-md border border-[#D7E0EE] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4A5B73]">
                Sample mode
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight">
            What&apos;s holding back rankings on this page
          </h2>
          <p className="mt-1 break-all font-mono text-[11px] text-[#6B7C94]">
            {url}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="min-w-[112px] rounded-lg border border-[#D7E0EE] bg-white px-4 py-2.5 text-right">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              Readiness
            </div>
            <div className="text-2xl font-bold tabular-nums text-[#008CA3]">
              {score}
              <span className="text-sm font-semibold text-[#6B7C94]">/100</span>
            </div>
          </div>
          {isSubscribed && onRescanClick ? (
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
          { label: "Issues open", value: String(openCount) },
          { label: "Issues total", value: String(issues.length) },
          {
            label: "Mode",
            value: isSampleMode ? "Sample" : "Live",
          },
          {
            label: "Access",
            value: isSubscribed ? "Unlocked" : "Free",
          },
        ].map((metric) => (
          <div key={metric.label} className="bg-white px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              {metric.label}
            </p>
            <p className="mt-0.5 text-lg font-bold tabular-nums tracking-tight">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {!isSubscribed ? (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EDF7] bg-[#F0FBFD] px-5 py-4 sm:px-6">
          <div>
            <p className="text-sm font-bold text-[#0B1220]">
              {issues.length} ranking & readiness problems — AI fixes ready
            </p>
            <p className="mt-0.5 text-xs text-[#4A5B73]">
              Subscribe for step-by-step fixes, Autopilot, and reviewable code
              diffs.
            </p>
          </div>
          <button
            type="button"
            onClick={onSubscribeClick}
            className="rounded-md bg-[#00B8D4] px-4 py-2.5 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
          >
            Subscribe to unlock AI fixes
          </button>
        </div>
      ) : null}

      <div className="space-y-3 p-4 sm:p-5">
        {issues.map((issue) => {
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
                      Locked AI solution:{" "}
                    </span>
                    {issue.aiFixPreview}
                  </div>
                  <button
                    type="button"
                    onClick={onSubscribeClick}
                    className="rounded-md bg-[#00B8D4] px-3 py-1.5 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
                  >
                    Unlock fix
                  </button>
                </div>
              ) : (
                <div className="mt-4 rounded-md border border-[#D7E0EE] bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-[#008CA3]">
                      AI-generated fix · no coding required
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
    </div>
  );
}
