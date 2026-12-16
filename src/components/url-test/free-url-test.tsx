"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { AgentReadyPanel } from "@/components/agent-ready/agent-ready-panel";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScanResultsPanel } from "@/components/url-test/scan-results-panel";
import { SubscribeUnlockCard } from "@/components/url-test/subscribe-unlock";
import { toCodePatches } from "@/lib/agent-ready/patches";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { CodePatch } from "@/lib/audit/types";
import type { RankDiffResult } from "@/lib/rankdiff/compile";
import type { UrlTestResult } from "@/lib/url-test/analyze";
import {
  combinedScanScore,
  mapScanIssues,
} from "@/lib/url-test/map-scan-issues";
import { cn } from "@/lib/utils";

export function FreeUrlTest() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const unlockRef = useRef<HTMLDivElement | null>(null);
  const DEMO_URL =
    "https://app.lumina-digital.example/products/aurora-analytics-suite";
  const rawParamUrl = searchParams.get("url");
  const blockedHost =
    Boolean(rawParamUrl) &&
    /stevdanprints/i.test(rawParamUrl || "");
  const initialUrl = blockedHost ? DEMO_URL : rawParamUrl || DEMO_URL;
  const autoCompile =
    searchParams.get("compile") === "1" || searchParams.get("rankdiff") === "1";
  const autoAgentReady = searchParams.get("agent") === "1";
  const autoScan =
    searchParams.get("scan") === "1" ||
    autoAgentReady ||
    Boolean(rawParamUrl && !blockedHost) ||
    blockedHost;

  const [url, setUrl] = useState(initialUrl);
  const [result, setResult] = useState<UrlTestResult | null>(null);
  const [compiled, setCompiled] = useState<RankDiffResult | null>(null);
  const [agentReady, setAgentReady] = useState<AgentReadinessReport | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [fixesUnlocked, setFixesUnlocked] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem("shelfseo-fixes-unlocked") === "1";
    } catch {
      return false;
    }
  });

  function unlockFixes() {
    setFixesUnlocked(true);
    try {
      sessionStorage.setItem("shelfseo-fixes-unlocked", "1");
    } catch {
      // ignore
    }
  }
  const [showDevPanel, setShowDevPanel] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [compilePending, startCompile] = useTransition();
  const [agentPending, startAgent] = useTransition();

  const isSampleScan =
    result?.mode === "demo" ||
    result?.source === "sample" ||
    agentReady?.mode === "demo";

  function runFreeScan(nextUrl = url) {
    setError(null);
    setCompiled(null);
    // Keep prior subscribe unlock across rescans in this browser session.
    startTransition(async () => {
      try {
        const res = await fetch("/api/free-url-test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: nextUrl }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(err?.error || `Test failed (${res.status})`);
        }
        setResult((await res.json()) as UrlTestResult);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Test failed");
      }
    });
    startAgent(async () => {
      try {
        const res = await fetch("/api/agent-ready", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: nextUrl }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(err?.error || `Agent readiness failed (${res.status})`);
        }
        setAgentReady((await res.json()) as AgentReadinessReport);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Agent readiness scan failed",
        );
      }
    });
  }

  function openAgentPatches(patches: CodePatch[]) {
    if (!fixesUnlocked) {
      unlockRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    try {
      sessionStorage.setItem(
        "shelfseo-agent-ready",
        JSON.stringify({
          url,
          patches:
            patches.length > 0
              ? patches
              : agentReady
                ? toCodePatches(agentReady.patches)
                : [],
          report: agentReady,
        }),
      );
    } catch {
      // ignore
    }
    router.push("/workspace?from=agent-ready");
  }

  function runCompile(nextUrl = url) {
    if (!fixesUnlocked) {
      unlockRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setError(null);
    startCompile(async () => {
      try {
        const res = await fetch("/api/rankdiff", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: nextUrl, autoApply: false }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(err?.error || `ShelfSEO compile failed (${res.status})`);
        }
        const data = (await res.json()) as RankDiffResult;
        setResult(data.urlTest);
        setCompiled(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "ShelfSEO compile failed");
      }
    });
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      if (autoCompile) {
        // Ads / old links with compile=1 still get a free scan first;
        // fixes stay gated until preview unlock / subscribe.
        runFreeScan(initialUrl);
      } else if (autoScan) {
        runFreeScan(initialUrl);
      }
    }, 0);
    return () => window.clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const busy = isPending || compilePending || agentPending;
  const hasResults = Boolean(result || agentReady);

  return (
    <div className="atmosphere min-h-[100svh]">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="rounded-xl border border-[#D7E0EE] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:p-7">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
          Free store check · Semrush-grade clarity
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
          Free store check: see what&apos;s costing you traffic
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#4A5B73] sm:text-base">
          Paste your store URL to see what&apos;s blocking search engines and AI
          shopping agents—in plain English. Subscribe to unlock step-by-step
          fixes, developer briefs, and code patches.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://your-digital-store.com"
            autoComplete="off"
            name="shelfseo-free-url-test"
            className="h-11 flex-1 rounded-md border-[#D7E0EE] bg-[#F8FAFD]"
            onKeyDown={(e) => {
              if (e.key === "Enter") runFreeScan();
            }}
          />
          <Button
            className="h-11 rounded-md bg-[#00B8D4] px-5 font-bold text-[#04131A] hover:bg-[#33CBE0]"
            onClick={() => runFreeScan()}
            disabled={busy}
          >
            {busy ? "Checking…" : "Run free URL test"}
          </Button>
        </div>
        </div>

        {error ? (
          <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900">
            {error}
          </p>
        ) : null}

        {hasResults ? (
          <div className="mt-10 space-y-8">
            <ScanResultsPanel
              url={agentReady?.url || result?.url || url}
              score={combinedScanScore({
                agentReady,
                urlTest: result,
              })}
              isSubscribed={fixesUnlocked}
              isSampleMode={Boolean(isSampleScan)}
              issues={mapScanIssues({
                agentReady,
                urlTest: result,
              })}
              onSubscribeClick={() => {
                unlockRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
                // Billing not wired — unlock for sample/demo ads funnel.
                unlockFixes();
              }}
              onRescanClick={() => runFreeScan()}
              onSendToBuilder={(issue) => {
                try {
                  sessionStorage.setItem(
                    "shelfseo-send-fix",
                    JSON.stringify({
                      prompt: `Apply store-owner fix in theme/code: ${issue.title}. ${issue.unlockedFixText} Dev note: ${issue.unlockedDevNote}`,
                      issueId: issue.id,
                    }),
                  );
                } catch {
                  // ignore
                }
                router.push("/workspace?tab=studio&from=fix");
              }}
            />

            <div ref={unlockRef}>
              <SubscribeUnlockCard
                sampleMode={Boolean(isSampleScan)}
                unlocked={fixesUnlocked}
                onSubscribe={unlockFixes}
                onPreviewUnlock={unlockFixes}
              />
            </div>

            {fixesUnlocked ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
                  <p className="text-sm font-semibold text-[#0B1220]">
                    AI fixes unlocked — compile code when you have a developer
                  </p>
                  <p className="mt-1 text-sm text-[#4A5B73]">
                    Store owners can copy plain-English fixes above. Optional:
                    open reviewable patches in the ShelfSEO workspace.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button
                      className="rounded-md bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]"
                      onClick={() => runCompile()}
                      disabled={compilePending}
                    >
                      {compilePending
                        ? "Compiling…"
                        : "Compile ShelfSEO patches"}
                    </Button>
                    <Button
                      className="rounded-md bg-[#0B1220] text-[#7AD4E4] hover:bg-[#152036]"
                      onClick={() => router.push("/workspace?tab=autopilot")}
                    >
                      Open Autopilot in workspace
                    </Button>
                    {agentReady ? (
                      <Button
                        variant="outline"
                        className="rounded-md border-[#D7E0EE]"
                        onClick={() =>
                          openAgentPatches(toCodePatches(agentReady.patches))
                        }
                      >
                        Open Agent-Ready Diffs
                      </Button>
                    ) : null}
                    <Button
                      variant="outline"
                      className="rounded-md"
                      onClick={() => setShowDevPanel((v) => !v)}
                    >
                      {showDevPanel
                        ? "Hide technical panel"
                        : "Show technical panel"}
                    </Button>
                  </div>
                </div>

                {showDevPanel && agentReady ? (
                  <AgentReadyPanel
                    report={agentReady}
                    onOpenPatches={openAgentPatches}
                  />
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {compiled && fixesUnlocked ? (
          <div className="mt-10 space-y-4 rounded-xl border border-[#1A2438] bg-[#0B1220] p-5 text-[#E8EEF8]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00B8D4]">
              ShelfSEO compiled
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              {compiled.tagline}
            </h2>
            <ul className="space-y-2 text-sm text-[#A8B6CC]">
              {compiled.revolution.map((line) => (
                <li key={line}>· {line}</li>
              ))}
            </ul>
            <p className="text-sm text-[#C5D3E8]">{compiled.agent.message}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button
                className="rounded-md bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]"
                onClick={() => {
                  try {
                    sessionStorage.setItem(
                      "shelfseo-compile",
                      JSON.stringify(compiled),
                    );
                  } catch {
                    // ignore
                  }
                  router.push("/workspace?from=compile");
                }}
              >
                Open diffs in workspace
              </Button>
              <Link
                href="/tools/agent-readiness"
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "rounded-md border-white/25 bg-transparent text-white hover:bg-white/10",
                )}
              >
                Agent readiness tool
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
