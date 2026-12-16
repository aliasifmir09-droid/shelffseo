import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import {
  companyKnowledgePages,
  getCompanyKnowledge,
} from "@/lib/content/company-knowledge";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return companyKnowledgePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getCompanyKnowledge(slug);
  if (!page) return {};
  return pageMetadata({
    path: `/company/${page.slug}`,
    title: page.title,
    description: page.description,
  });
}

export default async function CompanyKnowledgePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getCompanyKnowledge(slug);
  if (!page) notFound();

  const related = page.related
    .map((relatedSlug) => getCompanyKnowledge(relatedSlug))
    .filter(Boolean);

  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Company", path: "/company" },
    { name: page.title, path: `/company/${page.slug}` },
  ]);

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container max-w-3xl py-14">
          <p className="ss-eyebrow">
            <Link href="/company" className="hover:underline">
              Company knowledge
            </Link>
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{page.headline}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--ss-ink-soft)]">
            {page.description}
          </p>

          <div className="mt-10 space-y-8">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold tracking-tight">{section.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ss-ink-soft)]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-5">
            <h2 className="text-lg font-semibold tracking-tight">Talk to ShelfSEO</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              NYC-based SEO company maximizing Google and AI search reach for U.S. businesses.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/audit"
                className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Analyze my website
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-[var(--ss-border)] bg-white px-4 py-2.5 text-sm font-semibold"
              >
                Contact
              </Link>
              <Link
                href="/company"
                className="rounded-md border border-[var(--ss-border)] bg-white px-4 py-2.5 text-sm font-semibold"
              >
                All company pages
              </Link>
            </div>
          </div>

          {related.length > 0 ? (
            <div className="mt-12">
              <h2 className="text-lg font-semibold tracking-tight">Related company pages</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((item) =>
                  item ? (
                    <li key={item.slug}>
                      <Link
                        href={`/company/${item.slug}`}
                        className="ss-card block p-4 text-sm hover:border-[var(--ss-blue)]"
                      >
                        <span className="font-semibold">{item.title}</span>
                        <span className="mt-1 block text-[var(--ss-ink-soft)] line-clamp-2">
                          {item.description}
                        </span>
                      </Link>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          ) : null}
        </div>
      </article>
    </MarketingShell>
  );
}
