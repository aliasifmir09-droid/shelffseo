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
        description={`Got it — a ShelfSEO specialist will call you shortly (usually within minutes on weekdays, ET). If you left an email, watch for a note from ${companyContact.email}.`}
        primaryCta={{ href: "/contact#request-call", label: "Request another call" }}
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
