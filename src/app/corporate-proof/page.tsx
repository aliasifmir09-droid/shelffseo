import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/corporate-proof",
  title: "Corporate proof hub",
  description:
    "Capability deck, security, team, technology, delivery process, reporting samples, SLA, and support for corporate buyers.",
});

const links = [
  { href: "/capability-deck", label: "Capability deck", detail: "Corporate services overview" },
  { href: "/security", label: "Security page", detail: "Security practices and contact" },
  { href: "/team", label: "Team page", detail: "Delivery roles and NYC HQ details" },
  { href: "/technology", label: "Technology page", detail: "Crawl → fix → verify stack" },
  { href: "/website-architecture", label: "Delivery / architecture", detail: "IA and migration approach" },
  { href: "/dashboard", label: "Client reporting sample", detail: "Detected → Verified dashboard" },
  { href: "/corporate", label: "Corporate growth assessment", detail: "Enterprise path and CTAs" },
  { href: "/sla", label: "Service-level agreement", detail: "SLA terms" },
  { href: "/support-policy", label: "Support process", detail: "Support policy" },
  { href: "/service-agreement", label: "Service agreement", detail: "Contracts and scope" },
  { href: "/integrations", label: "Integrations", detail: "GSC, GA4, Shopify, GitHub, CRM" },
  { href: "/case-studies", label: "Case studies", detail: "Sample-labeled proof structure" },
];

export default function CorporateProofPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Corporate buyers</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Corporate proof in one place
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Enterprise SEO, digital platforms, and AI visibility for growing organizations — with
            security, process, and reporting links ready for diligence.
          </p>
          <Link
            href="/contact#corporate-form"
            className="mt-8 inline-flex rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Request a corporate growth assessment
          </Link>
        </div>
      </section>
      <section className="ss-container grid gap-3 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-[var(--ss-border)] bg-white p-5 hover:border-[var(--ss-blue)]"
          >
            <h2 className="font-semibold tracking-tight">{item.label}</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.detail}</p>
          </Link>
        ))}
      </section>
    </MarketingShell>
  );
}
