"use client";

import Link from "next/link";
import { useState } from "react";
import { corporateDashboardNav } from "@/lib/nav";

function tabKey(label: string) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

export function CorporateDashboard({ initialTab = "executive-summary" }: { initialTab?: string }) {
  const [tab, setTab] = useState(initialTab);

  return (
    <div className="min-h-screen bg-[var(--ss-bg)]">
      <header className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/corporate" className="text-sm font-semibold">
              ShelfSEO Corporate
            </Link>
            <span className="rounded-full bg-[var(--ss-muted)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ss-ink-soft)]">
              Sample · multi-brand workspace
            </span>
          </div>
          <Link
            href="/contact?intent=corporate-assessment"
            className="rounded-md bg-[var(--ss-navy)] px-3 py-1.5 text-xs font-semibold text-white"
          >
            Request assessment
          </Link>
        </div>
      </header>

      <div className="ss-container grid gap-6 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="ss-card h-fit p-3">
          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
            Corporate views
          </p>
          <nav className="space-y-0.5">
            {corporateDashboardNav.map((item) => {
              const key = tabKey(item.label);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`block w-full rounded-md px-2.5 py-2 text-left text-sm ${
                    tab === key
                      ? "bg-[var(--ss-muted)] font-semibold"
                      : "text-[var(--ss-ink-soft)] hover:bg-[var(--ss-muted)]/70"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="space-y-5">
          <section className="ss-card p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
              Sample enterprise workspace
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              Northline Holdings · 4 brands · 12 locations
            </h1>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Roles · approvals · budgets · exportable executive reports · illustrative sample only
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {[
                "Multiple websites",
                "Multiple brands",
                "Multiple locations",
                "User roles",
                "Approval permissions",
                "Department ownership",
                "Scheduled reports",
                "White-label reports",
                "SSO roadmap",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--ss-border)] bg-[var(--ss-bg)] px-2.5 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {(tab === "executive-summary" || tab === "marketing-performance" || tab === "seo-performance") && (
            <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ["Organic traffic", "Sample trend ↑"],
                ["Leads / pipeline", "Sample · tracked"],
                ["AI mention trend", "41% → roadmap"],
                ["Work completed", "18 verified"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-[var(--ss-border)] bg-white p-4">
                  <p className="text-xs text-[var(--ss-ink-soft)]">{k}</p>
                  <p className="mt-2 text-lg font-semibold">{v}</p>
                </div>
              ))}
            </section>
          )}

          <section className="ss-card p-5">
            <h2 className="text-lg font-semibold tracking-tight">
              {tab.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              {copyForTab(tab)}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4 text-sm">
                <p className="font-semibold">Open work</p>
                <p className="mt-2 text-[var(--ss-ink-soft)]">
                  Schema deployment · content gap pages · stakeholder approvals pending
                </p>
              </div>
              <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4 text-sm">
                <p className="font-semibold">Completed work</p>
                <p className="mt-2 text-[var(--ss-ink-soft)]">
                  Canonical cleanup · internal linking hubs · executive report published
                </p>
              </div>
            </div>
          </section>

          {tab === "risk-and-compliance" && (
            <section className="ss-card p-5 text-sm text-[var(--ss-ink-soft)]">
              <p>
                Security controls and compliance requirements are reviewed during project
                discovery. Audit history, change control, and vendor access logs are available
                for retainer clients. No unverified SOC 2 / ISO / HIPAA / PCI claims.
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function copyForTab(tab: string) {
  const map: Record<string, string> = {
    "executive-summary":
      "Executive layer: organic visibility trend, AI mention trend, competitor movement, top opportunities, work completed, and next-month priorities — without a raw dump of hundreds of crawl errors.",
    "marketing-performance":
      "Marketing layer: keywords, pages, content, rankings, AI citations, conversion paths, and campaign-adjacent performance notes.",
    "seo-performance":
      "SEO performance across brands and locations with ownership, budgets, and prioritized backlog.",
    "ai-visibility":
      "AI platforms checked, mention/citation rates, competitor citations, and recommended content actions.",
    "technical-health":
      "Technical report: crawl, indexation, schema, performance, accessibility, security, and deployment details.",
    "content-performance":
      "Content performance and gaps tied to commercial and AI-visibility opportunities.",
    "competitor-comparison":
      "Competitor movement across SEO and AI citation surfaces with opportunity notes.",
    "conversion-results":
      "Conversion results and funnel friction linked to SEO and website workstreams.",
    "open-work":
      "Open work with assignees, due dates, approval state, and department ownership.",
    "completed-work":
      "Completed and verified work with before/after notes suitable for stakeholder updates.",
    "risk-and-compliance":
      "Risk and compliance view for access, changes, vendors, and incident process references.",
  };
  return map[tab] ?? "Corporate reporting view — illustrative sample workspace.";
}
