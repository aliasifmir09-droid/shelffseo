import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { getIndustry, industries } from "@/lib/content/industries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

function industrySeoTitle(name: string) {
  if (name === "NYC businesses" || name === "SaaS" || name === "B2B") {
    return `SEO and websites for ${name}`;
  }
  return `SEO and websites for ${name.toLowerCase()}`;
}

export async function generateStaticParams() {
  return industries.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) return {};
  return pageMetadata({
    path: `/industries/${item.slug}`,
    title: industrySeoTitle(item.name),
    description: item.description,
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) notFound();
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: item.name, path: `/industries/${item.slug}` },
  ]);
  return (
    <MarketingShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Industries</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight">
            {industrySeoTitle(item.name)}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{item.description}</p>
          {item.slug === "law-firms" || item.slug === "lawyers" ? (
            <p className="mt-4 text-sm">
              <Link href="/seo-for-nyc-law-firms" className="font-semibold text-[var(--ss-blue)]">
                SEO company for lawyers in New York
              </Link>
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/audit" className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">Analyze my website</Link>
            <Link href="/contact#request-call" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Get a free local SEO review</Link>
          </div>
        </div>
      </section>
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Common problems</h2>
            <ul className="mt-4 space-y-2">{item.problems.map((p) => <li key={p} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">{p}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Recommended services</h2>
            <ul className="mt-4 space-y-2">{item.recommendedServices.map((p) => <li key={p} className="text-sm text-[var(--ss-ink-soft)]">• {p}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Relevant examples</h2>
            <ul className="mt-4 space-y-2">{item.examples.map((p) => <li key={p} className="text-sm text-[var(--ss-ink-soft)]">• {p}</li>)}</ul>
          </div>
          <div className="ss-card p-5">
            <h2 className="text-lg font-semibold">Pricing approach</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.pricingNote}</p>
          </div>
          {item.slug === "law-firms" || item.slug === "lawyers" ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">
                What law firm SEO work actually covers
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                A law firm site needs one page for each practice the firm handles,
                attorney bios that link to those pages, and an intake form that
                works on a phone. ShelfSEO starts with a free check of one public
                URL. A Fix Sprint is $500–$1,500. Rankings are not guaranteed, and
                we do not invent case results or reviews.
              </p>
              <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                New York firms should use the New York lawyer page. Firms outside
                New York can use the national law firm page. The office is
                37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550.
              </p>
              <p className="text-sm">
                <Link href="/seo-for-nyc-law-firms" className="font-semibold text-[var(--ss-blue)]">
                  SEO company for lawyers in New York
                </Link>
                {" · "}
                <Link href="/seo-for-law-firms" className="font-semibold text-[var(--ss-blue)]">
                  SEO for law firms in the United States
                </Link>
                {" · "}
                <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)]">
                  Free SEO checker
                </Link>
              </p>
            </div>
          ) : null}
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Request an industry consultation</h2>
          <div className="mt-4"><LeadForm intent={item.slug} submitLabel="Request a call-back" compact /></div>
        </aside>
      </section>
    </MarketingShell>
  );
}
