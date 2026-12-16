"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Props = {
  website: string;
  businessType: string;
  location: string;
  services: string[];
};

type Issue = {
  id: string;
  title: string;
  explanation: string;
  pages: string[];
  impact: string;
  fix: string;
  effort: string;
  priority: "Critical" | "High" | "Medium";
  owner: string;
  status: "ready" | "approved" | "deployed" | "rejected";
};

const nav = [
  "Overview",
  "Pages",
  "SEO audit",
  "Website performance",
  "Rankings",
  "AI visibility",
  "Competitors",
  "Content",
  "Fixes",
  "Reports",
  "Project progress",
  "Support",
] as const;

const sampleIssues: Issue[] = [
  {
    id: "1",
    title: "Missing meta descriptions on service pages",
    explanation: "Several money pages lack unique meta descriptions, weakening SERP click potential.",
    pages: ["/services", "/pricing", "/about"],
    impact: "Lower click-through from search results",
    fix: "Write unique meta descriptions tied to each page intent",
    effort: "2–4 hours",
    priority: "High",
    owner: "SEO specialist",
    status: "ready",
  },
  {
    id: "2",
    title: "Product schema incomplete",
    explanation: "Offer fields such as price and availability are missing on key product templates.",
    pages: ["/products/*"],
    impact: "Weaker rich-result and shopping eligibility",
    fix: "Bind required Product/Offer properties in the template",
    effort: "1–2 days",
    priority: "Critical",
    owner: "Developer",
    status: "ready",
  },
  {
    id: "3",
    title: "Mobile LCP above target on homepage",
    explanation: "Hero media and render-blocking scripts delay largest contentful paint on mobile.",
    pages: ["/"],
    impact: "Slower first impression and conversion risk",
    fix: "Optimize hero media, defer non-critical JS, preload key asset",
    effort: "1 day",
    priority: "High",
    owner: "Web engineer",
    status: "ready",
  },
  {
    id: "4",
    title: "Internal links missing to top conversion pages",
    explanation: "Blog and category pages rarely point to primary service or product URLs.",
    pages: ["/blog/*", "/collections/*"],
    impact: "Equity and discoverability stay trapped in content silos",
    fix: "Add contextual links and hub modules to money pages",
    effort: "4–6 hours",
    priority: "Medium",
    owner: "Content strategist",
    status: "ready",
  },
];

export function CustomerDashboard({ website, businessType, location, services }: Props) {
  const [tab, setTab] = useState<(typeof nav)[number]>("Overview");
  const [issues, setIssues] = useState(sampleIssues);

  const stats = useMemo(
    () => [
      { label: "Pages analyzed", value: "186" },
      { label: "Healthy pages", value: "128" },
      { label: "Warning pages", value: "41" },
      { label: "Critical pages", value: "17" },
      { label: "SEO health score", value: "72/100" },
      { label: "Organic visibility", value: "Sample" },
      { label: "AI mentions", value: "Sample · 3" },
      { label: "AI citations", value: "Sample · 1" },
      { label: "Conversion opportunities", value: "14" },
      { label: "Website speed", value: "1.8s LCP" },
      { label: "Core Web Vitals", value: "Needs work" },
      { label: "Broken links", value: "9" },
      { label: "Missing metadata", value: "23" },
      { label: "Schema problems", value: "11" },
      { label: "Duplicate content", value: "6" },
      { label: "Canonical problems", value: "4" },
      { label: "Internal-link opportunities", value: "18" },
      { label: "Competitor gaps", value: "12" },
      { label: "Fixes ready for review", value: String(issues.filter((i) => i.status === "ready").length) },
      { label: "Fixes deployed", value: String(issues.filter((i) => i.status === "deployed").length) },
      { label: "Re-scan results", value: "Pending approval" },
    ],
    [issues],
  );

  function updateStatus(id: string, status: Issue["status"]) {
    setIssues((prev) => prev.map((issue) => (issue.id === id ? { ...issue, status } : issue)));
  }

  return (
    <div className="min-h-screen bg-[var(--ss-bg)]">
      <header className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm font-semibold">
              ShelfSEO
            </Link>
            <span className="rounded-full bg-[var(--ss-muted)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ss-ink-soft)]">
              Sample dashboard
            </span>
          </div>
          <div className="flex gap-2">
            <Link href="/contact" className="rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold">
              Talk to an expert
            </Link>
            <Link href="/start-project" className="rounded-md bg-[var(--ss-blue)] px-3 py-1.5 text-xs font-semibold text-white">
              Start a project
            </Link>
          </div>
        </div>
      </header>

      <div className="ss-container grid gap-6 py-6 lg:grid-cols-[220px_1fr]">
        <aside className="ss-card h-fit p-3">
          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
            Workspace
          </p>
          <nav className="space-y-0.5">
            {nav.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`block w-full rounded-md px-2.5 py-2 text-left text-sm ${
                  tab === item
                    ? "bg-[var(--ss-muted)] font-semibold text-[var(--ss-ink)]"
                    : "text-[var(--ss-ink-soft)] hover:bg-[var(--ss-muted)]/70"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <div className="space-y-5">
          <section className="ss-card p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
              Project context
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">{website}</h1>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              {businessType} · {location} · {services.join(", ") || "General"}
            </p>
            <p className="mt-3 text-xs text-[var(--ss-ink-soft)]">
              Labeled sample report. Connect Search Console/Analytics after kickoff for live
              monitoring.
            </p>
          </section>

          {(tab === "Overview" || tab === "SEO audit" || tab === "Website performance" || tab === "AI visibility" || tab === "Rankings" || tab === "Pages" || tab === "Competitors" || tab === "Content" || tab === "Reports" || tab === "Project progress" || tab === "Support") && (
            <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-[var(--ss-border)] bg-white p-4">
                  <p className="text-xs text-[var(--ss-ink-soft)]">{stat.label}</p>
                  <p className="mt-2 text-lg font-semibold tracking-tight">{stat.value}</p>
                </div>
              ))}
            </section>
          )}

          {(tab === "Overview" || tab === "Fixes" || tab === "SEO audit") && (
            <section className="space-y-4">
              <div className="flex items-end justify-between gap-3">
                <h2 className="text-xl font-semibold tracking-tight">Issues & fixes</h2>
                <p className="text-xs text-[var(--ss-ink-soft)]">Approve → deploy → re-scan</p>
              </div>
              {issues.map((issue) => (
                <article key={issue.id} className="ss-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold tracking-tight">{issue.title}</h3>
                      <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{issue.explanation}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        issue.priority === "Critical"
                          ? "bg-red-50 text-[var(--ss-critical)]"
                          : issue.priority === "High"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-blue-50 text-[var(--ss-blue)]"
                      }`}
                    >
                      {issue.priority}
                    </span>
                  </div>
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-medium">Affected pages</dt>
                      <dd className="text-[var(--ss-ink-soft)]">{issue.pages.join(", ")}</dd>
                    </div>
                    <div>
                      <dt className="font-medium">Business impact</dt>
                      <dd className="text-[var(--ss-ink-soft)]">{issue.impact}</dd>
                    </div>
                    <div>
                      <dt className="font-medium">Recommended fix</dt>
                      <dd className="text-[var(--ss-ink-soft)]">{issue.fix}</dd>
                    </div>
                    <div>
                      <dt className="font-medium">Effort · Owner · Status</dt>
                      <dd className="text-[var(--ss-ink-soft)]">
                        {issue.effort} · {issue.owner} · {issue.status}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-4 rounded-lg border border-dashed border-[var(--ss-border)] bg-[var(--ss-bg)] px-3 py-3 text-xs text-[var(--ss-ink-soft)]">
                    Before/after preview: sample diff ready for stakeholder review.
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => updateStatus(issue.id, "approved")}
                      className="rounded-md bg-[var(--ss-navy)] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(issue.id, "rejected")}
                      className="rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(issue.id, "deployed")}
                      className="rounded-md bg-[var(--ss-green)] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Deploy
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold"
                    >
                      Re-scan
                    </button>
                  </div>
                </article>
              ))}
            </section>
          )}

          {tab === "Support" ? (
            <section className="ss-card p-5 text-sm text-[var(--ss-ink-soft)]">
              <h2 className="text-xl font-semibold tracking-tight text-[var(--ss-ink)]">Support</h2>
              <p className="mt-3">
                Email hello@shelfseo.com or call +1 (212) 555-0148. Production changes require
                human approval. Rollback is available for approved deployments we shipped.
              </p>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
