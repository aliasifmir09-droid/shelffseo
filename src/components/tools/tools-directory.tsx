"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import type { ShelfSeoTool, ToolCategoryId } from "@/lib/tools/catalog";

type Category = {
  id: ToolCategoryId;
  title: string;
  blurb: string;
};

export function ToolsDirectory({
  tools,
  categories,
}: {
  tools: ShelfSeoTool[];
  categories: Category[];
}) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!needle) return tools;
    return tools.filter((tool) => {
      const category = categories.find((item) => item.id === tool.category);
      return [tool.name, tool.summary, tool.suiteEquivalent, category?.title]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [categories, needle, tools]);

  return (
    <div>
      <label className="block max-w-xl">
        <span className="text-sm font-semibold text-[var(--ss-ink)]">Find a tool</span>
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, keyword, audit, local…"
          className="mt-2 h-11 rounded-md border-[var(--ss-border)] bg-white px-3"
          aria-label="Search tools"
        />
      </label>
      <p className="mt-2 text-sm text-[var(--ss-ink-soft)]" aria-live="polite">
        {visible.length} of {tools.length} tools
      </p>
      <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
        Sample previews are open to everyone.{" "}
        <Link href="/tools/subscribe" className="font-semibold text-[var(--ss-blue)]">
          Subscribe
        </Link>{" "}
        to show results for your website and save them to your account.
      </p>

      <nav
        className="mt-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
        aria-label="Tool categories"
      >
        {categories.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="inline-flex min-h-10 shrink-0 items-center rounded-md border border-[var(--ss-border)] bg-white px-3 text-sm font-semibold text-[var(--ss-ink)] hover:border-[var(--ss-blue)]"
          >
            {category.title}
          </a>
        ))}
      </nav>

      {visible.length === 0 ? (
        <p className="mt-8 rounded-xl border border-[var(--ss-border)] bg-white px-4 py-6 text-sm text-[var(--ss-ink-soft)]">
          No tool matches that search. Clear the box to see every tool.
        </p>
      ) : (
        <div className="mt-6 space-y-12">
          {categories.map((category) => {
            const items = visible.filter((tool) => tool.category === category.id);
            if (items.length === 0) return null;
            return (
              <section key={category.id} id={category.id} className="scroll-mt-24">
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
                    <li key={tool.slug} className="min-w-0">
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="ss-card block min-w-0 p-4 transition-colors hover:border-[var(--ss-blue)]"
                      >
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <span className="font-semibold tracking-tight text-[var(--ss-ink)]">
                            {tool.name}
                          </span>
                          <span className="max-w-full break-words rounded-md border border-[var(--ss-border)] px-2 py-0.5 font-mono text-[10px] leading-snug text-[var(--ss-ink-soft)]">
                            ≈ {tool.suiteEquivalent}
                          </span>
                          <span className="rounded-md bg-[var(--ss-bg)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--ss-teal)]">
                            Open tool
                          </span>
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
      )}
    </div>
  );
}
