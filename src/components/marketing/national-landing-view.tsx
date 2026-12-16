import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import type { NationalLanding } from "@/lib/content/national-landings";

export function NationalLandingView({ page }: { page: NationalLanding }) {
  return (
    <>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Nationwide U.S. · NYC headquarters</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {page.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{page.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={page.ctaHref}
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {page.ctaLabel}
            </Link>
            <Link
              href="/contact#website-seo-form"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Contact form
            </Link>
          </div>
        </div>
      </section>
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Audience and problem</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{page.localContext}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">What ShelfSEO delivers</h2>
          <ul className="mt-5 space-y-2">
            {page.serviceDetails.map((b) => (
              <li key={b} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">
                {b}
              </li>
            ))}
          </ul>
          {page.examples.length > 0 ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">Examples and patterns</h2>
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
            </>
          ) : null}
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Scope and pricing</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.pricing}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Related pages</h2>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            <li>
              <Link href="/seo/local-seo" className="font-medium text-[var(--ss-blue)]">
                Local SEO
              </Link>
            </li>
            <li>
              <Link href="/seo" className="font-medium text-[var(--ss-blue)]">
                SEO services
              </Link>
            </li>
            <li>
              <Link href="/websites/starter" className="font-medium text-[var(--ss-blue)]">
                Starter website
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="font-medium text-[var(--ss-blue)]">
                Portfolio
              </Link>
            </li>
          </ul>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold tracking-tight">Start with a review</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Share your site and goals. We respond with next steps and scope options.
          </p>
          <div className="mt-5">
            <LeadForm path={page.formPath} intent={page.path} submitLabel="Request a review" compact />
          </div>
        </aside>
      </section>
    </>
  );
}
