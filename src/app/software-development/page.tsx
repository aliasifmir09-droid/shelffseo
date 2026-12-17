import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { softwareDeliveryPatterns } from "@/lib/content/app-delivery-patterns";
import { companyContact } from "@/lib/content/company-contact";
import { softwareServices, techStack } from "@/lib/content/software-services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/software-development",
  title: "Nationwide custom software development — from $5,000",
  description:
    "ShelfSEO builds custom web apps, SaaS MVPs, portals, and internal tools for U.S. teams from $5,000 — modern stacks, clear ownership, NYC HQ and nationwide delivery.",
});

export default function Page() {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: "Custom software development",
              description:
                "Custom web apps, SaaS, portals, and internal tools for NYC and nationwide teams.",
              path: "/software-development",
              price: 5000,
            }),
          ),
        }}
      />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
            <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
            <span className="font-mono text-[10px] text-white/35">×</span>
            <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
          </div>
          <p className="ss-eyebrow">Nationwide software · NYC HQ · U.S. delivery</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Custom software for U.S. teams that need portals, SaaS MVPs, and ops tools
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Custom web apps, SaaS, portals, and internal tools on maintainable
            stacks — from $5,000 after discovery — with website and SEO in the same
            company. Call {companyContact.phone}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact?intent=app-development#request-call"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Call me about software
            </Link>
            <Link
              href="/custom-web-app-development"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Custom web apps
            </Link>
            <Link
              href="/mobile-apps"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Mobile app packages
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Delivery stack</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Technologies we ship with
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            Chosen per project after discovery — not a buzzword wall. You get
            the shortlist in the written scope.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {techStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-[var(--ss-border)] bg-[var(--ss-bg)] px-3 py-1.5 text-sm font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Delivery patterns</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Common software scopes we quote
          </h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Honest patterns — not invented case studies. Final timelines follow
            written discovery.
          </p>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {softwareDeliveryPatterns.map((pattern) => (
            <article key={pattern.id} className="ss-card p-5">
              <h3 className="text-lg font-semibold tracking-tight">
                {pattern.title}
              </h3>
              <p className="mt-2 font-mono text-[11px] text-[var(--ss-teal)]">
                {pattern.stack}
              </p>
              <p className="mt-2 text-xs text-[var(--ss-ink-soft)]">
                {pattern.timeline}
              </p>
              <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
                {pattern.outcome}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {softwareServices.map((item) => (
            <Link
              key={item.slug}
              href={`/software-development/${item.slug}`}
              className="ss-card block p-5 hover:border-[var(--ss-blue)]"
            >
              <h2 className="text-lg font-semibold tracking-tight">
                {item.name}
              </h2>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)] line-clamp-3">
                {item.description}
              </p>
              <p className="mt-4 text-sm font-medium text-[var(--ss-blue)]">
                {item.startingPrice}
              </p>
            </Link>
          ))}
        </div>
        </div>
      </section>
    </MarketingShell>
  );
}
