import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { WebsiteProcess } from "@/components/marketing/website-process";
import { company } from "@/lib/content/company";
import { portfolioProjects } from "@/lib/content/portfolio";
import {
  pricingNote,
  websiteBuyerFaqs,
  websiteDeliveryStack,
  websiteFixedScopeGuarantees,
  websiteOwnershipPromise,
  websitePackages,
} from "@/lib/content/website-packages";
import { pageMetadata, serviceJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/websites",
  title: "Website developer NYC — sites from $1,000",
  description:
    "ShelfSEO is a website developer in New York City, working from Jackson Heights. SEO-ready Starter sites from $1,000, plus Growth, ecommerce, and custom builds. You own the site.",
});

export default function WebsitesPage() {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: "SEO-first website development",
              description:
                "Website packages from $1,000 with SEO foundations, serving NYC, New York, and nationwide.",
              path: "/websites",
              price: 1000,
            }),
          ),
        }}
      />
      <PageHero
        eyebrow="Website developer · Jackson Heights office · U.S. delivery"
        title="Website developer in NYC for businesses that need calls, leads, and sales"
        description="ShelfSEO designs, builds, and launches websites from 37-68 74th St, Jackson Heights. Starter sites from $1,000, plus Growth, ecommerce, and custom builds, with analytics and SEO foundations. Live work includes Stevdan Prints, Petshiwu, Petalswift, and JetAeris. Phone (917) 460-5550."
        note={company.differentiation}
        showBuildCue
        primaryCta={{
          href: "/contact?intent=website-starter#request-call",
          label: "Call me about a website",
        }}
        secondaryCta={{
          href: "/websites/starter",
          label: "Website from $1,000",
        }}
      />

      <section className="ss-dev-rail">
        <div className="ss-container relative z-10 flex flex-wrap gap-3 py-5">
          <span className="ss-dev-chip">
            <strong>stack</strong> Next.js · WordPress · Webflow · Shopify
          </span>
          <span className="ss-dev-chip">
            <strong>ship</strong> crawl-ready pages
          </span>
          <span className="ss-dev-chip">
            <strong>own</strong> your domain · CMS · repo
          </span>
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
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {pkg.bestFor}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{pkg.name}</h3>
              <p className="mt-2 font-mono text-lg font-semibold text-[var(--ss-blue)]">{pkg.price}</p>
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
        <p className="mt-4 text-sm">
          <Link href="/nyc-website-development" className="font-medium text-[var(--ss-blue)]">
            NYC website development
          </Link>
          {" · "}
          <Link href="/hire-web-developer" className="font-medium text-[var(--ss-blue)]">
            Hire a web developer
          </Link>
          {" · "}
          <Link href="/queens-website-design" className="font-medium text-[var(--ss-blue)]">
            Queens website design
          </Link>
          {" · "}
          <Link href="/manhattan-website-design" className="font-medium text-[var(--ss-blue)]">
            Manhattan website design
          </Link>
          {" · "}
          <Link href="/nyc-app-development" className="font-medium text-[var(--ss-blue)]">
            NYC app developer
          </Link>
        </p>
      </section>

      <WebsiteProcess />

      <section className="ss-container py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Delivery stack</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            What we actually build with
          </h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Stack follows the job — not a one-tool sales pitch. You see the
            shortlist before deposit.
          </p>
        </div>
        <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {websiteDeliveryStack.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {websiteFixedScopeGuarantees.map((item) => (
            <article key={item.title} className="ss-card p-5">
              <h3 className="text-sm font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="ss-card p-6">
            <h3 className="text-lg font-semibold tracking-tight">You own it</h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {websiteOwnershipPromise.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="ss-card p-6">
            <h3 className="text-lg font-semibold tracking-tight">
              Why buyers pick ShelfSEO over a typical web shop
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <li>• Published packages from $1,000 — not “call for pricing” only</li>
              <li>• SEO foundations in the build, plus a free full SEO report</li>
              <li>• Apps and software when the website is not enough</li>
              <li>• NYC HQ with nationwide delivery</li>
            </ul>
            <Link
              href="/compare/website-app-agency"
              className="mt-5 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
            >
              See the agency checklist →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Website buyers ask us
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {websiteBuyerFaqs.map((faq) => (
              <article key={faq.q} className="ss-card p-5">
                <h3 className="font-semibold tracking-tight">{faq.q}</h3>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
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
