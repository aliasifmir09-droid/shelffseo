import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/content",
  title: "Content — briefs & AI citation",
  description:
    "ShelfSEO content tools: briefs, optimizer coverage, and AI citation opportunities.",
  noIndex: true,
});

export default function ContentPage() {
  return (
    <AppShell title="Content">
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Brief Builder</h2>
          <p className="mt-2 text-sm text-[var(--ss-slate)]">
            Inputs: keyword or prompt, intent, funnel stage, competitor URLs,
            claims, internal links, conversion goal. Outputs: outline, entities,
            SERP/AI patterns, schema, acceptance checklist.
          </p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-[var(--ss-brand)] px-3 py-2 text-xs font-semibold text-white"
          >
            Start brief (sample)
          </button>
        </section>
        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Content Optimizer</h2>
          <ul className="mt-3 space-y-1 text-sm text-[var(--ss-slate)]">
            {[
              "Topic coverage",
              "Evidence quality",
              "AI answer extractability",
              "Citation readiness",
              "Conversion clarity",
            ].map((x) => (
              <li key={x}>· {x}</li>
            ))}
          </ul>
          <Link
            href="/visibility?tab=ai"
            className="mt-4 inline-block text-sm font-semibold text-[var(--ss-ai)]"
          >
            See AI citation opportunities →
          </Link>
        </section>
      </div>
    </AppShell>
  );
}
