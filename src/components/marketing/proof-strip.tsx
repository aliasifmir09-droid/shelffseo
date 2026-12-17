import Link from "next/link";
import { caseStudies } from "@/lib/content/case-studies";

const proofItems = caseStudies.map((study) => ({
  title: study.client.split("·")[0]?.trim() ?? study.client,
  result: study.after,
  href: `/case-studies/${study.slug}`,
  live: study.url,
  type:
    study.type === "ecommerce"
      ? "Ecommerce"
      : study.type === "local-nationwide"
        ? "Local / national"
        : "Website + SEO",
}));

/**
 * Honest proof strip — live projects only, no invented rankings or reviews.
 */
export function ProofStrip() {
  return (
    <section className="border-b border-[var(--ss-border)] bg-white">
      <div className="ss-container py-10 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="ss-eyebrow">Verified delivery evidence</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Live production work — not sample decks
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
              Detected → Verified means shipped sites and systems you can open. We do not invent
              traffic lifts, awards, or fake client logos.
            </p>
          </div>
          <Link href="/case-studies" className="text-sm font-semibold text-[var(--ss-blue)]">
            All case studies →
          </Link>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {proofItems.map((item) => (
            <article
              key={item.href}
              className="flex h-full flex-col rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {item.type}
              </p>
              <h3 className="mt-2 text-base font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {item.result}
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                <Link href={item.href} className="text-[var(--ss-blue)]">
                  Case study
                </Link>
                <a
                  href={item.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ss-ink)]"
                >
                  Live site →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "Detected",
              body: "Audit the blockers on crawl, pages, and conversion paths.",
            },
            {
              label: "Fixed",
              body: "Ship approved website, SEO, or product changes — not slide decks.",
            },
            {
              label: "Verified",
              body: "Re-check what went live and report with honest evidence notes.",
            },
          ].map((step) => (
            <div
              key={step.label}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]">
                {step.label}
              </p>
              <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
