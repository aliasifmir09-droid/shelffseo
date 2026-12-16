import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { legalPages } from "@/lib/content/legal";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About",
  description: legalPages.about.description,
});

export default function AboutPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container max-w-3xl py-14">
          <p className="ss-eyebrow">About</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{legalPages.about.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--ss-ink-soft)]">{legalPages.about.body}</p>
          <p className="mt-6 text-sm text-[var(--ss-ink-soft)]">{company.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">Contact us</Link>
            <Link href="/work" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">See our process</Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
