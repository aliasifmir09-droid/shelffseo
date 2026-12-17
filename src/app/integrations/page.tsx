import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import {
  priorityIntegrations,
  supportingIntegrations,
} from "@/lib/content/integrations";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/integrations",
  title: "Integrations",
  description:
    "Priority ShelfSEO integrations: Search Console, GA4, GBP, Shopify, WordPress, GitHub, Merchant Center, Slack, HubSpot, and Clarity — with honest connection status.",
});

export default function IntegrationsPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Integrations</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Connect real customer data — then prove what improved
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Research platforms sell connectors for scale. ShelfSEO prioritizes the connections that
            turn audits into measured results, approved fixes, and verified deployments.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/technology"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Technology overview
            </Link>
            <Link
              href="/contact#website-seo-form"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Talk through your stack
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Priority connections</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {priorityIntegrations.map((item) => (
            <li
              key={item.name}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold tracking-tight">
                  <span className="text-[var(--ss-blue)]">{item.priority}.</span> {item.name}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--ss-teal)]">
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Supporting connectors</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {supportingIntegrations.map((item) => (
              <li
                key={item.name}
                className="rounded-xl border border-[var(--ss-border)] bg-white p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold tracking-tight">{item.name}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--ss-ink-soft)]">
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            Metrics only become Measured or Connected after a customer authorizes access. Until
            then, dashboard values stay labeled Sample, Estimated, Not connected, or Awaiting scan.
          </p>
        </div>
      </section>
    </MarketingShell>
  );
}
