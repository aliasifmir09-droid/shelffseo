"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type GrowthFix = {
  issueId: string;
  title: string;
  detail: string;
  severity: string;
  fixText: string;
  status: "found" | "applied" | "verified" | "returned";
};

type GrowthState = {
  authenticated: boolean;
  site: {
    website: string;
    hostname: string;
    lastScanAt: string | null;
    lastScore: number | null;
  } | null;
  fixes: GrowthFix[];
  scans: { id: string; score: number | null; createdAt: string }[];
  analystTools: {
    siteAnalyzer: boolean;
    pagespeed: boolean;
    searchConsole: boolean;
    analytics: boolean;
    googleReady: boolean;
  };
};

const STATUS_LABEL: Record<GrowthFix["status"], string> = {
  found: "Mistake found",
  applied: "Fix marked applied. The last scan still found this mistake.",
  verified: "Watch confirmed the fix stayed",
  returned: "The mistake came back",
};

function stale(lastScanAt: string | null) {
  if (!lastScanAt) return true;
  return Date.now() - new Date(lastScanAt).getTime() > 20 * 60 * 60 * 1000;
}

export function GrowthConsole() {
  const [state, setState] = useState<GrowthState | null>(null);
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/growth", { cache: "no-store" })
      .then((res) => res.json())
      .then(async (data: GrowthState) => {
        if (cancelled) return;
        setState(data);
        if (data.site?.website) setWebsite(data.site.website);
        if (!data.authenticated || !data.site || !stale(data.site.lastScanAt)) return;
        setBusy(true);
        const res = await fetch("/api/growth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "scan" }),
        });
        const next = (await res.json()) as GrowthState & { error?: string };
        if (cancelled) return;
        if (!res.ok) setError(next.error || "The watch scan could not run.");
        else setState(next);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load the growth workspace.");
      })
      .finally(() => {
        if (!cancelled) setBusy(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function post(body: Record<string, string>) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/growth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as GrowthState & { error?: string };
      if (res.status === 401) {
        window.location.href = "/login?next=/growth";
        return;
      }
      if (!res.ok) {
        setError(data.error || "Could not update the website.");
        return;
      }
      setState(data);
    } catch {
      setError("Could not reach the growth workspace.");
    } finally {
      setBusy(false);
    }
  }

  if (!state) {
    return <p className="text-sm text-[var(--ss-ink-soft)]">Loading the growth workspace…</p>;
  }

  const openFixes = state.fixes.filter((fix) => fix.status !== "verified");
  const verified = state.fixes.filter((fix) => fix.status === "verified");

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl border border-[var(--ss-border)] bg-white p-5">
        <h2 className="text-lg font-semibold">Connect the website</h2>
        <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
          ShelfSEO reads the live page, finds the mistakes, writes the fix, and scans again to
          confirm the change stayed.
        </p>
        {!state.authenticated ? (
          <p className="mt-4 text-sm">
            <Link href="/login?next=/growth" className="font-semibold text-[var(--ss-blue)]">
              Log in
            </Link>{" "}
            to connect a website.
          </p>
        ) : (
          <form
            className="mt-4 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              void post({ action: "connect", website });
            }}
          >
            <input
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              placeholder="https://yourbrand.com"
              aria-label="Website to connect"
              className="h-11 flex-1 rounded-md border border-[var(--ss-border)] px-3 text-sm"
            />
            <button
              type="submit"
              disabled={busy || !website.trim()}
              className="h-11 rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white disabled:opacity-60"
            >
              {busy ? "Reading the page…" : state.site ? "Reconnect and scan" : "Connect and scan"}
            </button>
          </form>
        )}
        {state.site ? (
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Connected: {state.site.hostname}
            {state.site.lastScore != null ? ` · page score ${state.site.lastScore}` : ""}
            {state.site.lastScanAt
              ? ` · last scan ${new Date(state.site.lastScanAt).toLocaleString()}`
              : ""}
          </p>
        ) : null}
        {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
      </section>

      <section className="rounded-2xl border border-[var(--ss-border)] bg-white p-5">
        <h2 className="text-lg font-semibold">Analyst tools</h2>
        <ul className="mt-3 grid gap-2 text-sm">
          <li>
            Site analyzer:{" "}
            {busy
              ? "Reading the connected website"
              : state.site?.lastScanAt
                ? `Last read ${state.site.hostname}`
                : state.site
                  ? "Website connected. Scan to read the page."
                  : "Waiting for a website"}
          </li>
          <li>
            PageSpeed:{" "}
            {state.analystTools.pagespeed
              ? "Live mobile speed checks are on"
              : "Speed checks run when PageSpeed answers"}
          </li>
          <li>
            Google Search Console: not connected. Measured queries stay off until Google access is
            authorized.
          </li>
          <li>
            Google Analytics: not connected. Visits and leads stay off until Analytics is authorized.
          </li>
        </ul>
      </section>

      {state.site ? (
        <section className="rounded-2xl border border-[var(--ss-border)] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Mistakes and fixes</h2>
            <button
              type="button"
              disabled={busy}
              onClick={() => void post({ action: "scan" })}
              className="h-10 rounded-md border border-[var(--ss-border)] px-3 text-sm font-semibold disabled:opacity-60"
            >
              {busy ? "Watching…" : "Scan and watch"}
            </button>
          </div>
          {openFixes.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
              {state.fixes.length === 0
                ? "No scan yet. Connect the website to find the first mistakes."
                : "No open mistakes on the last scan. ShelfSEO keeps watching for a change that comes undone."}
            </p>
          ) : (
            <ul className="mt-4 grid gap-3">
              {openFixes.map((fix) => (
                <li key={fix.issueId} className="rounded-xl border border-[var(--ss-border)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ss-ink-soft)]">
                    {STATUS_LABEL[fix.status]} · {fix.severity}
                  </p>
                  <h3 className="mt-1 font-semibold">{fix.title}</h3>
                  <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{fix.detail}</p>
                  <p className="mt-3 text-sm">{fix.fixText}</p>
                  {fix.status !== "applied" ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void post({ action: "applied", issueId: fix.issueId })}
                      className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--ss-blue)]"
                    >
                      I applied this fix
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {verified.length > 0 ? (
        <section className="rounded-2xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Fixes the watch confirmed</h2>
          <ul className="mt-3 grid gap-2 text-sm">
            {verified.map((fix) => (
              <li key={fix.issueId}>
                {fix.title} · verified
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {state.scans.length > 0 ? (
        <section className="rounded-2xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Watch history</h2>
          <ul className="mt-3 grid gap-2 text-sm text-[var(--ss-ink-soft)]">
            {state.scans.map((scan) => (
              <li key={scan.id}>
                {new Date(scan.createdAt).toLocaleString()} · page score {scan.score ?? "—"}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
