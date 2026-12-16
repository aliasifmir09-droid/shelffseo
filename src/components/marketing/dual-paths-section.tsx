import Link from "next/link";

export function DualPathsSection() {
  return (
    <section className="border-b border-[var(--ss-border)] bg-white">
      <div className="ss-container py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Choose your path</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Local businesses and corporate teams buy differently
          </h2>
          <p className="mt-4 text-[var(--ss-ink-soft)]">
            ShelfSEO keeps these funnels separate so offers stay clear and scoped.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="ss-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
              Local business path
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              Fast websites, SEO audits, and local growth
            </h3>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
              For law firms, medical/dental practices, contractors, and local multi-location
              businesses across the U.S.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <li>• Free website and SEO check</li>
              <li>• Website Starter from $1,000</li>
              <li>• SEO Fix Sprint</li>
              <li>• Local and national SEO</li>
              <li>• Monthly SEO</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/audit"
                className="inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get a free website and SEO review
              </Link>
              <Link
                href="/contact#website-seo-form"
                className="inline-flex rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                Request a national SEO assessment
              </Link>
            </div>
          </article>

          <article className="ss-card border-[var(--ss-navy)] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-navy)]">
              Corporate path
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              Enterprise SEO, platforms, and systems
            </h3>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
              For companies ready for enterprise SEO, AI visibility, corporate websites,
              ecommerce platforms, apps, and digital transformation.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <li>• Corporate Growth Assessment</li>
              <li>• Enterprise SEO & AI visibility</li>
              <li>• Corporate website / ecommerce</li>
              <li>• Custom software and apps</li>
              <li>• Ongoing technical support</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact#corporate-form"
                className="inline-flex rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Request a corporate growth assessment
              </Link>
              <Link
                href="/start-project"
                className="inline-flex rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                Start a website, app, or software project
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
