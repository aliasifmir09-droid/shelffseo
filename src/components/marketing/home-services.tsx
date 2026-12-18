import Link from "next/link";
import { MotionReveal } from "@/components/marketing/motion-reveal";

const services = [
  {
    n: "01",
    title: "SEO",
    summary: "Audits, Fix Sprints, local and New York programs — Detected → Verified.",
    detail:
      "Page-by-page findings, prioritized Fix Sprints, Maps/local SEO, and proof after deploy. Built to beat NYC and New York competition first.",
    forWhom: "NYC and New York businesses that need rankings, leads, and Maps visibility",
    entry: "Start with a free SEO report or Fix Sprint",
    project: "Petalswift · local search intent",
    href: "/seo",
    cta: "Explore SEO",
  },
  {
    n: "02",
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
    n: "03",
    title: "Websites",
    summary: "SEO-ready sites when the website is the ranking bottleneck.",
    detail:
      "Starter, Growth, Corporate, ecommerce, and redesigns — shipped with analytics, forms, and crawl foundations after SEO priorities are clear.",
    forWhom: "Businesses whose site blocks rankings or conversion",
    entry: "From $1,000 · Website Starter · after free SEO report",
    project: "Stevdan Prints · Petshiwu · JetAeris · Petalswift",
    href: "/websites",
    cta: "Website packages",
  },
  {
    n: "04",
    title: "Apps",
    summary: "Product builds when growth needs more than SEO and a site.",
    detail:
      "iOS, Android, and cross-platform MVPs plus custom web apps — with SEO and website in the same company when acquisition matters.",
    forWhom: "Teams ready for product-led growth after search visibility is in place",
    entry: "MVP from $8,000 · Growth apps from $15,000",
    project: "Petshiwu admin · Stevdan facility CMS · ask for MVP patterns",
    href: "/mobile-app-development",
    cta: "App packages",
  },
];

export function HomeServices() {
  return (
    <section className="border-b border-[var(--ss-border)] bg-white">
      <div className="ss-container py-20 sm:py-24">
        <MotionReveal className="max-w-2xl">
          <p className="ss-eyebrow">Services</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            SEO first. Supporting builds when you need them.
          </h2>
          <p className="mt-4 text-base text-[var(--ss-ink-soft)]">
            SEO for New York and U.S. search. Websites and apps are available when the business
            needs them.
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
                <span className="shrink-0 font-mono text-[11px] text-[var(--ss-ink-soft)] transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-8 pl-0 sm:pl-[4.5rem]">
                <p className="max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                  {service.detail}
                </p>
                <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                      For
                    </dt>
                    <dd className="mt-1 text-[var(--ss-ink)]">{service.forWhom}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                      Start
                    </dt>
                    <dd className="mt-1 text-[var(--ss-ink)]">{service.entry}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                      Related
                    </dt>
                    <dd className="mt-1 text-[var(--ss-ink)]">{service.project}</dd>
                  </div>
                </dl>
                <Link
                  href={service.href}
                  className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--ss-blue)]"
                >
                  {service.cta} →
                </Link>
              </div>
            </details>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
