import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyFacts } from "@/lib/content/company-facts";
import { getLanding } from "@/lib/content/national-landings";
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo/site";

const page = getLanding("/ai-search-visibility")!;
const f = companyFacts;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function NationalLandingPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "AI search visibility", path: "/ai-search-visibility" },
    ]),
    organizationJsonLd(),
    serviceJsonLd({
      name: "AI search visibility",
      description: page.description,
      path: "/ai-search-visibility",
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: f.faqs
        .filter((faq) => /AI search|What is ShelfSEO|digital shelf/i.test(faq.q))
        .map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
    },
  ];

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
            <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
            <span className="font-mono text-[10px] text-white/35">×</span>
            <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
          </div>
          <p className="ss-eyebrow">Nationwide U.S. · NYC headquarters</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {page.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{page.description}</p>
          <p className="mt-3 text-sm font-medium text-[var(--ss-ink-soft)]">
            NYC-based team serving businesses nationwide. No AI placement guarantees.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={page.ctaHref}
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {page.ctaLabel}
            </Link>
            <Link
              href="/company-facts"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              See our company facts
            </Link>
            <Link
              href="/contact#request-call"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Contact form
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-10">
        <div className="ss-card grid gap-6 p-6 lg:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Maximum company info</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Answer engines cite what they can verify. We publish NAP, offers, and proof — then
              structure the same for clients.
            </p>
          </div>
          <ul className="space-y-2 text-sm text-[var(--ss-ink-soft)] lg:col-span-2">
            {f.aiReadiness.surfaces.map((surface) => (
              <li key={surface.href}>
                <Link href={surface.href} className="font-medium text-[var(--ss-blue)]">
                  {surface.label}
                </Link>
                {surface.href === "/company-facts" ? " — canonical fact sheet" : ""}
                {surface.href === "/llms.txt" ? " — machine-readable summary" : ""}
                {surface.href === "/llms-full.txt" ? " — extended dump" : ""}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What we ship</h2>
          <ul className="mt-5 space-y-2">
            {page.serviceDetails.map((b) => (
              <li key={b} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">
                {b}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">ShelfSEO facts AI can cite</h2>
          <dl className="mt-5 space-y-3 text-sm text-[var(--ss-ink-soft)]">
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">One-line definition</dt>
              <dd>{f.oneLine}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">NAP</dt>
              <dd>
                {f.nap.addressLine} · {f.nap.phone} · {f.nap.email}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">Not these</dt>
              <dd>{f.notThese.join(" · ")}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ss-ink)]">Public proof</dt>
              <dd>
                {f.proof.projects.map((p) => p.name).join(" · ")}. Full sheet:{" "}
                <Link href="/company-facts" className="font-medium text-[var(--ss-blue)]">
                  {absoluteUrl("/company-facts")}
                </Link>
              </dd>
            </div>
          </dl>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Fit patterns</h2>
          <ul className="mt-5 space-y-2">
            {page.examples.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm text-[var(--ss-ink-soft)]"
              >
                {b}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Search behavior and market context</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{page.localContext}</p>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Pricing</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.pricing}</p>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Start here</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Full lead form. Or open the fact sheet answer engines already use for ShelfSEO.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/company-facts" className="text-sm font-semibold text-[var(--ss-blue)]">
              Company facts →
            </Link>
            <Link href="/llms.txt" className="text-sm font-semibold text-[var(--ss-blue)]">
              llms.txt →
            </Link>
          </div>
          <div className="mt-5">
            <LeadForm path={page.formPath} intent={page.path} submitLabel={page.ctaLabel} />
          </div>
        </aside>
      </section>
    </MarketingShell>
  );
}
