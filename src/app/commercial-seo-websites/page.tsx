import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { commercialLandings } from "@/lib/content/commercial-landings";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/commercial-seo-websites",
  title: "SEO, website & app commercial pages · ShelfSEO",
  description:
    "Browse ShelfSEO commercial landing pages for nationwide website development, app developers, SEO agencies, NYC web design, Shopify, and more.",
});

const groups = [
  { id: "seo", label: "Hire SEO / rankings" },
  { id: "websites", label: "Web design / development" },
  { id: "apps", label: "Apps / software" },
  { id: "local", label: "Local SEO / NYC neighborhoods" },
  { id: "ecommerce", label: "Shopify / ecommerce" },
] as const;

export default function CommercialHubPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Commercial intent index</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            SEO and website pages built for Google demand
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            High-intent landings for people ready to hire—each with a short “we’ll call you” form.
          </p>
          <div className="mt-8">
            <Link
              href="/contact#request-call"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              We&apos;ll call you
            </Link>
          </div>
        </div>
      </section>
      <section className="ss-container space-y-12 py-14">
        {groups.map((g) => {
          const items = commercialLandings.filter((p) => p.intent === g.id);
          if (items.length === 0) return null;
          return (
            <div key={g.id}>
              <h2 className="text-2xl font-semibold tracking-tight">{g.label}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <li key={p.path}>
                    <Link
                      href={p.path}
                      className="ss-card block p-5 hover:border-[var(--ss-blue)]"
                    >
                      <p className="text-sm font-semibold tracking-tight">{p.title}</p>
                      <p className="mt-2 line-clamp-2 text-xs text-[var(--ss-ink-soft)]">
                        {p.description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
    </MarketingShell>
  );
}
