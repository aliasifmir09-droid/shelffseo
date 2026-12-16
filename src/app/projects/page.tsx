import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "ShelfSEO Projects — Semrush-style project hub for each storefront domain.",
};

const sampleProjects = [
  {
    domain: "shop.northline.example",
    score: 72,
    agent: 58,
    status: "Sample",
    focus: "Agentic feed gaps",
  },
  {
    domain: "prospect-store.example",
    score: 61,
    agent: 34,
    status: "Pitch ready",
    focus: "Comparison traps",
  },
  {
    domain: "demo.outlet.example",
    score: 81,
    agent: 74,
    status: "Watching",
    focus: "AI citations",
  },
];

export default function ProjectsPage() {
  return (
    <AppShell
      eyebrow="Projects · competitor-style hub"
      title="Your storefronts in one place"
    >
      <p className="max-w-2xl text-sm text-[#4A5B73]">
        Same mental model as Semrush Projects / Ahrefs Site Explorer lists —
        pick a domain, jump into toolkit, Autopilot, or reports. Sample projects
        until live accounts are bound.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/free-url-test?scan=1"
          className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
        >
          Add project via URL test
        </Link>
        <Link
          href="/prospect-pitch"
          className={cn(
            buttonVariants({ size: "sm", variant: "outline" }),
            "rounded-md",
          )}
        >
          New prospect pitch
        </Link>
      </div>

      <ul className="mt-8 space-y-3">
        {sampleProjects.map((p) => (
          <li
            key={p.domain}
            className="flex flex-col gap-3 rounded-xl border border-[#C5D3E8] bg-white/90 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold tracking-tight">{p.domain}</p>
              <p className="mt-1 text-xs text-[#4A5B73]">
                SEO {p.score} · Agent {p.agent} · {p.focus} · {p.status}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/tools"
                className="rounded-md border border-[#C5D3E8] px-3 py-1.5 text-xs font-semibold"
              >
                Toolkit
              </Link>
              <Link
                href="/workspace"
                className="rounded-md border border-[#C5D3E8] px-3 py-1.5 text-xs font-semibold"
              >
                Workspace
              </Link>
              <Link
                href="/reports"
                className="rounded-md border border-[#C5D3E8] px-3 py-1.5 text-xs font-semibold"
              >
                Reports
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
