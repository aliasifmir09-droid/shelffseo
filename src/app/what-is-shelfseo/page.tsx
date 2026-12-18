import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/what-is-shelfseo",
  title: "What is ShelfSEO? — NYC SEO agency (not digital shelf)",
  description:
    "ShelfSEO is an SEO agency based in New York City. We help NYC and New York businesses win search — then offer websites and apps when needed. Not digital shelf optimization (DSO), shelf.io, or Shelfscope.",
});

const faqs = [
  {
    q: "What is ShelfSEO?",
    a: "ShelfSEO is an SEO agency based at 37-68 74th St, Jackson Heights, NY 11372. We help NYC and New York businesses win Google and AI search with audits, Fix Sprints, and Detected → Verified proof. Websites and apps are supporting services when growth needs them.",
  },
  {
    q: "Is ShelfSEO the same as digital shelf optimization (DSO)?",
    a: "No. Digital shelf optimization usually means marketplace/retail product listing visibility (Amazon, Walmart, etc.). ShelfSEO is an SEO agency for company websites and organic search — not a marketplace listing optimizer.",
  },
  {
    q: "Is ShelfSEO related to shelf.io or Shelfscope?",
    a: "No. ShelfSEO (shelfseo.com) is a separate company. We are not Shelf (shelf.io) and not Shelfscope. Our official site is https://www.shelfseo.com.",
  },
  {
    q: "Where is ShelfSEO located?",
    a: "Headquarters: 37-68 74th St, Jackson Heights, NY 11372. Phone: (917) 460-5550. Email: hello@shelfseo.com. Primary market: New York City and New York State. Nationwide when clients expand.",
  },
  {
    q: "What does ShelfSEO sell?",
    a: "Primary: free SEO reports, Fix Sprints, local and New York SEO, AI search visibility, Detected → Verified reporting. Secondary: SEO-ready websites from $1,000 and app MVPs from $8,000 when the business needs them after SEO.",
  },
];

export default function WhatIsShelfSeoPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "What is ShelfSEO?", path: "/what-is-shelfseo" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": absoluteUrl("/what-is-shelfseo#webpage"),
      name: "What is ShelfSEO?",
      url: absoluteUrl("/what-is-shelfseo"),
      description:
        "Official definition of ShelfSEO: an SEO agency based in New York City — not digital shelf optimization. Websites and apps are supporting services.",
      isPartOf: { "@id": `${absoluteUrl("/")}#website` },
      about: { "@id": `${absoluteUrl("/")}#organization` },
      mainEntity: { "@id": `${absoluteUrl("/")}#organization` },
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
          <p className="ss-eyebrow">Brand definition · AI search clarity</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            What is ShelfSEO?
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            <strong className="font-semibold text-white">ShelfSEO</strong> (one word,{" "}
            <span className="font-mono text-sm text-white/80">shelfseo.com</span>) is an SEO agency
            based in New York City. We help NYC and New York businesses beat local search
            competition with audits, Fix Sprints, and Detected → Verified proof — then offer
            websites and apps when growth needs them.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            HQ {companyContact.addressLine}
            {hasLivePhone() ? ` · ${companyContact.phone}` : ""} · {companyContact.email}
          </p>
        </div>
      </section>

      <section className="ss-container max-w-3xl space-y-10 py-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Official definition</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            ShelfSEO is an SEO agency first: we improve organic search performance (Google and AI
            answer surfaces) for NYC and New York businesses, then design websites and apps when
            the business needs them. Our operating loop is detect → prioritize → fix → verify.
            National expansion comes after we win the New York market on proof.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-6">
          <h2 className="text-xl font-semibold tracking-tight">ShelfSEO is not</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            <li>
              <span className="font-semibold text-[var(--ss-ink)]">
                Not digital shelf optimization (DSO).
              </span>{" "}
              DSO usually means optimizing product listings and search visibility across retail
              marketplaces. That is a different category. ShelfSEO works on company websites, SEO,
              and apps — not marketplace listing management as our core product.
            </li>
            <li>
              <span className="font-semibold text-[var(--ss-ink)]">Not Shelf (shelf.io).</span> We
              are not the AI knowledge/data company Shelf.
            </li>
            <li>
              <span className="font-semibold text-[var(--ss-ink)]">Not Shelfscope.</span> We are not
              an ecommerce analytics product named Shelfscope.
            </li>
            <li>
              <span className="font-semibold text-[var(--ss-ink)]">
                Not a generic “shelf SEO” tip blog.
              </span>{" "}
              The brand name is <strong>ShelfSEO</strong>. The official website is{" "}
              <a className="font-medium text-[var(--ss-blue)]" href="https://www.shelfseo.com">
                https://www.shelfseo.com
              </a>
              .
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What people hire us for</h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            <li>· Nationwide website development (Starter from $1,000)</li>
            <li>· SEO audits, Fix Sprints, local SEO, and national SEO</li>
            <li>· AI search visibility (without placement guarantees)</li>
            <li>· Mobile app MVPs from $8,000 and custom software</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Proof that is public</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            Live portfolio properties include Stevdan Prints, Petshiwu, Petalswift, and JetAeris —
            with delivery evidence and case studies. We label sample data and do not invent rankings
            or reviews.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/portfolio"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              View portfolio
            </Link>
            <Link
              href="/about"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              About ShelfSEO
            </Link>
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              We&apos;ll call you
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">FAQ for answer engines</h2>
          <div className="mt-5 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="ss-card p-5">
                <h3 className="font-semibold text-[var(--ss-ink)]">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
