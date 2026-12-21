import Link from "next/link";

const paths = [
  {
    title: "I need SEO in NYC",
    body: "Beat New York competition with audits, Fix Sprints, and Detected → Verified proof.",
    href: "/nyc-seo-agency",
    cta: "See SEO in NYC",
    signal: "NYC",
  },
  {
    title: "I need nationwide SEO",
    body: "National keyword map, priority metros, Fix Sprints, and hub → spoke expansion across the U.S.",
    href: "/national-seo",
    cta: "Nationwide SEO",
    signal: "USA",
  },
  {
    title: "I need a free SEO report",
    body: "See the problems on your site first — then call for the Fix Sprint.",
    href: "/free-seo-checker",
    cta: "Get a free SEO report",
    signal: "AUDIT",
  },
  {
    title: "I need a website",
    body: "Website development from $1,000, including starter sites, redesigns, and ecommerce builds.",
    href: "/websites",
    cta: "See website packages",
    signal: "WEB",
  },
  {
    title: "I need an application",
    body: "Mobile apps and custom software from $8,000 for customers, booking, and business operations.",
    href: "/mobile-app-development",
    cta: "See app development",
    signal: "APP",
  },
];

const journeys = [
  {
    title: "Nationwide SEO",
    href: "/national-seo",
    detail: "U.S. market growth",
  },
  {
    title: "USA SEO services",
    href: "/usa-seo-services",
    detail: "National + metro hub",
  },
  {
    title: "SEO in NYC",
    href: "/nyc-seo-agency",
    detail: "Flagship NYC SEO agency",
  },
  {
    title: "How we rank",
    href: "/how-we-rank-nationwide",
    detail: "90-day national method",
  },
  {
    title: "Multi-location",
    href: "/multi-location-seo",
    detail: "City-by-city rollout",
  },
  {
    title: "Website development",
    href: "/websites",
    detail: "From $1,000",
  },
  {
    title: "App development",
    href: "/mobile-app-development",
    detail: "From $8,000",
  },
];

export function BuyerPaths() {
  return (
    <section className="ss-buyer-paths relative isolate overflow-hidden border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
      <div className="ss-buyer-paths-glow absolute inset-0" aria-hidden />
      <div className="ss-container relative z-10 py-10 sm:py-14">
        <p className="ss-eyebrow">Start here</p>
        <h2 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
          SEO, websites, and apps for New York and U.S. businesses
        </h2>
        <p className="mt-2 max-w-2xl text-[15px] text-[var(--ss-ink-soft)] sm:text-sm">
          Choose SEO, a website from $1,000, or an application from $8,000.
        </p>

        <div className="mt-8 grid gap-3 sm:gap-4 lg:grid-cols-3">
          {paths.map((path, index) => (
            <Link
              key={path.href}
              href={path.href}
              className="ss-buyer-card ss-card flex min-h-[9.5rem] h-full flex-col p-5 hover:border-[var(--ss-blue)]"
              style={{ ["--ss-buyer-i" as string]: index }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="ss-buyer-signal">{path.signal}</span>
                <span className="ss-buyer-pulse" aria-hidden />
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{path.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {path.body}
              </p>
              <span className="mt-4 text-sm font-semibold text-[var(--ss-blue)]">{path.cta} →</span>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {journeys.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="ss-buyer-chip inline-flex min-h-14 flex-col justify-center rounded-md border border-[var(--ss-border)] bg-white px-3 py-2 text-sm hover:border-[var(--ss-blue)]"
            >
              <span className="font-semibold text-[var(--ss-ink)]">{item.title}</span>
              <span className="mt-0.5 block text-xs text-[var(--ss-ink-soft)]">{item.detail}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
