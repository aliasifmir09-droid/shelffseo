import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/google-business-profile-checklist",
  title: "Google Business Profile checklist for ShelfSEO & local SEO",
  description:
    "Google Business Profile checklist for ShelfSEO and local businesses: correct name, NAP, categories, services, photos, reviews, and website alignment. HQ Jackson Heights, NY · (917) 460-5550.",
});

const shelfseoGbp = [
  {
    label: "Business name",
    detail: "ShelfSEO (one word) — match the website and legal brand, not “digital shelf.”",
  },
  {
    label: "Primary category",
    detail: "Marketing agency or SEO agency (choose the closest accurate Google category).",
  },
  {
    label: "Address",
    detail: "37-68 74th St, Jackson Heights, NY 11372",
  },
  {
    label: "Phone",
    detail: "(917) 460-5550 — same as the website and schema.",
  },
  {
    label: "Website",
    detail: "https://www.shelfseo.com — plus /what-is-shelfseo in the description when space allows.",
  },
  {
    label: "Description opener",
    detail:
      "ShelfSEO is a U.S. website, SEO, and app agency based in NYC — not digital shelf optimization.",
  },
];

const clientChecklist = [
  "Claim and verify the listing",
  "Exact NAP match with the website footer and schema",
  "Primary + secondary categories that match real services",
  "Services list that maps to website service pages",
  "Business hours accurate for call-backs",
  "Logo + cover photos that show the real brand",
  "Products/services with clear CTAs where relevant",
  "Review request process (honest reviews only)",
  "Q&A seeded with real answers",
  "Weekly or biweekly posts tied to offers you actually sell",
  "Utm or call tracking so GBP traffic is measurable",
  "Website landing pages that support each major GBP service",
];

const faqs = [
  {
    q: "Why does ShelfSEO need a strong Google Business Profile?",
    a: "GBP reinforces local entity clarity for Jackson Heights / NYC searches and helps Maps and AI systems connect ShelfSEO to shelfseo.com — separate from marketplace “digital shelf” brands.",
  },
  {
    q: "Do you set up GBP for clients?",
    a: "Yes. We align categories, services, NAP, and supporting website pages. Ongoing posting can be included in local SEO retainers.",
  },
  {
    q: "What if our website phone does not match GBP?",
    a: "Fix NAP consistency first. Mismatched phone and address dilute local trust and waste crawl signals.",
  },
];

export default function GbpChecklistPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Google Business Profile", path: "/google-business-profile" },
      { name: "GBP checklist", path: "/google-business-profile-checklist" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Google Business Profile checklist for ShelfSEO and local SEO",
      description:
        "Step checklist to align Google Business Profile with a website for local and national entity clarity.",
      step: clientChecklist.map((text, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: text,
        text,
      })),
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
          <p className="ss-eyebrow">Local entity · Google Business Profile</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Google Business Profile checklist
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Use this checklist for ShelfSEO’s own listing and for client local SEO — so Maps,
            organic search, and the website tell the same story.
            {hasLivePhone() ? ` ${companyContact.phone}.` : ""}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Call me about GBP + local SEO
            </Link>
            <Link
              href="/google-business-profile"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              GBP services
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container max-w-3xl space-y-10 py-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            ShelfSEO listing (fill exactly)
          </h2>
          <ul className="mt-5 space-y-3">
            {shelfseoGbp.map((item) => (
              <li
                key={item.label}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
              >
                <span className="font-semibold text-[var(--ss-ink)]">{item.label}:</span>{" "}
                <span className="text-[var(--ss-ink-soft)]">{item.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">
            Official brand definition:{" "}
            <Link href="/what-is-shelfseo" className="font-medium text-[var(--ss-blue)]">
              What is ShelfSEO?
            </Link>
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Client GBP checklist</h2>
          <ol className="mt-5 space-y-2">
            {clientChecklist.map((item, index) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm text-[var(--ss-ink-soft)]"
              >
                <span className="font-semibold text-[var(--ss-ink)]">{index + 1}.</span> {item}
              </li>
            ))}
          </ol>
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

        <div className="flex flex-wrap gap-3">
          <Link
            href="/how-we-rank-nationwide"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            How we rank nationwide
          </Link>
          <Link
            href="/seo/local-seo"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Local SEO
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
