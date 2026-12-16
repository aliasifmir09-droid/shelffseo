import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { DEMO_PLATFORM } from "@/lib/fixtures/demo-platform";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "ShelfSEO Projects — Semrush-style project hub for each storefront domain.",
};

const sampleProjects = [
  {
    domain: DEMO_PLATFORM.host,
    brand: DEMO_PLATFORM.brand,
    score: 56,
    agent: 41,
    visits: "128.4K",
    status: "Demo",
    focus: "Digital platform readiness",
  },
  {
    domain: "prospect-store.example",
    brand: "Prospect Store",
    score: 61,
    agent: 34,
    visits: "42.1K",
    status: "Pitch ready",
    focus: "Comparison traps",
  },
  {
    domain: "demo.outlet.example",
    brand: "Demo Outlet",
    score: 81,
    agent: 74,
    visits: "96.8K",
    status: "Watching",
    focus: "AI citations",
  },
];

export default function ProjectsPage() {
  return (
    <AppShell
      eyebrow="Projects · Semrush-style hub"
      title="Your storefronts in one place"
      metrics={[
        { label: "Projects", value: String(sampleProjects.length), delta: "Sample hub" },
        { label: "Avg SEO score", value: "66", delta: "+4 vs last week", up: true },
        { label: "Avg agent score", value: "50", delta: "+9 vs last week", up: true },
        { label: "Open issues", value: "18", delta: "Across all projects" },
      ]}
    >
      <p className="max-w-2xl text-sm text-[#4A5B73]">
        Same mental model as Semrush Projects — pick a domain, jump into toolkit,
        Autopilot, or reports. Demo uses {DEMO_PLATFORM.brand} until live
        accounts are bound.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href={`/free-url-test?url=${encodeURIComponent(DEMO_PLATFORM.url)}&scan=1`}
          className={cn(
            buttonVariants({ size: "sm" }),
            "rounded-md bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]",
          )}
        >
          Add project via URL test
        </Link>
        <Link
          href="/prospect-pitch"
          className={cn(
            buttonVariants({ size: "sm", variant: "outline" }),
            "rounded-md border-[#D7E0EE]",
          )}
        >
          New prospect pitch
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]">
        <div className="grid grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr_1fr] gap-2 border-b border-[#E6EDF7] bg-[#F8FAFD] px-4 py-2.5 text-[10px] font-bold uppercase tracking-wide text-[#6B7C94]">
          <span>Project</span>
          <span>SEO</span>
          <span>Agent</span>
          <span>Visits</span>
          <span className="text-right">Actions</span>
        </div>
        <ul>
          {sampleProjects.map((p) => (
            <li
              key={p.domain}
              className="grid grid-cols-1 gap-3 border-b border-[#E6EDF7] px-4 py-4 last:border-b-0 sm:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr_1fr] sm:items-center"
            >
              <div>
                <p className="font-semibold tracking-tight text-[#0B1220]">
                  {p.brand}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#6B7C94]">
                  {p.domain}
                </p>
                <p className="mt-1 text-xs text-[#4A5B73]">
                  {p.focus} · {p.status}
                </p>
              </div>
              <p className="text-lg font-bold tabular-nums text-[#0B1220]">
                {p.score}
                <span className="text-xs font-semibold text-[#6B7C94]">/100</span>
              </p>
              <p className="text-lg font-bold tabular-nums text-[#008CA3]">
                {p.agent}
                <span className="text-xs font-semibold text-[#6B7C94]">/100</span>
              </p>
              <p className="text-sm font-semibold tabular-nums text-[#0B1220]">
                {p.visits}
              </p>
              <div className="flex flex-wrap justify-start gap-2 sm:justify-end">
                <Link
                  href="/tools"
                  className="rounded-md border border-[#D7E0EE] px-3 py-1.5 text-xs font-semibold hover:border-[#00B8D4]"
                >
                  Toolkit
                </Link>
                <Link
                  href="/workspace"
                  className="rounded-md border border-[#D7E0EE] px-3 py-1.5 text-xs font-semibold hover:border-[#00B8D4]"
                >
                  Workspace
                </Link>
                <Link
                  href="/reports"
                  className="rounded-md bg-[#0B1220] px-3 py-1.5 text-xs font-semibold text-[#7AD4E4] hover:bg-[#152036]"
                >
                  Reports
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
