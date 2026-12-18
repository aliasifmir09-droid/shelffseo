import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CallRequestForm } from "@/components/marketing/call-request-form";
import { ContactIntake } from "@/components/marketing/contact-intake";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact ShelfSEO — we'll call you",
  description:
    "Request a call from ShelfSEO in Jackson Heights, NYC. Choose website, SEO, AI visibility, ecommerce, or corporate — we call you back. Or dial (917) 460-5550.",
});

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact ShelfSEO",
    url: "https://www.shelfseo.com/contact",
    description:
      "Contact ShelfSEO — request a call-back for website, SEO, AI visibility, ecommerce, and corporate projects.",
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
            We’ll call you
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Pick what you need, drop your number, and a ShelfSEO specialist calls you shortly —
            usually within minutes on weekdays (ET). {company.nationwidePositioning}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            {hasLivePhone() ? (
              <a href={companyContact.phoneHref} className="font-semibold text-white">
                Or call {companyContact.phone}
              </a>
            ) : null}
            <span className="text-white/35">·</span>
            <a href={`mailto:${companyContact.email}`} className="text-white/55">
              Email {companyContact.email}
            </a>
          </div>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{companyContact.addressLine}</p>
        </div>
      </section>

      <section id="request-call" className="scroll-mt-24 border-b border-[var(--ss-border)]">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div>
            <p className="ss-eyebrow">Call-back paths</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Route by project type
            </h2>
            <p className="mt-4 max-w-md text-[var(--ss-ink-soft)]">
              Website, apps, SEO, AI visibility, ecommerce, and corporate buyers get different
              next-step framing — same short call-back form, clearer prep on our side.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[var(--ss-ink-soft)]">
              <li>
                <span className="font-semibold text-[var(--ss-ink)]">After you submit:</span> we
                call the number you leave. First call is about ~15 minutes.
              </li>
              <li>
                <span className="font-semibold text-[var(--ss-ink)]">What to have ready:</span>{" "}
                website URL (if you have one), primary market, and what “success” means for you.
              </li>
              <li>
                <span className="font-semibold text-[var(--ss-ink)]">What you receive:</span> clear
                next steps — starter package, audit/fix sprint, national scope, or corporate
                assessment options.
              </li>
            </ul>
            <div className="mt-8 space-y-2 text-sm">
              <p>
                Prefer email detail?{" "}
                <a
                  className="font-semibold text-[var(--ss-blue)]"
                  href={`mailto:${companyContact.email}?subject=ShelfSEO%20project%20question`}
                >
                  {companyContact.email}
                </a>
              </p>
              <p>
                Prefer a free self-serve check first?{" "}
                <Link href="/free-seo-report" className="font-semibold text-[var(--ss-blue)]">
                  Run a free SEO report
                </Link>
              </p>
              <p className="text-[var(--ss-ink-soft)]">
                Google Business Profile and social pages are launching soon. Until then, the fastest
                path is the free report or this call-back form — then we show Detected → Verified
                proof on your site.
              </p>
            </div>
          </div>
          <div className="ss-card p-6 sm:p-8">
            <Suspense
              fallback={
                <div className="space-y-4">
                  <p className="text-sm font-medium text-[var(--ss-ink)]">What do you need?</p>
                  <p className="text-sm text-[var(--ss-ink-soft)]">
                    Choose website, SEO, AI visibility, ecommerce, or corporate — then leave your
                    number. We’ll call you.
                  </p>
                  <CallRequestForm intent="seo-opportunity" submitLabel="Call me about this" />
                </div>
              }
            >
              <ContactIntake />
            </Suspense>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
