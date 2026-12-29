import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { ToolsDirectory } from "@/components/tools/tools-directory";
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
      <ToolsDirectory tools={tools} categories={toolCategories} />

      <div className="mt-12 flex flex-wrap gap-2 text-xs">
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

      <p className="mt-6 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
        {count} customer tools spanning {SUITE_TOOLKIT_SCOPE}. The free report reads the live page
        after you log in.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/free-seo-checker"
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
        <Link href="/contact" className="font-semibold text-[var(--ss-blue)] hover:underline">
          call ShelfSEO for the fix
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
    </>
  );
}

export function ToolsHub({ embedded = false }: { embedded?: boolean }) {
  const count = toolCount();

  if (embedded) {
    return (
      <div className="ss-container py-6">
        <ToolsHubBody />
      </div>
    );
  }

  return (
    <AppShell title="Win every search — from SEO to AI discovery" eyebrow={`Toolkit · ${count} tools`}>
      <ToolsHubBody />
    </AppShell>
  );
}
