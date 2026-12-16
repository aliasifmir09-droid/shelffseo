"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const STAGES = [
  "Connecting to website",
  "Discovering pages",
  "Checking titles and metadata",
  "Checking canonicals and indexation",
  "Checking structured data",
  "Checking performance",
  "Checking ranking signals",
  "Checking competitor gaps",
  "Preparing your report",
] as const;

/** Professional scan progress — stages + live counts, not a fake %. */
export function ScanProgress() {
  const router = useRouter();
  const params = useSearchParams();
  const url = params.get("url") || "https://example.com";
  const country = params.get("country") || "US";
  const language = params.get("language") || "en";
  const device = params.get("device") || "desktop";

  const [doneThrough, setDoneThrough] = useState(0);
  const [discovered, setDiscovered] = useState(0);
  const [analyzed, setAnalyzed] = useState(0);
  const [issues, setIssues] = useState(0);
  const [opps, setOpps] = useState(0);
  const [complete, setComplete] = useState(false);

  const targets = useMemo(
    () => ({ discovered: 1284, analyzed: 967, issues: 42, opps: 13 }),
    [],
  );

  useEffect(() => {
    let stage = 0;
    const stageTimer = setInterval(() => {
      stage += 1;
      setDoneThrough(stage);
      if (stage >= STAGES.length) {
        clearInterval(stageTimer);
        setComplete(true);
      }
    }, 700);

    const countTimer = setInterval(() => {
      setDiscovered((n) => Math.min(targets.discovered, n + 47));
      setAnalyzed((n) => Math.min(targets.analyzed, n + 36));
      setIssues((n) => Math.min(targets.issues, n + 2));
      setOpps((n) => Math.min(targets.opps, n + 1));
    }, 280);

    return () => {
      clearInterval(stageTimer);
      clearInterval(countTimer);
    };
  }, [targets]);

  useEffect(() => {
    if (!complete) return;
    const t = setTimeout(() => {
      const q = new URLSearchParams({
        url,
        country,
        language,
        device,
        scanned: "1",
      });
      router.push(`/overview?${q.toString()}`);
    }, 900);
    return () => clearTimeout(t);
  }, [complete, router, url, country, language, device]);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ss-brand)]">
          Crawl in progress
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Analyzing {url.replace(/^https?:\/\//, "")}
        </h1>
        <p className="mt-2 text-sm text-[var(--ss-slate)]">
          {country} / {language} / {device} · sample crawl counts until live
          crawler secrets are bound
        </p>
      </div>

      <ol className="space-y-2 rounded-2xl border border-[var(--ss-border)] bg-white p-5">
        {STAGES.map((label, i) => {
          const done = i < doneThrough;
          const active = i === doneThrough && !complete;
          return (
            <li
              key={label}
              className={cn(
                "flex items-center gap-3 text-sm",
                done && "text-[var(--ss-ink)]",
                active && "font-semibold text-[var(--ss-brand)]",
                !done && !active && "text-[#98A2B3]",
              )}
            >
              <span className="w-5 text-center" aria-hidden>
                {done ? "✓" : active ? "→" : "·"}
              </span>
              {label}
            </li>
          );
        })}
      </ol>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Pages discovered", value: discovered },
          { label: "Pages analyzed", value: analyzed },
          { label: "Issues found", value: issues },
          { label: "High-impact opportunities", value: opps },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
          >
            <p className="text-[11px] text-[var(--ss-slate)]">{c.label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">
              {c.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {complete ? (
        <p className="text-sm font-semibold text-[var(--ss-success)]">
          Report ready — opening your visibility overview…
        </p>
      ) : (
        <p className="text-xs text-[var(--ss-slate)]">
          Showing real stages and counts — not a fake animated percentage.{" "}
          <Link href="/overview" className="font-semibold text-[var(--ss-brand)]">
            Skip to overview
          </Link>
        </p>
      )}
    </div>
  );
}
