"use client";

import { useState } from "react";

export type StepDomain = "python" | "code" | "seo" | "deploy";
export type StepState =
  | "pending"
  | "running"
  | "done"
  | "awaiting_approval"
  | "todo";

export interface AutopilotStep {
  id: string;
  domain: StepDomain;
  title: string;
  detail: string;
  state: StepState;
  todoNote?: string;
  previewUrl?: string;
}

interface AutopilotRunnerPanelProps {
  initialPrompt?: string;
  steps: AutopilotStep[];
  isSampleMode?: boolean;
  /** Free visitors can see the panel but must unlock to run multi-step autopilot. */
  canRunAutopilot?: boolean;
  onRequestSubscribe?: () => void;
  onRunPrompt: (prompt: string, autoApproveSafeSteps: boolean) => void;
  onApproveDeploy: (stepId: string) => void;
  onRejectDeploy: (stepId: string) => void;
}

function domainLabel(domain: StepDomain): string {
  switch (domain) {
    case "python":
      return "Python / Scripts";
    case "code":
      return "Site & Code";
    case "seo":
      return "SEO & Agent Readiness";
    case "deploy":
      return "Deploy";
  }
}

export function AutopilotRunnerPanel({
  initialPrompt = "Build a modern product landing page, fix SEO/JSON-LD/UCP gaps, run a check script, and deploy a preview.",
  steps,
  isSampleMode = true,
  canRunAutopilot = true,
  onRequestSubscribe,
  onRunPrompt,
  onApproveDeploy,
  onRejectDeploy,
}: AutopilotRunnerPanelProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [autoApproveSafeSteps, setAutoApproveSafeSteps] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    if (!canRunAutopilot) {
      onRequestSubscribe?.();
      return;
    }
    onRunPrompt(prompt.trim(), autoApproveSafeSteps);
  }

  return (
    <section className="overflow-hidden rounded-lg border border-[#D7E0EE] bg-white text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6EDF7] bg-[#0B1220] px-5 py-4 sm:px-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#00B8D4] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#04131A]">
              Autopilot Agent • Prompt to Deploy
            </span>
            {isSampleMode ? (
              <span className="rounded-md border border-[#2A3A52] bg-[#152036] px-2.5 py-0.5 text-[11px] font-semibold text-[#7AD4E4]">
                Sample Simulation Mode
              </span>
            ) : null}
            {!canRunAutopilot ? (
              <span className="rounded-md border border-[#00B8D4]/40 bg-[#0A1A1E] px-2.5 py-0.5 text-[11px] font-semibold text-[#00B8D4]">
                Subscribe to run
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-white">
            One Prompt Across Code, Python, SEO & Deployment
          </h2>
          <p className="mt-1 text-sm text-[#9AA8BC]">
            Describe what you want built or fixed. The agent executes steps in
            order and pauses before live deployment.
          </p>
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-md border border-[#2A3A52] bg-[#152036] px-3.5 py-2 text-xs font-semibold text-[#E8EEF8]">
          <input
            type="checkbox"
            checked={autoApproveSafeSteps}
            onChange={(e) => setAutoApproveSafeSteps(e.target.checked)}
            className="h-4 w-4 accent-[#00B8D4]"
          />
          <span>Auto-approve</span>
          <span className="rounded-md bg-[#0B1220] px-1.5 py-0.5 text-[10px] uppercase text-[#7AD4E4]">
            {autoApproveSafeSteps ? "ON" : "OFF (Default)"}
          </span>
        </label>
      </div>

      <div className="p-5 sm:p-6">
        {!canRunAutopilot ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D7E0EE] bg-[#F8FAFD] p-4">
            <p className="max-w-xl text-sm text-[#4A5B73]">
              Free visitors run a URL scan first. Multi-step Autopilot, AI fixes,
              and deploy approval unlock after subscribe (or sample preview).
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {isSampleMode ? (
                <button
                  type="button"
                  onClick={() => onRequestSubscribe?.()}
                  className="rounded-md bg-[#00B8D4] px-4 py-2.5 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
                >
                  Unlock sample Autopilot
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onRequestSubscribe?.()}
                  className="rounded-md bg-[#00B8D4] px-4 py-2.5 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
                >
                  Subscribe to unlock
                </button>
              )}
            </div>
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className={`space-y-3 ${!canRunAutopilot ? "mt-4" : ""}`}
        >
          <label
            htmlFor="autopilot-prompt"
            className="block text-[11px] font-bold uppercase tracking-wide text-[#008CA3]"
          >
            Your Prompt
          </label>
          <textarea
            id="autopilot-prompt"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Create a landing page, fix structured data & UCP readiness, run a Python audit script, and prepare deploy..."
            className="w-full rounded-md border border-[#D7E0EE] bg-white p-3.5 text-sm text-[#0B1220] placeholder:text-[#8A9BB3] focus:border-[#00B8D4] focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#6B7C94]">
              Production deploys and missing secrets/payment keys always require
              explicit review or `TODO` markers.
            </span>
            <button
              type="submit"
              className="rounded-md bg-[#00B8D4] px-5 py-2.5 text-xs font-bold text-[#04131A] transition hover:bg-[#33CBE0]"
            >
              Run Autopilot Plan
            </button>
          </div>
        </form>

        <div className="mt-6 space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
            Execution & Deploy Log
          </div>

          {steps.map((step, index) => {
            const badgeStyle =
              step.state === "done"
                ? "bg-[#E6FAFD] text-[#008CA3] border-[#99E6F0]"
                : step.state === "running"
                  ? "bg-[#E8F1FC] text-[#184E8A] border-[#184E8A]/30"
                  : step.state === "awaiting_approval"
                    ? "bg-[#FFF8EB] text-[#8A5A00] border-[#E8C56A]/50"
                    : step.state === "todo"
                      ? "bg-[#FDECEC] text-[#8E1D1D] border-[#C93B3B]/35"
                      : "bg-[#F8FAFD] text-[#6B7C94] border-[#D7E0EE]";

            const statusLabel =
              step.state === "done"
                ? "Completed"
                : step.state === "running"
                  ? "Running..."
                  : step.state === "awaiting_approval"
                    ? "Needs Deploy Approval"
                    : step.state === "todo"
                      ? "TODO Required"
                      : "Queued";

            return (
              <div
                key={step.id}
                className="rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#6B7C94]">
                      0{index + 1}
                    </span>
                    <span className="rounded-md bg-[#0B1220] px-2 py-0.5 font-mono text-[10px] font-bold text-[#7AD4E4]">
                      {domainLabel(step.domain)}
                    </span>
                    <span
                      className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  {step.state === "awaiting_approval" ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onRejectDeploy(step.id)}
                        className="rounded-md border border-[#D7E0EE] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] hover:border-[#00B8D4]"
                      >
                        Hold Deploy
                      </button>
                      <button
                        type="button"
                        onClick={() => onApproveDeploy(step.id)}
                        className="rounded-md bg-[#00B8D4] px-3.5 py-1.5 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
                      >
                        Approve & Deploy
                      </button>
                    </div>
                  ) : null}
                </div>

                <h3 className="mt-2 text-sm font-bold text-[#0B1220]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs text-[#4A5B73]">{step.detail}</p>

                {step.previewUrl ? (
                  <p className="mt-1.5 text-xs font-medium text-[#008CA3]">
                    Preview target: {step.previewUrl}
                  </p>
                ) : null}

                {step.todoNote ? (
                  <div className="mt-2.5 rounded-md border border-dashed border-[#7AD4E4] bg-[#F0FBFD] p-2.5 text-xs text-[#0B1220]">
                    <span className="font-bold text-[#008CA3]">TODO:</span>{" "}
                    {step.todoNote}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
