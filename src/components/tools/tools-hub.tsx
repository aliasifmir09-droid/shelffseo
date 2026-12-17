import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { AppShell } from "@/components/site/app-shell";
import {
  LAUNCH_COMPETITIVE_MOAT,
  SUITE_TOOLKIT_SCOPE,
  toolCategories,
  toolCount,
  tools,
} from "@/lib/tools/catalog";

function ToolsHubBody() {
  const count = toolCount();
  const geoCount = tools.filter((t) => t.category === "geo").length;

  return (
    <>
      <p className="max-w-2xl text-sm text-[var(--ss-ink-soft)]">
        {count} customer tools spanning {SUITE_TOOLKIT_SCOPE}. Track visibility, fix gaps, and grow
        across Google and AI search — then ship reviewable fixes. Live SEO API scans power the free
        report when DataForSEO secrets are connected; otherwise findings stay clearly labeled as
        sample/demo.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/free-url-test"
          className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
        >
          Get free SEO report
        </Link>
        <Link
          href="/sample-report"
          className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
        >
          View sample report
        </Link>
      </div>
      <p className="mt-4 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
        Also:{" "}
        <Link href="/audit" className="font-semibold text-[var(--ss-blue)] hover:underline">
          specialist SEO audit
        </Link>{" "}
        and{" "}
        <Link href="/workspace" className="font-semibold text-[var(--ss-blue)] hover:underline">
          ShelfSEO workspace
        </Link>
        .
      </p>

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {LAUNCH_COMPETITIVE_MOAT.map((item) => (
          <article key={item.title} className="ss-card p-4">
            <h2 className="text-sm font-bold text-[var(--ss-ink)]">{item.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ss-ink-soft)]">{item.detail}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2 text-xs">
        <span className="rounded-md border border-[var(--ss-border)] bg-white px-2.5 py-1 font-semibold text-[var(--ss-teal)]">
          {geoCount} AI / GEO tools
        </span>
        <span className="rounded-md border border-[var(--ss-border)] bg-white px-2.5 py-1 font-semibold text-[var(--ss-teal)]">
          {tools.filter((t) => t.category === "agentic").length} agentic commerce
        </span>
        <span className="rounded-md border border-[var(--ss-border)] bg-white px-2.5 py-1 font-semibold text-[var(--ss-ink-soft)]">
          {count} tools total
        </span>
      </div>

      <div className="mt-12 space-y-12">
        {toolCategories.map((category) => {
          const items = tools.filter((t) => t.category === category.id);
          return (
            <section key={category.id} id={category.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-semibold tracking-tight text-[var(--ss-ink)]">
                  {category.title}
                </h2>
                <span className="font-mono text-[11px] text-[var(--ss-ink-soft)]">
                  {items.length} tools
                </span>
              </div>
              <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{category.blurb}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {items.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="ss-card block p-4 transition-colors hover:border-[var(--ss-blue)]"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold tracking-tight text-[var(--ss-ink)]">
                          {tool.name}
                        </span>
                        <Badge variant="outline" className="font-mono text-[10px]">
                          ≈ {tool.suiteEquivalent}
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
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
    </>
  );
}

export function ToolsHub({ embedded = false }: { embedded?: boolean }) {
  const count = toolCount();

  if (embedded) {
    return (
      <div className="ss-container py-14">
        <p className="ss-eyebrow">SEO toolkit</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">
          {count} SEO tools · free report for your site
        </h2>
        <div className="mt-6">
          <ToolsHubBody />
        </div>
      </div>
    );
  }

  return (
    <AppShell title="Win every search — from SEO to AI discovery" eyebrow={`Toolkit · ${count} tools`}>
      <ToolsHubBody />
    </AppShell>
  );
}
