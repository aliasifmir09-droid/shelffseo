"use client";

import { useState } from "react";

export interface CodeDiffFile {
  path: string;
  language: string;
  beforeCode: string;
  afterCode: string;
  todos: string[];
}

interface CursorStyleBuilderStudioProps {
  files: CodeDiffFile[];
  isSampleMode?: boolean;
  initialPrompt?: string;
  onGeneratePatch: (prompt: string) => void;
  onRequestDeploy: (selectedFilePath: string) => void;
}

export function CursorStyleBuilderStudio({
  files,
  isSampleMode = true,
  initialPrompt = "Build a high-converting product landing section, add Product JSON-LD, and prepare a /.well-known/ucp starter.",
  onGeneratePatch,
  onRequestDeploy,
}: CursorStyleBuilderStudioProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"diff" | "preview">("diff");
  const [autoApprove, setAutoApprove] = useState(false);

  const activeFile = files[selectedIndex] ?? files[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    onGeneratePatch(prompt.trim());
  }

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D14] text-white shadow-2xl">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#111522] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-[#10B981]/15 px-2.5 py-1 text-xs font-bold tracking-wide text-[#34D399]">
            0–100 SITE &amp; CODE STUDIO
          </span>
          {isSampleMode ? (
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#A5B0C8]">
              Sample Mode
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-white/10 bg-[#0B0D14] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode("diff")}
              className={`rounded-md px-3 py-1 font-semibold transition ${
                viewMode === "diff"
                  ? "bg-[#10B981] text-[#05120D]"
                  : "text-[#B8C0D4] hover:text-white"
              }`}
            >
              Code Diff
            </button>
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`rounded-md px-3 py-1 font-semibold transition ${
                viewMode === "preview"
                  ? "bg-[#10B981] text-[#05120D]"
                  : "text-[#B8C0D4] hover:text-white"
              }`}
            >
              Live Preview
            </button>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#0B0D14] px-3 py-1.5 text-xs">
            <input
              type="checkbox"
              checked={autoApprove}
              onChange={(e) => setAutoApprove(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#10B981]"
            />
            <span className="text-[#D4DAE8]">Auto-approve</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-[#9AA5BE]">
              {autoApprove ? "ON" : "OFF (Default)"}
            </span>
          </label>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-12">
        <div className="min-h-0 overflow-y-auto border-b border-white/10 p-5 lg:col-span-4 lg:border-r lg:border-b-0">
          <form onSubmit={handleSubmit} className="space-y-3">
            <label
              htmlFor="studio-prompt"
              className="block text-xs font-semibold uppercase tracking-wider text-[#34D399]"
            >
              Build, Code or SEO Prompt
            </label>
            <textarea
              id="studio-prompt"
              rows={5}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#121726] p-3 text-sm text-white placeholder-[#78829A] focus:border-[#10B981] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#10B981] px-4 py-2.5 text-xs font-bold text-[#05120D] transition hover:bg-[#34D399]"
            >
              Generate Changes &amp; Preview
            </button>
          </form>

          <div className="mt-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#9AA5BE]">
              Generated / Modified Files
            </div>
            <div className="mt-2.5 space-y-1.5">
              {files.map((file, idx) => (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                    idx === selectedIndex
                      ? "border-[#10B981]/60 bg-[#10B981]/10 text-white"
                      : "border-white/10 bg-[#121726]/60 text-[#B8C0D4] hover:border-white/25"
                  }`}
                >
                  <span className="truncate font-mono">{file.path}</span>
                  <span className="ml-2 shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase text-[#A5B0C8]">
                    {file.language}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="min-h-0 overflow-y-auto p-5 lg:col-span-8">
          {activeFile ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs text-[#34D399]">
                    {activeFile.path}
                  </div>
                  <h3 className="mt-0.5 text-base font-bold text-white">
                    {viewMode === "diff"
                      ? "Review Before vs. After Changes"
                      : "Interactive Storefront & Readiness Preview"}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestDeploy(activeFile.path)}
                  className="rounded-xl border border-[#10B981] bg-[#10B981]/15 px-4 py-2 text-xs font-semibold text-[#34D399] transition hover:bg-[#10B981] hover:text-[#05120D]"
                >
                  Review &amp; Approve Deploy
                </button>
              </div>

              {viewMode === "diff" ? (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-red-400/20 bg-[#141118] p-3.5">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-red-300">
                      Before
                    </div>
                    <pre className="max-h-[48vh] overflow-auto whitespace-pre-wrap break-all font-mono text-xs leading-relaxed text-[#D8C7CC]">
                      <code>{activeFile.beforeCode}</code>
                    </pre>
                  </div>

                  <div className="rounded-xl border border-[#10B981]/25 bg-[#0E1815] p-3.5">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#34D399]">
                      After
                    </div>
                    <pre className="max-h-[48vh] overflow-auto whitespace-pre-wrap break-all font-mono text-xs leading-relaxed text-[#D5F5E6]">
                      <code>{activeFile.afterCode}</code>
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-white/15 bg-[#121726] p-5">
                  <div className="rounded-lg border border-white/10 bg-[#0B0D14] p-5">
                    <div className="text-xs uppercase tracking-widest text-[#34D399]">
                      Preview Canvas · Modern SEO &amp; Agent Ready
                    </div>
                    <h4 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold text-white">
                      Built for Speed, Search &amp; AI Shoppers
                    </h4>
                    <p className="mt-2 max-w-xl text-sm text-[#B8C0D4]">
                      Clean product specs, structured data, and clear store
                      policies rendered cleanly before live deployment.
                      {isSampleMode
                        ? " Sample preview — live APIs turn on when secrets are bound."
                        : null}
                    </p>
                    <div className="mt-4 grid gap-2 sm:grid-cols-3">
                      <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-[#B8C0D4]">
                        Product JSON-LD bound to catalog props
                      </div>
                      <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-[#B8C0D4]">
                        /.well-known/ucp readiness scaffold
                      </div>
                      <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-[#B8C0D4]">
                        Shipping &amp; return copy without invented keys
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeFile.todos.length > 0 ? (
                <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    TODO Guardrails Before Production
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-amber-100">
                    {activeFile.todos.map((todo) => (
                      <li key={todo}>{todo}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {!autoApprove ? (
                <p className="text-[11px] text-[#8D96AE]">
                  Auto-approve is OFF. Diffs stay reviewable; production deploy
                  always needs an explicit approval step.
                </p>
              ) : (
                <p className="text-[11px] text-amber-200/90">
                  Auto-approve ON for safe file scaffolds only — secrets,
                  payment handlers, and live deploy still require TODOs /
                  human approval.
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-[#9AA5BE]">
              Generate a prompt to create reviewable before/after patches.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
