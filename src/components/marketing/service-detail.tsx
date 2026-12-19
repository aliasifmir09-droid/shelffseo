import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { PageHero } from "@/components/marketing/page-hero";
import type { ServiceItem } from "@/lib/content/types";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/site";

type Props = {
  service: ServiceItem;
  collectionLabel: string;
  collectionPath: string;
  process?: readonly string[];
  extras?: React.ReactNode;
};

export function ServiceDetail({
  service,
  collectionLabel,
  collectionPath,
  process,
  extras,
}: Props) {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: collectionLabel, path: collectionPath },
      { name: service.name, path: `${collectionPath}/${service.slug}` },
    ]),
    serviceJsonLd({
      name: service.name,
      description: service.description,
      path: `${collectionPath}/${service.slug}`,
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={collectionLabel}
        title={service.title.replace(/\s+[—-]\s+ShelfSEO$/, "").trim() || service.name}
        description={service.description}
        showBuildCue
        primaryCta={{
          href: `/contact?service=${encodeURIComponent(service.name)}`,
          label: "Request a quote",
        }}
        secondaryCta={{ href: "/audit", label: "Get a free audit" }}
      >
        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ["Who it is for", service.whoFor],
            ["Timeline", service.timeline],
            ["Starting price", service.startingPrice],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-xl border border-white/12 bg-white/5 p-4"
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-sky-200/70">
                {k}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/85">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Deliverables</h2>
          <ul className="mt-5 space-y-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm text-[var(--ss-ink)]"
              >
                {item}
              </li>
            ))}
          </ul>
          {process ? (
            <div className="mt-10">
              <h2 className="text-2xl font-semibold tracking-tight">Process</h2>
              <ol className="mt-5 space-y-2">
                {process.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm text-[var(--ss-ink-soft)]">
                    <span className="font-semibold text-[var(--ss-blue)]">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          {extras}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold tracking-tight">Related pages</h2>
            <ul className="mt-4 flex flex-wrap gap-3 text-sm">
              <li>
                <Link href="/our-process" className="font-medium text-[var(--ss-blue)]">
                  Our process
                </Link>
              </li>
              <li>
                <Link href="/seo" className="font-medium text-[var(--ss-blue)]">
                  SEO services
                </Link>
              </li>
              <li>
                <Link href="/ai-search-visibility" className="font-medium text-[var(--ss-blue)]">
                  AI search visibility
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-medium text-[var(--ss-blue)]">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/faq" className="font-medium text-[var(--ss-blue)]">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div className="mt-10">
            <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
            <div className="mt-5 space-y-4">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="ss-card p-5">
                  <h3 className="font-semibold text-[var(--ss-ink)]">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold tracking-tight">Start this project</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Tell us about your goals. We respond with next steps, scope options, and
            pricing guidance.
          </p>
          <div className="mt-5">
            <LeadForm intent={service.slug} submitLabel="Request a quote" compact />
          </div>
        </aside>
      </section>
    </div>
  );
}
