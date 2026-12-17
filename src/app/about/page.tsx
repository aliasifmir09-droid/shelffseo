import type { Metadata } from "next";
import Link from "next/link";
import { GeoFaq } from "@/components/marketing/geo-faq";
import { GeoServiceBand } from "@/components/marketing/geo-service-band";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { company } from "@/lib/content/company";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { geoServiceFaqJsonLd } from "@/lib/seo/geo";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About ShelfSEO — SEO company in NYC",
  description: company.positioning,
});

export default function AboutPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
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
        eyebrow="About ShelfSEO"
        title="SEO company based in New York City"
        description={company.positioning}
        note={`HQ ${companyContact.addressLine}${hasLivePhone() ? ` · ${companyContact.phone}` : ""}`}
        primaryCta={{ href: "/audit", label: "Analyze my website" }}
        secondaryCta={{ href: "/locations", label: "NYC · NY · Nationwide" }}
      />
      <GeoServiceBand compact />
      <section className="ss-container max-w-3xl py-14">
        <h2 className="text-2xl font-semibold tracking-tight">What we do</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {company.differentiation}
        </p>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {company.footerMessage}
        </p>
        <h2 className="mt-10 text-2xl font-semibold tracking-tight">Who we serve</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Local businesses use our starter website and SEO path. Nationwide brands use national SEO
          programs. Corporate teams use enterprise assessments, platforms, and software systems —
          with separate packaging and pricing.
        </p>
        <h2 className="mt-10 text-2xl font-semibold tracking-tight">How to start</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/locations"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            View SEO locations
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Contact ShelfSEO
          </Link>
          <Link
            href="/start-project"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Start a project
          </Link>
        </div>
      </section>
      <GeoFaq />
    </MarketingShell>
  );
}
