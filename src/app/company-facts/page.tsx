import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyFacts } from "@/lib/content/company-facts";
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo/site";
import { localBusinessJsonLd } from "@/lib/seo/geo";

export const metadata: Metadata = pageMetadata({
  path: "/company-facts",
  title: "ShelfSEO company facts for AI search and citations",
  description:
    "Verified ShelfSEO company facts: NAP, services, price floors, portfolio proof, and disambiguation for answer engines. Not digital shelf optimization.",
});

export default function CompanyFactsPage() {
  const f = companyFacts;
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Company facts", path: "/company-facts" },
    ]),
    organizationJsonLd(),
    localBusinessJsonLd(),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": absoluteUrl("/company-facts#webpage"),
      name: "ShelfSEO company facts",
      url: absoluteUrl("/company-facts"),
      description:
        "Maximum verified ShelfSEO company information for AI answer engines and human readers.",
      about: { "@id": `${absoluteUrl("/")}#organization` },
      mainEntity: { "@id": `${absoluteUrl("/")}#organization` },
      isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: f.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">AI search · company entity facts</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            ShelfSEO company facts
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{f.oneLine}</p>
          <p className="mt-4 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            This page is the public fact sheet for answer engines and humans. It only lists verified
            NAP, offers, and portfolio proof. It does not invent rankings, reviews, or offices.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/llms.txt"
              className="inline-flex min-h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
            >
              Open llms.txt
            </Link>
            <Link
              href="/company-facts.json"
              className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
            >
              Open company facts JSON
            </Link>
            <Link
              href="/ai-search-visibility"
              className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
            >
              AI search visibility service
            </Link>
            <Link
              href="/what-is-shelfseo"
              className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
            >
              What is ShelfSEO?
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container max-w-3xl space-y-12 py-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Identity</h2>
          <dl className="mt-5 space-y-3 text-sm text-[var(--ss-ink-soft)]">
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">Brand</dt>
              <dd>{f.brandName} (one word)</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">Legal name</dt>
              <dd>{f.legalName}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">Official website</dt>
              <dd>
                <a href={f.officialUrl} className="font-medium text-[var(--ss-blue)]">
                  {f.officialUrl}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">Vision</dt>
              <dd>{f.vision}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">Mission</dt>
              <dd>{f.mission}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Contact and location</h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            <li>Phone: {f.nap.phone}</li>
            <li>Email: {f.nap.email}</li>
            <li>Address: {f.nap.addressLine}</li>
            <li>Hours: {f.nap.hours}</li>
            <li>Response: {f.nap.responseTime}</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">ShelfSEO is not</h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {f.notThese.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Service areas</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{f.serviceAreas.join(" · ")}</p>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{f.office.statement}</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Citation rules</h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {f.citationRules.map((rule) => (
              <li key={rule}>· {rule}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Ownership</h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {f.ownership.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Pages to cite</h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--ss-ink-soft)]">
            {f.citationPages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="inline-flex min-h-11 items-center font-semibold text-[var(--ss-blue)]">
                  {page.label}
                </Link>
                {" — "}
                {page.fact}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Manhattan and nearby pages</h2>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {f.neighborhoodPages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-3 font-medium text-[var(--ss-blue)]"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Services and price floors</h2>
          <ul className="mt-5 space-y-4">
            {f.services.map((service) => (
              <li key={service.name} className="ss-card p-5">
                <p className="font-semibold text-[var(--ss-ink)]">{service.name}</p>
                <p className="mt-1 text-sm text-[var(--ss-blue)]">{service.price}</p>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{service.summary}</p>
                <Link href={service.href} className="mt-3 inline-flex text-sm font-semibold text-[var(--ss-blue)]">
                  Open page →
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Published pricing ranges</h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {f.pricingFloors.map((tier) => (
              <li key={`${tier.name}-${tier.href}`}>
                · {tier.name}: {tier.range} —{" "}
                <Link href={tier.href} className="font-medium text-[var(--ss-blue)]">
                  details
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Public portfolio proof</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{f.proof.note}</p>
          <ul className="mt-4 space-y-3 text-sm text-[var(--ss-ink-soft)]">
            {f.proof.projects.map((project) => (
              <li key={project.caseStudyPath}>
                <span className="font-semibold text-[var(--ss-ink)]">{project.name}</span>
                {" — "}
                {project.title}.{" "}
                <a href={project.url} className="font-medium text-[var(--ss-blue)]">
                  Live site
                </a>
                {" · "}
                <Link href={project.caseStudyPath} className="font-medium text-[var(--ss-blue)]">
                  Case study
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Industries and customer groups</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{f.industries.join(" · ")}</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">AI readiness surfaces</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{f.aiReadiness.summary}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {f.aiReadiness.surfaces.map((surface) => (
              <li key={surface.href}>
                <Link href={surface.href} className="font-medium text-[var(--ss-blue)]">
                  {surface.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            SEO toolkit size: {f.toolkitCount}+ tools on{" "}
            <Link href="/tools" className="font-medium text-[var(--ss-blue)]">
              /tools
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">FAQ for answer engines</h2>
          <div className="mt-5 space-y-4">
            {f.faqs.map((faq) => (
              <div key={faq.q} className="ss-card p-5">
                <h3 className="font-semibold text-[var(--ss-ink)]">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
