import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/research",
  title: "Research — keywords, competitors, gaps",
  description:
    "ShelfSEO research: search-to-answer map connecting keywords, AI prompts, and pages.",
  noIndex: true,
});

export default function ResearchPage() {
  return (
    <AppShell title="Research">
      <div className="space-y-4">
        <p className="max-w-2xl text-sm text-[var(--ss-slate)]">
          Keyword Explorer connects volume and difficulty to a{" "}
          <strong className="text-[var(--ss-ink)]">search-to-answer map</strong>:
          keyword → natural-language question → AI prompt → SERP features → page
          that should answer it.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Keywords", body: "Volume, KD, intent, AI prompt equivalents" },
            { title: "Competitors", body: "SOV, overlap, citation & schema gaps" },
            { title: "Content gaps", body: "By buyer journey — recommend page types" },
            { title: "Backlinks", body: "Basics first: referring domains & gaps" },
          ].map((c) => (
            <article
              key={c.title}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
            >
              <h2 className="text-sm font-semibold">{c.title}</h2>
              <p className="mt-1 text-xs text-[var(--ss-slate)]">{c.body}</p>
            </article>
          ))}
        </div>
        <Link
          href="/visibility?tab=opportunities"
          className="inline-flex text-sm font-semibold text-[var(--ss-brand)]"
        >
          Open opportunities from visibility →
        </Link>
      </div>
    </AppShell>
  );
}
