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
    <section className="rounded-2xl border border-[#1E5631]/20 bg-[#F5EFE2] p-5 text-[#1A1A1A] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E5631]/15 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1E5631] px-3 py-1 text-xs font-semibold text-white">
              Autopilot Agent • Prompt to Deploy
            </span>
            {isSampleMode ? (
              <span className="rounded-full border border-[#1E5631]/30 bg-white px-2.5 py-0.5 text-xs text-[#3F3F3F]">
                Sample Simulation Mode
              </span>
            ) : null}
            {!canRunAutopilot ? (
              <span className="rounded-full border border-[#C98A1E]/40 bg-[#FDF3DC] px-2.5 py-0.5 text-xs font-semibold text-[#7A4F01]">
                Subscribe to run
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 text-xl font-bold">
            One Prompt Across Code, Python, SEO & Deployment
          </h2>
          <p className="mt-1 text-sm text-[#3F3F3F]">
            Describe what you want built or fixed. The agent executes steps in
            order and pauses before live deployment.
          </p>
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#1E5631]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A]">
          <input
            type="checkbox"
            checked={autoApproveSafeSteps}
            onChange={(e) => setAutoApproveSafeSteps(e.target.checked)}
            className="h-4 w-4 accent-[#1E5631]"
          />
          <span>Auto-approve</span>
          <span className="rounded bg-[#F5EFE2] px-1.5 py-0.5 text-[10px] uppercase text-[#5A5A5A]">
            {autoApproveSafeSteps ? "ON" : "OFF (Default)"}
          </span>
        </label>
      </div>

      {!canRunAutopilot ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1E5631]/25 bg-white p-4">
          <p className="max-w-xl text-sm text-[#3F3F3F]">
            Free visitors run a URL scan first. Multi-step Autopilot, AI fixes,
            and deploy approval unlock after subscribe (or sample preview).
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {isSampleMode ? (
              <button
                type="button"
                onClick={() => onRequestSubscribe?.()}
                className="rounded-xl bg-[#1E5631] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#164024]"
              >
                Unlock sample Autopilot
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onRequestSubscribe?.()}
                className="rounded-xl bg-[#1E5631] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#164024]"
              >
                Subscribe to unlock
              </button>
            )}
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <label
          htmlFor="autopilot-prompt"
          className="block text-xs font-bold uppercase tracking-wide text-[#1E5631]"
        >
          Your Prompt
        </label>
        <textarea
          id="autopilot-prompt"
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Create a landing page, fix structured data & UCP readiness, run a Python audit script, and prepare deploy..."
          className="w-full rounded-xl border border-[#1E5631]/25 bg-white p-3.5 text-sm text-[#1A1A1A] focus:border-[#1E5631] focus:outline-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#555555]">
            Production deploys and missing secrets/payment keys always require
            explicit review or `TODO` markers.
          </span>
          <button
            type="submit"
            className="rounded-xl bg-[#1E5631] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#164024]"
          >
            Run Autopilot Plan
          </button>
        </div>
      </form>

      <div className="mt-6 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wide text-[#1E5631]">
          Execution & Deploy Log
        </div>

        {steps.map((step, index) => {
          const badgeStyle =
            step.state === "done"
              ? "bg-[#E6F2EA] text-[#1E5631] border-[#1E5631]/30"
              : step.state === "running"
                ? "bg-[#E8F1FC] text-[#184E8A] border-[#184E8A]/30"
                : step.state === "awaiting_approval"
                  ? "bg-[#FDF3DC] text-[#7A4F01] border-[#C98A1E]/40"
                  : step.state === "todo"
                    ? "bg-[#FDECEC] text-[#8E1D1D] border-[#C93B3B]/35"
                    : "bg-white text-[#555555] border-black/15";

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
              className="rounded-xl border border-[#1E5631]/15 bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#5A5A5A]">
                    0{index + 1}
                  </span>
                  <span className="rounded-md bg-[#F5EFE2] px-2.5 py-0.5 text-xs font-semibold text-[#1E5631]">
                    {domainLabel(step.domain)}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                  >
                    {statusLabel}
                  </span>
                </div>

                {step.state === "awaiting_approval" ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRejectDeploy(step.id)}
                      className="rounded-lg border border-black/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#333333] hover:bg-[#F5EFE2]"
                    >
                      Hold Deploy
                    </button>
                    <button
                      type="button"
                      onClick={() => onApproveDeploy(step.id)}
                      className="rounded-lg bg-[#1E5631] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#164024]"
                    >
                      Approve & Deploy
                    </button>
                  </div>
                ) : null}
              </div>

              <h3 className="mt-2 text-sm font-bold text-[#1A1A1A]">
                {step.title}
              </h3>
              <p className="mt-1 text-xs text-[#3F3F3F]">{step.detail}</p>

              {step.previewUrl ? (
                <p className="mt-1.5 text-xs font-medium text-[#1E5631]">
                  Preview target: {step.previewUrl}
                </p>
              ) : null}

              {step.todoNote ? (
                <div className="mt-2.5 rounded-lg border border-dashed border-[#C98A1E] bg-[#FDF9EE] p-2.5 text-xs text-[#5C3D04]">
                  <span className="font-bold">TODO:</span> {step.todoNote}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
