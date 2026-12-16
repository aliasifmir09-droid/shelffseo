"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import {
  AgentPrompt,
  mergeAgentIntoAudit,
} from "@/components/workspace/agent-prompt";
import { AgentPanel } from "@/components/workspace/agent-panel";
import { CodeDiffViewer } from "@/components/workspace/code-diff-viewer";
import { InsightsPanel } from "@/components/workspace/insights-panel";
import {
  AutopilotRunnerPanel,
  type AutopilotStep,
} from "@/components/workspace/autopilot-runner-panel";
import { type CodeDiffFile } from "@/components/workspace/cursor-style-builder-studio";
import { DualLaneWorkspace } from "@/components/workspace/dual-lane-workspace";
import { SiteCodeBuilder } from "@/components/workspace/site-code-builder";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AgentRunResult } from "@/lib/agent/run-prompt";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import { toCodePatches } from "@/lib/agent-ready/patches";
import type { AuditResult, CodePatch } from "@/lib/audit/types";
import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";
import type { RankDiffResult } from "@/lib/rankdiff/compile";
import {
  buildAutopilotSampleSteps,
  runAutopilotSimulation,
} from "@/lib/workspace/autopilot-sample";
import { computeSiteBuilderScore } from "@/lib/workspace/site-builder-score";
import {
  buildStudioSampleFiles,
  patchesToStudioFiles,
} from "@/lib/workspace/studio-sample-files";
import { buildZeroCodeSampleFixes } from "@/lib/workspace/zero-code-sample-fixes";
import { cn } from "@/lib/utils";

export function WorkspaceShell({
  initialAudit = null,
}: {
  initialAudit?: AuditResult | null;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const fromCompile =
    searchParams.get("from") === "compile" ||
    searchParams.get("from") === "rankdiff";
  const fromAgentReady = searchParams.get("from") === "agent-ready";

  function loadCompileAudit(): AuditResult | null {
    if (typeof window === "undefined") return null;
    try {
      const raw =
        sessionStorage.getItem("shelfseo-compile") ||
        sessionStorage.getItem("shelfseo-rankdiff");
      if (!raw) return null;
      const data = JSON.parse(raw) as RankDiffResult;
      return mergeAgentIntoAudit(null, data.agent);
    } catch {
      return null;
    }
  }

  function loadAgentReadyAudit(): AuditResult | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = sessionStorage.getItem("shelfseo-agent-ready");
      if (!raw) return null;
      const data = JSON.parse(raw) as {
        patches?: CodePatch[];
        url?: string;
      };
      const patches = (data.patches || []).map((p) => ({
        ...p,
        status: p.status || ("pending" as const),
      }));
      if (!patches.length) return null;
      return {
        id: `agent_ready_${Date.now().toString(36)}`,
        createdAt: new Date().toISOString(),
        productSlug: meridianTrailShoe.slug,
        productName: meridianTrailShoe.name,
        targetKeyword: "agentic checkout readiness",
        source: "sample",
        estimatedCostCents: 0,
        keywords: [],
        serp: [],
        geo: [],
        issues: [
          {
            id: "agent-ready",
            severity: "critical",
            title: "Agent Readiness gaps",
            detail: `UCP/ACP + schema gaps for ${data.url || "storefront"} — review patches below.`,
            fileHint: "public/.well-known/ucp",
          },
        ],
        patches,
        plan: [
          { id: "ar1", label: "Scan agent access + protocol discovery", status: "done" },
          { id: "ar2", label: "Generate UCP / policy / schema diffs", status: "done" },
          { id: "ar3", label: "Await human approve (auto-apply OFF)", status: "done" },
        ],
      };
    } catch {
      return null;
    }
  }

  const [audit, setAudit] = useState<AuditResult | null>(() => {
    if (fromAgentReady) return loadAgentReadyAudit() ?? initialAudit;
    if (!fromCompile) return initialAudit;
    return loadCompileAudit() ?? initialAudit;
  });
  const [selectedPatchId, setSelectedPatchId] = useState<string | null>(() => {
    if (fromAgentReady) {
      return (
        loadAgentReadyAudit()?.patches[0]?.id ??
        initialAudit?.patches[0]?.id ??
        null
      );
    }
    if (!fromCompile) return initialAudit?.patches[0]?.id ?? null;
    return (
      loadCompileAudit()?.patches[0]?.id ?? initialAudit?.patches[0]?.id ?? null
    );
  });
  const [error, setError] = useState<string | null>(null);
  const [autoApply, setAutoApply] = useState(false);
  const [agentReady, setAgentReady] = useState<AgentReadinessReport | null>(
    null,
  );
  const [autopilotSteps, setAutopilotSteps] = useState<AutopilotStep[]>(() =>
    buildAutopilotSampleSteps(
      "Build a modern product landing page, fix SEO/JSON-LD/UCP gaps, run a check script, and deploy a preview.",
    ),
  );
  const [autopilotUnlocked, setAutopilotUnlocked] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem("shelfseo-fixes-unlocked") === "1";
    } catch {
      return false;
    }
  });
  const [centerTab, setCenterTab] = useState(() => {
    const tab = searchParams.get("tab");
    if (
      tab === "autopilot" ||
      tab === "studio" ||
      tab === "diffs" ||
      tab === "insights" ||
      tab === "agent"
    ) {
      return tab;
    }
    return "diffs";
  });
  const [studioPrompt, setStudioPrompt] = useState(() => {
    if (typeof window === "undefined") {
      return "Build a high-converting product landing section, add Product JSON-LD, and prepare a /.well-known/ucp starter.";
    }
    try {
      const handoff = sessionStorage.getItem("shelfseo-send-fix");
      if (handoff) {
        const parsed = JSON.parse(handoff) as { prompt?: string };
        if (parsed.prompt?.trim()) return parsed.prompt.trim();
      }
    } catch {
      // ignore
    }
    return "Build a high-converting product landing section, add Product JSON-LD, and prepare a /.well-known/ucp starter.";
  });
  const [studioFiles, setStudioFiles] = useState<CodeDiffFile[]>(() => {
    let seed =
      "Build a high-converting product landing section, add Product JSON-LD, and prepare a /.well-known/ucp starter.";
    if (typeof window !== "undefined") {
      try {
        const handoff = sessionStorage.getItem("shelfseo-send-fix");
        if (handoff) {
          const parsed = JSON.parse(handoff) as { prompt?: string };
          if (parsed.prompt?.trim()) seed = parsed.prompt.trim();
        }
      } catch {
        // ignore
      }
    }
    return buildStudioSampleFiles(seed);
  });
  const [appliedLift, setAppliedLift] = useState(0);
  const [zeroCodeFixes] = useState(() => buildZeroCodeSampleFixes());
  const [isPending, startTransition] = useTransition();
  const [agentScanPending, startAgentScan] = useTransition();
  const [autopilotRunning, startAutopilot] = useTransition();

  const baseSnapshot = computeSiteBuilderScore({ audit, agentReady });
  const builderSnapshot = {
    ...baseSnapshot,
    score: Math.min(100, baseSnapshot.score + appliedLift),
    nextAction:
      appliedLift > 0
        ? `Owner marked no-code fixes (+${appliedLift}). Re-scan to confirm blockers cleared.`
        : baseSnapshot.nextAction,
  };

  function unlockAutopilot() {
    setAutopilotUnlocked(true);
    try {
      sessionStorage.setItem("shelfseo-fixes-unlocked", "1");
    } catch {
      // ignore
    }
  }

  function runAutopilot(prompt: string, autoApproveSafeSteps: boolean) {
    const plan = buildAutopilotSampleSteps(prompt);
    setAutopilotSteps(plan);
    setCenterTab("autopilot");
    startAutopilot(async () => {
      await runAutopilotSimulation(plan, autoApproveSafeSteps, setAutopilotSteps);
    });
  }

  function approveDeploy(stepId: string) {
    setAutopilotSteps((current) =>
      current.map((s) =>
        s.id === stepId
          ? {
              ...s,
              state: "done",
              detail:
                "Preview deploy approved. Production secrets/payment keys still require TODO resolution before go-live.",
            }
          : s,
      ),
    );
  }

  function rejectDeploy(stepId: string) {
    setAutopilotSteps((current) =>
      current.map((s) =>
        s.id === stepId
          ? {
              ...s,
              state: "todo",
              detail: "Deploy held by user. Review diffs and TODOs, then re-run when ready.",
              todoNote:
                "Hold is intentional — Auto-approve never ships production without explicit approval.",
            }
          : s,
      ),
    );
  }

  function generateStudioPatch(prompt: string) {
    setStudioPrompt(prompt);
    const fromAudit = patches.length ? patchesToStudioFiles(patches) : [];
    setStudioFiles(
      fromAudit.length > 0 ? fromAudit : buildStudioSampleFiles(prompt),
    );
    setCenterTab("studio");
    try {
      sessionStorage.removeItem("shelfseo-send-fix");
    } catch {
      // ignore
    }
  }

  function sendFixToStudio(builderPrompt: string, fixTitle: string) {
    const prompt = builderPrompt.trim() || fixTitle;
    unlockAutopilot();
    setStudioPrompt(prompt);
    setStudioFiles(buildStudioSampleFiles(prompt));
    setCenterTab("studio");
    try {
      sessionStorage.setItem(
        "shelfseo-send-fix",
        JSON.stringify({ prompt, issueId: fixTitle }),
      );
    } catch {
      // ignore
    }
  }

  function markZeroCodeApplied(_fixId: string, lift: number) {
    setAppliedLift((n) => Math.min(40, n + lift));
  }

  function requestStudioDeploy(filePath: string) {
    unlockAutopilot();
    setCenterTab("autopilot");
    const plan = buildAutopilotSampleSteps(
      `Deploy review for ${filePath} (Auto-approve OFF — pause before live).`,
    );
    setAutopilotSteps(
      plan.map((s) =>
        s.domain === "deploy"
          ? {
              ...s,
              state: "awaiting_approval" as const,
              detail: `Review ${filePath}, then Approve & Deploy. Secrets/payment keys stay as TODOs.`,
              previewUrl: "https://shelfseo.com/workspace?preview=1",
            }
          : { ...s, state: "done" as const },
      ),
    );
  }

  function updatePatchStatus(id: string, status: CodePatch["status"]) {
    setAudit((current) => {
      if (!current) return current;
      return {
        ...current,
        patches: current.patches.map((patch) =>
          patch.id === id ? { ...patch, status } : patch,
        ),
      };
    });
  }

  function onAgentResult(result: AgentRunResult) {
    setAudit((current) => {
      const next = mergeAgentIntoAudit(current, result);
      setSelectedPatchId(next.patches[0]?.id ?? null);
      return next;
    });
  }

  function runAgentReadyScan() {
    setError(null);
    startAgentScan(async () => {
      try {
        const response = await fetch("/api/agent-ready", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: `https://shop.northline.example/products/${meridianTrailShoe.slug}`,
          }),
        });
        if (!response.ok) {
          if (response.status === 429) {
            throw new Error(
              "Rate limit exceeded. Try Agent-Ready Diffs again in an hour (sample mode still works from cached audits).",
            );
          }
          throw new Error(`Agent readiness failed (${response.status})`);
        }
        const report = (await response.json()) as AgentReadinessReport;
        setAgentReady(report);
        const codePatches = toCodePatches(report.patches);
        const blockers = report.checks.filter(
          (c) =>
            (c.severity === "critical" || c.severity === "high") &&
            c.status === "fail",
        );
        setAudit((current) => {
          const byId = new Map<string, CodePatch>();
          for (const p of current?.patches ?? []) byId.set(p.id, p);
          for (const p of codePatches) byId.set(p.id, p);
          const patches = Array.from(byId.values());
          setSelectedPatchId(codePatches[0]?.id ?? patches[0]?.id ?? null);
          return {
            id: current?.id || `agent_ready_${Date.now().toString(36)}`,
            createdAt: current?.createdAt || new Date().toISOString(),
            productSlug: meridianTrailShoe.slug,
            productName: meridianTrailShoe.name,
            targetKeyword: current?.targetKeyword || "agentic checkout readiness",
            source: current?.source || "sample",
            estimatedCostCents: current?.estimatedCostCents ?? 0,
            keywords: current?.keywords ?? [],
            serp: current?.serp ?? [],
            geo: current?.geo ?? [],
            issues: [
              ...(current?.issues ?? []).filter((i) => i.id !== "agent-ready"),
              {
                id: "agent-ready",
                severity: "critical" as const,
                title: "Agent Readiness",
                detail: `Score ${report.agentReadinessScore} · agentCanBuy=${report.agentCanBuy} · ${blockers.length} blockers`,
                fileHint: "public/.well-known/ucp",
              },
            ],
            patches,
            plan: [
              ...(current?.plan ?? []).filter((p) => p.id !== "ar-scan"),
              {
                id: "ar-scan",
                label: `Agent readiness: ${blockers.length} blockers · score ${report.agentReadinessScore}`,
                status: "done" as const,
              },
            ],
          };
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Agent readiness scan failed",
        );
      }
    });
  }

  function runAudit() {
    setError(null);
    startTransition(async () => {
      try {
        const response = await fetch("/api/audit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productSlug: meridianTrailShoe.slug }),
        });
        if (!response.ok) {
          throw new Error(`Audit failed (${response.status})`);
        }
        const next = (await response.json()) as AuditResult;
        setAudit(next);
        setSelectedPatchId(next.patches[0]?.id ?? null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Audit failed");
      }
    });
  }

  const patches = audit?.patches ?? [];

  return (
    <div className="flex min-h-[70svh] flex-col overflow-hidden rounded-2xl border border-[#E8EAF2] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <header className="z-20 shrink-0 border-b border-[#E8EAF2] bg-[#F8FAFD]">
        <div className="flex h-12 items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-[#0B1220]">
              Site &amp; Code Builder
            </span>
            <span className="hidden truncate text-xs text-[#6B7C94] sm:inline">
              SEO · UCP · Autopilot
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/free-url-test?scan=1"
              className="hidden text-xs text-[#6B7C94] hover:text-[#0B1220] md:inline"
            >
              Free URL test
            </Link>
            <Link
              href="/tools"
              className="hidden text-xs text-[#6B7C94] hover:text-[#0B1220] sm:inline"
            >
              SEO tools
            </Link>
            <span className="hidden rounded-md border border-[#D7E0EE] bg-[#F8FAFD] px-2 py-1 font-mono text-[10px] font-semibold text-[#008CA3] lg:inline">
              demo · Sample Retail Co. (fictional)
            </span>
            <Button
              size="sm"
              variant="outline"
              className="hidden rounded-md sm:inline-flex"
              onClick={runAgentReadyScan}
              disabled={agentScanPending || isPending}
            >
              {agentScanPending ? "Scanning…" : "Agent-Ready Diffs"}
            </Button>
            <Button
              size="sm"
              className="rounded-md"
              onClick={runAudit}
              disabled={isPending}
            >
              {isPending ? "Auditing…" : audit ? "Re-run audit" : "Run audit"}
            </Button>
          </div>
        </div>
      </header>

      <AgentPrompt
        autoApply={autoApply}
        onAutoApplyChange={setAutoApply}
        onResult={onAgentResult}
      />

      <SiteCodeBuilder
        snapshot={builderSnapshot}
        scanning={agentScanPending || isPending}
        onRunAudit={runAudit}
        onRunAgentReady={runAgentReadyScan}
        onOpenFreeScan={() => router.push("/free-url-test?scan=1")}
        onOpenStudio={() => {
          setCenterTab("studio");
          if (patches.length) {
            setStudioFiles(patchesToStudioFiles(patches));
          }
        }}
      />

      <div className="mx-auto hidden min-h-0 w-full max-w-[1600px] flex-1 flex-col overflow-hidden lg:flex">
        <Tabs
          value={centerTab === "insights" || centerTab === "agent" ? "diffs" : centerTab}
          onValueChange={setCenterTab}
          className="flex min-h-0 flex-1 flex-col"
        >
          <TabsList className="mx-3 mt-3 w-fit shrink-0 grid-cols-3">
            <TabsTrigger value="diffs">Code diffs</TabsTrigger>
            <TabsTrigger value="studio">No-code + Studio</TabsTrigger>
            <TabsTrigger value="autopilot">
              Autopilot{autopilotRunning ? "…" : ""}
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="studio"
            className="mt-0 min-h-0 flex-1 overflow-hidden"
          >
            <DualLaneWorkspace
              fixes={zeroCodeFixes}
              isSubscribed={autopilotUnlocked}
              isSampleMode
              studioFiles={studioFiles}
              studioPrompt={studioPrompt}
              onUnlockSubscribe={unlockAutopilot}
              onSendToBuilder={sendFixToStudio}
              onMarkApplied={markZeroCodeApplied}
              onGeneratePatch={generateStudioPatch}
              onRequestDeploy={requestStudioDeploy}
            />
          </TabsContent>

          <TabsContent
            value="diffs"
            className="mt-0 min-h-0 flex-1 overflow-hidden"
          >
            <div className="grid h-full min-h-0 grid-cols-12">
              <aside className="col-span-3 min-h-0 overflow-hidden border-r border-border bg-card/70">
                <InsightsPanel audit={audit} />
              </aside>
              <section className="col-span-6 min-h-0 overflow-hidden border-r border-border bg-background">
                <CodeDiffViewer
                  patches={patches}
                  selectedId={selectedPatchId}
                  onSelect={setSelectedPatchId}
                  onApprove={(id) => updatePatchStatus(id, "approved")}
                  onReject={(id) => updatePatchStatus(id, "rejected")}
                />
              </section>
              <aside className="col-span-3 min-h-0 overflow-hidden bg-card/50">
                <AgentPanel
                  plan={audit?.plan ?? []}
                  patches={patches}
                  running={isPending}
                  error={error}
                />
              </aside>
            </div>
          </TabsContent>

          <TabsContent
            value="autopilot"
            className="mt-0 min-h-0 flex-1 overflow-hidden"
          >
            <ScrollArea className="h-full">
              <div className="mx-auto max-w-3xl p-3">
                <AutopilotRunnerPanel
                  steps={autopilotSteps}
                  isSampleMode
                  canRunAutopilot={autopilotUnlocked}
                  onRequestSubscribe={unlockAutopilot}
                  onRunPrompt={runAutopilot}
                  onApproveDeploy={approveDeploy}
                  onRejectDeploy={rejectDeploy}
                />
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:hidden">
        <Tabs
          value={centerTab}
          onValueChange={setCenterTab}
          className="flex min-h-0 flex-1 flex-col"
        >
          <TabsList className="mx-3 mt-3 grid shrink-0 grid-cols-5">
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="diffs">Diffs</TabsTrigger>
            <TabsTrigger value="studio">No-code + Studio</TabsTrigger>
            <TabsTrigger value="autopilot">Autopilot</TabsTrigger>
            <TabsTrigger value="agent">Agent</TabsTrigger>
          </TabsList>
          <TabsContent value="insights" className="min-h-0 flex-1 overflow-hidden">
            <InsightsPanel audit={audit} />
          </TabsContent>
          <TabsContent
            value="diffs"
            className="min-h-0 flex-1 overflow-hidden bg-background"
          >
            <CodeDiffViewer
              patches={patches}
              selectedId={selectedPatchId}
              onSelect={setSelectedPatchId}
              onApprove={(id) => updatePatchStatus(id, "approved")}
              onReject={(id) => updatePatchStatus(id, "rejected")}
            />
          </TabsContent>
          <TabsContent
            value="studio"
            className="min-h-0 flex-1 overflow-hidden"
          >
            <DualLaneWorkspace
              fixes={zeroCodeFixes}
              isSubscribed={autopilotUnlocked}
              isSampleMode
              studioFiles={studioFiles}
              studioPrompt={studioPrompt}
              onUnlockSubscribe={unlockAutopilot}
              onSendToBuilder={sendFixToStudio}
              onMarkApplied={markZeroCodeApplied}
              onGeneratePatch={generateStudioPatch}
              onRequestDeploy={requestStudioDeploy}
            />
          </TabsContent>
          <TabsContent
            value="autopilot"
            className="min-h-0 flex-1 overflow-hidden"
          >
            <ScrollArea className="h-full">
              <div className="p-3">
                <AutopilotRunnerPanel
                  steps={autopilotSteps}
                  isSampleMode
                  canRunAutopilot={autopilotUnlocked}
                  onRequestSubscribe={unlockAutopilot}
                  onRunPrompt={runAutopilot}
                  onApproveDeploy={approveDeploy}
                  onRejectDeploy={rejectDeploy}
                />
              </div>
            </ScrollArea>
          </TabsContent>
          <TabsContent value="agent" className="min-h-0 flex-1 overflow-hidden">
            <AgentPanel
              plan={audit?.plan ?? []}
              patches={patches}
              running={isPending}
              error={error}
            />
          </TabsContent>
        </Tabs>
      </div>

      <div
        className={cn(
          "shrink-0 border-t border-border bg-[#0b2e2a] px-4 py-2 font-mono text-[11px] text-teal-100/80",
          !audit && "opacity-70",
        )}
      >
        {audit
          ? `site ${builderSnapshot.score}/100 · audit ${audit.id} · ${audit.patches.length} artifacts · ${audit.productSlug}`
          : `site ${builderSnapshot.score}/100 · build modern page diffs or run free URL test · sample labeled`}
      </div>
    </div>
  );
}
