import type { Metadata } from "next";
import { Suspense } from "react";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Request an audit, get a quote, book a consultation, or start a ShelfSEO project.",
});

async function ContactForm({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; service?: string }>;
}) {
  const params = await searchParams;
  const intent = params.intent ?? params.service ?? "contact";
  return <LeadForm intent={intent} submitLabel="Request a quote" />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; service?: string }>;
}) {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="ss-eyebrow">Contact</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Let’s scope the next project
            </h1>
            <p className="mt-4 text-[var(--ss-ink-soft)]">
              Tell us what you need. We reply with next steps, timeline guidance, and
              a clear path to an audit, quote, or kickoff.
            </p>
            <div className="mt-8 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <p>
                Email:{" "}
                <a className="font-medium text-[var(--ss-ink)]" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a className="font-medium text-[var(--ss-ink)]" href={company.phoneHref}>
                  {company.phone}
                </a>
              </p>
              <p>Location: {company.location}</p>
              <p>Service area: {company.serviceArea}</p>
            </div>
          </div>
          <div className="ss-card p-6">
            <Suspense fallback={<p className="text-sm text-[var(--ss-ink-soft)]">Loading form…</p>}>
              <ContactForm searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
