import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { flagshipCaseStudy, portfolioProjects } from "@/lib/content/portfolio";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/portfolio",
  title: "Portfolio",
  description:
    "Sample-labeled ShelfSEO website concepts and case studies for local, law, medical, ecommerce, SaaS, and corporate projects.",
});

export default function PortfolioPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Portfolio · sample-labeled</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            SEO-first website concepts with honest labels
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Real customer work replaces these concepts with permission. Until then, every project
            is clearly marked Sample.
          </p>
          <Link
            href={`/case-studies/${flagshipCaseStudy.slug}`}
            className="mt-8 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Read the flagship sample case study
          </Link>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 md:grid-cols-2 xl:grid-cols-3">
        {portfolioProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            className="ss-card block overflow-hidden hover:border-[var(--ss-blue)]"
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
            </div>
          </Link>
        ))}
      </section>
    </MarketingShell>
  );
}
