import Link from "next/link";
import { MotionReveal } from "@/components/marketing/motion-reveal";

const services = [
  {
    n: "01",
    title: "Websites",
    summary: "Nationwide web development with published packages from $1,000.",
    detail:
      "SEO-ready sites for U.S. businesses — Starter, Growth, Corporate, ecommerce, and redesigns — shipped with analytics, forms, and crawl foundations.",
    forWhom: "Local businesses, nationwide brands, ecommerce, and corporate teams",
    entry: "From $1,000 · Website Starter · USA delivery",
    project: "Stevdan Prints · Petshiwu · JetAeris · Petalswift",
    href: "/usa-website-development",
    cta: "Nationwide websites",
  },
  {
    n: "02",
    title: "SEO",
    summary: "Audits, fixes, local and national programs, reporting.",
    detail:
      "Page-by-page findings, prioritized Fix Sprints, and Detected → Verified evidence after deploy.",
    forWhom: "Teams that need rankings and measurable remediation",
    entry: "Start with a free URL test or SEO audit",
    project: "Petalswift · local search intent",
    href: "/seo",
    cta: "Explore SEO",
  },
  {
    n: "03",
    title: "AI visibility",
    summary: "How your brand is understood and cited in AI search.",
    detail:
      "Brand clarity, structured content, citation readiness, and monitoring — without unsupported placement guarantees.",
    forWhom: "Brands competing for answers, not only blue links",
    entry: "Included in SEO programs · also standalone assessment",
    project: "JetAeris · national discoverability structure",
    href: "/ai-search-visibility",
    cta: "Explore AI visibility",
  },
  {
    n: "04",
    title: "Apps",
    summary: "Nationwide app development — MVP floors from $8,000.",
    detail:
      "iOS, Android, and cross-platform MVPs plus custom web apps and portals — with website + SEO in the same company when growth needs both.",
    forWhom: "U.S. businesses ready for product-led growth",
    entry: "MVP from $8,000 · Growth apps from $15,000",
    project: "Petshiwu admin · Stevdan facility CMS · ask for MVP patterns",
    href: "/usa-app-development",
    cta: "Nationwide apps",
  },
];

export function HomeServices() {
  return (
    <section className="border-b border-[var(--ss-border)] bg-white">
      <div className="ss-container py-20 sm:py-24">
        <MotionReveal className="max-w-2xl">
          <p className="ss-eyebrow">Services</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Four offers. Clear paths.
          </h2>
          <p className="mt-4 text-base text-[var(--ss-ink-soft)]">
            Open a service to see who it is for, how we start, and a related project.
          </p>
        </MotionReveal>

        <div className="mt-12 divide-y divide-[var(--ss-border)] border-y border-[var(--ss-border)]">
          {services.map((service, index) => (
            <MotionReveal key={service.n} delayMs={index * 70} as="div">
            <details className="ss-service-row group py-1">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-6 marker:content-none [&::-webkit-details-marker]:hidden">
                <div className="flex min-w-0 items-baseline gap-5 sm:gap-8">
                  <span className="shrink-0 font-mono text-[12px] font-semibold tracking-[0.16em] text-[var(--ss-blue)]">
                    {service.n}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ss-ink-soft)] sm:text-base">
                      {service.summary}
                    </p>
                  </div>
                </div>
                <span
                  className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)] transition group-open:hidden sm:inline"
                  aria-hidden
                >
                  Open
                </span>
                <span
                  className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ss-blue)] group-open:sm:inline"
                  aria-hidden
                >
                  Close
                </span>
              </summary>
              <div className="ss-fade-in grid gap-6 pb-8 pl-0 sm:grid-cols-[1fr_1fr] sm:pl-[4.5rem]">
                <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)] sm:text-base">
                  {service.detail}
                </p>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                      For
                    </dt>
                    <dd className="mt-1 font-medium">{service.forWhom}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                      Entry
                    </dt>
                    <dd className="mt-1 font-medium">{service.entry}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                      Related project
                    </dt>
                    <dd className="mt-1 font-medium">{service.project}</dd>
                  </div>
                  <Link
                    href={service.href}
                    className="mt-2 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
                  >
                    {service.cta} →
                  </Link>
                </dl>
              </div>
            </details>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
