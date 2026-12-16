import Link from "next/link";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";

export type GuideSection = {
  heading: string;
  body: React.ReactNode;
};

export type GuideFaq = { q: string; a: string };

/** High-intent B2B guide layout — semantic, extractable, conversion-sharp. */
export function IntentGuide({
  eyebrow,
  h1,
  lede,
  audience,
  notFor,
  sections,
  faqs,
  jsonLd,
  primaryCta = { href: "/", label: "Analyze your storefront" },
  secondaryCta = { href: "/pricing", label: "See paid plans" },
}: {
  eyebrow: string;
  h1: string;
  lede: string;
  audience: string;
  notFor: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  jsonLd: Record<string, unknown> | Record<string, unknown>[];
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
}) {
  return (
    <div className="min-h-[100svh] bg-[var(--ss-canvas)] text-[var(--ss-ink)]">
      <MarketingHeader />
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ss-brand)]">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {h1}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-slate)]">
          {lede}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <aside className="rounded-xl border border-[var(--ss-border)] bg-white p-4 text-sm">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ss-success)]">
              Built for
            </p>
            <p className="mt-1 text-[var(--ss-ink)]">{audience}</p>
          </aside>
          <aside className="rounded-xl border border-[var(--ss-border)] bg-white p-4 text-sm">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ss-critical)]">
              Not for
            </p>
            <p className="mt-1 text-[var(--ss-ink)]">{notFor}</p>
          </aside>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href={primaryCta.href}
            className="rounded-xl bg-[var(--ss-brand)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            {primaryCta.label}
          </Link>
          <Link
            href={secondaryCta.href}
            className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-2.5 text-sm font-semibold"
          >
            {secondaryCta.label}
          </Link>
        </div>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--ss-slate)] [&_strong]:text-[var(--ss-ink)] [&_code]:rounded [&_code]:bg-[var(--ss-canvas)] [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12px] [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 border-t border-[var(--ss-border)] pt-10">
          <h2 className="text-xl font-semibold">FAQ</h2>
          <dl className="mt-4 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="text-sm font-semibold text-[var(--ss-ink)]">
                  {faq.q}
                </dt>
                <dd className="mt-1 text-sm text-[var(--ss-slate)]">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 rounded-2xl border border-[var(--ss-border)] bg-white p-6">
          <h2 className="text-lg font-semibold">Next step</h2>
          <p className="mt-2 text-sm text-[var(--ss-slate)]">
            Run a storefront scan, review page-level evidence, then approve
            Shopify/GitHub diffs with Auto-approve OFF — or book a paid fix
            sprint if you want ShelfSEO to execute with your team.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/"
              className="rounded-xl bg-[var(--ss-brand)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Analyze your storefront
            </Link>
            <Link
              href="/solutions/agencies"
              className="rounded-xl border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Agency / multi-store
            </Link>
          </div>
        </section>
      </article>
      <MarketingFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
