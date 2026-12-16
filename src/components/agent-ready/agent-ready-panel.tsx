"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toCodePatches } from "@/lib/agent-ready/patches";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { CodePatch } from "@/lib/audit/types";

function statusClass(status: string) {
  if (status === "pass")
    return "border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]";
  if (status === "fail")
    return "border-[#C5D3E8] bg-[#F4F7FB] text-[#0B1220]";
  if (status === "warn")
    return "border-[#D7E0EE] bg-white text-[#0B1220]";
  return "border-[#D7E0EE] bg-white text-[#4A5B73]";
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
  const passCount = checks.filter((c) => c.status === "pass").length;
  const warnCount = checks.filter((c) => c.status === "warn").length;

  return (
    <div className="space-y-6 text-[#0B1220]">
      <div className="overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6EDF7] bg-[#F8FAFD] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
              Agent Readiness ·{" "}
              {(report.protocolTargets ?? ["UCP", "ACP"]).join(" + ")}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0B1220]">
              Can an AI agent buy here?
            </h2>
            <p className="mt-2 text-sm text-[#4A5B73]">
              {report.agentCanBuy
                ? `Agent can likely complete a purchase on this storefront.`
                : `${blockers.length} blocking issue${blockers.length === 1 ? "" : "s"} prevent a clean AI-agent checkout.`}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#6B7C94]">
              {report.url} · mode={report.mode ?? "demo"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              Agent score
            </p>
            <p className="font-[family-name:var(--font-display)] text-5xl font-bold tabular-nums text-[#008CA3]">
              {report.agentReadinessScore ?? 0}
            </p>
            <Badge
              variant="outline"
              className={
                report.agentCanBuy
                  ? "mt-1 border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]"
                  : "mt-1 border-[#D7E0EE] bg-white text-[#0B1220]"
              }
            >
              {report.agentCanBuy ? "agentCanBuy: true" : "agentCanBuy: false"}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px bg-[#E6EDF7] sm:grid-cols-4">
          {[
            { label: "Checks", value: String(checks.length) },
            { label: "Pass", value: String(passCount) },
            { label: "Review", value: String(warnCount) },
            { label: "Blockers", value: String(blockers.length) },
          ].map((metric) => (
            <div key={metric.label} className="bg-white px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
                {metric.label}
              </p>
              <p className="mt-0.5 text-lg font-bold tabular-nums tracking-tight">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {blockers.length > 0 ? (
        <div className="rounded-lg border border-[#D7E0EE] bg-[#F8FAFD] p-4">
          <p className="text-sm font-semibold text-[#0B1220]">
            {blockers.length} thing{blockers.length === 1 ? "" : "s"} blocking
            agent checkout
          </p>
          <ul className="mt-2 space-y-1 text-sm text-[#4A5B73]">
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
            className="rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className={statusClass(check.status)}>
                {check.status}
              </Badge>
              <Badge
                variant="outline"
                className="border-[#D7E0EE] font-mono text-[10px] text-[#4A5B73]"
              >
                {check.pillar}
              </Badge>
              <Badge
                variant="outline"
                className="border-[#D7E0EE] font-mono text-[10px] text-[#4A5B73]"
              >
                {check.severity}
              </Badge>
              <span className="font-medium text-[#0B1220]">{check.summary}</span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-[#6B7C94]">
              {check.evidence}
            </p>
            {check.status !== "pass" ? (
              <p className="mt-2 text-sm text-[#008CA3]">
                Fix: {check.recommendedFix}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      {patches.length > 0 && onOpenPatches ? (
        <div className="rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
          <p className="text-sm font-semibold text-[#0B1220]">
            {patches.length} Agent-Ready Diff
            {patches.length === 1 ? "" : "s"} ready
          </p>
          <p className="mt-1 text-sm text-[#4A5B73]">
            Reviewable UCP 2026-01-11 profile, Product JSON-LD, policies, and
            verified-agent allowlist — missing data stays TODO.
          </p>
          <ul className="mt-3 space-y-2">
            {patches.map((p) => (
              <li
                key={p.filePath}
                className="rounded-md border border-[#D7E0EE] bg-[#F8FAFD] px-3 py-2"
              >
                <p className="font-mono text-[11px] text-[#0B1220]">
                  {p.action} · {p.filePath}
                </p>
                {(p.boundProps ?? []).length > 0 ? (
                  <p className="mt-1 font-mono text-[10px] text-[#6B7C94]">
                    boundProps: {p.boundProps.join(", ")}
                  </p>
                ) : null}
                {(p.missingDataTodos ?? []).length > 0 ? (
                  <ul className="mt-1 space-y-0.5 text-[11px] text-[#4A5B73]">
                    {p.missingDataTodos.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <Button
            className="mt-4 rounded-md bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]"
            onClick={() => onOpenPatches(toCodePatches(patches))}
          >
            Open Agent-Ready Diffs in workspace
          </Button>
        </div>
      ) : null}
    </div>
  );
}
