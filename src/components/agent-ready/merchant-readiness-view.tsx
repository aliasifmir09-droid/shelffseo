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

  return (
    <div className="rounded-2xl border border-[#1E5631]/20 bg-[#F5EFE2] p-6 text-[#1A1A1A]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E5631]/15 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block rounded-full bg-[#1E5631] px-3 py-1 text-xs font-semibold text-white">
              No-Code SEO & Readiness Mode
            </span>
            {sampleMode ? (
              <span className="inline-block rounded-full border border-[#C98A1E]/40 bg-[#FDF3DC] px-3 py-1 text-xs font-semibold text-[#7A4F01]">
                Sample / preview scan
              </span>
            ) : null}
            {!unlockFixes ? (
              <span className="inline-block rounded-full border border-[#1E5631]/25 bg-white px-3 py-1 text-xs font-semibold text-[#1E5631]">
                Problems free · fixes on subscribe
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold">
            How Ready Your Store Is for Search & AI Shopping
          </h2>
          <p className="mt-1 text-sm text-[#3F3F3F]">
            Review what shoppers and AI agents see on your page in plain
            English—no coding required.
          </p>
          <p className="mt-1 break-all text-xs text-[#5A5A5A]">{url}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[#1E5631]/20 bg-white px-4 py-2.5 text-right">
            <div className="text-[11px] font-medium uppercase tracking-wide text-[#5A5A5A]">
              Readiness Score
            </div>
            <div className="text-2xl font-bold text-[#1E5631]">{score}/100</div>
          </div>
          <div
            className={`rounded-xl border px-4 py-2.5 text-xs font-semibold ${
              agentCanBuy
                ? "border-[#1E5631]/30 bg-[#E6F2EA] text-[#1E5631]"
                : "border-[#C93B3B]/35 bg-[#FDECEC] text-[#8E1D1D]"
            }`}
          >
            {agentCanBuy ? "AI Can Complete Checkout" : "AI Checkout Needs Setup"}
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {findings.map((item) => {
          const isOpen = showTechDetailsId === item.id;
          const badgeClasses =
            item.status === "pass"
              ? "bg-[#E6F2EA] text-[#1E5631] border-[#1E5631]/30"
              : item.status === "warn"
                ? "bg-[#FDF3DC] text-[#7A4F01] border-[#C98A1E]/40"
                : "bg-[#FDECEC] text-[#8E1D1D] border-[#C93B3B]/35";

          const statusText =
            item.status === "pass"
              ? "Good"
              : item.status === "warn"
                ? "Needs Attention"
                : "Action Needed";

          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#1E5631]/15 bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClasses}`}
                  >
                    {statusText}
                  </span>
                  <span className="text-xs font-semibold text-[#1E5631]">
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
                          className="rounded-lg border border-[#1E5631] bg-[#F5EFE2] px-3 py-1.5 text-xs font-semibold text-[#1E5631] transition hover:bg-[#EAE0CA]"
                        >
                          {copiedId === item.id
                            ? "Copied Dev Brief"
                            : "Copy Fix for Developer"}
                        </button>

                        {item.patchId && onOpenDeveloperDiff ? (
                          <button
                            type="button"
                            onClick={() => onOpenDeveloperDiff(item.patchId!)}
                            className="rounded-lg bg-[#1E5631] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#164024]"
                          >
                            Developer Code Diff
                          </button>
                        ) : null}
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestSubscribe?.()}
                        className="rounded-lg border border-[#1E5631]/30 bg-[#F5EFE2] px-3 py-1.5 text-xs font-semibold text-[#1E5631] transition hover:bg-[#EAE0CA]"
                      >
                        Unlock fix
                      </button>
                    )}
                  </div>
                ) : null}
              </div>

              <h3 className="mt-3 text-base font-bold text-[#1A1A1A]">
                {item.plainTitle}
              </h3>
              <p className="mt-1 text-sm text-[#3F3F3F]">
                {item.plainExplanation}
              </p>

              <div className="mt-3 rounded-lg bg-[#F5EFE2]/70 p-3 text-xs text-[#222222]">
                <span className="font-semibold text-[#1E5631]">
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
                  className="text-xs font-medium text-[#555555] underline hover:text-[#1A1A1A]"
                >
                  {isOpen
                    ? "Hide developer technical note"
                    : "Show developer technical note"}
                </button>

                {isOpen ? (
                  <div className="mt-2 rounded-lg border border-black/10 bg-[#FAFAFA] p-3 text-xs text-[#333333]">
                    <p>
                      <span className="font-semibold">Evidence:</span>{" "}
                      {item.technicalEvidence}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold">Code action:</span>{" "}
                      {item.technicalFix}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
