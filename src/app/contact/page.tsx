import type { Metadata } from "next";
import Link from "next/link";
import { BookingPanel } from "@/components/marketing/booking-panel";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { companyContact, hasLiveCalendar, hasLivePhone } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact ShelfSEO — SEO company in NYC",
  description:
    "Contact ShelfSEO in Jackson Heights, NYC. Call (917) 460-5550 or request a website and SEO review for New York and nationwide programs.",
});

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact ShelfSEO",
    url: "https://www.shelfseo.com/contact",
    description:
      "Contact ShelfSEO — SEO company in NYC for New York and nationwide SEO programs.",
    mainEntity: {
      "@type": "Organization",
      name: "ShelfSEO",
      telephone: "+19174605550",
      email: companyContact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: companyContact.streetAddress,
        addressLocality: companyContact.addressLocality,
        addressRegion: companyContact.addressRegion,
        postalCode: companyContact.postalCode,
        addressCountry: "US",
      },
    },
  };

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Contact · SEO company NYC</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Contact ShelfSEO — NYC SEO company for New York and nationwide
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            {company.nationwidePositioning}
          </p>
          <p className="mt-3 text-sm font-medium text-[var(--ss-ink)]">
            {companyContact.responseTime}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="#book" className="font-semibold text-teal-300">
              {hasLiveCalendar() ? "Book instantly" : "Book a consultation"}
            </Link>
            <span className="text-white/35">·</span>
            <Link href="#website-seo-form" className="font-semibold text-sky-300">
              Website & SEO form
            </Link>
            <span className="text-white/35">·</span>
            <Link href="#corporate-form" className="font-semibold text-white/85">
              Corporate growth form
            </Link>
            <span className="text-white/35">·</span>
            <a href={`mailto:${companyContact.email}`} className="text-white/55">
              {companyContact.email}
            </a>
            {hasLivePhone() ? (
              <>
                <span className="text-white/35">·</span>
                <a href={companyContact.phoneHref} className="font-semibold text-white">
                  {companyContact.phone}
                </a>
              </>
            ) : null}
          </div>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            {companyContact.addressLine}
          </p>
          <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">
            {companyContact.locationStatement}
          </p>
        </div>
      </section>

      <section id="book" className="scroll-mt-24 border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container grid gap-8 py-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="ss-eyebrow">Consultation booking</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              {hasLiveCalendar()
                ? "Book a time immediately"
                : "Connect Calendly, Cal.com, or HubSpot Meetings"}
            </h2>
            <p className="mt-4 text-[var(--ss-ink-soft)]">
              Instant booking is the acquisition standard. Set{" "}
              <code className="font-mono text-xs">NEXT_PUBLIC_CALENDAR_URL</code> (or embed URL)
              for a live calendar. Until connected, request a time through the lead form.
            </p>
          </div>
          <BookingPanel />
        </div>
      </section>

      <section className="ss-container grid gap-8 py-14 lg:grid-cols-2">
        <div id="website-seo-form" className="ss-card scroll-mt-24 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
            Local & nationwide businesses
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Website and SEO form
          </h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Website URL, company, industry, state, service, budget, timeline, phone, email, and
            consultation preference.
          </p>
          <div className="mt-6">
            <LeadForm
              path="seo"
              intent="website-seo"
              submitLabel="Get a free website and SEO review"
            />
          </div>
        </div>

        <div id="corporate-form" className="ss-card scroll-mt-24 border-[var(--ss-navy)] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-navy)]">
            Growing companies
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Corporate growth form
          </h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Enterprise SEO, corporate websites, ecommerce platforms, custom software, apps, and
            digital transformation.
          </p>
          <div className="mt-6">
            <LeadForm
              path="corporate"
              intent="corporate-assessment"
              submitLabel="Request a corporate growth assessment"
            />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
