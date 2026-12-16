import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
import {
  LAUNCH_COMPETITIVE_MOAT,
  SEMRUSH_TOOLKIT_SCOPE,
  toolCategories,
  toolCount,
  tools,
} from "@/lib/tools/catalog";

export function ToolsHub() {
  const count = toolCount();
  const geoCount = tools.filter((t) => t.category === "geo").length;

  return (
    <div className="min-h-[100svh] bg-[#F4F7FB] text-[#0B1220]">
      <MarketingHeader />
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
          Toolkit · {count} tools · US Google + AI · Semrush-style options
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#0B1220] sm:text-5xl">
          More than Semrush charts — tools that win customers
        </h1>
        <p className="mt-4 max-w-2xl text-[#4A5B73]">
          {count} customer tools spanning {SEMRUSH_TOOLKIT_SCOPE}. Built to
          compete with Semrush, Ahrefs, and Surfer on US Google presence and AI
          answers — then beat them by shipping no-code fixes and Agent-Ready
          code diffs. Sample data until DataForSEO secrets are bound.
        </p>
        <p className="mt-3 max-w-2xl text-sm text-[#4A5B73]">
          Also:{" "}
          <Link
            href="/free-url-test"
            className="font-semibold text-[#008CA3] underline-offset-2 hover:underline"
          >
            free URL test
          </Link>
          ,{" "}
          <Link
            href="/workspace"
            className="font-semibold text-[#008CA3] underline-offset-2 hover:underline"
          >
            ShelfSEO workspace
          </Link>
          , and the{" "}
          <Link
            href="/competitive-audit"
            className="font-semibold text-[#008CA3] underline-offset-2 hover:underline"
          >
            market audit
          </Link>
          .
        </p>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {LAUNCH_COMPETITIVE_MOAT.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
            >
              <h2 className="text-sm font-bold text-[#0B1220]">{item.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A5B73]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          <span className="rounded-md border border-[#00B8D4]/40 bg-[#E6F9FC] px-2.5 py-1 font-semibold text-[#008CA3]">
            {geoCount} AI / GEO tools
          </span>
          <span className="rounded-md border border-[#00B8D4]/40 bg-[#E6F9FC] px-2.5 py-1 font-semibold text-[#008CA3]">
            {tools.filter((t) => t.category === "agentic").length} agentic commerce
          </span>
          <Link
            href="/prospect-pitch"
            className="rounded-md border border-[#D7E0EE] bg-white px-2.5 py-1 font-semibold text-[#4A5B73] hover:border-[#00B8D4]"
          >
            Free prospect pitch
          </Link>
          <span className="rounded-md border border-[#D7E0EE] bg-white px-2.5 py-1 font-semibold text-[#4A5B73]">
            Auto-approve OFF on deploy
          </span>
        </div>

        <div className="mt-12 space-y-12">
          {toolCategories.map((category) => {
            const items = tools.filter((t) => t.category === category.id);
            return (
              <section key={category.id} id={category.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0B1220]">
                    {category.title}
                  </h2>
                  <span className="font-mono text-[11px] text-[#4A5B73]">
                    {items.length} tools
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#4A5B73]">{category.blurb}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {items.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="block rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)] transition-colors hover:border-[#00B8D4]"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold tracking-tight text-[#0B1220]">
                            {tool.name}
                          </span>
                          <Badge
                            variant="outline"
                            className="font-mono text-[10px]"
                          >
                            ≈ {tool.semrushEquivalent}
                          </Badge>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5B73]">
                          {tool.summary}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      <MarketingFooter />
    </div>
  );
}
