"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CompareUnlockPanel,
  readCompareUnlocked,
} from "@/components/url-test/compare-unlock-panel";
import { ScanResultsPanel } from "@/components/url-test/scan-results-panel";
import { companyContact } from "@/lib/content/company-contact";
import { loginPathForReport, publicWebsiteUrl } from "@/lib/free-report/start";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import { buildAiFeedSummary } from "@/lib/url-test/ai-feed-summary";
import type { UrlTestResult } from "@/lib/url-test/analyze";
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
    t: "Enter the website",
    d: "One website for this free report.",
  },
  {
    n: "2",
    t: "Log in with your email",
    d: "One email gets one free report.",
  },
  {
    n: "3",
    t: "Get the free report",
    d: `Score and the problem list. Fixes start with a call to ${companyContact.phone}.`,
  },
];

type LimitInfo = {
  freeLimitReached: boolean;
  freeReportRemaining: number;
  contactPath: string;
  phone: string;
  loginRequired?: boolean;
  hostname?: string | null;
  savedReport?: UrlTestResult | null;
};

export function FreeUrlTest() {
  const router = useRouter();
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
    Boolean(searchParams.get("feed")),
  );
  const [compareUnlocked, setCompareUnlocked] = useState(false);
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
  const [limitInfo, setLimitInfo] = useState<LimitInfo | null>(null);
  const [isPending, startTransition] = useTransition();
  const [agentPending, startAgent] = useTransition();
  const [livePending, startLive] = useTransition();
  const [comparePending, startCompare] = useTransition();
  const [feedPending, startFeed] = useTransition();

  const freeLimitReached = Boolean(limitInfo?.freeLimitReached);

  function markLimitReached(payload?: Partial<LimitInfo>) {
    setLimitInfo({
      freeLimitReached: true,
      freeReportRemaining: 0,
      contactPath:
        payload?.contactPath || "/contact?intent=seo-opportunity#request-call",
      phone: payload?.phone || companyContact.phone,
    });
  }

  async function readApiError(res: Response) {
    const err = (await res.json().catch(() => null)) as {
      error?: string;
      code?: string;
      contactPath?: string;
      phone?: string;
    } | null;
    if (err?.code === "LOGIN_REQUIRED" || res.status === 401) {
      const reportUrl = publicWebsiteUrl(url || initialUrl || "");
      if (reportUrl) router.push(loginPathForReport(reportUrl));
    }
    if (err?.code === "FREE_LIMIT_REACHED" || res.status === 429) {
      if (err?.code === "FREE_LIMIT_REACHED") {
        markLimitReached(err);
      }
    }
    return err;
  }

  const isSampleScan =
    result?.mode === "demo" ||
    result?.source === "sample" ||
    agentReady?.mode === "demo" ||
    liveEvidence?.mode === "demo" ||
    (merchantFeed?.mode === "demo" && merchantFeed.format !== "none");

  async function runFreeScan(nextUrl = url) {
    const checked = publicWebsiteUrl(nextUrl);
    if (!checked) {
      setError(
        nextUrl.trim()
          ? "Enter a valid website, for example yourbusiness.com."
          : "Enter a website URL first.",
      );
      return;
    }
    nextUrl = checked;
    try {
      const me = await fetch("/api/auth/me", { cache: "no-store" });
      const meData = (await me.json()) as { authenticated?: boolean };
      if (!meData.authenticated) {
        router.push(loginPathForReport(nextUrl));
        return;
      }
    } catch {
      router.push(loginPathForReport(nextUrl));
      return;
    }
    if (freeLimitReached) {
      setError(
        "This email already used its one free report. Open the saved report, or buy a package or contact ShelfSEO.",
      );
      return;
    }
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
          const err = await readApiError(res);
          throw new Error(err?.error || `Test failed (${res.status})`);
        }
        const data = (await res.json()) as UrlTestResult & {
          freeLimitReached?: boolean;
        };
        setResult(data);
        markLimitReached();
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
          const err = await readApiError(res);
          if (err?.code === "FREE_LIMIT_REACHED") return;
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
          const err = await readApiError(res);
          if (err?.code === "FREE_LIMIT_REACHED") return;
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
          const err = await readApiError(res);
          if (err?.code === "FREE_LIMIT_REACHED") return;
          throw new Error(err?.error || `AI feed failed (${res.status})`);
        }
        setMerchantFeed((await res.json()) as MerchantFeedReport);
      } catch (err) {
        setError(err instanceof Error ? err.message : "AI feed scan failed");
      }
    });

    /* Competitor compare stays email-gated — see runCompetitorCompare */
  }

  function runCompetitorCompare(rivalRaw = compareUrl) {
    const rival = publicWebsiteUrl(rivalRaw);
    if (!rival) {
      setError(
        rivalRaw.trim()
          ? "Enter a valid website, for example yourbusiness.com."
          : "Enter another website to scan.",
      );
      return;
    }
    setError(null);
    startCompare(async () => {
      try {
        const res = await fetch("/api/account/compare-scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ website: rival }),
        });
        const data = (await res.json().catch(() => null)) as {
          error?: string;
          loginPath?: string;
          compareScan?: {
            website: string;
            hostname: string;
            score: number;
            summary: string;
            issues: { title: string; severity: string; detail: string }[];
          };
        } | null;
        if (res.status === 401) {
          router.push(data?.loginPath || "/login?next=/free-seo-checker");
          return;
        }
        if (!res.ok || !data?.compareScan) {
          throw new Error(data?.error || "Could not scan that website.");
        }
        setCompareResult({
          url: data.compareScan.website,
          hostname: data.compareScan.hostname,
          source: "live-crawl",
          score: data.compareScan.score,
          mode: "live",
          summary: data.compareScan.summary,
          issues: data.compareScan.issues.map((issue, index) => ({
            id: `compare-${index}`,
            severity:
              issue.severity === "critical" ||
              issue.severity === "high" ||
              issue.severity === "medium" ||
              issue.severity === "pass"
                ? issue.severity
                : "medium",
            title: issue.title,
            detail: issue.detail,
          })),
          nextSteps: [],
          estimatedCostCents: 0,
        });
        setCompareLive(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not scan that website.");
      }
    });
  }

  useEffect(() => {
    setCompareUnlocked(readCompareUnlocked());
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/free-url-test", { method: "GET" });
        if (!res.ok || cancelled) return;
        const status = (await res.json()) as LimitInfo;
        if (cancelled) return;
        setLimitInfo(status);
        if (status.loginRequired) {
          if (autoScan && initialUrl) {
            const reportUrl = publicWebsiteUrl(initialUrl);
            if (reportUrl) router.push(loginPathForReport(reportUrl));
            else setError("Enter a valid website, for example yourbusiness.com.");
          }
          return;
        }
        if (status.freeLimitReached) {
          if (status.savedReport) setResult(status.savedReport);
          return;
        }
        if (autoScan) runFreeScan(initialUrl);
      } catch {
        if (!cancelled && autoScan) runFreeScan(initialUrl);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const busy =
    isPending || agentPending || livePending || comparePending || feedPending;
  const guest = limitInfo == null || Boolean(limitInfo.loginRequired);
  const reportUnlocked = Boolean(limitInfo && !limitInfo.loginRequired);
  const hasResults =
    reportUnlocked &&
    Boolean(result || agentReady || liveEvidence || merchantFeed);
  const feedReport = null;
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

  const contactPath =
    limitInfo?.contactPath || "/contact?intent=seo-opportunity#request-call";
  const contactPhone = limitInfo?.phone || companyContact.phone;

  if (freeLimitReached && !hasResults) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-near-black)] p-6 text-white sm:p-8">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            Free limit reached
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            One free report already used
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/70">
            This email already used its one free SEO report
            {limitInfo?.hostname ? ` for ${limitInfo.hostname}` : ""}. Open the
            saved report on your dashboard, or buy a package or contact ShelfSEO
            for another scan.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              View packages
            </Link>
            <Link
              href={contactPath}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 px-5 text-sm font-semibold text-white"
            >
              Contact us
            </Link>
            <a
              href={companyContact.phoneHref}
              className="inline-flex min-h-12 items-center justify-center px-3 text-sm font-semibold text-[#93C5FD]"
            >
              Call {contactPhone}
            </a>
            <Link
              href="/account"
              className="inline-flex min-h-12 items-center justify-center px-3 text-sm font-semibold text-[#93C5FD]"
            >
              Open saved report →
            </Link>
          </div>
          <p className="mt-4 text-xs text-white/50">
            Preview a{" "}
            <Link href="/sample-report" className="font-semibold text-[#93C5FD]">
              sample report
            </Link>{" "}
            anytime. Another live scan needs a package or a call.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="ss-free-scan-panel relative overflow-hidden rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-near-black)] p-5 text-white shadow-[0_20px_50px_rgba(11,18,32,0.18)] sm:p-6">
        <div className="ss-scan-band-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="ss-scan-band-scan absolute inset-0" aria-hidden />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
              {freeReportSlogans.chip}
            </p>
            <p className="ss-scan-live inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#86EFAC]">
              <i aria-hidden /> {freeLimitReached ? "Free limit used" : "1 free report"}
            </p>
          </div>
          <label
            htmlFor="shelfseo-free-url-test"
            className="mt-4 block text-sm font-semibold text-white"
          >
            Your website URL
          </label>
          <div className="mt-2 flex flex-col gap-3">
            <Input
              id="shelfseo-free-url-test"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              placeholder="yourbusiness.com"
              autoComplete="url"
              inputMode="url"
              name="shelfseo-free-url-test"
              disabled={freeLimitReached}
              className="min-h-12 flex-1 rounded-xl border-white/15 bg-white/5 text-base !text-white placeholder:!text-white/35 disabled:opacity-50"
              onKeyDown={(e) => {
                if (e.key === "Enter") runFreeScan();
              }}
            />
            <Button
              className="ss-scan-cta min-h-12 rounded-xl !bg-white px-5 text-sm font-semibold !text-[var(--ss-near-black)] shadow-[0_0_0_1px_rgba(255,255,255,0.35)] hover:!bg-white/95 disabled:cursor-not-allowed disabled:!bg-white/75 disabled:!opacity-100"
              onClick={() => runFreeScan()}
              disabled={busy || freeLimitReached || (!guest && !url.trim())}
            >
              {busy
                ? "Scanning your site…"
                : freeLimitReached
                  ? "Free limit used — contact us"
                  : guest
                    ? "Log in for free check"
                    : freeReportSlogans.ctaPrimary}
            </Button>
            {!url.trim() && !busy && !freeLimitReached ? (
              <p className="text-xs text-white/50">
                {guest
                  ? "Type your website above, then log in for the free check."
                  : "Type your website above, then run the free SEO checker."}
              </p>
            ) : null}
            {error ? (
              <div className="rounded-md border border-red-300/40 bg-red-500/10 px-3 py-2 text-sm text-[#FECACA]" role="alert">
                <p>{error}</p>
              </div>
            ) : null}
            {guest ? (
              <p className="text-sm text-white/70">
                Log in with your email to get this report. One email gets one free report for one website.{" "}
                <Link
                  href={
                    publicWebsiteUrl(url || initialUrl)
                      ? loginPathForReport(url || initialUrl)
                      : "/login"
                  }
                  className="font-semibold text-[#93C5FD]"
                  onClick={(event) => {
                    if ((url || initialUrl).trim() && !publicWebsiteUrl(url || initialUrl)) {
                      event.preventDefault();
                      setError("Enter a valid website, for example yourbusiness.com.");
                    }
                  }}
                >
                  Log in
                </Link>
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
            <div className="mt-3">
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
              <p className="mt-2 text-xs text-white/45">
                After the free report, scan another website. Contact ShelfSEO for the solution.
              </p>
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

      {hasResults && freeLimitReached ? (
        <div className="rounded-xl border border-[var(--ss-border)] bg-white p-4 sm:p-5">
          <p className="text-sm font-semibold text-[var(--ss-ink)]">
            One free report used
          </p>
          <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">
            This email already used its one free report for one website. Open it
            again from your dashboard. Another scan needs a package or a call.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/account"
              className="inline-flex min-h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
            >
              Open saved report
            </Link>
            <Link
              href="/pricing"
              className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
            >
              View packages
            </Link>
            <Link
              href={contactPath}
              className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
            >
              Contact us
            </Link>
          </div>
        </div>
      ) : null}

      {hasResults ? (
        <div className="mt-4 space-y-4">
          <CompareUnlockPanel
            yourUrl={agentReady?.url || result?.url || liveEvidence?.url || url}
            yourScore={yourScore}
            compareUrl={compareUrl}
            onCompareUrlChange={setCompareUrl}
            unlocked
            onUnlocked={(rival) => {
              setCompareUnlocked(true);
              runCompetitorCompare(rival);
            }}
            rivalScore={rivalScore}
            rivalHost={hostOf(compareUrl)}
            yourPerf={liveEvidence?.performance.performanceScore ?? "—"}
            rivalPerf={compareLive?.performance.performanceScore ?? "—"}
            yourBroken={
              liveEvidence?.pageAssets?.brokenInternal.length ?? "—"
            }
            rivalBroken={
              compareLive?.pageAssets?.brokenInternal.length ?? "—"
            }
            comparePending={comparePending}
          />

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
            compareUrl={compareUnlocked ? compareUrl || null : null}
            onRescanClick={() => {
              markLimitReached();
              setError(
                "Your free SEO report limit is over. Contact ShelfSEO for another scan.",
              );
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
