import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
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
      <PageHero
        eyebrow="Request received"
        title="Thank you"
        description={`We received your details. A ShelfSEO specialist responds to new project inquiries within one business day (ET). Check your inbox for a confirmation follow-up from ${companyContact.email}.`}
        primaryCta={{ href: "/contact#book", label: "Book a consultation" }}
        secondaryCta={{ href: "/websites/starter", label: "Review Website Starter" }}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/sample-report"
            className="ss-cta inline-flex rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            View sample report
          </Link>
        </div>
      </PageHero>
    </MarketingShell>
  );
}
