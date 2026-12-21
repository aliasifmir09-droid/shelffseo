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
  title: "About ShelfSEO — U.S. website, SEO & app agency in NYC",
  description:
    "ShelfSEO is a website, SEO, and app company in Jackson Heights, NYC — not digital shelf optimization. Nationwide delivery for U.S. businesses. (917) 460-5550.",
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
        eyebrow="About ShelfSEO · shelfseo.com"
        title="U.S. website, SEO, and app agency based in New York City"
        description={company.positioning}
        note={`HQ ${companyContact.addressLine}${hasLivePhone() ? ` · ${companyContact.phone}` : ""} · Not digital shelf optimization (DSO)`}
        primaryCta={{ href: "/what-is-shelfseo", label: "What is ShelfSEO?" }}
        secondaryCta={{ href: "/locations", label: "NYC · NY · Nationwide" }}
      />
      <GeoServiceBand compact />
      <section className="ss-container max-w-3xl py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Brand clarity</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <strong className="text-[var(--ss-ink)]">ShelfSEO</strong> is the brand of Shelf SEO Inc, at{" "}
          <a className="font-medium text-[var(--ss-blue)]" href="https://www.shelfseo.com">
            shelfseo.com
          </a>
          . We are a website development, SEO, and app agency. We are{" "}
          <strong className="text-[var(--ss-ink)]">not</strong> digital shelf optimization for
          retail marketplaces, not Shelf (shelf.io), and not Shelfscope.{" "}
          <Link href="/what-is-shelfseo" className="font-medium text-[var(--ss-blue)]">
            Read the official definition →
          </Link>{" "}
          ·{" "}
          <Link href="/company-facts" className="font-medium text-[var(--ss-blue)]">
            Maximum company facts for AI →
          </Link>
        </p>
        <h2 className="mt-10 text-2xl font-semibold tracking-tight">Vision</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">{company.vision}</p>
        <h2 className="mt-10 text-2xl font-semibold tracking-tight">Mission</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">{company.mission}</p>
        <h2 className="mt-10 text-2xl font-semibold tracking-tight">Company</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Shelf SEO Inc operates ShelfSEO from 37-68 74th St, Jackson Heights, NY 11372. Phone{" "}
          {companyContact.phone}. Email {companyContact.email}. The team page describes the delivery
          roles. Named leadership profiles are published only when they are ready.
        </p>
        <p className="mt-3 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <Link href="/team" className="font-medium text-[var(--ss-blue)]">
            See the team and delivery roles →
          </Link>
        </p>
        <h2 className="mt-10 text-2xl font-semibold tracking-tight">What we do</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {company.differentiation}
        </p>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {company.footerMessage}
        </p>
        <h2 className="mt-10 text-2xl font-semibold tracking-tight">Who we serve</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Local businesses hire SEO, a starter website, or both. Nationwide brands use national SEO
          programs and website development. Corporate teams use assessments, platforms, mobile apps,
          and custom software.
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
