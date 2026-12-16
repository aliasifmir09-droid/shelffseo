"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import { DEMO_PLATFORM, DEMO_PLATFORM_URL } from "@/lib/fixtures/demo-platform";
import { toolCount } from "@/lib/tools/catalog";
import type { UrlTestResult } from "@/lib/url-test/analyze";
import { cn } from "@/lib/utils";

/** Domains we never want as the marketing demo default (autofill / old bookmarks). */
const BLOCKED_DEMO_HOSTS = [
  "stevdanprints.com",
  "www.stevdanprints.com",
  "stevdanprintweb",
];

function isBlockedDemoHost(raw: string): boolean {
  try {
    const host = new URL(raw.trim()).hostname.toLowerCase();
    return BLOCKED_DEMO_HOSTS.some(
      (blocked) => host === blocked || host.endsWith(`.${blocked}`),
    );
  } catch {
    return /stevdanprints/i.test(raw);
  }
}

export interface CustomerBrandLogo {
  name: string;
  logoUrl?: string;
}

interface SampleIssue {
  id: string;
  title: string;
  customerImpact: string;
  freeFinding: string;
  unlockedFix: string;
  devTodo: string;
}

const DEFAULT_ISSUES: SampleIssue[] = [
  {
    id: "visibility-gaps",
    title:
      "Digital platform pages aren't structured for Google & AI shopping discovery",
    customerImpact:
      "Buyers and AI assistants skip unclear digital storefronts for platforms with clean schema and titles.",
    freeFinding:
      "Key product facts, headings, and structured schema look incomplete on this digital commerce page.",
    unlockedFix:
      "Generate clearer titles, Product/FAQ schema, and metadata so search and AI tools surface your digital offer.",
    devTodo:
      "TODO: Connect live catalog/product fields and verify production URLs before publishing.",
  },
  {
    id: "trust-clarity",
    title:
      "Trust signals (plans, shipping, returns) are buried on the digital funnel",
    customerImpact:
      "Unclear policies and weak CTAs cause visitors to bounce instead of subscribing or buying.",
    freeFinding:
      "Shipping/return expectations and primary CTA need sharper above-the-fold presentation.",
    unlockedFix:
      "Create plain-English policy summaries, stronger sections, and reviewable storefront/code updates.",
    devTodo:
      "TODO: Add real payment/checkout handlers, API keys, and verified store policies before going live.",
  },
  {
    id: "agent-readiness",
    title: "Platform isn't agent-ready for modern AI shopping & UCP checks",
    customerImpact:
      "ChatGPT / Perplexity / Shopify Agentic can't reliably cite or buy from this digital catalog yet.",
    freeFinding:
      "No /.well-known/ucp manifest or structured capability summary detected in this scan.",
    unlockedFix:
      "Prepare a starter /.well-known/ucp manifest and reviewable code patch with safe TODO markers.",
    devTodo:
      "TODO: Replace placeholder endpoints and signing/auth keys with live production values.",
  },
];

interface ShelfSeoLandingPageProps {
  customerLogos?: CustomerBrandLogo[];
  isSampleMode?: boolean;
}

function readUnlocked(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem("shelfseo-fixes-unlocked") === "1";
  } catch {
    return false;
  }
}

/** Cool digital signal palette — cyan + ink, not research-suite orange. */
const ink = "text-[#07111F]";
const mute = "text-[#4A5B73]";
const cyan = "bg-[#00B8D4] text-[#04131A] hover:bg-[#33CBE0]";
const cyanText = "text-[#008CA3]";
const panel =
  "rounded-xl border border-[#C5D3E8] bg-white/90 backdrop-blur-sm";

export function ShelfSeoLandingPage({
  customerLogos = [],
  isSampleMode = true,
}: ShelfSeoLandingPageProps) {
  const router = useRouter();
  const [url, setUrl] = useState<string>(DEMO_PLATFORM_URL);
  /** Show digital-platform sample analysis immediately so visitors see value → subscribe. */
  const [scannedUrl, setScannedUrl] = useState<string | null>(DEMO_PLATFORM_URL);
  const [isSubscribed, setIsSubscribed] = useState(readUnlocked);
  const [score, setScore] = useState(56);
  const [activeTab, setActiveTab] = useState<"nocode" | "builder">("nocode");
  const [autoApprove, setAutoApprove] = useState(false);
  const [deployApproved, setDeployApproved] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanSample, setScanSample] = useState(true);
  const [issues, setIssues] = useState<SampleIssue[]>(DEFAULT_ISSUES);
  const [pending, startTransition] = useTransition();

  /** Defeat browser autofill / stale tabs that still inject a competitor URL. */
  useEffect(() => {
    setUrl(DEMO_PLATFORM_URL);
    setScannedUrl(DEMO_PLATFORM_URL);
    setIssues(DEFAULT_ISSUES);
    setScore(56);
    setScanSample(true);
    setScanError(null);
  }, []);

  function unlockFixes() {
    setIsSubscribed(true);
    setScore((prev) => Math.max(prev, 74));
    try {
      sessionStorage.setItem("shelfseo-fixes-unlocked", "1");
    } catch {
      // ignore
    }
  }

  function handleScan(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    let target = url.trim();
    if (isBlockedDemoHost(target)) {
      target = DEMO_PLATFORM_URL;
      setUrl(DEMO_PLATFORM_URL);
    }
    setScanError(null);
    setDeployApproved(false);
    setScannedUrl(target);

    startTransition(async () => {
      try {
        const [urlRes, agentRes] = await Promise.all([
          fetch("/api/free-url-test", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: target }),
          }),
          fetch("/api/agent-ready", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: target }),
          }),
        ]);

        if (urlRes.status === 429 || agentRes.status === 429) {
          setScanError(
            "Rate limit hit — showing labeled sample findings. Try again later or open Free URL Test.",
          );
          setScanSample(true);
          setIssues(DEFAULT_ISSUES);
          setScore(56);
          return;
        }

        if (!urlRes.ok) {
          throw new Error(`Scan failed (${urlRes.status})`);
        }

        const urlTest = (await urlRes.json()) as UrlTestResult;
        let agent: AgentReadinessReport | null = null;
        if (agentRes.ok) {
          agent = (await agentRes.json()) as AgentReadinessReport;
        }

        const sample =
          isSampleMode ||
          urlTest.mode === "demo" ||
          urlTest.source === "sample" ||
          agent?.mode === "demo";
        setScanSample(sample);

        const nextScore = Math.round(
          ((urlTest.score ?? 50) + (agent?.agentReadinessScore ?? 50)) / 2,
        );
        setScore(nextScore);

        const mapped: SampleIssue[] = [];
        if (agent && !agent.agentCanBuy) {
          mapped.push({
            ...DEFAULT_ISSUES[2],
            freeFinding: `Agent readiness ${agent.agentReadinessScore}/100 · agentCanBuy=${agent.agentCanBuy}.`,
          });
        }
        for (const issue of urlTest.issues?.slice(0, 2) ?? []) {
          mapped.push({
            id: issue.id,
            title: issue.title,
            customerImpact:
              "This can reduce how clearly searchers and AI tools understand your offer.",
            freeFinding:
              issue.detail ||
              "Review this finding in the full Free URL Test for more detail.",
            unlockedFix:
              "Unlock AI fixes for plain-English steps and ready-to-paste copy, or send the issue to Code Studio for reviewable diffs.",
            devTodo:
              "TODO: Bind live catalog/policy fields and verify production URLs before publishing.",
          });
        }
        setIssues(mapped.length ? mapped.slice(0, 3) : DEFAULT_ISSUES);
      } catch (err) {
        setScanError(
          err instanceof Error
            ? err.message
            : "Scan failed — showing sample findings.",
        );
        setScanSample(true);
        setIssues(DEFAULT_ISSUES);
        setScore(56);
      }
    });
  }

  function handleApproveDeploy() {
    setDeployApproved(true);
    setScore((prev) => Math.min(92, prev + 12));
    unlockFixes();
  }

  return (
    <div className={`min-h-screen digital-lattice ${ink}`}>
      {/* Hero — brand-first digital composition */}
      <section className="relative flex min-h-[90svh] flex-col overflow-hidden">
        <div
          aria-hidden
          className="animate-lattice-sweep pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#00B8D4]/25 via-[#155EEF]/10 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_40%,rgba(0,184,212,0.07)_50%,transparent_60%)]"
        />

        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="https://shelfseo.com"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#07111F]"
          >
            ShelfSEO
          </Link>
          <div className="flex items-center gap-3">
            {isSampleMode || scanSample ? (
              <span className="hidden border border-[#C5D3E8] bg-white/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#4A5B73] sm:inline-block">
                Sample mode
              </span>
            ) : null}
            <Link
              href="/features"
              className="hidden text-xs font-semibold text-[#4A5B73] transition hover:text-[#07111F] sm:inline"
            >
              Features
            </Link>
            <Link
              href="/tools"
              className="hidden text-xs font-semibold text-[#4A5B73] transition hover:text-[#07111F] sm:inline"
            >
              {toolCount()} tools
            </Link>
            <Link
              href="/pricing"
              className="hidden text-xs font-semibold text-[#4A5B73] transition hover:text-[#07111F] md:inline"
            >
              Pricing
            </Link>
            <Link
              href="/projects"
              className="hidden text-xs font-semibold text-[#4A5B73] transition hover:text-[#07111F] md:inline"
            >
              Projects
            </Link>
            <a
              href="#free-check"
              className={cn(
                "rounded-md px-3.5 py-2 text-xs font-bold transition",
                cyan,
              )}
            >
              Free URL Check
            </a>
          </div>
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-16 pt-6">
          <p className="animate-rise font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-tight text-[#07111F] sm:text-7xl md:text-8xl">
            ShelfSEO
          </p>
          <div className="animate-rise-delay-1 mt-3 flex items-center gap-3">
            <span
              aria-hidden
              className="animate-signal-pulse inline-block h-2 w-2 rounded-sm bg-[#00B8D4]"
            />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#008CA3]">
              Autonomous Google &amp; AI Shopping Visibility Engine
            </p>
          </div>
          <h1 className="animate-rise-delay-1 mt-5 max-w-3xl text-balance text-2xl font-semibold leading-snug tracking-tight text-[#07111F] sm:text-3xl md:text-4xl">
            Get found in Google and AI shopping — then ship the fix.
          </h1>
          <p
            className={`animate-rise-delay-1 mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${mute}`}
          >
            Free URL check finds what blocks search and AI shopping visibility.
            Subscribe for AI fixes, no-code steps, code diffs, and one-click
            Shopify/GitHub execution with Auto-approve OFF.
          </p>

          <div className="animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#free-check"
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold transition",
                cyan,
              )}
            >
              Check your website free
              <span aria-hidden>→</span>
            </a>
            <Link
              href="/tools"
              className="rounded-md border border-[#C5D3E8] bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#07111F] transition hover:border-[#00B8D4]"
            >
              Open research-suite toolkit
            </Link>
          </div>
          <p className={`animate-rise-delay-2 mt-3 text-xs ${mute}`}>
            No coding to start · Free problem scan first · Subscribe for AI
            fixes &amp; autopilot
          </p>
        </div>

        {customerLogos.length > 0 ? (
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10">
            <div className="flex flex-wrap items-center justify-around gap-8 border-t border-[#C5D3E8] pt-6">
              {customerLogos.map((logo) => (
                <div key={logo.name}>
                  {logo.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logo.logoUrl}
                      alt={logo.name}
                      className="h-6 w-auto object-contain opacity-70"
                    />
                  ) : (
                    <span className="text-sm font-semibold tracking-wide text-[#4A5B73]">
                      {logo.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {/* Value strip */}
      <section className="border-t border-[#C5D3E8] bg-white/50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${cyanText}`}>
            What we do for you
          </p>
          <h2 className="mt-2 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#07111F] sm:text-4xl">
            Everything your presence needs to bring in buyers
          </h2>
          <p className={`mt-3 max-w-2xl text-sm sm:text-base ${mute}`}>
            ShelfSEO turns diagnostics into ready fixes and code — not charts
            that leave you guessing.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Get found in search & AI",
                b: `Clarity, schema, and agent readiness so shoppers and AI assistants understand your offer. ${toolCount()} research-suite tools for keywords, ranks, links, ads, local, and GEO.`,
                href: "/tools",
                link: "Browse full toolkit →",
              },
              {
                n: "02",
                t: "Build & upgrade your site",
                b: "No-code copy for store owners, or a dark 0–100 studio for builders — HTML/React/Python/JSON-LD and /.well-known/ucp diffs.",
              },
              {
                n: "03",
                t: "Run Autopilot safely",
                b: "Step-by-step runs with Auto-approve OFF, TODO markers for missing keys, and human approval before live deploy.",
              },
            ].map((card) => (
              <article
                key={card.n}
                className={`${panel} p-5 transition hover:border-[#00B8D4]/60`}
              >
                <p className="font-mono text-[11px] font-semibold text-[#00B8D4]">
                  {card.n}
                </p>
                <h3 className="mt-2 text-base font-bold text-[#07111F]">
                  {card.t}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${mute}`}>{card.b}</p>
                {"href" in card && card.href ? (
                  <Link
                    href={card.href}
                    className={`mt-3 inline-block text-xs font-semibold ${cyanText} hover:text-[#07111F]`}
                  >
                    {card.link}
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Free URL Check — analytics-grade analytics panel on the actual site */}
      <section
        id="free-check"
        className="scroll-mt-6 border-t border-[#D7E0EE] bg-[#F4F7FB]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
          <div className="overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6EDF7] bg-[#0B1220] px-5 py-5 sm:px-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00B8D4]">
                  Traffic &amp; readiness analytics
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  Free digital platform check
                </h2>
                <p className="mt-1 max-w-xl text-sm text-[#A8B6CC]">
                  Demo defaults to {DEMO_PLATFORM.brand}. Scan any store to see
                  issues, then subscribe for AI fixes and Autopilot.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (isSubscribed) {
                    setIsSubscribed(false);
                    try {
                      sessionStorage.removeItem("shelfseo-fixes-unlocked");
                    } catch {
                      // ignore
                    }
                  } else {
                    unlockFixes();
                  }
                }}
                className="rounded-md border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                {isSubscribed ? "Subscribed (preview)" : "Preview unlocked state"}
              </button>
            </div>

            <form
              onSubmit={handleScan}
              className="flex flex-col gap-3 border-b border-[#E6EDF7] bg-[#F8FAFD] px-5 py-4 sm:flex-row sm:items-end sm:px-6"
              autoComplete="off"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <label className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7C94]">
                  Project URL · demo {DEMO_PLATFORM.brand}
                </label>
                <input
                  key="shelfseo-lumina-demo-url"
                  type="url"
                  name="shelfseo-lumina-demo-url"
                  id="shelfseo-lumina-demo-url"
                  required
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  data-1p-ignore
                  data-lpignore="true"
                  value={url}
                  onChange={(e) => {
                    const next = e.target.value;
                    setUrl(
                      isBlockedDemoHost(next) ? DEMO_PLATFORM_URL : next,
                    );
                  }}
                  placeholder="https://your-digital-store.com"
                  className="h-11 w-full rounded-md border border-[#D7E0EE] bg-white px-3.5 text-sm text-[#0B1220] placeholder:text-[#8A9BB3] focus:border-[#00B8D4] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={pending}
                className={cn(
                  "h-11 shrink-0 rounded-md px-5 text-sm font-bold transition disabled:opacity-60",
                  cyan,
                )}
              >
                {pending ? "Scanning…" : "Scan free now"}
              </button>
            </form>

            {scanError ? (
              <p className="border-b border-[#F5E6B8] bg-[#FFF8E6] px-5 py-2 text-xs text-[#7A5200] sm:px-6">
                {scanError}
              </p>
            ) : null}

            {!scannedUrl ? (
              <p className="px-5 py-6 text-sm text-[#6B7C94] sm:px-6">
                Scan to see labeled sample or live findings—nothing invents
                payment keys or credentials.
              </p>
            ) : (
              <div>
                <div className="grid grid-cols-2 gap-px border-b border-[#E6EDF7] bg-[#E6EDF7] sm:grid-cols-4">
                  {[
                    { label: "Readiness", value: `${score}/100` },
                    { label: "Issues open", value: String(issues.length) },
                    {
                      label: "Mode",
                      value: scanSample || isSampleMode ? "Sample" : "Live",
                    },
                    {
                      label: "Access",
                      value: isSubscribed ? "Unlocked" : "Free",
                    },
                  ].map((metric) => (
                    <div key={metric.label} className="bg-white px-4 py-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-[#6B7C94]">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 text-xl font-bold tabular-nums tracking-tight text-[#0B1220]">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EDF7] px-5 py-3 sm:px-6">
                  <p className="text-xs text-[#6B7C94]">
                    Target:{" "}
                    <span className="font-mono font-semibold text-[#0B1220]">
                      {scannedUrl}
                    </span>
                    {scanSample || isSampleMode
                      ? " · Sample scan results"
                      : ""}
                  </p>
                  <div className="inline-flex rounded-md border border-[#D7E0EE] bg-[#F8FAFD] p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setActiveTab("nocode")}
                      className={cn(
                        "rounded-md px-3 py-1.5 transition",
                        activeTab === "nocode"
                          ? "bg-[#00B8D4] text-[#04131A]"
                          : "text-[#4A5B73] hover:text-[#0B1220]",
                      )}
                    >
                      Store owner
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("builder")}
                      className={cn(
                        "rounded-md px-3 py-1.5 transition",
                        activeTab === "builder"
                          ? "bg-[#00B8D4] text-[#04131A]"
                          : "text-[#4A5B73] hover:text-[#0B1220]",
                      )}
                    >
                      Builder &amp; code
                    </button>
                  </div>
                </div>

                {activeTab === "nocode" ? (
                  <div className="space-y-3 p-4 sm:p-5">
                    {issues.map((item, index) => (
                      <article
                        key={item.id}
                        className="rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-[#0B1220] px-2 py-0.5 font-mono text-[10px] font-bold text-[#7AD4E4]">
                              #{index + 1}
                            </span>
                            <span className="rounded-md border border-[#D7E0EE] bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#6B7C94]">
                              Issue · free
                            </span>
                          </div>
                          {!isSubscribed ? (
                            <button
                              type="button"
                              onClick={unlockFixes}
                              className={cn(
                                "rounded-md px-3 py-1.5 text-xs font-bold transition",
                                cyan,
                              )}
                            >
                              Subscribe to unlock AI fix
                            </button>
                          ) : null}
                        </div>
                        <h3 className="mt-3 text-base font-bold tracking-tight text-[#0B1220]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                          {item.freeFinding}
                        </p>
                        <p className="mt-2 text-xs font-semibold text-[#008CA3]">
                          Why it matters: {item.customerImpact}
                        </p>
                        {isSubscribed ? (
                          <div className="mt-4 rounded-md border border-[#99E6F0] bg-[#E6FAFD] p-3.5">
                            <p className="text-[10px] font-bold uppercase tracking-wide text-[#008CA3]">
                              Unlocked AI fix
                            </p>
                            <p className="mt-1.5 text-sm text-[#0B1220]">
                              {item.unlockedFix}
                            </p>
                            <p className="mt-2 text-xs text-[#6B7C94]">
                              {item.devTodo}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                try {
                                  sessionStorage.setItem(
                                    "shelfseo-send-fix",
                                    JSON.stringify({
                                      prompt: `${item.unlockedFix} ${item.devTodo}`,
                                      issueId: item.id,
                                    }),
                                  );
                                } catch {
                                  // ignore
                                }
                                router.push(
                                  "/workspace?tab=studio&from=fix",
                                );
                              }}
                              className="mt-3 rounded-md border border-[#D7E0EE] bg-white px-3 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#00B8D4]"
                            >
                              Send fix to Code Studio →
                            </button>
                          </div>
                        ) : (
                          <div className="mt-4 rounded-md border border-dashed border-[#7AD4E4] bg-[#F0FBFD] px-3.5 py-3 text-xs text-[#0B1220]">
                            <span className="font-bold text-[#008CA3]">
                              Locked AI solution:{" "}
                            </span>
                            Plain-English steps + code diffs ready after
                            subscribe.
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4 bg-[#0B1220] p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold">
                          0–100 site, code &amp; autopilot
                        </h3>
                        <p className="text-xs text-[#9BB0C9]">
                          Diffs, TODO markers, Auto-approve OFF — approve before
                          deploy.
                        </p>
                      </div>
                      <label className="flex cursor-pointer items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs">
                        <input
                          type="checkbox"
                          checked={autoApprove}
                          onChange={(e) => setAutoApprove(e.target.checked)}
                          className="h-3.5 w-3.5 accent-[#00B8D4]"
                        />
                        <span>Auto-approve</span>
                        <span className="bg-white/10 px-1.5 py-0.5 text-[10px] text-[#9BB0C9]">
                          {autoApprove ? "ON" : "OFF (Default)"}
                        </span>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <pre className="overflow-x-auto rounded-lg border border-red-400/25 bg-[#1A1014] p-3 font-mono text-xs text-[#E8C9D0]">
                        {`// Before\n// Missing structured metadata & /.well-known/ucp`}
                      </pre>
                      <pre className="overflow-x-auto rounded-lg border border-[#00B8D4]/30 bg-[#0A1A1E] p-3 font-mono text-xs text-[#B8F0F8]">
                        {`// After\n// Added schema & /.well-known/ucp starter\n// TODO: live API keys, payment config & production URLs`}
                      </pre>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#E8C46A]">
                        {deployApproved
                          ? "Preview deployment approved in sample mode."
                          : "Deployment paused until you approve."}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={handleApproveDeploy}
                          className={cn(
                            "rounded-md px-4 py-2 text-xs font-bold transition",
                            cyan,
                          )}
                        >
                          {deployApproved ? "Approved" : "Approve & deploy"}
                        </button>
                        <button
                          type="button"
                          onClick={() => router.push("/workspace?tab=studio")}
                          className="rounded-md border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                        >
                          Open full No-code + Studio
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 border-t border-[#E6EDF7] bg-[#F8FAFD] px-5 py-4 sm:px-6">
                  <Link
                    href={`/free-url-test?url=${encodeURIComponent(url)}&scan=1`}
                    className="rounded-md bg-[#0B1220] px-3.5 py-2 text-xs font-semibold text-[#7AD4E4] hover:bg-[#152036]"
                  >
                    Open full Free URL Test
                  </Link>
                  <Link
                    href="/workspace?tab=autopilot"
                    className="rounded-md border border-[#D7E0EE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#00B8D4]"
                  >
                    Open Autopilot
                  </Link>
                  <Link
                    href="/projects"
                    className="rounded-md border border-[#D7E0EE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#00B8D4]"
                  >
                    Open Projects hub
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C5D3E8] bg-[#07111F] text-[#C5D3E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
              ShelfSEO
            </p>
            <p className="mt-1 text-sm text-[#8A9BB3]">
              Digital SEO, AI visibility, and site &amp; code in one platform.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/tools" className="hover:text-white">
              Tools
            </Link>
            <Link href="/free-url-test" className="hover:text-white">
              Free URL test
            </Link>
            <Link href="/workspace" className="hover:text-white">
              Workspace
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
