import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { WebsiteProcess } from "@/components/marketing/website-process";
import { company } from "@/lib/content/company";
import { portfolioProjects } from "@/lib/content/portfolio";
import { pricingNote, websitePackages } from "@/lib/content/website-packages";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/websites",
  title: "SEO-first website development",
  description:
    "ShelfSEO builds SEO-ready websites and digital products designed to be discovered, trusted, and improved over time.",
});

export default function WebsitesPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">SEO-first website development</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            We design the website, fix the SEO, connect the data, and show you what improved
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            ShelfSEO builds SEO-ready websites and digital products that are designed to be
            discovered, trusted, and improved over time — not just beautiful once.
          </p>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            {company.differentiation}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/websites/starter"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start my $1,000 website
            </Link>
            <Link
              href="/portfolio"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              View sample portfolio
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Three packages</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Clear website offers — not generic “web design”
          </h2>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {websitePackages.map((pkg) => (
            <article
              key={pkg.id}
              className={
                pkg.highlighted
                  ? "ss-card flex h-full flex-col border-[var(--ss-blue)] p-6"
                  : "ss-card flex h-full flex-col p-6"
              }
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {pkg.bestFor}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{pkg.name}</h3>
              <p className="mt-2 text-lg font-semibold text-[var(--ss-blue)]">{pkg.price}</p>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{pkg.target}</p>
              <ul className="mt-5 flex-1 space-y-1.5 text-sm text-[var(--ss-ink-soft)]">
                {pkg.includes.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">
                {pkg.delivery} · {pkg.revisions}
              </p>
              <Link
                href={pkg.href}
                className="mt-5 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                View package
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-[var(--ss-ink-soft)]">{pricingNote}</p>
      </section>

      <WebsiteProcess />

      <section className="ss-container py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="ss-eyebrow">Sample portfolio</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Live portfolio websites
            </h2>
          </div>
          <Link href="/portfolio" className="text-sm font-semibold text-[var(--ss-blue)]">
            See all projects →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {portfolioProjects.slice(0, 6).map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="ss-card block overflow-hidden hover:border-[var(--ss-blue)]"
            >
              <div className="border-b border-[var(--ss-border)] bg-[var(--ss-navy)] px-5 py-8 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  {project.label}
                </p>
                <p className="mt-3 text-sm text-white/75">{project.visual}</p>
              </div>
              <div className="p-5">
                <h3 className="font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Start a website project</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
              Tell us whether you need Starter, Growth, or Corporate. We reply with scope and next
              steps — no manual email required.
            </p>
          </div>
          <div className="ss-card p-6">
            <LeadForm path="seo" intent="website-development" submitLabel="Start a project" />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
