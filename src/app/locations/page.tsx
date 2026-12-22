import type { Metadata } from "next";
import Link from "next/link";
import { GeoFaq } from "@/components/marketing/geo-faq";
import { GeoServiceBand } from "@/components/marketing/geo-service-band";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { usaCitySlugs } from "@/lib/content/national-landings";
import { GEO_PILLARS, geoServiceFaqJsonLd } from "@/lib/seo/geo";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/locations",
  title: "Nationwide SEO · NYC · New York · U.S. cities",
  description:
    "ShelfSEO is a nationwide SEO company based in New York City. Rank in NYC, across New York, and in priority U.S. metros with Fix Sprints and Detected → Verified proof.",
});

function cityLabel(slug: string) {
  if (slug === "washington-dc") return "Washington, D.C.";
  if (slug === "new-york") return "New York";
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const related = [
  { href: "/national-seo", label: "Nationwide SEO" },
  { href: "/usa-seo-services", label: "USA SEO services" },
  { href: "/how-we-rank-nationwide", label: "How we rank nationwide" },
  { href: "/multi-location-seo", label: "Multi-location SEO" },
  { href: "/nyc-seo-agency", label: "SEO in NYC" },
  { href: "/queens-seo", label: "Queens SEO (HQ)" },
  { href: "/manhattan-seo", label: "Manhattan SEO" },
  { href: "/midtown-seo", label: "Midtown SEO" },
  { href: "/upper-east-side-seo", label: "Upper East Side SEO" },
  { href: "/upper-west-side-seo", label: "Upper West Side SEO" },
  { href: "/tribeca-seo", label: "Tribeca SEO" },
  { href: "/soho-seo", label: "SoHo SEO" },
  { href: "/chelsea-seo", label: "Chelsea SEO" },
  { href: "/west-village-seo", label: "West Village SEO" },
  { href: "/financial-district-seo", label: "Financial District SEO" },
  { href: "/brooklyn-seo", label: "Brooklyn SEO" },
  { href: "/brooklyn-heights-seo", label: "Brooklyn Heights SEO" },
  { href: "/seo", label: "All SEO services" },
  { href: "/websites", label: "Website development" },
  { href: "/nyc-website-development", label: "NYC website developer" },
  { href: "/manhattan-website-design", label: "Manhattan website design" },
  { href: "/midtown-website-design", label: "Midtown website design" },
  { href: "/soho-website-design", label: "SoHo website design" },
  { href: "/brooklyn-heights-website-design", label: "Brooklyn Heights website design" },
  { href: "/hire-web-developer", label: "Hire a web developer" },
  { href: "/mobile-app-development", label: "App development" },
  { href: "/nyc-app-development", label: "NYC app developer" },
  { href: "/hire-app-developer", label: "Hire an app developer" },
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
        eyebrow="Locations · Nationwide SEO company"
        title="Nationwide SEO from New York"
        description="ShelfSEO is a nationwide SEO company based in New York City. We help New York and U.S. businesses with Fix Sprints and Detected → Verified proof."
        note={`HQ ${companyContact.addressLine}${hasLivePhone() ? ` · ${companyContact.phone}` : ""}`}
        primaryCta={{ href: "/free-seo-checker", label: "Get a free SEO report" }}
        secondaryCta={{ href: "/national-seo", label: "Nationwide SEO" }}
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

        <h2 className="mt-14 text-2xl font-semibold tracking-tight">U.S. city SEO pages</h2>
        <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          Priority metros from a nationwide SEO company based in NYC — each page links up to
          national hubs and the free SEO report.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {usaCitySlugs.map((slug) => (
            <li key={slug}>
              <Link href={`/seo/${slug}`} className="ss-card block p-4 text-sm font-medium">
                {cityLabel(slug)} SEO
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-semibold tracking-tight">Related SEO hubs</h2>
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
