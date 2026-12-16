"use client";

import { useState } from "react";
import Link from "next/link";
import {
  aiPromptRows,
  commerceSubscores,
  overviewSample,
} from "@/lib/product/overview-sample";
import { MethodologyTooltip } from "@/components/product/methodology-tooltip";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "google", label: "Google" },
  { id: "ai", label: "AI answers" },
  { id: "commerce", label: "Agentic commerce" },
  { id: "competitors", label: "Competitors" },
  { id: "opportunities", label: "Opportunities" },
] as const;

export function VisibilityScreen({ initialTab = "google" }: { initialTab?: string }) {
  const [tab, setTab] = useState(
    tabs.some((t) => t.id === initialTab) ? initialTab : "google",
  );

  const commerceTotal = commerceSubscores.reduce((s, x) => s + x.score, 0);
  const commerceMax = commerceSubscores.reduce((s, x) => s + x.max, 0);
  const commerceScore = Math.round((commerceTotal / commerceMax) * 100);

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[28px] font-semibold tracking-tight text-[var(--ss-ink)]">
          Visibility
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-[var(--ss-slate)]">
          Flagship view: Google rankings, AI answers, and agentic commerce in one
          timeline — with evidence beside every score.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 border-b border-[var(--ss-border)] pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-semibold",
              tab === t.id
                ? "bg-[var(--ss-brand)] text-white"
                : "text-[var(--ss-slate)] hover:bg-[var(--ss-canvas)]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "google" ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Share of voice", value: "18.4%" },
              { label: "Top 3", value: "12" },
              { label: "Top 10", value: "41" },
              { label: "Top 20", value: "78" },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
              >
                <p className="text-xs text-[var(--ss-slate)]">{c.label}</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums">
                  {c.value}
                </p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
            <h2 className="text-lg font-semibold">Ranking distribution</h2>
            <p className="mt-1 text-xs text-[var(--ss-slate)]">
              Sample SERP · US · Desktop · Search Console impressions when bound
            </p>
            <div className="mt-4 flex h-24 items-end gap-2">
              {[8, 14, 22, 18, 12, 9, 6].map((v, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t bg-[var(--ss-brand)]"
                    style={{ height: `${v * 4}px` }}
                  />
                  <span className="text-[10px] text-[var(--ss-slate)]">
                    {["1–3", "4–10", "11–20", "21–50", "51+", "Lost", "New"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === "ai" ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Prompt coverage", value: "48" },
              { label: "Mention rate", value: "41%" },
              { label: "Citation rate", value: "22%" },
              { label: "Recommend rate", value: "14%" },
              { label: "Displacement ops", value: "9" },
              { label: "Freshness", value: "6h" },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-[var(--ss-border)] bg-white p-3"
              >
                <p className="text-[11px] text-[var(--ss-slate)]">{c.label}</p>
                <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--ss-ai)]">
                  {c.value}
                </p>
              </div>
            ))}
          </div>
          <div className="overflow-x-auto rounded-xl border border-[var(--ss-border)] bg-white">
            <table className="min-w-full text-left text-[13px]">
              <thead className="border-b border-[var(--ss-border)] bg-[var(--ss-canvas)] text-[11px] font-semibold uppercase text-[var(--ss-slate)]">
                <tr>
                  <th className="px-3 py-2.5">Prompt</th>
                  <th className="px-3 py-2.5">Model</th>
                  <th className="px-3 py-2.5">Mentioned</th>
                  <th className="px-3 py-2.5">Citation</th>
                  <th className="px-3 py-2.5">Context</th>
                  <th className="px-3 py-2.5">Competitors</th>
                  <th className="px-3 py-2.5">Next action</th>
                </tr>
              </thead>
              <tbody>
                {aiPromptRows.map((row) => (
                  <tr
                    key={row.prompt + row.model}
                    className="border-b border-[var(--ss-border)] last:border-0"
                  >
                    <td className="px-3 py-3 font-medium">{row.prompt}</td>
                    <td className="px-3 py-3">{row.model}</td>
                    <td className="px-3 py-3">{row.mentioned ? "Yes" : "No"}</td>
                    <td className="px-3 py-3">{row.citation ? "Yes" : "No"}</td>
                    <td className="px-3 py-3 text-[var(--ss-slate)]">
                      {row.context}
                    </td>
                    <td className="px-3 py-3 tabular-nums">{row.competitors}</td>
                    <td className="px-3 py-3">
                      <Link
                        href="/content"
                        className="font-semibold text-[var(--ss-brand)]"
                      >
                        {row.next}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[var(--ss-slate)]">
            Each row includes model, timestamp, and methodology in live mode.
            Sample prompts are labeled and reproducible fixtures only.
          </p>
        </div>
      ) : null}

      {tab === "commerce" ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="text-lg font-semibold text-[var(--ss-commerce)]">
                Agentic commerce readiness {commerceScore}/100
              </h2>
              <MethodologyTooltip
                label="Agentic commerce readiness"
                source="ShelfSEO commerce checks (sample)"
                range="Last scan"
                calculation="Weighted sum of product, offer, schema, feed, trust, transaction sub-scores"
                confidence="modeled"
              />
            </div>
            <ul className="mt-4 space-y-2">
              {commerceSubscores.map((s) => (
                <li key={s.label} className="flex items-center gap-3 text-sm">
                  <span className="w-40 text-[var(--ss-ink)]">{s.label}</span>
                  <div className="h-2 flex-1 rounded-full bg-[var(--ss-canvas)]">
                    <div
                      className="h-2 rounded-full bg-[var(--ss-commerce)]"
                      style={{ width: `${(s.score / s.max) * 100}%` }}
                    />
                  </div>
                  <span className="w-16 tabular-nums font-semibold">
                    {s.score}/{s.max}
                  </span>
                  <span className="w-28 text-xs text-[var(--ss-slate)]">
                    {s.blocker
                      ? "1 blocker"
                      : `${s.warnings} warning${s.warnings === 1 ? "" : "s"}`}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/commerce"
              className="mt-4 inline-block text-sm font-semibold text-[var(--ss-commerce)]"
            >
              Open commerce workspace →
            </Link>
          </div>
        </div>
      ) : null}

      {tab === "competitors" ? (
        <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Competitor gaps</h2>
          <ul className="mt-3 space-y-3">
            {overviewSample.competitorWins.map((c) => (
              <li key={c.competitor} className="border-b border-[var(--ss-border)] pb-3">
                <p className="font-semibold">{c.competitor}</p>
                <p className="text-sm text-[var(--ss-slate)]">{c.gap}</p>
                <p className="mt-1 text-xs text-[var(--ss-brand)]">{c.evidence}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {tab === "opportunities" ? (
        <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Estimated opportunities</h2>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            Labeled estimated opportunity — not booked revenue until GA4/commerce
            data is bound.
          </p>
          <p className="mt-4 text-3xl font-semibold tabular-nums">36</p>
          <Link
            href="/fixes"
            className="mt-3 inline-block text-sm font-semibold text-[var(--ss-brand)]"
          >
            Convert to fix queue →
          </Link>
        </div>
      ) : null}
    </div>
  );
}
