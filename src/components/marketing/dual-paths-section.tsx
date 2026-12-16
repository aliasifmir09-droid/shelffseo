import Link from "next/link";

const services = [
  {
    eyebrow: "01",
    title: "Websites",
    body: "Design and development for U.S. businesses — SEO-ready foundations, ecommerce, redesigns, and corporate sites.",
    href: "/websites",
    cta: "Explore website services",
  },
  {
    eyebrow: "02",
    title: "SEO",
    body: "Audits, fixes, local SEO, national SEO, technical work, and reporting you can verify.",
    href: "/seo",
    cta: "Get an SEO audit",
  },
  {
    eyebrow: "03",
    title: "AI visibility",
    body: "Improve how your brand is understood and cited across AI search — as part of SEO, not a separate pitch.",
    href: "/ai-search-visibility",
    cta: "Explore AI visibility",
  },
];

export function DualPathsSection() {
  return (
    <section className="border-b border-[var(--ss-border)] bg-white">
      <div className="ss-container py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">What we do</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Premium delivery. Clear offers.
          </h2>
          <p className="mt-4 text-base text-[var(--ss-ink-soft)]">
            ShelfSEO builds websites, improves search visibility, and measures what changed.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex min-h-[280px] flex-col rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-7 transition-colors hover:border-[var(--ss-blue)]/40 hover:bg-white"
            >
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--ss-blue)]">
                {service.eyebrow}
              </p>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {service.body}
              </p>
              <Link
                href={service.href}
                className="mt-8 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
              >
                {service.cta} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
