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
    <section className="overflow-hidden rounded-lg border border-[#D7E0EE] bg-white text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EDF7] bg-[#0B1220] px-5 py-4 sm:px-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#00B8D4] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#04131A]">
              Store Owner (No-Code)
            </span>
            {isSampleMode ? (
              <span className="rounded-md border border-[#2A3A52] bg-[#152036] px-2.5 py-0.5 text-[11px] font-semibold text-[#7AD4E4]">
                Sample Mode
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-white">
            Plain-English SEO &amp; AI Visibility Fixes
          </h2>
          <p className="mt-1 text-sm text-[#9AA8BC]">
            Follow step-by-step actions with zero coding—or send technical
            fixes straight to the Code Studio.
          </p>
        </div>

        {!isSubscribed ? (
          <button
            type="button"
            onClick={onUnlockSubscribe}
            className="rounded-md bg-[#00B8D4] px-4 py-2.5 text-xs font-bold text-[#04131A] transition hover:bg-[#33CBE0]"
          >
            Subscribe to Unlock AI Fixes
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2 sm:p-6">
        {fixes.map((fix) => {
          const isApplied = Boolean(appliedIds[fix.id]);

          return (
            <article
              key={fix.id}
              className="flex flex-col justify-between rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0B1220] px-2 py-0.5 font-mono text-[10px] font-bold text-[#7AD4E4]">
                    {fix.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-[#D7E0EE] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#4A5B73]">
                      {fix.impact}
                    </span>
                    <span className="rounded-md border border-[#99E6F0] bg-[#E6FAFD] px-2.5 py-0.5 text-[11px] font-semibold text-[#008CA3]">
                      +{fix.estimatedScoreLift} pts
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 text-base font-bold tracking-tight text-[#0B1220]">
                  {fix.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5B73]">
                  {fix.plainEnglishWhy}
                </p>

                {!isSubscribed ? (
                  <div className="mt-4 rounded-lg border border-dashed border-[#7AD4E4] bg-[#F0FBFD] p-4">
                    <p className="text-xs font-semibold text-[#0B1220]">
                      Step-by-step fix &amp; ready-to-paste copy are locked on
                      free scan.
                    </p>
                    <button
                      type="button"
                      onClick={onUnlockSubscribe}
                      className="mt-2.5 rounded-md bg-[#00B8D4] px-3.5 py-1.5 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
                    >
                      Unlock Fix &amp; Copy Text
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
                        Steps (No Code Needed)
                      </div>
                      <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs text-[#0B1220]">
                        {fix.stepsNoCode.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-md border border-[#D7E0EE] bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
                          Ready-to-Use Copy
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(fix.id, fix.readyCopyText)}
                          className="rounded-md border border-[#D7E0EE] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0B1220] hover:border-[#00B8D4]"
                        >
                          {copiedId === fix.id ? "Copied" : "Copy"}
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-[#0B1220]">
                        {fix.readyCopyText}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {isSubscribed ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EDF7] pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSendToBuilder(fix.builderPromptHandoff, fix.title)
                    }
                    className="rounded-md border border-[#D7E0EE] bg-white px-3 py-1.5 text-xs font-semibold text-[#008CA3] hover:border-[#00B8D4]"
                  >
                    Send to Code Studio →
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApplyClick(fix)}
                    disabled={isApplied}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                      isApplied
                        ? "border border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]"
                        : "bg-[#00B8D4] text-[#04131A] hover:bg-[#33CBE0]"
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
