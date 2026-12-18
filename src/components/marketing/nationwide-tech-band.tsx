import Link from "next/link";

const pipeline = [
  { id: "01", label: "Detect", detail: "Find what is blocking you", mobile: "Find issues" },
  { id: "02", label: "Prioritize", detail: "Highest-impact fixes first", mobile: "Pick what matters" },
  { id: "03", label: "Ship", detail: "Approved changes go live", mobile: "Ship the fix" },
  { id: "04", label: "Verify", detail: "Prove what improved", mobile: "Show results" },
];

const systems = [
  "Crawl + index coverage",
  "Schema / entity clarity",
  "Core Web Vitals",
  "Query → page maps",
  "Local pack + GBP",
  "AI citation readiness",
  "Fix Sprint deployment",
  "Detected → Verified reporting",
  "Nationwide hub architecture",
  "Ecommerce catalog SEO",
];

const markets = [
  { name: "NYC HQ", pulse: true },
  { name: "Northeast", pulse: false },
  { name: "Southeast", pulse: false },
  { name: "Midwest", pulse: false },
  { name: "West Coast", pulse: false },
  { name: "National hubs", pulse: true },
];

/**
 * Digital motion band — signals modern SEO systems + nationwide reach
 * without inventing rankings, awards, or fake client proof.
 */
export function NationwideTechBand() {
  return (
    <section className="ss-tech-band relative isolate overflow-hidden border-b border-white/10 text-white">
      <div className="ss-tech-band-grid absolute inset-0" aria-hidden />
      <div className="ss-tech-band-scan absolute inset-0" aria-hidden />

      <div className="ss-container relative z-10 py-10 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              How we work
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
              <span className="sm:hidden">Clear process. Real results.</span>
              <span className="hidden sm:inline">
                Top-tier SEO technology — built to produce measurable results.
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base sm:text-white/65">
              <span className="sm:hidden">
                We find the issue, fix it, and show what changed — for businesses across the U.S.
              </span>
              <span className="hidden sm:inline">
                ShelfSEO runs modern crawl, schema, ranking, and AI-visibility systems from NYC across
                the U.S. — then ships approved fixes and verifies what improved.
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="ss-tech-live-badge">
              <i /> Systems live
            </span>
            <Link
              href="/how-we-rank-nationwide"
              className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              How we rank nationwide →
            </Link>
            <Link
              href="/national-seo"
              className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              Nationwide SEO →
            </Link>
          </div>
        </div>

        <ol className="ss-tech-pipeline mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {pipeline.map((step, index) => (
            <li key={step.id} className="ss-tech-pipeline-step" style={{ ["--ss-step" as string]: index }}>
              <div className="ss-tech-pipeline-rail" aria-hidden />
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                {step.id} · {step.label}
              </p>
              <p className="mt-2 text-sm font-medium text-white sm:hidden">{step.mobile}</p>
              <p className="mt-2 hidden text-sm font-medium text-white sm:block">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="ss-tech-marquee ss-home-desktop-only mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#070B14]/70 sm:mt-10">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
            <span className="ss-tech-live-dot" aria-hidden />
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
              Active tooling · Google + AI search
            </p>
          </div>
          <div className="ss-tech-marquee-track py-3">
            {[...systems, ...systems].map((item, index) => (
              <span key={`${item}-${index}`} className="ss-tech-marquee-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="ss-home-desktop-only mt-8 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
              Coverage · U.S. delivery
            </p>
            <div className="ss-tech-markets mt-4 flex flex-wrap gap-2">
              {markets.map((market) => (
                <span
                  key={market.name}
                  className={`ss-tech-market ${market.pulse ? "is-pulse" : ""}`}
                >
                  <i aria-hidden />
                  {market.name}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-white/60">
              One NYC team. Same clear process for local and nationwide work.
            </p>
          </div>

          <div className="rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/[0.06] p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#86EFAC]">
              Result standard
            </p>
            <p className="mt-3 text-lg font-semibold tracking-tight text-white">
              Best results come from shipped fixes — not unread reports.
            </p>
            <p className="mt-2 text-sm text-white/60">
              Every project is aimed at qualified leads, calls, and sales — then verified with honest
              evidence.
            </p>
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#86EFAC] hover:text-white"
            >
              Request a call-back →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
