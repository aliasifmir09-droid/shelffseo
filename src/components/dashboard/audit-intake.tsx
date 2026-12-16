"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { LeadForm } from "@/components/marketing/lead-form";

type Stage = "url" | "findings" | "gate" | "done";

export function AuditIntake() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [stage, setStage] = useState<Stage>("url");
  const [website, setWebsite] = useState("");

  const field =
    "w-full rounded-md border border-[var(--ss-border)] bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--ss-blue)] focus:ring-2 focus:ring-[var(--ss-blue)]/20";

  function runScan(e: React.FormEvent) {
    e.preventDefault();
    if (!website.trim()) return;
    startTransition(() => {
      setStage("findings");
    });
  }

  return (
    <div className="mx-auto max-w-2xl ss-card p-6 sm:p-8">
      {stage === "url" ? (
        <form onSubmit={runScan} className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]">
              Free website and SEO check
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              See the top three problems affecting your website visibility
            </h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Enter your URL for initial findings. The complete report unlocks after you share
              contact details.
            </p>
          </div>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Website URL</span>
            <input
              className={field}
              type="url"
              required
              placeholder="https://example.com"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
          <button
            type="submit"
            disabled={pending}
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {pending ? "Scanning…" : "Analyze my website"}
          </button>
        </form>
      ) : null}

      {stage === "findings" || stage === "gate" ? (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]">
              Sample initial findings
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Your website has 7 important issues
            </h2>
            <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{website}</p>
          </div>
          <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4">
            <p className="text-sm font-semibold">Top 3 findings:</p>
            <ol className="mt-3 space-y-2 text-sm text-[var(--ss-ink)]">
              <li>1. 14 pages have duplicate titles.</li>
              <li>2. 8 pages are missing structured data.</li>
              <li>3. Mobile performance is below target.</li>
            </ol>
          </div>
          {stage === "findings" ? (
            <button
              type="button"
              onClick={() => setStage("gate")}
              className="rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Enter your email to receive the complete report
            </button>
          ) : (
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Unlock the complete report
              </h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
                Share your details and we will follow up with the full findings and next-step
                options (audit, Website Starter, SEO Fix Sprint, or monthly SEO).
              </p>
              <div className="mt-5">
                <LeadForm
                  path="audit-gate"
                  intent="audit-report-gate"
                  submitLabel="Send me the complete report"
                  defaultWebsite={website}
                  onSuccess={() => {
                    setStage("done");
                    const params = new URLSearchParams({ url: website });
                    router.push(`/dashboard?${params.toString()}`);
                  }}
                />
              </div>
            </div>
          )}
        </div>
      ) : null}

      {stage === "done" ? (
        <div className="space-y-3 text-sm">
          <p className="font-semibold text-[var(--ss-green)]">Report request received.</p>
          <p className="text-[var(--ss-ink-soft)]">Opening your sample dashboard…</p>
        </div>
      ) : null}
    </div>
  );
}
