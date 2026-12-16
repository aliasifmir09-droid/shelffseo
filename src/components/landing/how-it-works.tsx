const pillars = [
  {
    n: "01",
    title: "Modern web structure",
    body: "Fast, responsive, clean semantic pages designed around how search engines and users actually browse today.",
  },
  {
    n: "02",
    title: "Search + AI discovery",
    body: "Clear answers, structured product details, and consistent store/policy info so traditional search and AI assistants can read and cite your pages accurately.",
  },
  {
    n: "03",
    title: "Agentic checkout readiness",
    body: "Checks whether crawlers and AI shopping agents hit roadblocks or missing /.well-known/ucp manifests—and prepares reviewable patches with TODO markers and Auto-approve OFF by default.",
  },
  {
    n: "04",
    title: "Free problems → subscribed AI fixes",
    body: "See what’s holding you back free first, then subscribe to unlock AI-generated fixes, step-by-step guidance, and ongoing score/ranking tracking.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-[#D7E0EE] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#008CA3]">
          Why this is the modern way
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
          Build, discover, and fix—without buzzword fatigue
        </h2>
        <p className="mt-3 max-w-2xl text-[#4A5B73]">
          Each pillar ties to real engineering and search value so store owners
          and developers both see why it matters. Sample or preview scans stay
          clearly labeled until live APIs are enabled.
        </p>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {pillars.map((step) => (
            <li
              key={step.n}
              className="rounded-xl border border-[#D7E0EE] bg-[#F4F7FB] p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-[#008CA3]">
                {step.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#0B1220]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5B73]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
