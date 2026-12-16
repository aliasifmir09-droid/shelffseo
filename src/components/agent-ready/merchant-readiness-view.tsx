"use client";

import { useState } from "react";

export type CheckCategory =
  | "access"
  | "protocol"
  | "payments"
  | "policies"
  | "catalog"
  | "checkout";

export type CheckStatus = "pass" | "warn" | "fail";

export interface ReadinessFinding {
  id: string;
  category: CheckCategory;
  status: CheckStatus;
  severity: "low" | "medium" | "high";
  plainTitle: string;
  plainExplanation: string;
  merchantAction: string;
  technicalEvidence: string;
  technicalFix: string;
  patchId?: string | null;
}

interface MerchantReadinessViewProps {
  url: string;
  score: number;
  agentCanBuy: boolean;
  findings: ReadinessFinding[];
  /** When false, hide copy/diff actions (free scan — fixes gated). */
  unlockFixes?: boolean;
  sampleMode?: boolean;
  onOpenDeveloperDiff?: (patchId: string) => void;
  onRequestSubscribe?: () => void;
}

function getCategoryLabel(category: CheckCategory): string {
  switch (category) {
    case "access":
      return "Search & AI Bot Access";
    case "protocol":
      return "Agent Checkout Setup (UCP)";
    case "payments":
      return "Payment & Trust Readiness";
    case "policies":
      return "Shipping & Return Clarity";
    case "catalog":
      return "Product Info & Search Schema";
    case "checkout":
      return "Cart & Order Readiness";
  }
}

export function MerchantReadinessView({
  url,
  score,
  agentCanBuy,
  findings,
  unlockFixes = true,
  sampleMode = false,
  onOpenDeveloperDiff,
  onRequestSubscribe,
}: MerchantReadinessViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showTechDetailsId, setShowTechDetailsId] = useState<string | null>(
    null,
  );

  async function handleCopyDevBrief(item: ReadinessFinding) {
    const brief = [
      `ShelfSEO Fix Request — ${url}`,
      `Issue: ${item.plainTitle} (${item.status.toUpperCase()}, ${item.severity})`,
      `What needs to change: ${item.merchantAction}`,
      `Technical check: ${item.technicalEvidence}`,
      `Developer fix: ${item.technicalFix}`,
      item.patchId
        ? `Workspace Patch ID: ${item.patchId}`
        : "Workspace Patch ID: None yet",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(brief);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard may be blocked; ignore quietly.
    }
  }

  const passCount = findings.filter((f) => f.status === "pass").length;
  const warnCount = findings.filter((f) => f.status === "warn").length;
  const failCount = findings.filter((f) => f.status === "fail").length;

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7E0EE] bg-white text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6EDF7] bg-[#F8FAFD] px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#00B8D4] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#04131A]">
              No-Code SEO & Readiness Mode
            </span>
            {sampleMode ? (
              <span className="rounded-md border border-[#D7E0EE] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4A5B73]">
                Sample / preview scan
              </span>
            ) : null}
            {!unlockFixes ? (
              <span className="rounded-md border border-[#00B8D4]/40 bg-[#E6F9FC] px-2.5 py-1 text-[11px] font-semibold text-[#008CA3]">
                Problems free · fixes on subscribe
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight">
            How Ready Your Store Is for Search & AI Shopping
          </h2>
          <p className="mt-1 text-sm text-[#4A5B73]">
            Review what shoppers and AI agents see on your page in plain
            English—no coding required.
          </p>
          <p className="mt-1 break-all font-mono text-[11px] text-[#6B7C94]">
            {url}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="min-w-[112px] rounded-lg border border-[#D7E0EE] bg-white px-4 py-2.5 text-right">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              Readiness Score
            </div>
            <div className="text-2xl font-bold tabular-nums text-[#008CA3]">
              {score}
              <span className="text-sm font-semibold text-[#6B7C94]">/100</span>
            </div>
          </div>
          <div
            className={`rounded-lg border px-4 py-2.5 text-xs font-semibold ${
              agentCanBuy
                ? "border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]"
                : "border-[#D7E0EE] bg-white text-[#0B1220]"
            }`}
          >
            {agentCanBuy ? "AI Can Complete Checkout" : "AI Checkout Needs Setup"}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px border-b border-[#E6EDF7] bg-[#E6EDF7] sm:grid-cols-4">
        {[
          { label: "Findings", value: String(findings.length) },
          { label: "Passing", value: String(passCount) },
          { label: "Review", value: String(warnCount) },
          { label: "Action", value: String(failCount) },
        ].map((metric) => (
          <div key={metric.label} className="bg-white px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              {metric.label}
            </p>
            <p className="mt-0.5 text-lg font-bold tabular-nums tracking-tight text-[#0B1220]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        {findings.map((item) => {
          const isOpen = showTechDetailsId === item.id;
          const badgeClasses =
            item.status === "pass"
              ? "border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]"
              : item.status === "warn"
                ? "border-[#D7E0EE] bg-white text-[#0B1220]"
                : "border-[#C5D3E8] bg-[#F4F7FB] text-[#0B1220]";

          const statusText =
            item.status === "pass"
              ? "Good"
              : item.status === "warn"
                ? "Review"
                : "Action Needed";

          return (
            <article
              key={item.id}
              className="rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClasses}`}
                  >
                    {statusText}
                  </span>
                  <span className="text-xs font-semibold text-[#008CA3]">
                    {getCategoryLabel(item.category)}
                  </span>
                </div>

                {item.status !== "pass" ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {unlockFixes ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleCopyDevBrief(item)}
                          className="rounded-md border border-[#D7E0EE] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] transition hover:border-[#00B8D4]"
                        >
                          {copiedId === item.id
                            ? "Copied Dev Brief"
                            : "Copy Fix for Developer"}
                        </button>

                        {item.patchId && onOpenDeveloperDiff ? (
                          <button
                            type="button"
                            onClick={() => onOpenDeveloperDiff(item.patchId!)}
                            className="rounded-md bg-[#00B8D4] px-3 py-1.5 text-xs font-bold text-[#04131A] transition hover:bg-[#33CBE0]"
                          >
                            Developer Code Diff
                          </button>
                        ) : null}
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestSubscribe?.()}
                        className="rounded-md bg-[#00B8D4] px-3 py-1.5 text-xs font-bold text-[#04131A] transition hover:bg-[#33CBE0]"
                      >
                        Unlock fix
                      </button>
                    )}
                  </div>
                ) : null}
              </div>

              <h3 className="mt-3 text-base font-bold tracking-tight text-[#0B1220]">
                {item.plainTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A5B73]">
                {item.plainExplanation}
              </p>

              <div className="mt-3 rounded-md border border-[#D7E0EE] bg-white p-3 text-xs text-[#0B1220]">
                <span className="font-semibold text-[#008CA3]">
                  What you should do:{" "}
                </span>
                {item.merchantAction}
              </div>

              <div className="mt-3">
                <button
                  type="button"
                  onClick={() =>
                    setShowTechDetailsId(isOpen ? null : item.id)
                  }
                  className="text-xs font-medium text-[#4A5B73] underline underline-offset-2 hover:text-[#0B1220]"
                >
                  {isOpen
                    ? "Hide developer technical note"
                    : "Show developer technical note"}
                </button>

                {isOpen ? (
                  <div className="mt-2 rounded-md border border-[#D7E0EE] bg-[#F8FAFD] p-3 font-mono text-[11px] text-[#4A5B73]">
                    <p>
                      <span className="font-semibold text-[#0B1220]">
                        Evidence:
                      </span>{" "}
                      {item.technicalEvidence}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold text-[#0B1220]">
                        Code action:
                      </span>{" "}
                      {item.technicalFix}
                    </p>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
