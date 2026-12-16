"use client";

import { useState, useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { AgentRunResult } from "@/lib/agent/run-prompt";
import type { AuditResult, CodePatch } from "@/lib/audit/types";
import { cn } from "@/lib/utils";

const PRESETS = [
  "Add Product JSON-LD and Python validator for Meridian — zero hallucination",
  "Fix metadata + internal links for waterproof trail running shoes",
  "Full auto: schema, meta, links, and Python URL audit checklist",
] as const;

export function AgentPrompt({
  autoApply,
  onAutoApplyChange,
  onResult,
}: {
  autoApply: boolean;
  onAutoApplyChange: (value: boolean) => void;
  onResult: (result: AgentRunResult) => void;
}) {
  const [prompt, setPrompt] = useState<string>(PRESETS[0]);
  const [last, setLast] = useState<AgentRunResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function run() {
    setError(null);
    startTransition(async () => {
      try {
        const targetKeyword = /waterproof trail/i.test(prompt)
          ? "waterproof trail running shoes"
          : undefined;

        const res = await fetch("/api/agent/run", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            autoApply,
            targetKeyword: targetKeyword || undefined,
          }),
        });
        if (!res.ok) throw new Error(`Agent failed (${res.status})`);
        const data = (await res.json()) as AgentRunResult;
        setLast(data);
        onResult(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Agent failed");
      }
    });
  }

  return (
    <div className="border-b border-[#D7E0EE] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold tracking-tight text-[#0B1220]">
            Auto agent prompt
          </p>
          <p className="text-xs text-[#6B7C94]">
            TypeScript storefront edits + Python helpers from one prompt
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-xs text-[#4A5B73]">
          <input
            type="checkbox"
            checked={autoApply}
            onChange={(e) => onAutoApplyChange(e.target.checked)}
            className="size-3.5 accent-[#00B8D4]"
          />
          Auto-approve artifacts
        </label>
      </div>

      <Textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="mt-3 min-h-20 rounded-md border-[#D7E0EE] bg-[#F8FAFD] font-mono text-xs text-[#0B1220] focus-visible:border-[#00B8D4]"
        placeholder="e.g. Add Product schema and a Python validator…"
      />

      <div className="mt-2 flex flex-wrap gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setPrompt(preset)}
            className="rounded-md border border-[#D7E0EE] bg-[#F8FAFD] px-2 py-1 text-[10px] text-[#4A5B73] hover:border-[#00B8D4] hover:text-[#0B1220]"
          >
            {preset.slice(0, 42)}…
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          className="rounded-md bg-[#00B8D4] text-[#04131A] hover:bg-[#33CBE0]"
          onClick={run}
          disabled={isPending || !prompt.trim()}
        >
          {isPending ? "Running agent…" : autoApply ? "Run auto agent" : "Plan agent run"}
        </Button>
        {last ? (
          <Badge
            variant="outline"
            className="border-[#D7E0EE] font-mono text-[10px] text-[#4A5B73]"
          >
            {last.mode} · {last.artifacts.length} artifacts · {last.source}
          </Badge>
        ) : null}
      </div>

      {error ? (
        <p className="mt-2 text-xs text-red-700">{error}</p>
      ) : null}

      {last ? (
        <div className="mt-3 space-y-2">
          <p className="text-xs text-[#6B7C94]">{last.message}</p>
          <ol className="space-y-1">
            {last.plan.map((step) => (
              <li key={step} className="flex gap-2 text-xs text-[#0B1220]/80">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#00B8D4]" />
                {step}
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-1">
            {last.artifacts.map((a) => (
              <span
                key={a.id}
                className={cn(
                  "rounded-md border px-2 py-0.5 font-mono text-[10px]",
                  a.kind === "python"
                    ? "border-[#D7E0EE] bg-[#F8FAFD] text-[#4A5B73]"
                    : "border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]",
                )}
              >
                {a.kind} · {a.path.split("/").pop()} · {a.status}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function mergeAgentIntoAudit(
  audit: AuditResult | null,
  result: AgentRunResult,
): AuditResult {
  const patches: CodePatch[] = result.patches.map((p) => ({ ...p }));
  const pythonAsPatches: CodePatch[] = result.artifacts
    .filter((a) => a.kind === "python")
    .map((a) => ({
      id: a.id,
      filePath: a.path,
      title: a.title,
      rationale: "Python helper generated by ShelfSEO auto agent — ground-truth safe.",
      groundedFields: a.groundedFields,
      before: a.before || "# (new file)\n",
      after: a.after,
      status: a.status,
    }));

  if (!audit) {
    return {
      id: result.id,
      createdAt: new Date().toISOString(),
      productSlug: "meridian-trail-running-shoe",
      productName: "Meridian Trail Running Shoe",
      targetKeyword: "waterproof trail running shoes",
      source: "sample",
      estimatedCostCents: 0,
      keywords: [],
      serp: [],
      geo: [],
      issues: [],
      patches: [...patches, ...pythonAsPatches],
      plan: result.plan.map((label, i) => ({
        id: `ap${i}`,
        label,
        status: "done" as const,
      })),
    };
  }

  const byId = new Map<string, CodePatch>();
  for (const p of audit.patches) byId.set(p.id, p);
  for (const p of [...patches, ...pythonAsPatches]) byId.set(p.id, p);

  return {
    ...audit,
    patches: Array.from(byId.values()),
    plan: result.plan.map((label, i) => ({
      id: `ap${i}`,
      label,
      status: "done" as const,
    })),
  };
}
