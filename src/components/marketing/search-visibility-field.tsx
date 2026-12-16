/**
 * Decorative search-visibility field for the homepage hero.
 * Pure CSS motion — real copy stays in the server-rendered page.
 */
const floatingQueries = [
  { text: "same-day flower delivery NYC", x: "8%", y: "18%", delay: "0s", dur: "22s" },
  { text: "private jet charter USA", x: "62%", y: "12%", delay: "2s", dur: "26s" },
  { text: "custom business cards online", x: "18%", y: "58%", delay: "4s", dur: "24s" },
  { text: "pet supplies free shipping", x: "55%", y: "48%", delay: "1s", dur: "28s" },
  { text: "best SEO agency near me", x: "72%", y: "72%", delay: "3s", dur: "20s" },
];

const signalLabels = [
  "Google rankings",
  "AI answer visibility",
  "Local search",
  "Qualified leads",
  "Verified fixes",
];

export function SearchVisibilityField() {
  return (
    <div
      className="ss-visibility-field relative isolate min-h-[320px] overflow-hidden rounded-2xl border border-white/10 sm:min-h-[420px]"
      aria-hidden="true"
    >
      <div className="ss-visibility-glow absolute inset-0" />

      {floatingQueries.map((query) => (
        <span
          key={query.text}
          className="ss-float-query absolute max-w-[200px] truncate rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] text-white/55 backdrop-blur-sm sm:max-w-none sm:text-[11px]"
          style={{
            left: query.x,
            top: query.y,
            animationDelay: query.delay,
            animationDuration: query.dur,
          }}
        >
          {query.text}
        </span>
      ))}

      <div className="absolute inset-x-6 bottom-6 top-auto sm:inset-x-8 sm:bottom-8 sm:top-1/2 sm:-translate-y-1/2">
        <div className="ss-site-card mx-auto max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#0B1220]/90 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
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
              {signalLabels.slice(0, 4).map((label) => (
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

      <div className="pointer-events-none absolute right-4 top-4 hidden flex-col gap-2 sm:flex">
        {signalLabels.map((label, i) => (
          <span
            key={label}
            className="ss-signal-chip rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/50"
            style={{ animationDelay: `${i * 0.35}s` }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
