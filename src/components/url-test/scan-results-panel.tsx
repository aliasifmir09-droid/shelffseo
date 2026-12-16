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

  return (
    <div className="rounded-2xl border border-[#1E5631]/20 bg-[#F5EFE2] p-6 text-[#1A1A1A]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E5631]/15 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1E5631] px-3 py-1 text-xs font-semibold text-white">
              {isSubscribed
                ? "Subscribed • AI Fixes Unlocked"
                : "Free Scan • Problems Found"}
            </span>
            {isSampleMode ? (
              <span className="rounded-full border border-[#1E5631]/30 bg-white px-2.5 py-0.5 text-xs text-[#3F3F3F]">
                Sample Preview Mode
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold">
            What Is Holding Back Rankings on Your Page
          </h2>
          <p className="mt-0.5 break-all text-xs text-[#5A5A5A]">{url}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[#1E5631]/20 bg-white px-4 py-2 text-right">
            <div className="text-[11px] uppercase tracking-wide text-[#5A5A5A]">
              Readiness Score
            </div>
            <div className="text-2xl font-bold text-[#1E5631]">{score}/100</div>
          </div>

          {isSubscribed && onRescanClick ? (
            <button
              type="button"
              onClick={onRescanClick}
              className="rounded-xl border border-[#1E5631] bg-white px-4 py-2.5 text-xs font-semibold text-[#1E5631] hover:bg-[#EAE0CA]"
            >
              Re-Scan & Track Growth
            </button>
          ) : null}
        </div>
      </div>

      {!isSubscribed ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1E5631]/25 bg-white p-4">
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">
              {issues.length} ranking & readiness problems found — AI fixes are
              ready to unlock
            </p>
            <p className="text-xs text-[#3F3F3F]">
              Subscribe to unlock AI-generated fixes, step-by-step guidance, and
              ongoing re-checks to help your store rank better.
            </p>
          </div>
          <button
            type="button"
            onClick={onSubscribeClick}
            className="rounded-xl bg-[#1E5631] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#164024]"
          >
            Subscribe to Unlock AI Fixes
          </button>
        </div>
      ) : null}

      <div className="mt-5 space-y-4">
        {issues.map((issue) => {
          const done = Boolean(resolvedIds[issue.id] ?? issue.isResolved);

          return (
            <div
              key={issue.id}
              className="rounded-xl border border-[#1E5631]/15 bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#1A1A1A]">
                  {issue.title}
                </h3>
                {isSubscribed ? (
                  <button
                    type="button"
                    onClick={() => toggleResolved(issue.id)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      done
                        ? "border-[#1E5631]/30 bg-[#E6F2EA] text-[#1E5631]"
                        : "border-black/15 bg-[#F5EFE2] text-[#333333]"
                    }`}
                  >
                    {done ? "Marked Applied" : "Mark Fix Applied"}
                  </button>
                ) : null}
              </div>

              <p className="mt-1.5 text-sm text-[#3F3F3F]">{issue.freeSummary}</p>
              <p className="mt-1.5 text-xs font-medium text-[#1E5631]">
                Why it matters for rankings: {issue.rankingImpact}
              </p>

              {!isSubscribed ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-[#1E5631]/40 bg-[#F5EFE2]/70 p-3.5">
                  <div className="text-xs text-[#222222]">
                    <span className="font-semibold text-[#1E5631]">
                      Locked AI Solution:{" "}
                    </span>
                    {issue.aiFixPreview}
                  </div>
                  <button
                    type="button"
                    onClick={onSubscribeClick}
                    className="rounded-lg bg-[#1E5631] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#164024]"
                  >
                    Unlock Fix
                  </button>
                </div>
              ) : (
                <div className="mt-4 rounded-lg border border-[#1E5631]/20 bg-[#F5EFE2]/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#1E5631]">
                      AI-Generated Fix (No Coding Required)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(issue.id, issue.unlockedFixText)
                        }
                        className="rounded-md border border-[#1E5631] bg-white px-2.5 py-1 text-xs font-semibold text-[#1E5631] hover:bg-[#EAE0CA]"
                      >
                        {copiedId === issue.id ? "Copied Fix" : "Copy Fix"}
                      </button>
                      {onSendToBuilder ? (
                        <button
                          type="button"
                          onClick={() => onSendToBuilder(issue)}
                          className="rounded-md bg-[#0B0D14] px-2.5 py-1 text-xs font-semibold text-[#34D399] hover:bg-[#111522]"
                        >
                          Send Fix to Builder
                        </button>
                      ) : null}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-[#1A1A1A]">
                    {issue.unlockedFixText}
                  </p>
                  <p className="mt-2 text-xs text-[#555555]">
                    <span className="font-semibold">
                      Developer note (optional):
                    </span>{" "}
                    {issue.unlockedDevNote}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
