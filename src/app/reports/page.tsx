import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";

export const metadata: Metadata = {
  title: "Reports",
  description:
    "ShelfSEO Reports — weekly digests, prospect pitches, executive visibility summaries.",
};

const reports = [
  {
    name: "Weekly AI win digest",
    detail: "Citations won, diffs shipped, attributed traffic — white-label ready.",
    href: "/tools/agency-win-digest",
  },
  {
    name: "Prospect pitch (Before vs After)",
    detail: "Shareable sales deck with live diff preview.",
    href: "/prospect-pitch",
  },
  {
    name: "Full-spectrum engine matrix",
    detail: "10+ AI surfaces visibility snapshot for executives.",
    href: "/tools/ai-engine-matrix",
  },
  {
    name: "Market competitive audit",
    detail: "ShelfSEO vs Semrush / Ahrefs / Profound checklist.",
    href: "/competitive-audit",
  },
];

export default function ReportsPage() {
  return (
    <AppShell eyebrow="Reports · like Semrush My Reports" title="Report center">
      <p className="max-w-2xl text-sm text-[#4A5B73]">
        Competitors center scheduled PDFs here. ShelfSEO ships the same option
        list — plus digests that include code diffs and Auto-approve status.
      </p>
      <ul className="mt-8 space-y-3">
        {reports.map((r) => (
          <li key={r.name}>
            <Link
              href={r.href}
              className="block rounded-xl border border-[#C5D3E8] bg-white/90 p-4 transition hover:border-[#00B8D4]"
            >
              <h2 className="font-semibold">{r.name}</h2>
              <p className="mt-1 text-sm text-[#4A5B73]">{r.detail}</p>
            </Link>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
