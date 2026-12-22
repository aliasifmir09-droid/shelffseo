import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { corporatePages, manhattanPages } from "@/lib/content/corporate";
import { pageMetadata } from "@/lib/seo/site";

const page = [...corporatePages, ...manhattanPages].find((p) => p.path === "/manhattan-website-development")!;

export const metadata: Metadata = pageMetadata({
  path: "/manhattan-website-development",
  title: page.title,
  description: page.description,
});

export default function CorporateServicePage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Corporate · Enterprise</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{page.headline}</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{page.description}</p>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">Audience: {page.audience}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact?intent=corporate-assessment" className="rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white">Request a corporate growth assessment</Link>
            <Link href="/corporate" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Corporate overview</Link>
          </div>
                  <div className="ss-dev-terminal" aria-hidden>
            <div>
              <span className="ss-dev-prompt">$</span> shelfseo build --seo --ai
              <span className="ss-dev-cursor" />
            </div>
            <div className="ss-dev-muted">→ structure · crawl · measure · ship</div>
          </div>
</div>
      </section>
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What this engagement covers</h2>
          <ul className="mt-5 space-y-2">{page.bullets.map((b) => <li key={b} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">{b}</li>)}</ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Process</h2>
          <ol className="mt-5 space-y-2">{page.process.map((step, i) => <li key={step} className="text-sm text-[var(--ss-ink-soft)]"><span className="font-semibold text-[var(--ss-blue)]">{i + 1}.</span> {step}</li>)}</ol>
          <p className="mt-8 text-sm text-[var(--ss-ink-soft)]">Security controls and compliance requirements are reviewed during project discovery. We do not claim SOC 2, ISO, HIPAA, or PCI certification unless confirmed in writing.</p>
          <p className="mt-4 text-sm">
            <Link href="/manhattan-website-design" className="font-medium text-[var(--ss-blue)]">
              Manhattan website design
            </Link>
            {" · "}
            <Link href="/midtown-website-design" className="font-medium text-[var(--ss-blue)]">
              Midtown website design
            </Link>
          </p>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Request a corporate assessment</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">Corporate Digital Opportunity Assessment · $2,500–$7,500 · 1–2 weeks</p>
          <div className="mt-5"><LeadForm intent="manhattan-website-development" submitLabel="Request a corporate growth assessment" compact /></div>
        </aside>
      </section>
    </MarketingShell>
  );
}
