"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { dashboardNav } from "@/lib/nav";

type Props = {
  website: string;
  businessType: string;
  location: string;
  services: string[];
  initialTab?: string;
};

type IssueStatus = "needs-approval" | "in-progress" | "deployed" | "verified" | "rejected";

type Issue = {
  id: string;
  title: string;
  explanation: string;
  technicalId: string;
  pages: string[];
  impact: string;
  fix: string;
  effort: string;
  priority: "Critical" | "High" | "Medium";
  owner: string;
  status: IssueStatus;
  due?: string;
};

type PageRow = {
  path: string;
  health: number;
  issues: number;
  status: "Needs work" | "In progress" | "Healthy";
  title: string;
  meta: string;
  h1: string;
  canonical: string;
  indexable: string;
  schema: string;
  speed: string;
};

const issuesSeed: Issue[] = [
  {
    id: "1",
    title: "Missing local business schema",
    explanation:
      "12 service pages do not clearly identify your business, service area, phone number, or business type.",
    technicalId: "SCHEMA_LOCAL_BUSINESS",
    pages: ["/services", "/locations/brooklyn", "/contact"],
    impact: "May reduce local search understanding.",
    fix: "Add LocalBusiness schema with NAP, service area, and business type.",
    effort: "4–6 hours",
    priority: "High",
    owner: "SEO specialist",
    status: "needs-approval",
  },
  {
    id: "2",
    title: "Slow mobile page speed on homepage",
    explanation:
      "The homepage largest contentful paint is too slow on mobile, which can hurt both rankings and conversions.",
    technicalId: "CWV_LCP_MOBILE",
    pages: ["/"],
    impact: "Weaker first impression and conversion risk.",
    fix: "Optimize hero media, defer non-critical scripts, preload key assets.",
    effort: "1 day",
    priority: "Critical",
    owner: "Web engineer",
    status: "needs-approval",
  },
  {
    id: "3",
    title: "Create Brooklyn Invisalign comparison page",
    explanation:
      "AI answers and local searchers ask for Brooklyn Invisalign options, but no dedicated page covers reviews, pricing guidance, and local details.",
    technicalId: "CONTENT_GAP_LOCAL",
    pages: ["Missing /brooklyn-invisalign"],
    impact: "Competitors are cited instead for a high-intent local query.",
    fix: "Publish a Brooklyn Invisalign service page with reviews, pricing guidance, details, and local schema.",
    effort: "2–3 days",
    priority: "Critical",
    owner: "Content + SEO",
    status: "needs-approval",
  },
  {
    id: "4",
    title: "Deploy product schema updates",
    explanation: "Offer fields were prepared and are waiting on final approval before live deployment.",
    technicalId: "SCHEMA_PRODUCT_OFFER",
    pages: ["/products/*"],
    impact: "Improves shopping and rich-result eligibility once live.",
    fix: "Deploy reviewed Product/Offer schema to product templates.",
    effort: "Same day after approval",
    priority: "High",
    owner: "Developer",
    status: "in-progress",
    due: "Tomorrow",
  },
  {
    id: "5",
    title: "Rewrite thin /pricing meta description",
    explanation: "Pricing page meta is generic and does not match the commercial intent of the page.",
    technicalId: "ONPAGE_META",
    pages: ["/pricing"],
    impact: "Lower click-through from search results.",
    fix: "Write a unique commercial meta description and title.",
    effort: "1 hour",
    priority: "Medium",
    owner: "SEO specialist",
    status: "in-progress",
    due: "Today",
  },
  {
    id: "6",
    title: "Internal links added to service hubs",
    explanation: "Blog posts now point to primary service pages so crawlers and users can find money pages.",
    technicalId: "INTERNAL_LINKS",
    pages: ["/blog/*", "/services"],
    impact: "Improved discoverability of conversion pages.",
    fix: "Contextual links and hub modules shipped.",
    effort: "Completed",
    priority: "Medium",
    owner: "Content strategist",
    status: "verified",
  },
  {
    id: "7",
    title: "Canonical conflicts resolved on collection filters",
    explanation: "Filtered collection URLs no longer compete with primary collection pages.",
    technicalId: "CANONICAL_FACETS",
    pages: ["/collections/*"],
    impact: "Cleaner indexation and less duplicate dilution.",
    fix: "Canonical and robots rules updated on facet templates.",
    effort: "Completed",
    priority: "High",
    owner: "Technical SEO",
    status: "verified",
  },
];

const pagesSeed: PageRow[] = [
  {
    path: "/services",
    health: 42,
    issues: 8,
    status: "Needs work",
    title: "Services | Acme Business",
    meta: "Missing unique commercial description",
    h1: "Our services",
    canonical: "Self-referencing",
    indexable: "Indexable",
    schema: "Missing LocalBusiness",
    speed: "Needs work",
  },
  {
    path: "/pricing",
    health: 68,
    issues: 3,
    status: "In progress",
    title: "Pricing",
    meta: "Generic meta in progress",
    h1: "Simple pricing",
    canonical: "Self-referencing",
    indexable: "Indexable",
    schema: "FAQ present",
    speed: "Good",
  },
  {
    path: "/blog/seo-guide",
    health: 91,
    issues: 1,
    status: "Healthy",
    title: "SEO guide for local businesses",
    meta: "Strong informational meta",
    h1: "Local SEO guide",
    canonical: "Self-referencing",
    indexable: "Indexable",
    schema: "Article present",
    speed: "Good",
  },
  {
    path: "/contact",
    health: 55,
    issues: 6,
    status: "Needs work",
    title: "Contact us",
    meta: "Thin meta description",
    h1: "Contact",
    canonical: "Self-referencing",
    indexable: "Indexable",
    schema: "Missing LocalBusiness",
    speed: "Fair",
  },
];

function tabFromLabel(label: string) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

const locationOptions = [
  "All locations",
  "New York",
  "Los Angeles",
  "Chicago",
  "Houston",
  "Miami",
];

const marketFilters = {
  market: ["United States", "Region", "State", "City"],
  device: ["All devices", "Mobile", "Desktop"],
  language: ["English", "Spanish"],
  intent: ["All intent", "Local", "Commercial", "Informational"],
};

export function CustomerDashboard({
  website,
  businessType,
  location,
  services,
  initialTab = "overview",
}: Props) {
  const [tab, setTab] = useState(initialTab);
  const [issues, setIssues] = useState(issuesSeed);
  const [selectedPage, setSelectedPage] = useState<PageRow | null>(null);
  const [locationScope, setLocationScope] = useState(
    location && location !== "US" ? location : "All locations",
  );
  const [market, setMarket] = useState("United States");
  const [device, setDevice] = useState("All devices");
  const [language, setLanguage] = useState("English");
  const [intent, setIntent] = useState("All intent");

  const done = issues.filter((i) => i.status === "deployed" || i.status === "verified");
  const inProgress = issues.filter((i) => i.status === "in-progress");
  const next = issues.filter((i) => i.status === "needs-approval");

  const stats = useMemo(
    () => [
      {
        label: "Website health",
        value: "72/100",
        state: "Sample",
        note: "Replace with Measured after live crawl",
      },
      {
        label: "Pages analyzed",
        value: "1,284",
        state: "Sample",
        note: "Awaiting scan for live inventory",
      },
      {
        label: "Organic clicks",
        value: "12,400",
        state: "Not connected",
        note: "Connect Google Search Console to show Measured",
      },
      {
        label: "Estimated opportunity",
        value: "36",
        state: "Estimated",
        note: "Modeled from rankings, volume, and conversion assumptions",
      },
      {
        label: "AI mentions",
        value: "41%",
        state: "Sample",
        note: "Prompt tracking connects in AI visibility phase",
      },
      {
        label: "AI citations",
        value: "18",
        state: "Sample",
        note: "Citation tracking not connected",
      },
      {
        label: "Competitor visibility",
        value: "—",
        state: "Not connected",
        note: "Requires authorized competitive crawl",
      },
      {
        label: "Local visibility",
        value: locationScope,
        state: "Sample",
        note: "GBP connection unlocks Measured local pack signals",
      },
      {
        label: "National visibility",
        value: market,
        state: "Sample",
        note: "Keyword tracking labeled Sample until connected",
      },
      {
        label: "Fixes completed",
        value: String(done.length),
        state: "Sample",
        note: "Verified after re-scan in live projects",
      },
      {
        label: "Work in progress",
        value: String(inProgress.length),
        state: "Sample",
        note: "Approval and deployment trail",
      },
      {
        label: "Remaining tasks",
        value: String(next.length),
        state: "Sample",
        note: "Awaiting approval",
      },
    ],
    [done.length, inProgress.length, next, locationScope, market],
  );

  function updateStatus(id: string, status: IssueStatus) {
    setIssues((prev) => prev.map((issue) => (issue.id === id ? { ...issue, status } : issue)));
  }

  const hostLabel = website.replace(/^https?:\/\//, "") || "Acme Business";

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
            <Link
              href="/contact?intent=seo-consultation"
              className="rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold"
            >
              Book an SEO consultation
            </Link>
            <Link
              href="/pricing#seo-fix"
              className="rounded-md bg-[var(--ss-blue)] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Get help fixing it
            </Link>
          </div>
        </div>
      </header>

      <div className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container flex flex-col gap-3 py-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
              Multi-location selector
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {locationOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setLocationScope(opt)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    locationScope === opt
                      ? "bg-[var(--ss-blue)] text-white"
                      : "border border-[var(--ss-border)] text-[var(--ss-ink)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
              National market filters
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <select
                className="rounded-md border border-[var(--ss-border)] bg-white px-2 py-1.5 text-xs"
                value={market}
                onChange={(e) => setMarket(e.target.value)}
              >
                {marketFilters.market.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <select
                className="rounded-md border border-[var(--ss-border)] bg-white px-2 py-1.5 text-xs"
                value={device}
                onChange={(e) => setDevice(e.target.value)}
              >
                {marketFilters.device.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <select
                className="rounded-md border border-[var(--ss-border)] bg-white px-2 py-1.5 text-xs"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {marketFilters.language.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <select
                className="rounded-md border border-[var(--ss-border)] bg-white px-2 py-1.5 text-xs"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
              >
                {marketFilters.intent.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="ss-container grid gap-6 py-6 lg:grid-cols-[220px_1fr]">
        <aside className="ss-card h-fit p-3">
          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
            Workspace
          </p>
          <nav className="space-y-0.5">
            {dashboardNav.map((item) => {
              const key = tabFromLabel(item.label);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`block w-full rounded-md px-2.5 py-2 text-left text-sm ${
                    tab === key
                      ? "bg-[var(--ss-muted)] font-semibold text-[var(--ss-ink)]"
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
              SEO and AI visibility report
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">{hostLabel}</h1>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Last scan: Today · {location || "US"} · English · Mobile · {businessType}
              {services.length ? ` · ${services.join(", ")}` : ""}
            </p>
          </section>

          {(tab === "overview" || tab === "seo-audit" || tab === "reports") && (
            <>
              <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs text-[var(--ss-ink-soft)]">{stat.label}</p>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                          stat.state === "Measured" || stat.state === "Connected"
                            ? "bg-[var(--ss-green)]/10 text-[var(--ss-green)]"
                            : stat.state === "Estimated"
                              ? "bg-[var(--ss-violet)]/10 text-[var(--ss-violet)]"
                              : stat.state === "Not connected" || stat.state === "Awaiting scan"
                                ? "bg-[var(--ss-muted)] text-[var(--ss-ink-soft)]"
                                : "bg-[var(--ss-teal)]/10 text-[var(--ss-teal)]"
                        }`}
                      >
                        {stat.state}
                      </span>
                    </div>
                    <p className="mt-2 text-lg font-semibold tracking-tight">{stat.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--ss-ink-soft)]">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </section>

              <section className="ss-card border-[var(--ss-blue)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]">
                  Top 3 problems · sample
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[var(--ss-ink)]">
                  <li>1. Missing local business schema on service pages</li>
                  <li>2. Slow mobile homepage speed</li>
                  <li>3. No clear high-intent local service page for buyer questions</li>
                </ul>
                <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
                  Your current site has these three problems. We can either fix the existing
                  site or build you a new professional website starting at $1,000.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href="/start-project?type=website-starter"
                    className="rounded-md bg-[var(--ss-blue)] px-3 py-2 text-xs font-semibold text-white"
                  >
                    Start my $1,000 website
                  </Link>
                  <Link
                    href="/pricing#seo-fix"
                    className="rounded-md border border-[var(--ss-border)] px-3 py-2 text-xs font-semibold"
                  >
                    Get help fixing the current site
                  </Link>
                </div>
              </section>

              <section className="grid gap-4 lg:grid-cols-3">
                <Column
                  title="Done"
                  subtitle={`${done.length} fixes completed`}
                  tone="green"
                  items={[
                    ...done.map((i) => i.title),
                    "12 pages improved",
                    "AI citation increased on 2 prompts",
                    "Schema successfully detected on hubs",
                  ]}
                />
                <Column
                  title="In progress"
                  subtitle={`${inProgress.length} fixes under review`}
                  tone="blue"
                  items={inProgress.map(
                    (i) =>
                      `${i.title} · ${i.owner}${i.due ? ` · due ${i.due}` : ""}`,
                  )}
                />
                <Column
                  title="Next to do"
                  subtitle={`${next.length} recommendations waiting`}
                  tone="amber"
                  items={next.map((i) => `${i.priority}: ${i.title}`)}
                />
              </section>
            </>
          )}

          {(tab === "overview" || tab === "fixes" || tab === "seo-audit") && (
            <section className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">Issue cards</h2>
              {issues.map((issue) => (
                <IssueCard
                  key={issue.id}
                  issue={issue}
                  onApprove={() => updateStatus(issue.id, "in-progress")}
                  onDeploy={() => updateStatus(issue.id, "verified")}
                  onReject={() => updateStatus(issue.id, "rejected")}
                />
              ))}
            </section>
          )}

          {(tab === "pages" || tab === "overview") && (
            <section className="ss-card overflow-hidden">
              <div className="border-b border-[var(--ss-border)] px-5 py-4">
                <h2 className="text-xl font-semibold tracking-tight">Page-by-page audit</h2>
                <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">
                  Sample labeled pages from the public crawl.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-[var(--ss-bg)] text-xs uppercase tracking-wide text-[var(--ss-ink-soft)]">
                    <tr>
                      <th className="px-4 py-3">Page</th>
                      <th className="px-4 py-3">SEO health</th>
                      <th className="px-4 py-3">Issues</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Next action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagesSeed.map((page) => (
                      <tr key={page.path} className="border-t border-[var(--ss-border)]">
                        <td className="px-4 py-3 font-medium">{page.path}</td>
                        <td className="px-4 py-3">{page.health}/100</td>
                        <td className="px-4 py-3">{page.issues}</td>
                        <td className="px-4 py-3">{page.status}</td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => setSelectedPage(page)}
                            className="font-semibold text-[var(--ss-blue)]"
                          >
                            {page.status === "Needs work" ? "Review" : "View"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {selectedPage ? <PageDetail page={selectedPage} onClose={() => setSelectedPage(null)} /> : null}
            </section>
          )}

          {(tab === "ai-visibility" || tab === "overview") && <AiVisibilityPanel />}

          {tab === "local-seo" && (
            <section className="ss-card p-5 text-sm text-[var(--ss-ink-soft)]">
              <h2 className="text-xl font-semibold tracking-tight text-[var(--ss-ink)]">Local SEO</h2>
              <p className="mt-3">
                Sample focus: Google Business Profile completeness, borough/service-area pages,
                NAP consistency, and local schema coverage for NYC and nearby service searches.
              </p>
            </section>
          )}

          {tab === "competitors" && (
            <section className="ss-card p-5">
              <h2 className="text-xl font-semibold tracking-tight">Competitors</h2>
              <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                <li>Competitor A cited for “best dentist in Brooklyn for Invisalign”</li>
                <li>Competitor B ranks for three service-area pages you do not have</li>
                <li>Gap: comparison and pricing-guidance content missing on your site</li>
              </ul>
            </section>
          )}

          {tab === "content" && (
            <section className="ss-card p-5 text-sm text-[var(--ss-ink-soft)]">
              <h2 className="text-xl font-semibold tracking-tight text-[var(--ss-ink)]">Content</h2>
              <p className="mt-3">
                Recommended next pages: Brooklyn Invisalign service page, pricing guidance FAQ,
                and a comparison page that answers buyer questions AI systems already track.
              </p>
            </section>
          )}

          {tab === "development-support" && (
            <section className="ss-card p-5">
              <h2 className="text-xl font-semibold tracking-tight">Development support</h2>
              <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
                When SEO needs a bigger fix, ShelfSEO can build the website, app, or software
                required. Related work currently linked to this report: schema deployment and
                homepage performance fixes.
              </p>
              <Link
                href="/start-project"
                className="mt-4 inline-flex rounded-md bg-[var(--ss-navy)] px-3 py-2 text-sm font-semibold text-white"
              >
                Build the website or app I need
              </Link>
            </section>
          )}

          {tab === "settings" && (
            <section className="ss-card p-5 text-sm text-[var(--ss-ink-soft)]">
              <h2 className="text-xl font-semibold tracking-tight text-[var(--ss-ink)]">Settings</h2>
              <p className="mt-3">
                Connect Search Console and Analytics after kickoff. Production changes require
                human approval. Rollback is available for deployments ShelfSEO shipped.
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function Column({
  title,
  subtitle,
  items,
  tone,
}: {
  title: string;
  subtitle: string;
  items: string[];
  tone: "green" | "blue" | "amber";
}) {
  const toneClass =
    tone === "green"
      ? "text-[var(--ss-green)]"
      : tone === "blue"
        ? "text-[var(--ss-blue)]"
        : "text-amber-700";
  return (
    <div className="ss-card p-5">
      <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${toneClass}`}>{title}</p>
      <p className="mt-1 text-sm font-semibold text-[var(--ss-ink)]">{subtitle}</p>
      <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
        {items.slice(0, 5).map((item) => (
          <li key={item} className="rounded-lg border border-[var(--ss-border)] px-3 py-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function IssueCard({
  issue,
  onApprove,
  onDeploy,
  onReject,
}: {
  issue: Issue;
  onApprove: () => void;
  onDeploy: () => void;
  onReject: () => void;
}) {
  return (
    <article className="ss-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold tracking-tight">{issue.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            {issue.explanation}
          </p>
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
          <dt className="font-medium">Impact</dt>
          <dd className="text-[var(--ss-ink-soft)]">{issue.impact}</dd>
        </div>
        <div>
          <dt className="font-medium">Status</dt>
          <dd className="text-[var(--ss-ink-soft)]">{issue.status.replace("-", " ")}</dd>
        </div>
        <div>
          <dt className="font-medium">Recommended fix</dt>
          <dd className="text-[var(--ss-ink-soft)]">{issue.fix}</dd>
        </div>
        <div>
          <dt className="font-medium">Effort · Owner</dt>
          <dd className="text-[var(--ss-ink-soft)]">
            {issue.effort} · {issue.owner}
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-[var(--ss-ink-soft)]">
        Technical detail: <code>{issue.technicalId}</code>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold"
        >
          Show affected pages
        </button>
        <button
          type="button"
          className="rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold"
        >
          Preview fix
        </button>
        <button
          type="button"
          onClick={onApprove}
          className="rounded-md bg-[var(--ss-navy)] px-3 py-1.5 text-xs font-semibold text-white"
        >
          Approve fix
        </button>
        <button
          type="button"
          onClick={onDeploy}
          className="rounded-md bg-[var(--ss-green)] px-3 py-1.5 text-xs font-semibold text-white"
        >
          Mark verified
        </button>
        <button
          type="button"
          onClick={onReject}
          className="rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold"
        >
          Reject
        </button>
      </div>
    </article>
  );
}

function PageDetail({ page, onClose }: { page: PageRow; onClose: () => void }) {
  return (
    <div className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold tracking-tight">{page.path}</h3>
          <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{page.title}</p>
        </div>
        <button type="button" onClick={onClose} className="text-sm font-semibold text-[var(--ss-blue)]">
          Close
        </button>
      </div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        {[
          ["Meta description", page.meta],
          ["H1", page.h1],
          ["Canonical", page.canonical],
          ["Indexability", page.indexable],
          ["Schema", page.schema],
          ["Page speed", page.speed],
          ["Internal links", "Sample · opportunities available"],
          ["Mobile usability", "Pass with notes"],
          ["Keyword opportunities", "Sample · commercial + local"],
          ["AI visibility", "Sample · not consistently cited"],
          ["Conversion problems", "CTA clarity / form friction notes"],
          ["Completed fixes", page.status === "Healthy" ? "Mostly complete" : "Partial"],
          ["Remaining fixes", `${page.issues} open`],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="font-medium text-[var(--ss-ink)]">{k}</dt>
            <dd className="text-[var(--ss-ink-soft)]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function AiVisibilityPanel() {
  return (
    <section className="ss-card p-5">
      <h2 className="text-xl font-semibold tracking-tight">AI visibility</h2>
      <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
        Your brand was mentioned in 41% of tracked buyer questions.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["AI platforms checked", "Google AI, ChatGPT, Gemini, Perplexity"],
          ["Prompts tracked", "24 sample prompts"],
          ["Brand mention rate", "41%"],
          ["Citation rate", "18%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4">
            <p className="text-xs text-[var(--ss-ink-soft)]">{k}</p>
            <p className="mt-2 text-sm font-semibold">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4 text-sm">
        <p className="font-semibold text-[var(--ss-ink)]">You were not mentioned for:</p>
        <p className="mt-2 text-[var(--ss-ink-soft)]">
          “Best dentist in Brooklyn for Invisalign”
        </p>
        <p className="mt-3 text-[var(--ss-ink-soft)]">Two competitors were cited.</p>
        <p className="mt-3 text-[var(--ss-ink)]">
          <span className="font-semibold">Recommended action:</span> Create a Brooklyn Invisalign
          service page with reviews, pricing guidance, service details, and local business schema.
        </p>
      </div>
    </section>
  );
}
