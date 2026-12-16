import Link from "next/link";
import {
  pricingNote,
  websiteStarterOffer,
} from "@/lib/content/website-packages";

export function WebsiteStarterSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="website-starter"
      className={
        compact
          ? "border-b border-[var(--ss-border)] bg-white"
          : "border-y border-[var(--ss-border)] bg-white"
      }
    >
      <div className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="ss-eyebrow">U.S. Website and SEO Growth Starter</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Professional websites from $1,000 for U.S. businesses
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ss-ink-soft)]">
            Launch a clean, mobile-friendly, SEO-ready website for your business anywhere in
            the United States — without a long agency process.
          </p>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            {websiteStarterOffer.supporting}
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {[
              "Up to 5 pages",
              "Mobile design",
              "Contact form",
              "Basic SEO",
              "Analytics setup",
              "One revision round",
              "Launch support",
            ].map((item) => (
              <li
                key={item}
                className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-bg)] px-3 py-2 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <p>
              <span className="font-semibold text-[var(--ss-ink)]">Typical delivery:</span>{" "}
              <span className="text-[var(--ss-ink-soft)]">7–10 business days</span>
            </p>
            <p>
              <span className="font-semibold text-[var(--ss-ink)]">Starting at:</span>{" "}
              <span className="text-[var(--ss-ink-soft)]">$1,000</span>
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/start-project?type=website-starter"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
            >
              Start my $1,000 website
            </Link>
            <Link
              href="/websites/starter"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              See what is included
            </Link>
            <Link
              href="/audit"
              className="rounded-md px-4 py-2.5 text-sm font-semibold text-[var(--ss-blue)]"
            >
              Get a free website and SEO review
            </Link>
          </div>
          <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">{pricingNote}</p>
        </div>
        <aside className="ss-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
            Controlled scope
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-tight">
            Not included in the $1,000 package
          </h3>
          <ul className="mt-4 grid gap-1.5 text-sm text-[var(--ss-ink-soft)] sm:grid-cols-1">
            {websiteStarterOffer.notIncluded.slice(0, 10).map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
            Need ecommerce, booking, apps, or custom software? Those are scoped separately
            in Growth or Custom packages.
          </p>
          <p className="mt-4 rounded-lg bg-[var(--ss-bg)] px-3 py-3 text-xs text-[var(--ss-ink-soft)]">
            {websiteStarterOffer.deposit}
          </p>
        </aside>
      </div>
    </section>
  );
}
