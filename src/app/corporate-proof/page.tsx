import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/corporate-proof",
  title: "Corporate proof hub",
  description:
    "Honest diligence index for ShelfSEO corporate buyers — sample reporting, security, delivery process, and evidence roadmap.",
});

const evidenceOrder = [
  "Named founder profile with photo and experience (publishing when ready)",
  "Four live portfolio case studies (Petshiwu, Petalswift, JetAeris, Stevdan) — done",
  "Client quotes with permission from third-party buyers",
  "Third-party reviews",
  "Technology and integration screenshots from real deliveries",
  "Security controls that are actually implemented for the engagement",
  "Downloadable capability deck",
  "Sample executive report using clearly fictional data (/sample-report)",
];

const links = [
  { href: "/capability-deck", label: "Capability deck", detail: "Corporate services overview" },
  { href: "/security", label: "Security page", detail: "Practices — no unverified certifications" },
  { href: "/team", label: "Team / delivery model", detail: "Honest roles and NYC HQ" },
  { href: "/technology", label: "Technology page", detail: "Crawl → fix → verify stack" },
  { href: "/website-architecture", label: "Delivery / architecture", detail: "IA and migration approach" },
  { href: "/sample-report", label: "Sample executive report", detail: "Fictional Detected → Verified demo" },
  { href: "/corporate", label: "Corporate growth assessment", detail: "Enterprise path and CTAs" },
  { href: "/sla", label: "Service-level agreement", detail: "SLA terms when contracted" },
  { href: "/support-policy", label: "Support process", detail: "Support policy" },
  { href: "/service-agreement", label: "Service agreement", detail: "Scope, IP, payment, liability" },
  { href: "/integrations", label: "Integrations", detail: "Connected only when credentials exist" },
  { href: "/case-studies", label: "Case studies", detail: "Live: Petshiwu, Petalswift, JetAeris, Stevdan" },
];

export default function CorporateProofPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Corporate buyers</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Proof hub — framework first, evidence next
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            This page indexes diligence materials. It does not invent customers, certifications, or
            reviews. Use it to see what exists today and what is still being earned from real
            deliveries.
          </p>
          <Link
            href="/contact#corporate-form"
            className="mt-8 inline-flex rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Request a corporate growth assessment
          </Link>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Evidence roadmap</h2>
          <ol className="mt-6 max-w-3xl space-y-3">
            {evidenceOrder.map((item, index) => (
              <li key={item} className="flex gap-3 text-sm text-[var(--ss-ink-soft)]">
                <span className="font-semibold text-[var(--ss-ink)]">{index + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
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
