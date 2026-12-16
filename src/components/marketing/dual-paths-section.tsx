import Link from "next/link";

const primaryServices = [
  {
    eyebrow: "Websites",
    title: "SEO-ready websites from $1,000",
    body: "Professional websites, redesigns, ecommerce, and corporate sites built to be found and convert.",
    items: [
      "Starter website from $1,000",
      "Business and growth websites",
      "Website redesign",
      "Ecommerce websites",
      "Corporate websites",
      "Website maintenance",
    ],
    href: "/websites",
    cta: "Explore website services",
    tone: "teal" as const,
  },
  {
    eyebrow: "SEO",
    title: "SEO and AI search visibility",
    body: "Audits, local and national SEO, technical fixes, ecommerce SEO, and AI search visibility — with clear reporting.",
    items: [
      "Free website check",
      "SEO audit and Fix Sprint",
      "Local and national SEO",
      "Ecommerce and technical SEO",
      "AI search visibility",
      "Monthly SEO",
    ],
    href: "/audit",
    cta: "Get an SEO audit",
    tone: "blue" as const,
  },
  {
    eyebrow: "Apps",
    title: "Mobile apps and digital products",
    body: "Mobile apps, customer portals, booking products, and custom digital tools when growth needs more than a website.",
    items: [
      "Mobile app development",
      "iOS and Android apps",
      "Customer portals",
      "Booking and ecommerce apps",
      "MVP development",
      "App maintenance",
    ],
    href: "/mobile-app-development",
    cta: "Discuss an app project",
    tone: "navy" as const,
  },
];

const buyerPaths = [
  {
    title: "Local business",
    question: "Need a website and more local customers?",
    offers: ["Starter website", "Local SEO", "Google Business Profile", "SEO Fix Sprint", "Maintenance"],
    href: "/websites/starter",
    cta: "Start local",
  },
  {
    title: "Growing company",
    question: "Need better search visibility and a stronger website?",
    offers: ["Growth website", "National SEO", "Ecommerce SEO", "AI visibility", "Conversion improvements"],
    href: "/national-seo",
    cta: "Grow nationally",
  },
  {
    title: "Building an app",
    question: "Need a mobile app or digital product?",
    offers: ["App strategy", "UX and UI", "MVP development", "Mobile app", "Integrations", "Ongoing support"],
    href: "/mobile-app-development",
    cta: "Talk apps",
  },
];

export function DualPathsSection() {
  return (
    <>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-10 sm:py-14">
          <div className="max-w-2xl">
            <p className="ss-eyebrow">Primary services</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Websites, SEO, and apps
            </h2>
            <p className="mt-4 text-sm text-[var(--ss-ink-soft)] sm:text-base">
              Three clear offers for U.S. businesses. AI search visibility supports SEO — it is not a
              separate company story.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-3">
            {primaryServices.map((path) => (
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
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{path.title}</h3>
                <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{path.body}</p>
                <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink)]">
                  {path.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-[var(--ss-blue)]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={path.href}
                  className="mt-6 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
                >
                  {path.cta} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-10 sm:py-14">
          <div className="max-w-2xl">
            <p className="ss-eyebrow">Customer paths</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Pick the path that matches your business
            </h2>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {buyerPaths.map((path) => (
              <article key={path.title} className="ss-card bg-white p-5 sm:p-6">
                <h3 className="text-lg font-semibold tracking-tight">{path.title}</h3>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{path.question}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-[var(--ss-ink)]">
                  {path.offers.map((offer) => (
                    <li key={offer}>• {offer}</li>
                  ))}
                </ul>
                <Link
                  href={path.href}
                  className="mt-5 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
                >
                  {path.cta} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
