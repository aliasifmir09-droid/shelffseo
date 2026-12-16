/**
 * Decorative search-visibility field for the homepage hero.
 * Motion is CSS-only; labels stay readable and fictional sample data is marked.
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

const particles = [
  { left: "12%", top: "28%", size: 3, delay: "0s", dur: "14s" },
  { left: "78%", top: "22%", size: 2, delay: "1.2s", dur: "16s" },
  { left: "22%", top: "62%", size: 2.5, delay: "2s", dur: "18s" },
  { left: "68%", top: "70%", size: 3, delay: "0.6s", dur: "15s" },
  { left: "48%", top: "18%", size: 2, delay: "2.8s", dur: "17s" },
  { left: "88%", top: "48%", size: 2.5, delay: "1.6s", dur: "13s" },
  { left: "8%", top: "48%", size: 2, delay: "3.2s", dur: "19s" },
  { left: "58%", top: "86%", size: 3, delay: "0.4s", dur: "14s" },
];

export function SearchVisibilityField() {
  return (
    <div
      className="ss-visibility-field ss-fade-up-delay relative isolate min-h-[360px] overflow-hidden rounded-[1.35rem] border border-white/12 sm:min-h-[440px]"
      aria-hidden="true"
    >
      <div className="ss-visibility-glow absolute inset-0" />
      <div className="ss-aurora absolute inset-0" />

      {particles.map((particle, index) => (
        <span
          key={index}
          className="ss-particle absolute rounded-full bg-[#60A5FA]/70"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.dur,
          }}
        />
      ))}

      <div className="absolute inset-x-4 top-4 z-[2] sm:inset-x-6 sm:top-5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
          Search intent examples from selected projects
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {intentExamples.map((intent, index) => (
            <span
              key={intent}
              className="ss-intent-chip rounded-full border border-white/12 bg-[#070B14]/70 px-3 py-1.5 font-mono text-[10px] text-white/55 backdrop-blur-md sm:text-[11px]"
              style={{
                animationDelay: `${index * 1.8}s`,
              }}
            >
              {intent}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-5 top-auto z-[2] sm:inset-x-8 sm:bottom-auto sm:top-[54%] sm:-translate-y-1/2">
        <div className="ss-site-card ss-card-float mx-auto max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#0B1220]/92 shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl">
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
                  <span
                    className="ss-flow-step rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white/80"
                    style={{ animationDelay: `${0.6 + index * 0.45}s` }}
                  >
                    {step}
                  </span>
                  {index < flowSteps.length - 1 ? (
                    <span className="ss-flow-arrow font-mono text-[10px] text-[#60A5FA]" aria-hidden>
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>

            <div className="grid grid-cols-2 gap-2">
              {[
                ["Google rankings", "72%", "78%"],
                ["AI answer visibility", "48%", "58%"],
                ["Local search", "64%", "70%"],
                ["Qualified leads", "81%", "86%"],
              ].map(([label, value, width], index) => (
                <div
                  key={label}
                  className="ss-metric-tile rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
                  style={{ animationDelay: `${1.1 + index * 0.12}s` }}
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
                    {label}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="ss-signal-bar h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0F766E]"
                        style={{ ["--ss-bar-end" as string]: width }}
                      />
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
