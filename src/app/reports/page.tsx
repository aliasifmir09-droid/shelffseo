import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { overviewSample } from "@/lib/product/overview-sample";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/reports",
  title: "Reports — executive, operator, agency",
  description:
    "ShelfSEO reports tie every line to an issue, fix, and measured outcome.",
  noIndex: true,
});

export default function ReportsPage() {
  const d = overviewSample;

  return (
    <AppShell title="Reports" hideTitle>
      <div className="space-y-6">
        <header>
          <h1 className="text-[28px] font-semibold tracking-tight text-[var(--ss-ink)]">
            SEO report for {d.site}
          </h1>
          <p className="mt-1 text-sm text-[var(--ss-slate)]">
            Executive summary · sample · last 28 days
          </p>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Pages analyzed", value: "1,284" },
            { label: "Critical issues", value: "3" },
            { label: "High-priority issues", value: "14" },
            { label: "Healthy pages", value: "842" },
            { label: "Estimated traffic opportunities", value: "36" },
            { label: "Fixes ready to review", value: "14" },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
            >
              <p className="text-xs text-[var(--ss-slate)]">{c.label}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{c.value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-sm font-semibold text-[var(--ss-slate)]">
            Top recommendation
          </h2>
          <p className="mt-2 text-base font-semibold text-[var(--ss-ink)]">
            Fix product schema on 48 URLs.
          </p>
          <p className="mt-1 text-sm text-[var(--ss-slate)]">
            Expected result: improve eligibility for rich results and product
            discovery.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            {[
              "Executive summary",
              "Technical SEO",
              "Content",
              "Rankings",
              "Organic keywords",
              "Competitors",
              "Page audit",
              "Fixes",
              "Export",
            ].map((tab) => (
              <span
                key={tab}
                className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] px-2.5 py-1 text-[var(--ss-slate)]"
              >
                {tab}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--ss-slate)]">
            Export: PDF · CSV · shareable URL · scheduled · agency white-label
            (sample until billing).
          </p>
        </section>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
            <h2 className="text-lg font-semibold">Wins</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {d.wins.map((w) => (
                <li key={w.topic}>
                  <strong>{w.topic}</strong>
                  <span className="text-[var(--ss-slate)]"> — {w.detail}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
            <h2 className="text-lg font-semibold">Next 5 actions</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm">
              {d.priorityActions.map((a) => (
                <li key={a.id}>
                  {a.title}{" "}
                  <Link
                    href={a.fixHref}
                    className="font-semibold text-[var(--ss-brand)]"
                  >
                    open
                  </Link>
                </li>
              ))}
              <li>
                Export operator CSV{" "}
                <button
                  type="button"
                  className="font-semibold text-[var(--ss-brand)]"
                >
                  (sample)
                </button>
              </li>
            </ol>
          </section>
        </div>

        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Operator report</h2>
          <p className="mt-1 text-sm text-[var(--ss-slate)]">
            Findings → owners → status → evidence → deployment history.{" "}
            <Link href="/audit" className="font-semibold text-[var(--ss-brand)]">
              Open audit table
            </Link>
          </p>
        </section>

        <section className="rounded-xl border border-dashed border-[var(--ss-border)] bg-[var(--ss-canvas)] p-5">
          <h2 className="text-lg font-semibold">Agency white-label</h2>
          <p className="mt-1 text-sm text-[var(--ss-slate)]">
            Client logo, custom narrative, scheduled PDF/CSV, client-safe findings
            view — available on Agency plan when billing is live.
          </p>
          <Link
            href="/pricing"
            className="mt-3 inline-block text-sm font-semibold text-[var(--ss-brand)]"
          >
            View plans →
          </Link>
        </section>
      </div>
    </AppShell>
  );
}
