import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { AuditIntake } from "@/components/dashboard/audit-intake";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/audit",
  title: "Free website and SEO audit",
  description:
    "Enter your website URL to start a ShelfSEO audit covering SEO health, performance, conversion opportunities, and AI visibility.",
});

export default function AuditPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Free audit</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            See what is holding your website back
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Enter your URL, tell us about the business, and open a sample dashboard
            report. Live crawls use public pages; findings are labeled sample until
            your project is active.
          </p>
        </div>
      </section>
      <section className="ss-container py-14">
        <AuditIntake />
      </section>
    </MarketingShell>
  );
}
