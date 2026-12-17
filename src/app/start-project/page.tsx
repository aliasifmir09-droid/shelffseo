import type { Metadata } from "next";
import { Suspense } from "react";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/start-project",
  title: "Start a project",
  description:
    "Start a ShelfSEO project for SEO, websites, ecommerce, mobile apps, software, or AI.",
});

async function StartForm({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  return (
    <LeadForm intent={params.type || "start-project"} submitLabel="Start my project" />
  );
}

export default function StartProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-2">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <div>
            <p className="ss-eyebrow">Start a project</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Tell us what you want to launch or improve
            </h1>
            <p className="mt-4 text-[var(--ss-ink-soft)]">
              We reply with discovery questions, a proposed scope, and a fixed-price path
              whenever the work can be bounded.
            </p>
            <ol className="mt-8 space-y-3 text-sm text-[var(--ss-ink-soft)]">
              <li>1. Share goals, URL, and constraints</li>
              <li>2. Receive a written scope and timeline</li>
              <li>3. Approve milestones before deployment</li>
              <li>4. Track delivery in your dashboard</li>
            </ol>
          </div>
          <div className="ss-card p-6">
            <Suspense fallback={<p className="text-sm text-[var(--ss-ink-soft)]">Loading form…</p>}>
              <StartForm searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
