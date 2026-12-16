"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DEMO_PLATFORM_URL } from "@/lib/fixtures/demo-platform";

/** Semrush-style global Analyze bar for product pages. */
export function ProductTopbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function analyze(e: React.FormEvent) {
    e.preventDefault();
    const raw = query.trim() || DEMO_PLATFORM_URL;
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    router.push(
      `/free-url-test?url=${encodeURIComponent(withProto)}&scan=1`,
    );
  }

  return (
    <div className="sticky top-0 z-20 border-b border-[#E6EDF7] bg-white">
      <div className="flex h-14 items-center gap-3 px-4 sm:px-5">
        <Link
          href="/projects"
          className="shrink-0 font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[#0B1220]"
        >
          ShelfSEO
        </Link>

        <form
          onSubmit={analyze}
          className="mx-auto flex min-w-0 max-w-2xl flex-1 items-center gap-2"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter website or keyword"
            className="h-9 min-w-0 flex-1 rounded-md border border-[#D7E0EE] bg-[#F8FAFD] px-3 text-sm text-[#0B1220] placeholder:text-[#8A9BB3] focus:border-[#00B8D4] focus:outline-none"
            aria-label="Analyze website or keyword"
          />
          <button
            type="submit"
            className="h-9 shrink-0 rounded-md bg-[#0B1220] px-3.5 text-sm font-semibold text-white hover:bg-[#152036]"
          >
            Analyze
          </button>
        </form>

        <div className="hidden items-center gap-2 sm:flex">
          <Link
            href="/pricing"
            className="text-sm font-semibold text-[#4A5B73] hover:text-[#0B1220]"
          >
            Pricing
          </Link>
          <Link
            href="/free-url-test?scan=1"
            className="rounded-md bg-[#00B8D4] px-3 py-1.5 text-sm font-bold text-[#04131A] hover:bg-[#33CBE0]"
          >
            Start free trial
          </Link>
        </div>
      </div>
    </div>
  );
}
