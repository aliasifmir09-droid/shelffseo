import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { flagshipCaseStudy, portfolioProjects } from "@/lib/content/portfolio";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/portfolio",
  title: "Portfolio — live projects",
  description:
    "Live ShelfSEO portfolio: Stevdan Prints, Petshiwu, Petalswift, and JetAeris — ecommerce, local, and national websites.",
});

export default function PortfolioPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Portfolio · live projects</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Real websites we built and operate
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Petshiwu, Petalswift, JetAeris, and Stevdan Prints are live properties with honest
            delivery notes — no invented rankings or stock client logos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/case-studies/${flagshipCaseStudy.slug}`}
              className="inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Read the Petshiwu case study
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              All case studies
            </Link>
          </div>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 md:grid-cols-2">
        {portfolioProjects.map((project) => (
          <article
            key={project.slug}
            className="ss-card overflow-hidden hover:border-[var(--ss-blue)]"
          >
            <div className="border-b border-[var(--ss-border)] bg-[var(--ss-navy)] px-5 py-10 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                {project.label} · {project.category}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/75">{project.visual}</p>
            </div>
            <div className="p-5">
              <h2 className="text-lg font-semibold tracking-tight">{project.title}</h2>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                <Link href={`/portfolio/${project.slug}`} className="text-[var(--ss-blue)]">
                  Project details →
                </Link>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ss-ink)]"
                >
                  Live site ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </MarketingShell>
  );
}
