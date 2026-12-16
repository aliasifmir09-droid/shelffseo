"use client";

import { useState } from "react";

export interface ZeroCodeSeoFix {
  id: string;
  title: string;
  category:
    | "Search & AI Visibility"
    | "Product & Policy Clarity"
    | "Agent / UCP Readiness";
  impact: "High Impact" | "Medium Impact";
  plainEnglishWhy: string;
  stepsNoCode: string[];
  readyCopyText: string;
  estimatedScoreLift: number;
  builderPromptHandoff: string;
}

interface ZeroCodeSeoFixCardsProps {
  fixes: ZeroCodeSeoFix[];
  isSubscribed: boolean;
  isSampleMode?: boolean;
  onUnlockSubscribe: () => void;
  onSendToBuilder: (builderPrompt: string, fixTitle: string) => void;
  onMarkApplied: (fixId: string, lift: number) => void;
}

export function ZeroCodeSeoFixCards({
  fixes,
  isSubscribed,
  isSampleMode = true,
  onUnlockSubscribe,
  onSendToBuilder,
  onMarkApplied,
}: ZeroCodeSeoFixCardsProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be blocked — still show brief feedback.
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  }

  function handleApplyClick(fix: ZeroCodeSeoFix) {
    if (appliedIds[fix.id]) return;
    setAppliedIds((prev) => ({ ...prev, [fix.id]: true }));
    onMarkApplied(fix.id, fix.estimatedScoreLift);
  }

  return (
    <section className="rounded-2xl border border-[#1E5631]/20 bg-[#F5EFE2] p-5 text-[#1A1A1A] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E5631]/15 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1E5631] px-3 py-1 text-xs font-semibold text-white">
              Store Owner (No-Code)
            </span>
            {isSampleMode ? (
              <span className="rounded-full border border-[#1E5631]/25 bg-white px-2.5 py-0.5 text-xs text-[#4A4A4A]">
                Sample Mode
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold">
            Plain-English SEO &amp; AI Visibility Fixes
          </h2>
          <p className="mt-1 text-sm text-[#3F3F3F]">
            Follow step-by-step actions with zero coding—or send technical
            fixes straight to the Code Studio.
          </p>
        </div>

        {!isSubscribed ? (
          <button
            type="button"
            onClick={onUnlockSubscribe}
            className="rounded-xl bg-[#1E5631] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#164024]"
          >
            Subscribe to Unlock AI Fixes
          </button>
        ) : null}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
        {fixes.map((fix) => {
          const isApplied = Boolean(appliedIds[fix.id]);

          return (
            <article
              key={fix.id}
              className="flex flex-col justify-between rounded-xl border border-[#1E5631]/15 bg-white p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#F5EFE2] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E5631]">
                    {fix.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-[#1E5631]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#333333]">
                      {fix.impact}
                    </span>
                    <span className="rounded-full bg-[#E6F2EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E5631]">
                      +{fix.estimatedScoreLift} pts
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#1A1A1A]">
                  {fix.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3F3F3F]">
                  {fix.plainEnglishWhy}
                </p>

                {!isSubscribed ? (
                  <div className="mt-4 rounded-xl border border-dashed border-[#1E5631]/35 bg-[#F5EFE2]/60 p-4">
                    <p className="text-xs font-semibold text-[#1A1A1A]">
                      Step-by-step fix &amp; ready-to-paste copy are locked on
                      free scan.
                    </p>
                    <button
                      type="button"
                      onClick={onUnlockSubscribe}
                      className="mt-2.5 rounded-lg bg-[#1E5631] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#164024]"
                    >
                      Unlock Fix &amp; Copy Text
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#1E5631]">
                        Steps (No Code Needed)
                      </div>
                      <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs text-[#2B2B2B]">
                        {fix.stepsNoCode.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-lg border border-[#1E5631]/15 bg-[#F5EFE2]/70 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#1E5631]">
                          Ready-to-Use Copy
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(fix.id, fix.readyCopyText)}
                          className="rounded border border-[#1E5631]/25 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1E5631] hover:bg-[#EAE0CA]"
                        >
                          {copiedId === fix.id ? "Copied" : "Copy"}
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-[#1A1A1A]">
                        {fix.readyCopyText}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {isSubscribed ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSendToBuilder(fix.builderPromptHandoff, fix.title)
                    }
                    className="rounded-lg border border-[#1E5631]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E5631] hover:bg-[#F5EFE2]"
                  >
                    Send to Code Studio →
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApplyClick(fix)}
                    disabled={isApplied}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      isApplied
                        ? "bg-[#E6F2EA] text-[#1E5631]"
                        : "bg-[#1E5631] text-white hover:bg-[#164024]"
                    }`}
                  >
                    {isApplied ? "Marked Applied" : "Mark Done & Re-Score"}
                  </button>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
