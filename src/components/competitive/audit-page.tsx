import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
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
    <div className="atmosphere min-h-[100svh]">
      <MarketingHeader />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
          Competitive audit · Semrush, Ahrefs, Profound, Otterly, Scrunch, Surfer…
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl">
          What top SEO suites offer — and what ShelfSEO includes
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Pre-launch checklist vs Semrush, Ahrefs, Surfer, and the rest:{" "}
          {tools.length} tools for US Google + AI answers, then ShelfSEO
          exclusives — free URL test, no-code fixes, and Agent-Ready code diffs
          those suites never ship.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/free-url-test"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Free URL test
          </Link>
          <Link
            href="/tools"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            All {tools.length} tools
          </Link>
          <Link
            href="/workspace"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Auto agent workspace
          </Link>
        </div>

        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
            ShelfSEO differentiators
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {shelfSeoDifferentiators.map((item) => (
              <li
                key={item}
                className="rounded-md border border-border/80 bg-card/70 px-4 py-3 text-sm leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
            Competitor strengths → must-have parity
          </h2>
          <div className="mt-6 space-y-4">
            {competitorAudit.map((row) => (
              <article
                key={row.name}
                className="rounded-md border border-border/80 bg-card/70 p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold">{row.name}</h3>
                  <Badge variant="outline" className="text-[10px]">
                    audited
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{row.strength}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Must-have parity
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {row.mustHaveParity.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-accent px-2 py-1 text-xs text-accent-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">{row.freeHook}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
            Toolkit coverage status
          </h2>
          <div className="mt-4 overflow-x-auto rounded-md border border-border bg-background">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-2">Toolkit</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Notes</th>
                </tr>
              </thead>
              <tbody>
                {toolkitExpansionPlan.map((row) => (
                  <tr key={row.toolkit} className="border-t border-border/70">
                    <td className="px-4 py-2.5 font-medium">{row.toolkit}</td>
                    <td className="px-4 py-2.5 capitalize">{row.status}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <MarketingFooter />
    </div>
  );
}
