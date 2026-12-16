/**
 * Decorative search-visibility field for the homepage hero.
 * Pure CSS motion — real copy stays in the server-rendered page.
 * Query chips are placed in fixed safe zones so they never overlap
 * each other or the center report card.
 */
const floatingQueries = [
  { text: "same-day flower delivery NYC", side: "left", top: "12%" },
  { text: "private jet charter USA", side: "right", top: "14%" },
  { text: "custom business cards online", side: "left", top: "78%" },
  { text: "pet supplies free shipping", side: "right", top: "82%" },
];

const signalLabels = [
  "Google rankings",
  "AI answer visibility",
  "Local search",
  "Qualified leads",
];

export function SearchVisibilityField() {
  return (
    <div
      className="ss-visibility-field relative isolate min-h-[340px] overflow-hidden rounded-2xl border border-white/10 sm:min-h-[420px]"
      aria-hidden="true"
    >
      <div className="ss-visibility-glow absolute inset-0" />

      {floatingQueries.map((query, index) => (
        <span
          key={query.text}
          className={`ss-float-query absolute z-[1] max-w-[min(220px,46%)] truncate rounded-full border border-white/10 bg-[#070B14]/75 px-3 py-1.5 font-mono text-[10px] text-white/55 backdrop-blur-sm sm:text-[11px] ${
            query.side === "left" ? "left-3 sm:left-4" : "right-3 sm:right-4"
          }`}
          style={{
            top: query.top,
            animationDelay: `${index * 1.2}s`,
            animationDuration: `${20 + index * 2}s`,
          }}
        >
          {query.text}
        </span>
      ))}

      <div className="absolute inset-x-4 bottom-5 top-auto z-[2] sm:inset-x-10 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2">
        <div className="ss-site-card mx-auto max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#0B1220]/95 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="ml-2 truncate font-mono text-[10px] text-white/40">
              yoursite.com · visibility
            </span>
          </div>
          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                Status
              </span>
              <span className="ss-status-pulse inline-flex items-center gap-2 rounded-md border border-[#22C55E]/30 bg-[#22C55E]/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#22C55E]">
                Detected → Verified
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {signalLabels.map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
                    {label}
                  </p>
                  <div className="ss-signal-bar mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0F766E]" />
                  </div>
                </div>
              ))}
            </div>
            <p className="font-mono text-[10px] text-white/35">
              Fictional sample data · Real evidence appears after audit and re-scan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
