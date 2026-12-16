"use client";

import type { AuditPlanStep, CodePatch } from "@/lib/audit/types";
import { groundTruthRules } from "@/lib/rules/ecommerce-seo-geo";
import { cn } from "@/lib/utils";

export function AgentPanel({
  plan,
  patches,
  running,
  error,
}: {
  plan: AuditPlanStep[];
  patches: CodePatch[];
  running: boolean;
  error: string | null;
}) {
  const approved = patches.filter((p) => p.status === "approved").length;
  const rejected = patches.filter((p) => p.status === "rejected").length;
  const pending = patches.filter((p) => p.status === "pending").length;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto">
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold tracking-tight">Agent plan</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Workspace rules enforce zero-hallucination commercial data.
        </p>
      </div>

      <div className="space-y-4 px-4 py-4">
        {error ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-900">
            {error}
          </p>
        ) : null}

        {running ? (
          <p className="text-xs text-primary">Running audit against sample SERP + GEO payloads…</p>
        ) : null}

        <ol className="space-y-2">
          {(plan.length
            ? plan
            : [
                {
                  id: "idle",
                  label: "Waiting for audit",
                  status: "queued" as const,
                },
              ]
          ).map((step) => (
            <li key={step.id} className="flex items-start gap-2 text-sm">
              <span
                className={cn(
                  "mt-1 size-2 shrink-0 rounded-full",
                  step.status === "done" && "bg-primary",
                  step.status === "running" && "animate-pulse bg-amber-500",
                  step.status === "queued" && "bg-border",
                )}
              />
              <span
                className={cn(
                  step.status === "queued" && "text-muted-foreground",
                )}
              >
                {step.label}
              </span>
            </li>
          ))}
        </ol>

        {patches.length > 0 ? (
          <div className="rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-[11px] text-muted-foreground">
            patches · {approved} approved · {rejected} rejected · {pending}{" "}
            pending
          </div>
        ) : null}

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Ground-truth rules
          </h3>
          <ul className="mt-3 space-y-3">
            {groundTruthRules.map((rule) => (
              <li key={rule.id}>
                <p className="text-sm font-medium">{rule.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {rule.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
