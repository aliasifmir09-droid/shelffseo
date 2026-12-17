import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { getPortfolioProject, portfolioProjects } from "@/lib/content/portfolio";
import { pageMetadata } from "@/lib/seo/site";

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) return {};
  return pageMetadata({
    path: `/portfolio/${project.slug}`,
    title: project.title,
    description: project.summary,
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) notFound();

  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">
            {project.label} · {project.category}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{project.summary}</p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Visit live site
          </a>
        </div>
      </section>
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-navy)] text-white">
        <div className="ss-container py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
            Live project
          </p>
          <p className="mt-4 max-w-3xl text-xl leading-relaxed text-white/85">{project.visual}</p>
          <p className="mt-6 text-sm text-white/55">{project.url}</p>
        </div>
      </section>
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Challenge</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{project.challenge}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Design and development</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {project.work.map((item) => (
                <li key={item} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">SEO work</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {project.seoWork.map((item) => (
                <li key={item} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Result</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{project.result}</p>
          </div>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Start a similar project</h2>
          <div className="mt-5">
            <LeadForm path="seo" intent={`portfolio-${project.slug}`} submitLabel="Start a project" />
          </div>
          <Link href="/portfolio" className="mt-4 inline-flex text-sm font-semibold text-[var(--ss-blue)]">
            ← All portfolio projects
          </Link>
        </aside>
      </section>
    </MarketingShell>
  );
}
