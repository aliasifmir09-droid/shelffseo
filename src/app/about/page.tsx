import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About ShelfSEO",
  description: company.positioning,
});

export default function AboutPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container max-w-3xl py-14">
          <p className="ss-eyebrow">About</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            An SEO and AI visibility agency that can also build the fix
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--ss-ink-soft)]">
            {company.positioning}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            {company.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Analyze my website
            </Link>
            <Link
              href="/contact?intent=seo-consultation"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Book an SEO consultation
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
