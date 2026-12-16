"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toCodePatches } from "@/lib/agent-ready/patches";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { CodePatch } from "@/lib/audit/types";

function statusClass(status: string) {
  if (status === "pass")
    return "border-[#1E5631]/30 bg-[#dce8df] text-[#1E5631]";
  if (status === "fail") return "border-red-300 bg-red-50 text-red-900";
  if (status === "warn")
    return "border-amber-300 bg-amber-50 text-amber-950";
  return "border-border bg-muted text-foreground";
}

export function AgentReadyPanel({
  report,
  onOpenPatches,
}: {
  report: AgentReadinessReport;
  onOpenPatches?: (patches: CodePatch[]) => void;
}) {
  const checks = report.checks ?? [];
  const patches = report.patches ?? [];
  const blockers = checks.filter(
    (c) =>
      (c.severity === "critical" || c.severity === "high") && c.status === "fail",
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E5631]">
            Agent Readiness ·{" "}
            {(report.protocolTargets ?? ["UCP", "ACP"]).join(" + ")}
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#1A1A1A]">
            Can an AI agent buy here?
          </h2>
          <p className="mt-2 text-sm text-[#5c5a52]">
            {report.agentCanBuy
              ? `Agent can likely complete a purchase on this storefront.`
              : `${blockers.length} blocking issue${blockers.length === 1 ? "" : "s"} prevent a clean AI-agent checkout.`}
          </p>
          <p className="mt-1 font-mono text-xs text-[#5c5a52]">
            {report.url} · mode={report.mode ?? "demo"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#5c5a52]">
            Agent score
          </p>
          <p className="font-[family-name:var(--font-display)] text-5xl font-bold text-[#1E5631]">
            {report.agentReadinessScore ?? 0}
          </p>
          <Badge
            variant="outline"
            className={
              report.agentCanBuy
                ? "mt-1 border-[#1E5631]/30 bg-[#dce8df] text-[#1E5631]"
                : "mt-1 border-red-300 bg-red-50 text-red-900"
            }
          >
            {report.agentCanBuy ? "agentCanBuy: true" : "agentCanBuy: false"}
          </Badge>
        </div>
      </div>

      {blockers.length > 0 ? (
        <div className="rounded-md border border-red-200 bg-red-50/80 p-4">
          <p className="text-sm font-semibold text-red-950">
            {blockers.length} thing{blockers.length === 1 ? "" : "s"} blocking
            agent checkout
          </p>
          <ul className="mt-2 space-y-1 text-sm text-red-900/90">
            {blockers.map((c) => (
              <li key={c.id}>· {c.summary}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <ul className="space-y-3">
        {checks.map((check) => (
          <li
            key={check.id}
            className="rounded-md border border-[#d4cbb8] bg-[#fffcf6] p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className={statusClass(check.status)}>
                {check.status}
              </Badge>
              <Badge variant="outline" className="font-mono text-[10px]">
                {check.pillar}
              </Badge>
              <Badge variant="outline" className="font-mono text-[10px]">
                {check.severity}
              </Badge>
              <span className="font-medium text-[#1A1A1A]">
                {check.summary}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-[#8a8578]">
              {check.evidence}
            </p>
            {check.status !== "pass" ? (
              <p className="mt-2 text-sm text-[#1E5631]">
                Fix: {check.recommendedFix}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      {patches.length > 0 && onOpenPatches ? (
        <div className="rounded-md border border-[#1E5631]/25 bg-[#dce8df]/60 p-4">
          <p className="text-sm font-semibold text-[#1A1A1A]">
            {patches.length} Agent-Ready Diff
            {patches.length === 1 ? "" : "s"} ready
          </p>
          <p className="mt-1 text-sm text-[#5c5a52]">
            Reviewable UCP 2026-01-11 profile, Product JSON-LD, policies, and
            verified-agent allowlist — missing data stays TODO.
          </p>
          <ul className="mt-3 space-y-2">
            {patches.map((p) => (
              <li
                key={p.filePath}
                className="rounded-md border border-[#1E5631]/15 bg-[#fffcf6] px-3 py-2"
              >
                <p className="font-mono text-[11px] text-[#1A1A1A]">
                  {p.action} · {p.filePath}
                </p>
                {(p.boundProps ?? []).length > 0 ? (
                  <p className="mt-1 font-mono text-[10px] text-[#5c5a52]">
                    boundProps: {p.boundProps.join(", ")}
                  </p>
                ) : null}
                {(p.missingDataTodos ?? []).length > 0 ? (
                  <ul className="mt-1 space-y-0.5 text-[11px] text-amber-900">
                    {p.missingDataTodos.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <Button
            className="mt-4 rounded-md bg-[#1E5631] text-[#F5EFE2] hover:bg-[#174528]"
            onClick={() => onOpenPatches(toCodePatches(patches))}
          >
            Open Agent-Ready Diffs in workspace
          </Button>
        </div>
      ) : null}
    </div>
  );
}
