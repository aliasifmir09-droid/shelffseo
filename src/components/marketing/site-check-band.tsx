"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { freeReportSlogans } from "@/lib/marketing/slogans";

const steps = [
  { n: "01", title: "Paste your website", detail: "Any public URL" },
  { n: "02", title: "Get the free report", detail: "Score + problems" },
  { n: "03", title: "Call us to fix it", detail: "We ship the fixes" },
];

const delivers = [
  { title: "SEO score", detail: "0–100 health snapshot" },
  { title: "Problem list", detail: "Errors, warnings, notices" },
  { title: "Page checks", detail: "Titles, links, speed signals" },
  { title: "Next step", detail: "Call ShelfSEO to fix" },
];

/**
 * Free SEO report promo — paste URL → problem scan.
 * High-tech scanner frame, plain-English offer for mobile + desktop.
 */
export function SiteCheckBand({
  id = "free-site-check",
  compact = false,
  toolCount = 98,
}: {
  id?: string;
  compact?: boolean;
  toolCount?: number;
}) {
  const router = useRouter();
  const [url, setUrl] = useState("");

  function runCheck() {
    const trimmed = url.trim();
    if (!trimmed) return;
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    router.push(`/free-seo-report?url=${encodeURIComponent(withProtocol)}&scan=1`);
  }

  return (
    <section
      id={id}
      className={
        compact
          ? "ss-scan-band relative isolate overflow-hidden border-b border-[var(--ss-border)] bg-[var(--ss-near-black)]"
          : "ss-scan-band ss-page-hero relative isolate overflow-hidden border-b border-white/10"
      }
    >
      <div className="ss-scan-band-grid absolute inset-0" aria-hidden />
      <div className="ss-scan-band-scan absolute inset-0" aria-hidden />
      {!compact ? (
        <>
          <span className="ss-hud-corner ss-hud-tl" aria-hidden />
          <span className="ss-hud-corner ss-hud-tr" aria-hidden />
          <span className="ss-hud-corner ss-hud-bl" aria-hidden />
          <span className="ss-hud-corner ss-hud-br" aria-hidden />
        </>
      ) : null}

      <div
        className={
          compact
            ? "ss-container relative z-10 py-10 sm:py-12"
            : "ss-container relative z-10 py-12 sm:py-16"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="ss-dual-pills flex flex-wrap items-center gap-2">
            <span className="ss-dual-pill ss-dual-pill-seo">{freeReportSlogans.chip}</span>
            <span className="font-mono text-[10px] text-white/35">×</span>
            <span className="ss-dual-pill ss-dual-pill-ai">{toolCount} systems</span>
          </div>
          <p className="ss-scan-live inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#86EFAC]">
            <i aria-hidden /> Scanner online · NYC → Nationwide
          </p>
        </div>

        <h2 className="mt-5 max-w-3xl text-[1.75rem] font-semibold leading-tight tracking-tight text-white sm:mt-6 sm:text-4xl">
          {freeReportSlogans.hero}
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-base sm:text-white/65">
          {freeReportSlogans.support}
        </p>

        <ol className="mt-7 grid gap-2 sm:grid-cols-3 sm:gap-3">
          {steps.map((step) => (
            <li key={step.n} className="ss-scan-step rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                {step.n}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{step.title}</p>
              <p className="mt-0.5 text-xs text-white/50">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="ss-scan-console mt-8 rounded-2xl border border-white/15 bg-[#070B14]/85 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
              SS / FREE-REPORT-SCANNER
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#93C5FD]">
              Instant · ungated · honest
            </p>
          </div>

          <label className="block text-sm font-semibold text-white" htmlFor={`${id}-url`}>
            Your website URL
          </label>
          <p className="mt-1 text-xs text-white/50">
            Example: yourbusiness.com — we check it and list what’s wrong.
          </p>

          <div className="mt-4 flex flex-col gap-3">
            <input
              id={`${id}-url`}
              type="url"
              inputMode="url"
              autoComplete="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") runCheck();
              }}
              placeholder="yourbusiness.com"
              className="min-h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-base text-white placeholder:text-white/35 outline-none focus:border-sky-300/50 focus:bg-white/10"
            />
            <button
              type="button"
              onClick={runCheck}
              className="ss-cta ss-cta-solid ss-scan-cta inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-6 text-sm font-semibold text-[var(--ss-near-black)] sm:w-auto sm:self-start"
            >
              {freeReportSlogans.ctaPrimary}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {delivers.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
              >
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-white/50">{item.detail}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm text-white/55">
            Free report of the problems. For the fix,{" "}
            <Link href="/contact?intent=seo-opportunity#request-call" className="font-semibold text-[#93C5FD]">
              request a call-back
            </Link>{" "}
            or{" "}
            <Link href="/free-seo-report" className="font-semibold text-[#93C5FD]">
              open the full scanner
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
