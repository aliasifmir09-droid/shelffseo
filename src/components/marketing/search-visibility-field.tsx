/**
 * Decorative search-visibility field for the homepage hero.
 * Labeled as project search-intent examples so it never reads as keyword stuffing.
 * Real marketing copy stays in the server-rendered page.
 */
const intentExamples = [
  "same-day flower delivery",
  "private jet charter",
  "business card printing",
  "pet supplies online",
];

const flowSteps = [
  "Search intent",
  "Website structure",
  "Qualified lead",
];

export function SearchVisibilityField() {
  return (
    <div
      className="ss-visibility-field relative isolate min-h-[340px] overflow-hidden rounded-2xl border border-white/10 sm:min-h-[420px]"
      aria-hidden="true"
    >
      <div className="ss-visibility-glow absolute inset-0" />

      <div className="absolute inset-x-4 top-4 z-[2] sm:inset-x-6 sm:top-5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
          Search intent examples from selected projects
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {intentExamples.map((intent, index) => (
            <span
              key={intent}
              className="ss-float-query rounded-full border border-white/10 bg-[#070B14]/80 px-3 py-1.5 font-mono text-[10px] text-white/60 backdrop-blur-sm sm:text-[11px]"
              style={{
                animationDelay: `${index * 0.9}s`,
                animationDuration: `${18 + index * 2}s`,
              }}
            >
              {intent}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-5 top-auto z-[2] sm:inset-x-8 sm:bottom-auto sm:top-[52%] sm:-translate-y-1/2">
        <div className="ss-site-card mx-auto max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#0B1220]/95 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="ml-2 truncate font-mono text-[10px] text-white/40">
              Visibility path · fictional sample
            </span>
          </div>
          <div className="space-y-4 p-4">
            <ol className="flex flex-wrap items-center gap-2">
              {flowSteps.map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white/80">
                    {step}
                  </span>
                  {index < flowSteps.length - 1 ? (
                    <span className="font-mono text-[10px] text-[#60A5FA]" aria-hidden>
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>

            <div className="grid grid-cols-2 gap-2">
              {[
                ["Google rankings", "72%"],
                ["AI answer visibility", "48%"],
                ["Local search", "64%"],
                ["Qualified leads", "81%"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
                    {label}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="ss-signal-bar h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                      <span className="block h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0F766E]" />
                    </div>
                    <span className="font-mono text-[10px] text-white/45">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="ss-status-pulse inline-flex items-center gap-2 rounded-md border border-[#22C55E]/30 bg-[#22C55E]/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#22C55E]">
                Detected → Verified
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/30">
                Sample only
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
