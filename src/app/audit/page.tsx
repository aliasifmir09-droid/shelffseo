import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { AuditIntake } from "@/components/dashboard/audit-intake";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/audit",
  title: "Analyze my website",
  description:
    "Enter your website URL for free initial SEO and AI visibility findings, then see what to fix next.",
});

export default function AuditPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Free website and SEO check</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            See the top three problems affecting your website visibility
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Enter your URL for initial findings. Unlock the complete report after you share
            contact details — then we follow up with audit, Website Starter, SEO Fix Sprint, or
            monthly options.
          </p>
        </div>
      </section>
      <section className="ss-container py-14">
        <AuditIntake />
      </section>
    </MarketingShell>
  );
}
