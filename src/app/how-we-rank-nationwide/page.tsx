import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/how-we-rank-nationwide",
  title: "How we rank nationwide — ShelfSEO national SEO method",
  description:
    "How ShelfSEO ranks U.S. businesses nationwide: win brand + long-tail first, fix technical blockers, ship templates by market, verify with Detected → Verified, then expand. NYC HQ · nationwide delivery.",
});

const phases = [
  {
    title: "1. Map the nation by intent",
    body: "We build a national keyword and topic map: commercial head terms, comparison queries, city/market clusters, and long-tail hire intent you can actually win. Priority is revenue and conversion — not vanity volume.",
  },
  {
    title: "2. Fix what blocks crawl and trust",
    body: "Technical SEO first: indexability, canonicals, redirects, sitemap hygiene, speed on money templates, and entity clarity so Google and AI systems know who the business is.",
  },
  {
    title: "3. Ship pages that own one job",
    body: "Each page gets one primary intent, a clear buyer, deliverables, and a CTA. We avoid thin location clones. National coverage expands only where there is distinct demand and capacity to support it.",
  },
  {
    title: "4. Connect markets with internal links",
    body: "Hub → spoke architecture between national categories, priority metros, and conversion pages so equity and users flow to the pages that create leads and sales.",
  },
  {
    title: "5. Verify, then expand",
    body: "Detected → Verified: re-scan what changed, measure indexable commercial pages, clicks, and lead paths, then roll the winning pattern into the next markets.",
  },
];

const first90 = [
  {
    label: "Days 1–30",
    body: "Baseline crawl, Search Console review, keyword/market map, technical backlog, and written 90-day plan.",
  },
  {
    label: "Days 31–60",
    body: "Ship highest-ROI template and content fixes, tighten CTAs, align GBP/NAP where local matters, set reporting definitions.",
  },
  {
    label: "Days 61–90",
    body: "Re-scan shipped work, expand winning topics/markets, lock the monthly operating cadence.",
  },
];

const faqs = [
  {
    q: "How does ShelfSEO help a business rank nationwide?",
    a: "We prioritize national commercial intent, fix technical blockers, ship SEO-ready pages and templates by market, connect them with internal links, and verify improvements with Detected → Verified re-scans before expanding.",
  },
  {
    q: "Do you guarantee #1 rankings across the United States?",
    a: "No. No honest agency can. We publish process, scope, and delivery evidence — and measure clicks, leads, and indexable commercial pages where clients approve sharing.",
  },
  {
    q: "What terms should a new nationwide brand target first?",
    a: "Brand queries, long-tail hire/service intent, and priority markets — then harder national head terms once proof and authority grow.",
  },
  {
    q: "Is this the same as digital shelf optimization?",
    a: "No. ShelfSEO is an SEO agency first (shelfseo.com), with websites and apps as supporting services. Digital shelf optimization for retail marketplaces is a different category. See /what-is-shelfseo.",
  },
];

export default function HowWeRankNationwidePage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Nationwide SEO", path: "/national-seo" },
      { name: "How we rank nationwide", path: "/how-we-rank-nationwide" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "How we rank nationwide",
      url: absoluteUrl("/how-we-rank-nationwide"),
      description:
        "ShelfSEO national SEO method for U.S. businesses competing across markets.",
      about: { "@id": `${absoluteUrl("/")}#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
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
          <p className="ss-eyebrow">Nationwide SEO method · NYC HQ</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            How we rank nationwide
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            ShelfSEO helps U.S. businesses compete across markets with a clear sequence: map
            intent, fix blockers, ship pages that convert, verify what improved, then expand.
            {hasLivePhone() ? ` Call ${companyContact.phone}.` : ""}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/free-seo-report"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get a free SEO report
            </Link>
            <Link
              href="/national-seo"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Nationwide SEO services
            </Link>
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              National SEO call-back
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container max-w-3xl space-y-10 py-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">The ranking system</h2>
          <ol className="mt-6 space-y-5">
            {phases.map((phase) => (
              <li
                key={phase.title}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-5 py-4"
              >
                <h3 className="font-semibold tracking-tight">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                  {phase.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">First 90 days</h2>
          <ul className="mt-5 space-y-3">
            {first90.map((step) => (
              <li
                key={step.label}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm"
              >
                <span className="font-semibold text-[var(--ss-ink)]">{step.label}.</span>{" "}
                <span className="text-[var(--ss-ink-soft)]">{step.body}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What we measure</h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            <li>· Indexable commercial pages shipped</li>
            <li>· Technical blockers cleared (crawl, canonicals, redirects, speed)</li>
            <li>· Organic clicks and non-brand trends (when Search Console access exists)</li>
            <li>· Qualified lead or call paths from ranking pages</li>
            <li>· Detected → Verified change reports after each sprint</li>
          </ul>
          <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">
            We do not invent ranking or revenue lifts. Client-approved metrics appear on case
            studies when permission exists.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Related SEO hubs</h2>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            {[
              ["/national-seo", "Nationwide SEO"],
              ["/usa-seo-services", "USA SEO services"],
              ["/hire-seo-agency", "Hire SEO agency"],
              ["/multi-location-seo", "Multi-location SEO"],
              ["/nyc-seo-agency", "SEO in NYC"],
              ["/locations", "All locations"],
              ["/free-seo-report", "Free SEO report"],
              ["/google-business-profile-checklist", "GBP checklist"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="font-medium text-[var(--ss-blue)]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-5 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="ss-card p-5">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
