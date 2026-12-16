import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { commerceSubscores } from "@/lib/product/overview-sample";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/commerce",
  title: "Commerce — feed & agent readiness",
  description:
    "ShelfSEO commerce: product feed health, schema, and agentic checkout readiness with visible sub-scores.",
  noIndex: true,
});

export default function CommercePage() {
  const total = commerceSubscores.reduce((s, x) => s + x.score, 0);
  const max = commerceSubscores.reduce((s, x) => s + x.max, 0);
  const score = Math.round((total / max) * 100);

  return (
    <AppShell title="Commerce">
      <div className="space-y-4">
        <p className="text-sm text-[var(--ss-slate)]">
          Agentic commerce readiness{" "}
          <strong className="text-[var(--ss-commerce)]">{score}/100</strong> —
          sub-scores visible, not a black box.
        </p>
        <ul className="space-y-2 rounded-xl border border-[var(--ss-border)] bg-white p-5">
          {commerceSubscores.map((s) => (
            <li key={s.label} className="flex items-center gap-3 text-sm">
              <span className="w-40">{s.label}</span>
              <div className="h-2 flex-1 rounded-full bg-[var(--ss-canvas)]">
                <div
                  className="h-2 rounded-full bg-[var(--ss-commerce)]"
                  style={{ width: `${(s.score / s.max) * 100}%` }}
                />
              </div>
              <span className="w-16 tabular-nums font-semibold">
                {s.score}/{s.max}
              </span>
            </li>
          ))}
        </ul>
        <Link
          href="/fixes?focus=fix-schema"
          className="text-sm font-semibold text-[var(--ss-brand)]"
        >
          Open schema fix in queue →
        </Link>
      </div>
    </AppShell>
  );
}
