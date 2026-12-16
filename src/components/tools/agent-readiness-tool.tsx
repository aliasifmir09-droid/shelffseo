"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import {
  MerchantReadinessView,
  type ReadinessFinding,
} from "@/components/agent-ready/merchant-readiness-view";
import { PreUcpChecklist } from "@/components/agent-ready/pre-ucp-checklist";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { reportToChecklistProps } from "@/lib/agent-ready/map-checklist";
import { toCodePatches } from "@/lib/agent-ready/patches";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

const DEFAULT_URL =
  "https://app.lumina-digital.example/products/aurora-analytics-suite";

export function AgentReadinessTool({ tool }: { tool: ShelfSeoTool }) {
  const router = useRouter();
  const [url, setUrl] = useState(DEFAULT_URL);
  const [report, setReport] = useState<AgentReadinessReport | null>(null);
  const [findings, setFindings] = useState<ReadinessFinding[]>([]);
  const [showDevChecklist, setShowDevChecklist] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runScan(nextUrl = url) {
    setError(null);
    startTransition(async () => {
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
          throw new Error(err?.error || `Scan failed (${res.status})`);
        }
        const data = (await res.json()) as AgentReadinessReport;
        setReport(data);
        setFindings(reportToChecklistProps(data).findings);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Scan failed");
      }
    });
  }

  function openPatch(patchId: string) {
    if (!report) return;
    try {
      sessionStorage.setItem(
        "shelfseo-agent-ready",
        JSON.stringify({
          url: report.url,
          patches: toCodePatches(report.patches),
          report,
          focusPatch: patchId,
        }),
      );
    } catch {
      // ignore
    }
    router.push("/workspace?from=agent-ready");
  }

  useEffect(() => {
    const handle = window.setTimeout(() => runScan(DEFAULT_URL), 0);
    return () => window.clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checklist = report ? reportToChecklistProps(report) : null;

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F4F7FB] text-[#0B1220]">
      <header className="border-b border-[#D7E0EE] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <Link
              href="/tools"
              className="text-xs text-[#4A5B73] hover:text-[#008CA3]"
            >
              ← All tools
            </Link>
            <h1 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0B1220]">
              {tool.name}
            </h1>
            <p className="mt-1 text-sm text-[#4A5B73]">
              No-code merchant view + developer UCP diffs (sample mode)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-[#D7E0EE] font-mono text-[10px] text-[#008CA3]"
            >
              {report?.mode ?? "demo"} · UCP + ACP
            </Badge>
            <Link
              href="/workspace?from=agent-ready"
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-md bg-[#0B1220] text-[#7AD4E4] hover:bg-[#152036]",
              )}
              onClick={() => {
                if (!report) return;
                try {
                  sessionStorage.setItem(
                    "shelfseo-agent-ready",
                    JSON.stringify({
                      url: report.url,
                      patches: toCodePatches(report.patches),
                      report,
                    }),
                  );
                } catch {
                  // ignore
                }
              }}
            >
              Open code workspace
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-5 py-8 sm:px-8">
        <p className="text-sm text-[#4A5B73]">{tool.summary}</p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://yoursite.com/products/…"
            className="h-11 flex-1 rounded-md border-[#D7E0EE] bg-white"
            onKeyDown={(e) => {
              if (e.key === "Enter") runScan();
            }}
          />
          <Button
            className="h-11 rounded-md bg-[#00B8D4] px-5 font-bold text-[#04131A] hover:bg-[#33CBE0]"
            onClick={() => runScan()}
            disabled={isPending}
          >
            {isPending ? "Scanning…" : "Check my store"}
          </Button>
        </div>

        {error ? (
          <p className="rounded-md border border-[#D7E0EE] bg-white px-3 py-2 text-sm text-[#0B1220]">
            {error}
          </p>
        ) : null}

        {report && findings.length > 0 ? (
          <MerchantReadinessView
            url={report.url}
            score={report.agentReadinessScore}
            agentCanBuy={report.agentCanBuy}
            findings={findings}
            onOpenDeveloperDiff={openPatch}
          />
        ) : (
          <p className="text-sm text-[#4A5B73]">
            {isPending
              ? "Checking how ready your store is for search & AI shopping…"
              : "Enter a storefront URL to scan."}
          </p>
        )}

        {report ? (
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="rounded-md border-[#D7E0EE] bg-white text-[#0B1220] hover:border-[#00B8D4]"
              onClick={() => setShowDevChecklist((v) => !v)}
            >
              {showDevChecklist
                ? "Hide developer Pre-UCP checklist"
                : "Show developer Pre-UCP checklist"}
            </Button>
            <p className="text-xs text-[#4A5B73]">
              Merchants use the plain-English view above; developers can open
              structural UCP checks and workspace diffs.
            </p>
          </div>
        ) : null}

        {showDevChecklist && checklist ? (
          <PreUcpChecklist
            url={checklist.url}
            score={checklist.score}
            agentCanBuy={checklist.agentCanBuy}
            checks={checklist.checks}
            onOpenPatch={openPatch}
          />
        ) : null}

        {report?.patches?.length ? (
          <section className="rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <h2 className="text-sm font-semibold tracking-tight text-[#0B1220]">
              {report.patches.length} ready-to-review code fix
              {report.patches.length === 1 ? "" : "es"}
            </h2>
            <p className="mt-1 text-sm text-[#4A5B73]">
              Copy a “Fix for Developer” brief above, or open the workspace
              diffs. Missing payment IDs and keys stay TODO—never invented.
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {report.patches.map((p) => (
                <li
                  key={p.filePath}
                  className="rounded-md border border-[#D7E0EE] bg-[#F8FAFD] px-2 py-1 font-mono text-[10px] text-[#0B1220]"
                >
                  {p.action} · {p.filePath}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </div>
  );
}
