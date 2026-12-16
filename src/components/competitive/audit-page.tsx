import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { AppShell } from "@/components/site/app-shell";
import { buttonVariants } from "@/components/ui/button";
import {
  competitorAudit,
  shelfSeoDifferentiators,
  toolkitExpansionPlan,
} from "@/lib/competitive-audit";
import { tools } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

export function CompetitiveAuditPage() {
  return (
    <AppShell
      eyebrow="Competitive audit · digital tools"
      title="What top SEO suites offer — and what ShelfSEO includes"
    >
      <p className="max-w-2xl text-sm text-[#4A5B73]">
        Pre-launch checklist vs research suites, content optimization tools, and the rest:{" "}
        {tools.length} tools for US Google + AI answers, then ShelfSEO
        exclusives — free URL test, no-code fixes, and Agent-Ready code diffs
        those suites never ship.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href="/free-url-test"
          className={cn(
            buttonVariants({ size: "sm" }),
            "rounded-xl bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]",
          )}
        >
          Free URL test
        </Link>
        <Link
          href="/tools"
          className={cn(
            buttonVariants({ size: "sm", variant: "outline" }),
            "rounded-xl border-[#D7E0EE]",
          )}
        >
          Open toolkit
        </Link>
      </div>

      <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {shelfSeoDifferentiators.map((item) => (
          <article
            key={item}
            className="rounded-2xl border border-[#E8EAF2] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.03)]"
          >
            <p className="text-sm font-semibold leading-relaxed text-[#0B1220]">
              {item}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-[#E8EAF2] bg-white shadow-[0_1px_0_rgba(15,23,42,0.03)]">
        <div className="border-b border-[#E6EDF7] bg-[#F8FAFD] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-[#6B7C94]">
          Competitor matrix
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-[#F8FAFD] text-xs uppercase tracking-wide text-[#6B7C94]">
              <tr>
                <th className="px-4 py-2 font-semibold">Suite</th>
                <th className="px-4 py-2 font-semibold">Strength</th>
                <th className="px-4 py-2 font-semibold">Parity must-haves</th>
                <th className="px-4 py-2 font-semibold">Free hook</th>
              </tr>
            </thead>
            <tbody>
              {competitorAudit.map((row) => (
                <tr key={row.name} className="border-t border-[#E6EDF7] align-top">
                  <td className="px-4 py-3 font-semibold text-[#0B1220]">
                    {row.name}
                  </td>
                  <td className="px-4 py-3 text-[#4A5B73]">{row.strength}</td>
                  <td className="px-4 py-3 text-[#0B1220]">
                    <ul className="space-y-1">
                      {row.mustHaveParity.slice(0, 4).map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-4 py-3 text-[#4A5B73]">{row.freeHook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-[#E8EAF2] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
        <h2 className="text-sm font-bold text-[#0B1220]">Expansion plan</h2>
        <ul className="mt-3 space-y-3">
          {toolkitExpansionPlan.map((row) => (
            <li
              key={row.toolkit}
              className="rounded-xl border border-[#E6EDF7] bg-[#F8FAFD] px-3 py-2.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-[#0B1220]">
                  {row.toolkit}
                </p>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {row.status}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-[#4A5B73]">{row.notes}</p>
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}
