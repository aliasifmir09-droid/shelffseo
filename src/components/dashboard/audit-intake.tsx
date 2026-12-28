"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { publicWebsiteUrl, startFreeSeoReport } from "@/lib/free-report/start";

export function AuditIntake() {
  const router = useRouter();
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const field =
    "w-full rounded-md border border-[var(--ss-border)] bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--ss-blue)] focus:ring-2 focus:ring-[var(--ss-blue)]/20";

  async function runScan(e: React.FormEvent) {
    e.preventDefault();
    const nextUrl = publicWebsiteUrl(website);
    if (!nextUrl) {
      setError(
        website.trim()
          ? "Enter a valid website, for example yourbusiness.com."
          : "Enter a website, for example yourbusiness.com.",
      );
      return;
    }
    setError("");
    setPending(true);
    const next = await startFreeSeoReport(nextUrl);
    router.push(next);
  }

  return (
    <div className="mx-auto max-w-2xl ss-card p-6 sm:p-8">
      <form onSubmit={runScan} className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]">
            Free website and SEO check
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Log in and get 4 free SEO checks
          </h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            One email covers one website and 4 free checks in 30 days. The report lists the problems found on
            that site. A second scan needs a package or a call.
          </p>
        </div>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Website URL</span>
          <input
            className={field}
            type="text"
            inputMode="url"
            required
            placeholder="yourbusiness.com"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
        >
          {pending ? "Opening…" : "Open free SEO checker"}
        </button>
      </form>
    </div>
  );
}
