"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { companyContact } from "@/lib/content/company-contact";

const STORAGE_KEY = "shelfseo-compare-unlocked";

export function readCompareUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeCompareUnlocked() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function CompareUnlockPanel({
  yourUrl,
  yourScore,
  compareUrl,
  onCompareUrlChange,
  unlocked,
  onUnlocked,
  rivalScore,
  rivalHost,
  yourPerf,
  rivalPerf,
  yourBroken,
  rivalBroken,
  comparePending,
}: {
  yourUrl: string;
  yourScore: number;
  compareUrl: string;
  onCompareUrlChange: (value: string) => void;
  unlocked: boolean;
  onUnlocked: (compareUrl: string) => void;
  rivalScore: number | null;
  rivalHost: string;
  yourPerf: string | number;
  rivalPerf: string | number;
  yourBroken: string | number;
  rivalBroken: string | number;
  comparePending: boolean;
}) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function hostOf(raw: string) {
    try {
      return new URL(raw.startsWith("http") ? raw : `https://${raw}`).hostname;
    } catch {
      return raw || "—";
    }
  }

  function submitUnlock(e: React.FormEvent) {
    e.preventDefault();
    const rival = compareUrl.trim();
    if (!rival) {
      setStatus("error");
      setMessage("Add a competitor website.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Consent is required to unlock compare.");
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            intent: "competitor-compare",
            path: "compare-unlock",
            email,
            website: yourUrl,
            message: `Competitor compare request for ${rival}`,
            consent: true,
            service: "Competitor compare unlock",
            consultation: "Email compare unlock",
            timeline: "ASAP",
            budget: "Compare unlock",
          }),
        });
        const data = (await res.json().catch(() => null)) as {
          error?: string;
          message?: string;
        } | null;
        if (!res.ok) {
          throw new Error(data?.error || "Could not unlock compare");
        }
        writeCompareUnlocked();
        setStatus("ok");
        setMessage(data?.message || "Compare unlocked.");
        onUnlocked(rival);
      } catch (err) {
        setStatus("error");
        setMessage(err instanceof Error ? err.message : "Unlock failed");
      }
    });
  }

  function runUnlockedCompare(e: React.FormEvent) {
    e.preventDefault();
    const rival = compareUrl.trim();
    if (!rival) {
      setStatus("error");
      setMessage("Add a competitor website.");
      return;
    }
    setStatus("idle");
    setMessage("");
    onUnlocked(rival);
  }

  return (
    <div className="ss-report-dashboard overflow-hidden rounded-2xl border border-white/10 text-white shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
      <div className="ss-report-panel relative isolate overflow-hidden px-5 py-6 sm:px-6">
        <div className="ss-scan-band-grid absolute inset-0 opacity-50" aria-hidden />
        <div className="relative z-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
            Competitor compare
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
            See how you stack up against a rival site
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-white/60">
            The free scan shows the mistakes on your website and one other site.
            Contact ShelfSEO for the solution. Payment is not taken online.
          </p>

          {rivalScore != null ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="ss-score-kpi">
                <p className="ss-score-kpi-label">Your site</p>
                <p className="mt-1 truncate text-xs text-white/55">
                  {hostOf(yourUrl)}
                </p>
                <p className="ss-score-kpi-value mt-2">
                  {yourScore}
                  <span>/100</span>
                </p>
                <p className="ss-score-kpi-hint">
                  Perf {yourPerf} · Broken links {yourBroken}
                </p>
              </div>
              <div className="ss-score-kpi">
                <p className="ss-score-kpi-label">Competitor</p>
                <p className="mt-1 truncate text-xs text-white/55">{rivalHost}</p>
                <p className="ss-score-kpi-value mt-2">
                  {rivalScore}
                  <span>/100</span>
                </p>
                <p className="ss-score-kpi-hint">
                  Perf {rivalPerf} · Broken links {rivalBroken}
                </p>
              </div>
              <p className="sm:col-span-2 text-xs text-white/55">
                {yourScore >= rivalScore
                  ? "You’re ahead on this snapshot — keep fixing gaps in the console below."
                  : "Competitor leads on this snapshot — use the priority queue, then call ShelfSEO."}{" "}
                Full issue detail stays on your URL.
              </p>
            </div>
          ) : null}

          <form
            className="mt-5 space-y-3"
            onSubmit={unlocked ? runUnlockedCompare : submitUnlock}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="shelfseo-compare-rival"
                  className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45"
                >
                  Competitor website
                </label>
                <Input
                  id="shelfseo-compare-rival"
                  value={compareUrl}
                  onChange={(e) => onCompareUrlChange(e.target.value)}
                  placeholder="competitor.com"
                  autoComplete="off"
                  className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 !text-white placeholder:!text-white/35"
                />
              </div>
              {!unlocked ? (
                <div>
                  <label
                    htmlFor="shelfseo-compare-email"
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45"
                  >
                    Work email
                  </label>
                  <Input
                    id="shelfseo-compare-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 !text-white placeholder:!text-white/35"
                  />
                </div>
              ) : (
                <div className="flex items-end">
                  <p className="rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-2.5 font-mono text-[11px] text-[#86EFAC]">
                    Email unlocked · compare ready this session
                  </p>
                </div>
              )}
            </div>

            {!unlocked ? (
              <label className="flex items-start gap-2 text-xs text-white/60">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  I agree ShelfSEO may email me about this compare and related
                  SEO help.{" "}
                  <a
                    href="/privacy"
                    className="font-semibold text-[#93C5FD] hover:underline"
                  >
                    Privacy
                  </a>
                </span>
              </label>
            ) : null}

            {/* honeypot */}
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
            />

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                disabled={pending || comparePending || !compareUrl.trim()}
                className="min-h-11 rounded-xl bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)] hover:bg-white/90 disabled:opacity-60"
              >
                {pending || comparePending
                  ? "Running compare…"
                  : unlocked
                    ? "Run competitor compare"
                    : "Unlock compare with email"}
              </Button>
              <a
                href={companyContact.phoneHref}
                className="text-sm font-semibold text-[#93C5FD] hover:underline"
              >
                Or call {companyContact.phone}
              </a>
            </div>

            {status === "error" ? (
              <p className="text-sm text-rose-200">{message}</p>
            ) : null}
            {status === "ok" && !rivalScore ? (
              <p className="text-sm text-[#86EFAC]">{message}</p>
            ) : null}
          </form>
        </div>
      </div>
    </div>
  );
}
