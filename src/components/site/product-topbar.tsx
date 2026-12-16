"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { productDateRanges } from "@/lib/product/nav";
import { overviewSample } from "@/lib/product/overview-sample";

/** Persistent product top bar: site, range, filters, search, Run scan. */
export function ProductTopbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [range, setRange] = useState("28d");

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const raw = query.trim();
    if (!raw) {
      router.push("/free-url-test?scan=1");
      return;
    }
    if (/^https?:\/\//i.test(raw) || raw.includes(".")) {
      const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      router.push(
        `/free-url-test?url=${encodeURIComponent(withProto)}&scan=1`,
      );
      return;
    }
    router.push(`/research?q=${encodeURIComponent(raw)}`);
  }

  return (
    <div className="sticky top-0 z-20 border-b border-[var(--ss-border)] bg-white/95 backdrop-blur">
      <div className="flex min-h-14 flex-wrap items-center gap-2 px-3 py-2 sm:gap-3 sm:px-5">
        <button
          type="button"
          className="hidden rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] px-2.5 py-1.5 text-left text-xs sm:block"
        >
          <span className="font-semibold text-[var(--ss-ink)]">
            {overviewSample.site}
          </span>
          <span className="ml-1 text-[var(--ss-slate)]">▾</span>
        </button>

        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="h-9 rounded-lg border border-[var(--ss-border)] bg-white px-2 text-xs font-semibold text-[var(--ss-ink)]"
          aria-label="Date range"
        >
          {productDateRanges.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="hidden h-9 rounded-lg border border-[var(--ss-border)] px-2.5 text-xs font-semibold text-[var(--ss-slate)] md:inline-flex md:items-center"
        >
          US / English / Desktop ▾
        </button>

        <form
          onSubmit={onSearch}
          className="mx-0 flex min-w-0 flex-1 items-center gap-2 sm:mx-auto sm:max-w-xl"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search keywords, URLs, issues, competitors"
            className="h-9 min-w-0 flex-1 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] px-3 text-sm text-[var(--ss-ink)] placeholder:text-[#98A2B3] focus:border-[var(--ss-brand)] focus:outline-none"
            aria-label="Search keywords, URLs, issues, competitors"
          />
        </form>

        <Link
          href="/free-url-test?scan=1"
          className="h-9 shrink-0 rounded-lg bg-[var(--ss-brand)] px-3 text-sm font-semibold leading-9 text-white hover:bg-[#1D4ED8]"
        >
          Run scan
        </Link>

        <button
          type="button"
          className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[var(--ss-border)] text-sm text-[var(--ss-slate)] sm:inline-flex"
          aria-label="Notifications"
        >
          ⌁
        </button>
        <Link
          href="/settings"
          className="hidden h-9 items-center rounded-lg border border-[var(--ss-border)] px-2.5 text-xs font-semibold text-[var(--ss-slate)] sm:inline-flex"
        >
          Help · Account
        </Link>
      </div>
    </div>
  );
}
