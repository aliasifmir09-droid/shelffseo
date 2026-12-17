import Link from "next/link";

const pipeline = [
  { id: "01", label: "Detect", detail: "Crawl blockers + intent gaps" },
  { id: "02", label: "Prioritize", detail: "Highest-impact fixes first" },
  { id: "03", label: "Ship", detail: "Approved changes go live" },
  { id: "04", label: "Verify", detail: "Re-scan Google + AI surfaces" },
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

      <div className="ss-container relative z-10 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              Nationwide systems stack
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
              Top-tier SEO technology — built to produce measurable results.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              ShelfSEO runs modern crawl, schema, ranking, and AI-visibility systems from NYC across
              the U.S. — then ships approved fixes and verifies what improved.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="ss-tech-live-badge">
              <i /> Systems live
            </span>
            <Link
              href="/how-we-rank-nationwide"
              className="rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              How we rank nationwide →
            </Link>
          </div>
        </div>

        <ol className="ss-tech-pipeline mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pipeline.map((step, index) => (
            <li key={step.id} className="ss-tech-pipeline-step" style={{ ["--ss-step" as string]: index }}>
              <div className="ss-tech-pipeline-rail" aria-hidden />
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                {step.id} · {step.label}
              </p>
              <p className="mt-2 text-sm font-medium text-white">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="ss-tech-marquee mt-10 overflow-hidden rounded-xl border border-white/10 bg-[#070B14]/70">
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

        <div className="mt-8 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
              Coverage map · U.S. delivery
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
            <p className="mt-4 text-sm text-white/55">
              One NYC-based team. Nationwide website, SEO, and AI-visibility delivery — same Detected
              → Verified process in every market.
            </p>
          </div>

          <div className="rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/[0.06] p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#86EFAC]">
              Result standard
            </p>
            <p className="mt-3 text-lg font-semibold tracking-tight text-white">
              Best results come from shipped fixes — not another unread report.
            </p>
            <p className="mt-2 text-sm text-white/60">
              Every engagement is scoped to qualified leads, calls, and sales — then verified with
              honest evidence from live work.
            </p>
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="mt-4 inline-flex text-sm font-semibold text-[#86EFAC] hover:text-white"
            >
              Request a nationwide growth call →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
