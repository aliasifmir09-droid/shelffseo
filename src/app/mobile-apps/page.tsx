import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyContact } from "@/lib/content/company-contact";
import {
  appAdjacentPortfolioProof,
  appDeliveryPatterns,
} from "@/lib/content/app-delivery-patterns";
import {
  mobileBuyerFaqs,
  mobileDeliveryStack,
  mobileFeatures,
  mobileOwnershipPromise,
  mobilePackageCompareRows,
  mobilePackages,
  mobileProcess,
  mobileServices,
} from "@/lib/content/mobile-services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/mobile-apps",
  title: "Nationwide mobile app development — MVP from $8,000",
  description:
    "ShelfSEO builds iPhone, Android, and cross-platform apps for U.S. businesses — MVP from $8,000, clear packages, ownership, and website + SEO in the same company. NYC HQ · nationwide delivery.",
});

export default function Page() {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: "Mobile app development",
              description:
                "Mobile MVP and product builds from $8,000 for NYC and nationwide clients.",
              path: "/mobile-apps",
              price: 8000,
            }),
          ),
        }}
      />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
            <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
            <span className="font-mono text-[10px] text-white/35">×</span>
            <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
          </div>
          <p className="ss-eyebrow">Nationwide app development · NYC HQ · U.S. delivery</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Nationwide apps with published floors — MVP from $8,000
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            iPhone, Android, and cross-platform products for U.S. businesses —
            discovery, design, build, store submission, and optional website + SEO
            beside the app. Call {companyContact.phone}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact?intent=app-development#request-call"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Call me about an app
            </Link>
            <Link
              href="/usa-app-development"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              USA app development
            </Link>
            <Link
              href="/websites/starter"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Need a website first?
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Packages</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Clear app offers buyers can compare
          </h2>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {mobilePackages.map((pkg) => (
            <article key={pkg.id} className="ss-card flex h-full flex-col p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {pkg.bestFor}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {pkg.name}
              </h3>
              <p className="mt-2 font-mono text-lg font-semibold text-[var(--ss-blue)]">
                {pkg.price}
              </p>
              <p className="mt-2 text-xs text-[var(--ss-ink-soft)]">{pkg.delivery}</p>
              <ul className="mt-5 flex-1 space-y-1.5 text-sm text-[var(--ss-ink-soft)]">
                {pkg.includes.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <Link
                href={pkg.href}
                className="mt-5 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Start this package
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto rounded-xl border border-[var(--ss-border)] bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)] text-[11px] uppercase tracking-wide text-[var(--ss-ink-soft)]">
              <tr>
                <th className="px-4 py-3 font-semibold">Compare</th>
                {mobilePackages.map((pkg) => (
                  <th key={pkg.id} className="px-4 py-3 font-semibold text-[var(--ss-ink)]">
                    {pkg.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mobilePackageCompareRows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-[var(--ss-border)] last:border-0"
                >
                  <th className="px-4 py-3 font-medium text-[var(--ss-ink-soft)]">
                    {row.label}
                  </th>
                  {mobilePackages.map((pkg) => (
                    <td key={pkg.id} className="px-4 py-3 text-[var(--ss-ink)]">
                      {pkg[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[var(--ss-ink-soft)]">
          Same transparency pattern buyers expect from national app shops —
          fixed scope in writing before build.
        </p>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Process</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            From idea to store submission
          </h2>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mobileProcess.map((step, index) => (
              <li key={step} className="ss-card p-4">
                <p className="font-mono text-[11px] font-bold text-[var(--ss-teal)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm font-semibold">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="ss-eyebrow">Delivery stack</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Stack follows the product
            </h2>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {mobileDeliveryStack.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="ss-eyebrow">Ownership</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              You keep the accounts and code
            </h2>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {mobileOwnershipPromise.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[var(--ss-ink-soft)]">
              Common features we scope in: {mobileFeatures.slice(0, 8).join(", ")}
              , and more as needed.
            </p>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Delivery patterns</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            How we scope apps (honest patterns)
          </h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            We do not invent app case studies. These are the delivery patterns we
            actually quote — with website pairing options.
          </p>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {appDeliveryPatterns.map((pattern) => (
            <article key={pattern.id} className="ss-card flex h-full flex-col p-5">
              <h3 className="text-lg font-semibold tracking-tight">
                {pattern.title}
              </h3>
              <p className="mt-2 font-mono text-[11px] text-[var(--ss-teal)]">
                {pattern.stack}
              </p>
              <p className="mt-2 text-xs text-[var(--ss-ink-soft)]">
                Timeline: {pattern.timeline}
              </p>
              <ul className="mt-4 flex-1 space-y-1.5 text-sm text-[var(--ss-ink-soft)]">
                {pattern.includes.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">
                Website pair: {pattern.websitePair}
              </p>
              <Link
                href={pattern.href}
                className="mt-4 text-sm font-semibold text-[var(--ss-blue)]"
              >
                Explore this type →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 max-w-3xl">
          <h3 className="text-xl font-semibold tracking-tight">
            Real related proof (no invented App Store case studies)
          </h3>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Until named consumer apps ship with public screenshots, we show
            live ShelfSEO portfolio that already includes admin/ops software —
            the same engineering class as internal and growth apps.
          </p>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {appAdjacentPortfolioProof.map((item) => (
            <article key={item.href} className="ss-card p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {item.kind}
              </p>
              <h4 className="mt-2 text-lg font-semibold tracking-tight">
                {item.title}
              </h4>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
                {item.detail}
              </p>
              <Link
                href={item.href}
                className="mt-4 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
              >
                View portfolio →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">App types</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            What we build
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mobileServices.map((item) => (
              <Link
                key={item.slug}
                href={`/mobile-apps/${item.slug}`}
                className="ss-card block p-5 hover:border-[var(--ss-blue)]"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)] line-clamp-3">
                  {item.description}
                </p>
                <p className="mt-4 text-sm font-medium text-[var(--ss-blue)]">
                  {item.startingPrice}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <p className="ss-eyebrow">FAQ</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">
          App buyers ask us
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {mobileBuyerFaqs.map((faq) => (
            <article key={faq.q} className="ss-card p-5">
              <h3 className="font-semibold tracking-tight">{faq.q}</h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{faq.a}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-[var(--ss-ink-soft)]">
          Compare how we stack up for websites and apps:{" "}
          <Link
            href="/compare/website-app-agency"
            className="font-semibold text-[var(--ss-blue)]"
          >
            agency checklist
          </Link>
          .
        </p>
      </section>
    </MarketingShell>
  );
}
