"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * Free SEO report promo — paste URL → problem scan.
 * Powered by ShelfSEO toolkit + live SEO API when secrets are bound.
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
    router.push(`/free-url-test?url=${encodeURIComponent(withProtocol)}&scan=1`);
  }

  return (
    <section
      id={id}
      className={
        compact
          ? "border-b border-[var(--ss-border)] bg-[var(--ss-near-black)]"
          : "ss-page-hero border-b border-white/10"
      }
    >
      {!compact ? (
        <>
          <span className="ss-hud-corner ss-hud-tl" aria-hidden />
          <span className="ss-hud-corner ss-hud-tr" aria-hidden />
        </>
      ) : null}
      <div
        className={
          compact
            ? "ss-container relative z-10 py-10 sm:py-12"
            : "ss-container relative z-10 py-14 sm:py-16"
        }
      >
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">Free report</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">{toolCount} tools</span>
        </div>
        <p className="ss-page-hero-eyebrow">Free SEO report · SEO API integrated</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Get a free SEO report for your website
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65">
          Paste your URL. ShelfSEO runs a site check powered by our {toolCount}-tool SEO toolkit
          and live SEO API (when connected) — so customers see problems the same way they would in
          Semrush-style tools, then we help fix them.
        </p>

        <div className="mt-8 flex max-w-3xl flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor={`${id}-url`}>
            Website URL for free SEO report
          </label>
          <input
            id={`${id}-url`}
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") runCheck();
            }}
            placeholder="https://yourwebsite.com"
            className="h-12 flex-1 rounded-md border border-white/15 bg-white/5 px-4 text-base text-white placeholder:text-white/35 outline-none ring-0 focus:border-sky-300/50 focus:bg-white/10"
          />
          <button
            type="button"
            onClick={runCheck}
            className="ss-cta ss-cta-solid inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-white px-6 text-sm font-semibold text-[var(--ss-near-black)]"
          >
            Get free report
          </button>
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
          <li>On-page SEO</li>
          <li>Technical signals</li>
          <li>Schema gaps</li>
          <li>AI search readiness</li>
          <li>{toolCount} toolkit</li>
        </ul>

        <p className="mt-5 text-sm text-white/45">
          Explore the full toolkit on{" "}
          <Link href="/tools" className="font-semibold text-sky-300 hover:text-sky-200">
            /tools
          </Link>
          , see a{" "}
          <Link href="/sample-report" className="font-semibold text-sky-300 hover:text-sky-200">
            sample report
          </Link>
          , or{" "}
          <Link href="/audit" className="font-semibold text-sky-300 hover:text-sky-200">
            request a specialist audit
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
