import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Work",
  description: "ShelfSEO process and sample-labeled project examples for SEO, websites, apps, and software.",
});

const samples = [
  { title: "Sample · Local service website + SEO sprint", detail: "Service-area pages, GBP cleanup plan, and conversion-focused mobile CTAs." },
  { title: "Sample · Ecommerce PDP and schema remediation", detail: "Product template fixes, Offer schema, and checkout friction notes." },
  { title: "Sample · Booking app discovery prototype", detail: "User flows, UI prototype, and store-submission checklist." },
  { title: "Sample · Internal ops dashboard MVP", detail: "Role-based views, workflow statuses, and cloud deployment plan." },
];

export default function WorkPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Work</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Process over vanity logos</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            We do not show fake client logos, awards, or invented metrics. Below are clearly labeled sample project patterns that match how we scope and deliver.
          </p>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 md:grid-cols-2">
        {samples.map((sample) => (
          <article key={sample.title} className="ss-card p-6">
            <h2 className="text-lg font-semibold tracking-tight">{sample.title}</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{sample.detail}</p>
          </article>
        ))}
      </section>
      <section className="ss-container pb-16">
        <Link href="/contact" className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">Start a project</Link>
      </section>
    </MarketingShell>
  );
}
