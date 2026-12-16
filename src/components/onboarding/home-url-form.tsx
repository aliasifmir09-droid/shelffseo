"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Premium single-CTA URL entry for the marketing homepage. */
export function HomeUrlForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const raw = url.trim() || "https://example.com";
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    router.push(`/onboarding?url=${encodeURIComponent(withProto)}`);
  }

  return (
    <form onSubmit={submit} className="w-full max-w-2xl">
      <label
        htmlFor="home-site-url"
        className="block text-sm font-semibold text-[var(--ss-ink)]"
      >
        Enter your website
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <input
          id="home-site-url"
          type="url"
          inputMode="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourwebsite.com"
          className="h-12 min-w-0 flex-1 rounded-xl border border-[var(--ss-border)] bg-white px-4 text-base text-[var(--ss-ink)] placeholder:text-[#98A2B3] shadow-[0_1px_0_rgba(16,24,40,0.04)] focus:border-[var(--ss-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--ss-brand)]/20"
        />
        <button
          type="submit"
          className="h-12 shrink-0 rounded-xl bg-[var(--ss-brand)] px-6 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          Analyze
        </button>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ss-slate)]">
        {[
          "Free scan",
          "No credit card required",
          "Crawl every public page",
          "Get your report in minutes",
          "Safe automation — no changes without approval",
        ].map((item) => (
          <li key={item} className="flex items-center gap-1.5">
            <span className="text-[var(--ss-success)]" aria-hidden>
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </form>
  );
}
