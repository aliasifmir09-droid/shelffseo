import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyContact } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/thank-you",
  title: "Thank you — request received",
  description: "Your ShelfSEO request was received. We respond within one business day.",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <MarketingShell>
      <section className="ss-container max-w-2xl py-20">
        <p className="ss-eyebrow">Request received</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Thank you</h1>
        <p className="mt-5 text-lg text-[var(--ss-ink-soft)]">
          We received your details. A ShelfSEO specialist responds to new project inquiries within
          one business day (ET).
        </p>
        <ul className="mt-8 space-y-3 text-sm text-[var(--ss-ink-soft)]">
          <li>• Check your inbox for a confirmation follow-up from {companyContact.email}.</li>
          <li>• Prefer to book now? Use the consultation calendar when it is connected.</li>
          <li>• Need the $1,000 Website Starter? Keep content and brand assets ready.</li>
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact#book"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Book a consultation
          </Link>
          <Link
            href="/websites/starter"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Review Website Starter
          </Link>
          <Link
            href="/sample-report"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            View sample report
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
