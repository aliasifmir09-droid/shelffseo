import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { softwareServices, techStack } from "@/lib/content/software-services";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/software-development",
  title: "Software Development services",
  description: 'Custom web apps, SaaS, portals, and internal tools built on modern, maintainable stacks.',
});

export default function Page() {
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
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Software Development</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">Custom web apps, SaaS, portals, and internal tools built on modern, maintainable stacks.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/audit" className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">Get a free audit</Link>
            <Link href="/contact" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Request a quote</Link>
          </div>
        </div>
      </section>
      <section className="ss-container py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {softwareServices.map((item) => (
            <Link key={item.slug} href={`/software-development/${item.slug}`} className="ss-card block p-5 hover:border-[var(--ss-blue)]">
              <h2 className="text-lg font-semibold tracking-tight">{item.name}</h2>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)] line-clamp-3">{item.description}</p>
              <p className="mt-4 text-sm font-medium text-[var(--ss-blue)]">{item.startingPrice}</p>
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
