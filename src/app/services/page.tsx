import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "SEO, website development, and applications",
  description: company.positioning,
});

export default function ServicesPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Services</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            SEO, website development, and applications.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            {company.coreMessage}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Analyze my website
            </Link>
            <Link
              href="/websites"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Website development
            </Link>
            <Link
              href="/mobile-app-development"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              App development
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">SEO services</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {company.primaryServices.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="ss-card block p-6 hover:border-[var(--ss-blue)]"
            >
              <h3 className="text-lg font-semibold tracking-tight">{service.name}</h3>
              <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{service.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="development-support" className="border-t border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">
            Website and application development
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--ss-ink-soft)]">
            {company.developmentSupportMessage}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {company.developmentSupport.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-xl border border-[var(--ss-border)] p-5 hover:border-[var(--ss-blue)]"
              >
                <h3 className="font-semibold">{item.name}</h3>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
