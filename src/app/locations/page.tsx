import type { Metadata } from "next";
import Link from "next/link";
import { GeoFaq } from "@/components/marketing/geo-faq";
import { GeoServiceBand } from "@/components/marketing/geo-service-band";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { GEO_PILLARS, geoServiceFaqJsonLd } from "@/lib/seo/geo";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/locations",
  title: "SEO company NYC · New York · Nationwide",
  description:
    "ShelfSEO is an SEO company based in New York City. Rank locally in NYC, across New York, and nationwide with SEO-ready websites, Google rankings, and AI search visibility.",
});

const related = [
  { href: "/queens-seo", label: "Queens SEO (HQ)" },
  { href: "/manhattan-seo", label: "Manhattan SEO" },
  { href: "/brooklyn-seo", label: "Brooklyn SEO" },
  { href: "/nyc-local-seo", label: "NYC local SEO" },
  { href: "/usa-seo-services", label: "USA SEO services" },
  { href: "/seo/local-seo", label: "Local SEO" },
  { href: "/seo", label: "All SEO services" },
];

export default function LocationsPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations" },
    ]),
    geoServiceFaqJsonLd(),
  ];

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Locations · SEO company coverage"
        title="SEO company for NYC, New York, and nationwide"
        description="ShelfSEO is built to help businesses become the number-one choice in search — in New York City, across New York, and nationwide. One NYC headquarters. Clear NAP. Programs scoped for local and national competition."
        note={`HQ ${companyContact.addressLine}${hasLivePhone() ? ` · ${companyContact.phone}` : ""}`}
        primaryCta={{ href: "/audit", label: "Analyze my website" }}
        secondaryCta={{ href: "/contact", label: "Contact ShelfSEO" }}
      />

      <GeoServiceBand />

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Three ranking markets</h2>
        <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          As an SEO company, we structure pages, schema, and internal links around the markets you
          need to win: NYC local, New York statewide/metro, and nationwide U.S. growth.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {GEO_PILLARS.map((pillar) => (
            <article key={pillar.id} className="ss-card p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {pillar.label}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {pillar.summary}
              </p>
              <Link
                href={pillar.href}
                className="mt-5 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
              >
                Open {pillar.label} page →
              </Link>
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-semibold tracking-tight">Related New York pages</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="ss-card block p-4 text-sm font-medium">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ss-card mt-14 p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">Verified New York NAP</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Consistent Name · Address · Phone helps local pack visibility. Use the same details on
            your Google Business Profile and website.
          </p>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                Name
              </dt>
              <dd className="mt-1 font-semibold">ShelfSEO</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                Address
              </dt>
              <dd className="mt-1 font-semibold">{companyContact.addressLine}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                Phone
              </dt>
              <dd className="mt-1 font-semibold">
                {hasLivePhone() ? (
                  <a href={companyContact.phoneHref} className="text-[var(--ss-blue)]">
                    {companyContact.phone}
                  </a>
                ) : (
                  companyContact.email
                )}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <GeoFaq />
    </MarketingShell>
  );
}
