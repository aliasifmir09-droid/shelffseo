import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/what-is-shelfseo",
  title: "What is ShelfSEO? — SEO, websites & apps agency (not digital shelf)",
  description:
    "ShelfSEO is a U.S. website, SEO, and app development agency based in New York City. It is not digital shelf optimization (DSO), shelf.io, or Shelfscope. HQ: Jackson Heights, NY · (917) 460-5550.",
});

const faqs = [
  {
    q: "What is ShelfSEO?",
    a: "ShelfSEO is a website development, SEO, and mobile/app company based at 37-68 74th St, Jackson Heights, NY 11372. We build SEO-ready websites, improve Google and AI search visibility, and develop apps for U.S. businesses nationwide.",
  },
  {
    q: "Is ShelfSEO the same as digital shelf optimization (DSO)?",
    a: "No. Digital shelf optimization usually means marketplace/retail product listing visibility (Amazon, Walmart, etc.). ShelfSEO is a website, SEO, and app agency for company websites and organic search — not a marketplace listing optimizer.",
  },
  {
    q: "Is ShelfSEO related to shelf.io or Shelfscope?",
    a: "No. ShelfSEO (shelfseo.com) is a separate company. We are not Shelf (shelf.io) and not Shelfscope. Our official site is https://www.shelfseo.com.",
  },
  {
    q: "Where is ShelfSEO located?",
    a: "Headquarters: 37-68 74th St, Jackson Heights, NY 11372. Phone: (917) 460-5550. Email: hello@shelfseo.com. We serve New York City, New York State, and nationwide U.S. clients.",
  },
  {
    q: "What does ShelfSEO sell?",
    a: "SEO-ready websites from $1,000, SEO audits and Fix Sprints, local and national SEO, AI search visibility work, mobile app MVPs from $8,000, and custom software — with call-back intake and Detected → Verified reporting for SEO changes.",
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
        "Official definition of ShelfSEO: a U.S. website, SEO, and app development agency based in New York City — not digital shelf optimization.",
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
            <span className="font-mono text-sm text-white/80">shelfseo.com</span>) is a U.S.
            website development, SEO, and app company based in New York City. We help businesses
            get more qualified calls, leads, and sales with SEO-ready websites, Google rankings, AI
            search visibility, and digital products.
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
            ShelfSEO is an agency that designs and builds websites, improves organic search
            performance (Google and AI answer surfaces), and develops mobile apps and custom
            software for businesses across the United States. Our operating loop is detect →
            prioritize → design/build → optimize → verify.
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
