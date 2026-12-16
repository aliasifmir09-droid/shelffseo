import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { breadcrumbJsonLd } from "@/lib/seo/site";

export type GuideSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type GuidePageContent = {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  audience: string;
  problem: string;
  solution: string;
  scope: string;
  process: string[];
  evidence: string;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  cta: { href: string; label: string };
  sections?: GuideSection[];
};

export function MarketingGuide({ page }: { page: GuidePageContent }) {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/seo" },
      { name: page.title, path: page.path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">{page.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{page.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={page.cta.href}
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {page.cta.label}
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Contact ShelfSEO
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-10">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Audience", page.audience],
              ["Problem", page.problem],
              ["Solution", page.solution],
              ["Scope / pricing", page.scope],
            ].map(([label, body]) => (
              <div key={label} className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                  {label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink)]">{body}</p>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight">ShelfSEO process</h2>
            <ol className="mt-5 space-y-2">
              {page.process.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm text-[var(--ss-ink-soft)]">
                  <span className="font-semibold text-[var(--ss-blue)]">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Evidence / example</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{page.evidence}</p>
          </div>

          {page.sections?.map((section) => (
            <div key={section.heading}>
              <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{section.body}</p>
              {section.bullets ? (
                <ul className="mt-4 space-y-2">
                  {section.bullets.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}

          <div>
            <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
            <div className="mt-5 space-y-4">
              {page.faqs.map((faq) => (
                <div key={faq.q} className="ss-card p-5">
                  <h3 className="font-semibold">{faq.q}</h3>
                  <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Related pages</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {page.related.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="ss-card block p-4 text-sm font-medium hover:border-[var(--ss-blue)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold tracking-tight">Next step</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Tell us your site and goals. We reply with scope options and a clear CTA path.
          </p>
          <div className="mt-5">
            <LeadForm intent={page.path} submitLabel={page.cta.label} compact />
          </div>
        </aside>
      </section>
    </div>
  );
}
