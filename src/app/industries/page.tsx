import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { industries } from "@/lib/content/industries";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/industries",
  title: "Industries",
  description: "Industry playbooks for NYC businesses, healthcare, legal, ecommerce, SaaS, startups, and more.",
});

export default function IndustriesPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Industries</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Built for real business categories</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Each industry page covers common problems, recommended services, and how we price the work.
          </p>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <Link key={industry.slug} href={`/industries/${industry.slug}`} className="ss-card block p-5 hover:border-[var(--ss-blue)]">
            <h2 className="text-lg font-semibold tracking-tight">{industry.name}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-[var(--ss-ink-soft)]">{industry.description}</p>
          </Link>
        ))}
      </section>
    </MarketingShell>
  );
}
