import Link from "next/link";

const paths = [
  {
    title: "I need a website",
    body: "SEO-ready sites from $1,000 — clear packages, ownership, and launch QA.",
    href: "/websites/starter",
    cta: "Start a website",
  },
  {
    title: "I need more organic traffic",
    body: "Audits, Fix Sprints, local and national SEO with Detected → Verified reporting.",
    href: "/seo",
    cta: "Grow organic traffic",
  },
  {
    title: "I need AI-search visibility",
    body: "Entity clarity, answer-ready pages, and citation paths beside classic SEO.",
    href: "/ai-search-visibility",
    cta: "Grow AI reach",
  },
];

const journeys = [
  {
    title: "Small business",
    href: "/websites/starter",
    detail: "Starter site + local SEO entry",
  },
  {
    title: "Ecommerce",
    href: "/ecommerce-seo",
    detail: "Catalog SEO + storefront builds",
  },
  {
    title: "National brand",
    href: "/national-seo",
    detail: "U.S. market and hub architecture",
  },
  {
    title: "Local / multi-location",
    href: "/seo/local-seo",
    detail: "Maps, GBP, service-area pages",
  },
];

export function BuyerPaths() {
  return (
    <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
      <div className="ss-container py-12 sm:py-14">
        <p className="ss-eyebrow">Choose your path</p>
        <h2 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
          What do you need first?
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          Pick the business problem — then we scope the website, SEO, or AI-visibility work.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {paths.map((path) => (
            <Link
              key={path.href}
              href={path.href}
              className="ss-card flex h-full flex-col p-5 hover:border-[var(--ss-blue)]"
            >
              <h3 className="text-lg font-semibold tracking-tight">{path.title}</h3>
              <p className="mt-2 flex-1 text-sm text-[var(--ss-ink-soft)]">{path.body}</p>
              <span className="mt-4 text-sm font-semibold text-[var(--ss-blue)]">{path.cta} →</span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {journeys.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md border border-[var(--ss-border)] bg-white px-3 py-2 text-sm hover:border-[var(--ss-blue)]"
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
