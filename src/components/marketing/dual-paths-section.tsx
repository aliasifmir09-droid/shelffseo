import Link from "next/link";

const paths = [
  {
    eyebrow: "Local business",
    title: "Get more calls and customers from Google search and Maps.",
    body: "For U.S. small businesses and local service companies that need websites, local SEO, and clear lead paths.",
    items: [
      "Website Starter from $1,000",
      "Free website and SEO check",
      "Local SEO and Maps visibility",
      "SEO Fix Sprint",
      "Monthly local SEO growth",
    ],
    href: "/audit",
    cta: "Get a free local SEO review",
    tone: "teal" as const,
  },
  {
    eyebrow: "Nationwide brand",
    title: "Grow organic traffic and rankings across the United States.",
    body: "For ecommerce, SaaS, B2B, and multi-market brands competing beyond a single city.",
    items: [
      "National SEO programs",
      "AI search visibility for max reach",
      "Technical and on-page SEO",
      "Ecommerce and SaaS SEO",
      "Dashboard ranking + AI reports",
    ],
    href: "/contact#website-seo-form",
    cta: "Request a national SEO assessment",
    tone: "blue" as const,
  },
  {
    eyebrow: "Corporate team",
    title: "Enterprise SEO, websites, and digital platforms for growing organizations.",
    body: "For marketing and digital leaders who need enterprise SEO, platforms, apps, and executive-ready reporting.",
    items: [
      "Corporate Growth Assessment",
      "Enterprise SEO",
      "Corporate websites and ecommerce",
      "Custom software and apps",
      "Digital transformation",
    ],
    href: "/contact#corporate-form",
    cta: "Request a corporate SEO assessment",
    tone: "navy" as const,
  },
];

export function DualPathsSection() {
  return (
    <section className="border-b border-[var(--ss-border)] bg-white">
      <div className="ss-container py-10 sm:py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Choose your SEO path</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Local, nationwide, and corporate — max Google and AI reach
          </h2>
          <p className="mt-4 text-sm text-[var(--ss-ink-soft)] sm:text-base">
            ShelfSEO is an SEO company. We grow classic rankings and AI answer visibility —
            packaged clearly for each buyer type.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-3">
          {paths.map((path) => (
            <article
              key={path.eyebrow}
              className={
                path.tone === "navy"
                  ? "ss-card border-[var(--ss-navy)] p-5 sm:p-6"
                  : "ss-card p-5 sm:p-6"
              }
            >
              <p
                className={
                  path.tone === "navy"
                    ? "text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-navy)]"
                    : path.tone === "teal"
                      ? "text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]"
                      : "text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]"
                }
              >
                {path.eyebrow}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">{path.title}</h3>
              <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{path.body}</p>
              <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                {path.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <Link
                href={path.href}
                className={
                  path.tone === "navy"
                    ? "mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-[var(--ss-navy)] px-4 text-sm font-semibold text-white sm:h-auto sm:w-auto sm:py-2.5"
                    : "mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white sm:h-auto sm:w-auto sm:py-2.5"
                }
              >
                {path.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
