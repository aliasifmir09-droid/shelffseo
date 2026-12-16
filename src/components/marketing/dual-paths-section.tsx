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
              For restaurants, contractors, clinics, salons, lawyers, and small businesses.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <li>• Website from $1,000</li>
              <li>• SEO audit</li>
              <li>• Local SEO</li>
              <li>• Website maintenance</li>
              <li>• Monthly SEO</li>
            </ul>
            <Link
              href="/audit"
              className="mt-6 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get a free website and SEO review
            </Link>
          </article>

          <article className="ss-card border-[var(--ss-navy)] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-navy)]">
              Corporate path
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              Enterprise SEO, platforms, and systems
            </h3>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
              For Manhattan companies, startups, agencies, finance, healthcare, real estate,
              ecommerce, SaaS, and professional services.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <li>• Enterprise SEO & AI visibility</li>
              <li>• Corporate website / ecommerce</li>
              <li>• Custom dashboards & software</li>
              <li>• Digital transformation</li>
              <li>• Ongoing technical support</li>
            </ul>
            <Link
              href="/contact?intent=corporate-assessment"
              className="mt-6 inline-flex rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Request a corporate growth assessment
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
