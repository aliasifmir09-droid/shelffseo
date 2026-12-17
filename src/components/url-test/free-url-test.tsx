"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScanResultsPanel } from "@/components/url-test/scan-results-panel";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import { sampleAgenticFeedReport } from "@/lib/agentic/feed-validator";
import { buildAiFeedSummary } from "@/lib/url-test/ai-feed-summary";
import type { UrlTestResult } from "@/lib/url-test/analyze";
import { applyLiveEvidenceToFeed } from "@/lib/url-test/live-evidence-shared";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { MerchantFeedReport } from "@/lib/url-test/merchant-feed";
import {
  combinedScanScore,
  mapScanIssues,
} from "@/lib/url-test/map-scan-issues";
import { mapPassedChecks } from "@/lib/url-test/report-categories";

const HOW_STEPS = [
  {
    n: "1",
    t: "Paste your website",
    d: "Any public site — no signup needed.",
  },
  {
    n: "2",
    t: "Get the free report",
    d: "Score plus a clear list of problems.",
  },
  {
    n: "3",
    t: "Call us to fix it",
    d: `ShelfSEO ships the fixes — ${companyContact.phone}.`,
  },
];

export function FreeUrlTest() {
  const searchParams = useSearchParams();
  const DEMO_URL = "https://www.petalswift.com/";
  const rawParamUrl = searchParams.get("url");
  const rawCompareParam = searchParams.get("compare");
  const blockedHost =
    Boolean(rawParamUrl) && /stevdanprints/i.test(rawParamUrl || "");
  const hasIncomingUrl = Boolean(rawParamUrl && !blockedHost);
  const initialUrl = blockedHost ? DEMO_URL : rawParamUrl || "";
  const autoScan =
    searchParams.get("scan") === "1" ||
    searchParams.get("compile") === "1" ||
    searchParams.get("agent") === "1" ||
    searchParams.get("rankdiff") === "1" ||
    hasIncomingUrl ||
    blockedHost;

  const [url, setUrl] = useState(initialUrl);
  const [compareUrl, setCompareUrl] = useState(rawCompareParam || "");
  const [feedUrl, setFeedUrl] = useState(searchParams.get("feed") || "");
  const [showAdvanced, setShowAdvanced] = useState(
    Boolean(rawCompareParam || searchParams.get("feed")),
  );
  const [result, setResult] = useState<UrlTestResult | null>(null);
  const [agentReady, setAgentReady] = useState<AgentReadinessReport | null>(
    null,
  );
  const [liveEvidence, setLiveEvidence] = useState<LiveEvidenceReport | null>(
    null,
  );
  const [compareResult, setCompareResult] = useState<UrlTestResult | null>(
    null,
  );
  const [compareLive, setCompareLive] = useState<LiveEvidenceReport | null>(
    null,
  );
  const [merchantFeed, setMerchantFeed] = useState<MerchantFeedReport | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [agentPending, startAgent] = useTransition();
  const [livePending, startLive] = useTransition();
  const [comparePending, startCompare] = useTransition();
  const [feedPending, startFeed] = useTransition();

  const isSampleScan =
    result?.mode === "demo" ||
    result?.source === "sample" ||
    agentReady?.mode === "demo" ||
    liveEvidence?.mode === "demo";

  function runFreeScan(nextUrl = url) {
    setError(null);
    setCompareResult(null);
    setCompareLive(null);
    setMerchantFeed(null);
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
    startLive(async () => {
      try {
        const res = await fetch("/api/live-evidence", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: nextUrl }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(err?.error || `Live evidence failed (${res.status})`);
        }
        setLiveEvidence((await res.json()) as LiveEvidenceReport);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Live evidence scan failed",
        );
      }
    });

    startFeed(async () => {
      try {
        const res = await fetch("/api/ai-feed", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: nextUrl,
            feedUrl: feedUrl.trim() || undefined,
          }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(err?.error || `AI feed failed (${res.status})`);
        }
        setMerchantFeed((await res.json()) as MerchantFeedReport);
      } catch (err) {
        setError(err instanceof Error ? err.message : "AI feed scan failed");
      }
    });

    const rival = compareUrl.trim();
    if (rival && rival !== nextUrl) {
      startCompare(async () => {
        try {
          const [seoRes, liveRes] = await Promise.all([
            fetch("/api/free-url-test", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ url: rival }),
            }),
            fetch("/api/live-evidence", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ url: rival }),
            }),
          ]);
          if (seoRes.ok) {
            setCompareResult((await seoRes.json()) as UrlTestResult);
          }
          if (liveRes.ok) {
            setCompareLive((await liveRes.json()) as LiveEvidenceReport);
          }
        } catch {
          /* compare is optional — keep primary report */
        }
      });
    }
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      if (autoScan) runFreeScan(initialUrl);
    }, 0);
    return () => window.clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const busy =
    isPending || agentPending || livePending || comparePending || feedPending;
  const hasResults = Boolean(
    result || agentReady || liveEvidence || merchantFeed,
  );
  const baseFeed = hasResults
    ? sampleAgenticFeedReport(
        agentReady?.url || result?.url || liveEvidence?.url || url,
      )
    : null;
  const feedReport =
    baseFeed && liveEvidence
      ? applyLiveEvidenceToFeed(baseFeed, liveEvidence)
      : baseFeed;
  const aiFeed = buildAiFeedSummary({
    agentReady,
    feed: feedReport,
    aiProfile: liveEvidence?.aiProfile ?? null,
    merchantFeed,
  });

  const yourScore = combinedScanScore({
    agentReady,
    urlTest: result,
    feed: feedReport,
    liveEvidence,
    merchantFeed,
  });
  const rivalScore =
    compareResult || compareLive
      ? combinedScanScore({
          urlTest: compareResult,
          liveEvidence: compareLive,
        })
      : null;

  function hostOf(raw: string) {
    try {
      return new URL(raw).hostname;
    } catch {
      return raw || "—";
    }
  }

  return (
    <div className="space-y-5">
      {!hasResults ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {HOW_STEPS.map((step) => (
            <div
              key={step.n}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
            >
              <p className="font-mono text-[11px] font-bold text-[var(--ss-blue)]">
                Step {step.n}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--ss-ink)]">{step.t}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
                {step.d}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="ss-free-scan-panel relative overflow-hidden rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-near-black)] p-5 text-white shadow-[0_20px_50px_rgba(11,18,32,0.18)] sm:p-6">
        <div className="ss-scan-band-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="ss-scan-band-scan absolute inset-0" aria-hidden />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
              {freeReportSlogans.chip}
            </p>
            <p className="ss-scan-live inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#86EFAC]">
              <i aria-hidden /> Systems live
            </p>
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {freeReportSlogans.hero}
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/70">
            {freeReportSlogans.support}
          </p>

          <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-white/65 sm:flex sm:flex-wrap sm:gap-x-4">
            <li>No signup</li>
            <li>Score + problem list</li>
            <li>Instant scan</li>
            <li>Call {companyContact.phone} to fix</li>
          </ul>

          <label
            htmlFor="shelfseo-free-url-test"
            className="mt-5 block text-sm font-semibold text-white"
          >
            Your website URL
          </label>
          <div className="mt-2 flex flex-col gap-3">
            <Input
              id="shelfseo-free-url-test"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="yourbusiness.com"
              autoComplete="url"
              inputMode="url"
              name="shelfseo-free-url-test"
              className="min-h-12 flex-1 rounded-xl border-white/15 bg-white/5 text-base !text-white placeholder:!text-white/35"
              onKeyDown={(e) => {
                if (e.key === "Enter") runFreeScan();
              }}
            />
            <Button
              className="ss-scan-cta min-h-12 rounded-xl bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)] hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => runFreeScan()}
              disabled={busy || !url.trim()}
            >
              {busy ? "Scanning your site…" : freeReportSlogans.ctaPrimary}
            </Button>
            {!url.trim() && !busy ? (
              <p className="text-xs text-white/50">
                Type your website above, then tap Run free report.
              </p>
            ) : null}
          </div>

          <button
            type="button"
            className="mt-4 text-sm font-semibold text-[#93C5FD]"
            onClick={() => setShowAdvanced((v) => !v)}
            aria-expanded={showAdvanced}
          >
            {showAdvanced ? "Hide extra options" : "More options (optional)"}
          </button>

          {showAdvanced ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="shelfseo-compare-url"
                  className="text-xs font-semibold text-white/60"
                >
                  Compare vs competitor website
                </label>
                <Input
                  id="shelfseo-compare-url"
                  value={compareUrl}
                  onChange={(e) => setCompareUrl(e.target.value)}
                  placeholder="competitor.com"
                  autoComplete="off"
                  name="shelfseo-compare-url"
                  className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 !text-white placeholder:!text-white/35"
                />
              </div>
              <div>
                <label
                  htmlFor="shelfseo-feed-url"
                  className="text-xs font-semibold text-white/60"
                >
                  Product / feed URL (advanced)
                </label>
                <Input
                  id="shelfseo-feed-url"
                  value={feedUrl}
                  onChange={(e) => setFeedUrl(e.target.value)}
                  placeholder="Optional product feed link"
                  autoComplete="off"
                  name="shelfseo-feed-url"
                  className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 !text-white placeholder:!text-white/35"
                />
              </div>
            </div>
          ) : null}

          <p className="mt-4 text-xs text-white/55">
            Preview a{" "}
            <Link href="/sample-report" className="font-semibold text-[#93C5FD] hover:underline">
              sample report
            </Link>
            {" · "}
            Ready for a fix?{" "}
            <a
              href={companyContact.phoneHref}
              className="font-semibold text-[#93C5FD] hover:underline"
            >
              Call {companyContact.phone}
            </a>
            {" · "}
            <Link href="/contact" className="font-semibold text-[#93C5FD] hover:underline">
              Contact
            </Link>
          </p>
        </div>
      </div>

      {!hasResults ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["SEO score", "0–100 health snapshot"],
            ["Problem list", "Errors, warnings, notices"],
            ["Page checks", "Titles, links, speed signals"],
            ["Fix path", "Call ShelfSEO to ship fixes"],
          ].map(([t, d]) => (
            <div
              key={t}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3"
            >
              <p className="text-sm font-semibold text-[var(--ss-ink)]">{t}</p>
              <p className="mt-1 text-xs text-[var(--ss-ink-soft)]">{d}</p>
            </div>
          ))}
        </div>
      ) : null}

      {error ? (
        <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900">
          {error}
        </p>
      ) : null}

      {rivalScore != null && hasResults ? (
        <div className="rounded-xl border border-[#D7E0EE] bg-white p-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
            Side-by-side compare
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E6EDF7] bg-[#F8FAFD] p-4">
              <p className="text-xs text-[#6B7C94]">Your site</p>
              <p className="mt-1 truncate text-sm font-semibold">
                {hostOf(url)}
              </p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#0B1220]">
                {yourScore}
              </p>
              <p className="mt-1 text-[11px] text-[#4A5B73]">
                Perf{" "}
                {liveEvidence?.performance.performanceScore ?? "—"} · Broken
                links{" "}
                {liveEvidence?.pageAssets?.brokenInternal.length ?? "—"}
              </p>
            </div>
            <div className="rounded-lg border border-[#E6EDF7] bg-[#F8FAFD] p-4">
              <p className="text-xs text-[#6B7C94]">Competitor</p>
              <p className="mt-1 truncate text-sm font-semibold">
                {hostOf(compareUrl)}
              </p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#0B1220]">
                {rivalScore}
              </p>
              <p className="mt-1 text-[11px] text-[#4A5B73]">
                Perf{" "}
                {compareLive?.performance.performanceScore ?? "—"} · Broken
                links{" "}
                {compareLive?.pageAssets?.brokenInternal.length ?? "—"}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#4A5B73]">
            {yourScore >= rivalScore
              ? "You’re ahead on this snapshot — keep fixing gaps in the full report below."
              : "Competitor leads on this snapshot — use the fix-first list below, then call ShelfSEO."}{" "}
            Full detail stays on your URL (competitor gets score + live
            evidence only).
          </p>
        </div>
      ) : null}

      {hasResults ? (
        <div className="mt-4">
          <ScanResultsPanel
            url={agentReady?.url || result?.url || liveEvidence?.url || url}
            score={yourScore}
            isSampleMode={Boolean(isSampleScan)}
            issues={mapScanIssues({
              agentReady,
              urlTest: result,
              feed: feedReport,
              liveEvidence,
              merchantFeed,
            })}
            passedChecks={mapPassedChecks({
              agentReady,
              urlTest: result,
              feed: feedReport,
              liveEvidence,
              merchantFeed,
            })}
            aiFeed={aiFeed}
            liveEvidence={liveEvidence}
            pagePreview={result?.pagePreview ?? null}
            compareUrl={compareUrl || null}
            onRescanClick={() => runFreeScan()}
          />
        </div>
      ) : null}
    </div>
  );
}
