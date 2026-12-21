import Link from "next/link";
import type { ReactNode } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportCluster } from "@/lib/content/free-report-cluster";
import { breadcrumbJsonLd } from "@/lib/seo/site";

export function LearnArticle({
  path,
  eyebrow,
  title,
  description,
  children,
}: {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name: title, path },
  ]);

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        primaryCta={{ href: "/free-seo-checker", label: "Open free SEO checker" }}
        secondaryCta={{
          href: companyContact.phoneHref,
          label: `Call ${companyContact.phone}`,
        }}
      />
      <article className="ss-container max-w-3xl space-y-10 py-14 text-[var(--ss-ink)]">
        {children}
        <section className="space-y-3 border-t border-[var(--ss-border)] pt-8">
          <h2 className="text-xl font-semibold tracking-tight">
            Continue in the free-report cluster
          </h2>
          <ul className="space-y-2 text-sm">
            {freeReportCluster.relatedGuides.map((guide) => (
              <li key={guide.href}>
                <Link
                  href={guide.href}
                  className="font-medium text-[var(--ss-blue)] hover:underline"
                >
                  {guide.label}
                </Link>
                <span className="text-[var(--ss-ink-soft)]"> — {guide.blurb}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex flex-wrap gap-3">
          <Link
            href="/free-seo-checker"
            className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
          >
            Free SEO checker
          </Link>
          <Link
            href="/free-seo-checker"
            className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
          >
            Free SEO checker
          </Link>
          <a
            href={companyContact.phoneHref}
            className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-[var(--ss-blue)]"
          >
            Call {companyContact.phone}
          </a>
        </section>
      </article>
    </MarketingShell>
  );
}
