import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ProjectCostEstimator } from "@/components/marketing/project-cost-estimator";
import { companyContact } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/website-cost-estimator",
  title: "Free website & app cost estimator — NYC & nationwide",
  description:
    "Estimate website and mobile app costs with ShelfSEO’s published ranges: Starter from $1,000, Growth $2.5–5k, apps from $8,000. NYC HQ · nationwide. Call (917) 460-5550.",
});

export default function WebsiteCostEstimatorPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Free tool · no signup</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Website & app cost estimator
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Answer a few questions. Get a published-range estimate based on
            ShelfSEO packages — then call {companyContact.phone} to lock scope.
            Jackson Heights HQ · nationwide.
          </p>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Prefer a site health check first?{" "}
            <Link
              href="/free-seo-checker"
              className="font-semibold text-[var(--ss-blue)]"
            >
              Free full SEO report
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="ss-container py-14">
        <ProjectCostEstimator />
        <p className="mt-8 max-w-3xl text-xs text-[var(--ss-ink-soft)]">
          Estimates are guidance from our public package floors, not a contract.
          Ecommerce, complex integrations, and enterprise compliance are scoped
          in writing after discovery.
        </p>
      </section>
    </MarketingShell>
  );
}
