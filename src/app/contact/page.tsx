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
    "Request a website and SEO review, national SEO assessment, or corporate growth assessment. Full lead form — no manual email required.",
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
            For SEO audits, local/national SEO, Website Starter, redesigns, ecommerce SEO, and
            monthly SEO.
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

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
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
