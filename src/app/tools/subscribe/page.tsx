import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/tools/subscribe",
  title: "Contact ShelfSEO for the solution",
  description:
    "The free scan shows website mistakes. ShelfSEO does not take payment online. Contact ShelfSEO for the solution.",
});

export default function ToolsSubscribePage() {
  return (
    <MarketingShell>
      <section className="ss-container py-10">
        <p className="ss-eyebrow">SEO report</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Contact us for the solution
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)] sm:text-base">
          The free scan shows the mistakes on your website and one other site.
          ShelfSEO does not take payment online. Call or send the website and we
          will tell you how to fix the issues.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
          >
            Contact ShelfSEO
          </Link>
          <a
            href="tel:+19174605550"
            className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
          >
            Call (917) 460-5550
          </a>
          <Link
            href="/free-seo-checker"
            className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
          >
            See the mistakes
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
