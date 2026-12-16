import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceCard } from "@/components/marketing/service-card";
import { servicesOverview } from "@/lib/content/services-overview";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Services",
  description:
    "ShelfSEO services: SEO, websites, ecommerce, mobile apps, custom software, AI, branding, and maintenance.",
});

export default function ServicesPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Services</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Digital growth services with clear scopes
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            From SEO audits to custom software, every engagement starts with diagnosis,
            a written scope, and human approval before deployment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/audit" className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">Get a free audit</Link>
            <Link href="/contact" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Request a quote</Link>
          </div>
        </div>
      </section>
      <section className="ss-container grid gap-5 py-14 md:grid-cols-2">
        {servicesOverview.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </section>
    </MarketingShell>
  );
}
