import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/website-architecture",
  title: "Website architecture",
  description:
    "How ShelfSEO plans information architecture, templates, content systems, and SEO migration for U.S. websites.",
});

const points = [
  {
    title: "Information architecture",
    detail: "Service, location, and conversion paths mapped before design polish.",
  },
  {
    title: "Template systems",
    detail: "Reusable page types for services, locations, products, and resources.",
  },
  {
    title: "Structured content",
    detail: "Clear headings, metadata, and internal links that support crawlability.",
  },
  {
    title: "SEO migration planning",
    detail: "Redirect maps and indexation checks when redesigning an existing site.",
  },
  {
    title: "Performance budgets",
    detail: "Mobile speed targets and media constraints written into the scope.",
  },
  {
    title: "Honest scope language",
    detail:
      "Composable architecture, automated testing, and enterprise CMS claims only when delivered in writing.",
  },
];

export default function WebsiteArchitecturePage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Technology</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Website architecture for SEO-ready growth
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            We build SEO-ready websites with measurable performance, structured content, modern
            architecture, and a long-term growth system.
          </p>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 md:grid-cols-2">
        {points.map((item) => (
          <article key={item.title} className="ss-card p-6">
            <h2 className="text-lg font-semibold tracking-tight">{item.title}</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{item.detail}</p>
          </article>
        ))}
      </section>
      <section className="ss-container pb-16">
        <Link
          href="/websites/corporate"
          className="rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Corporate website package
        </Link>
      </section>
    </MarketingShell>
  );
}
