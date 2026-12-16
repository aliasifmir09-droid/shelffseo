import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact ShelfSEO",
  description:
    "Request a website and SEO review, national SEO assessment, or corporate growth assessment. Full lead form with consultation booking — no manual email required.",
});

export default function ContactPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Contact</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us what you need — use the form, not a manual email
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            {company.nationwidePositioning}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="#website-seo-form" className="font-semibold text-[var(--ss-blue)]">
              Website & SEO form
            </Link>
            <span className="text-[var(--ss-ink-soft)]">·</span>
            <Link href="#corporate-form" className="font-semibold text-[var(--ss-navy)]">
              Corporate growth form
            </Link>
            <span className="text-[var(--ss-ink-soft)]">·</span>
            <Link href="#book" className="font-semibold text-[var(--ss-teal)]">
              Book a consultation
            </Link>
            <span className="text-[var(--ss-ink-soft)]">·</span>
            <a href={`mailto:${company.email}`} className="text-[var(--ss-ink-soft)]">
              {company.email}
            </a>
          </div>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Headquarters: {company.location} · Serving businesses nationwide
          </p>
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
            consultation preference — no manual email required.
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
            For enterprise SEO, corporate websites, ecommerce platforms, AI visibility, custom
            software, apps, and digital transformation.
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

      <section id="book" className="scroll-mt-24 border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container grid gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="ss-eyebrow">Consultation booking</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Book an NYC consultation
            </h2>
            <p className="mt-4 text-[var(--ss-ink-soft)]">
              Choose “Book a calendar consultation” in the form preference field. We confirm a
              time by email until a live calendar embed (Cal.com / Calendly) is connected for this
              workspace. No fake booking widget and no placeholder phone number.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <li>• 15-minute NYC website or SEO review</li>
              <li>• National SEO assessment walkthrough</li>
              <li>• Corporate growth assessment kickoff</li>
              <li>• $1,000 starter vs Growth vs Corporate packaging</li>
            </ul>
          </div>
          <div className="ss-card p-6">
            <h3 className="text-lg font-semibold tracking-tight">Prefer a direct request?</h3>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Submit either form above with consultation preference set to calendar booking. Or
              email {company.email} with your website URL and preferred times.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="#website-seo-form"
                className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Open lead form
              </Link>
              <a
                href={`mailto:${company.email}?subject=Book%20a%20ShelfSEO%20consultation`}
                className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                Email to book
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/audit", label: "Analyze my website" },
            { href: "/contact#website-seo-form", label: "Request a national SEO assessment" },
            {
              href: "/contact#corporate-form",
              label: "Request a corporate growth assessment",
            },
            { href: "/start-project", label: "Start a website, app, or software project" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm font-semibold hover:border-[var(--ss-blue)]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
