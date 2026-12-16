import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import {
  companyKnowledgeCategories,
  companyKnowledgePages,
  companyKnowledgeByCategory,
} from "@/lib/content/company-knowledge";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/company",
  title: "Company knowledge hub — who we are, what we do, our goals",
  description:
    "Crawlable ShelfSEO company information: who we are, what we do, our goals, how we work, who we help, and trust principles — for people and Google.",
});

export default function CompanyHubPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Company knowledge</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Who we are, what we do, and what we aim to achieve
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            ShelfSEO is a nationwide U.S. SEO company. This hub gives Google and buyers clear,
            crawlable detail on our identity, services, goals, process, and trust rules —{" "}
            {companyKnowledgePages.length}+ pages.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              About ShelfSEO
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {companyKnowledgeCategories.map((category) => {
        const pages = companyKnowledgeByCategory(category.id);
        return (
          <section
            key={category.id}
            id={category.id}
            className="border-b border-[var(--ss-border)] bg-white"
          >
            <div className="ss-container py-12">
              <h2 className="text-2xl font-semibold tracking-tight">{category.label}</h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
                {category.summary}
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {pages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/company/${page.slug}`}
                      className="ss-card block h-full p-4 hover:border-[var(--ss-blue)]"
                    >
                      <span className="font-semibold tracking-tight text-[var(--ss-ink)]">
                        {page.title}
                      </span>
                      <span className="mt-2 block text-sm text-[var(--ss-ink-soft)] line-clamp-3">
                        {page.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </MarketingShell>
  );
}
