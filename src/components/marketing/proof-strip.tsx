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
 * Digital chrome + motion so proof feels like part of the product.
 */
export function ProofStrip() {
  return (
    <section
      id="live-proof"
      className="ss-proof-digital relative isolate overflow-hidden border-b border-[var(--ss-border)] bg-[var(--ss-near-black)] text-white"
    >
      <div className="ss-proof-scan absolute inset-0" aria-hidden />
      <div className="ss-container relative z-10 py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5EEAD4]">
              Real work
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              <span className="sm:hidden">Live websites you can open</span>
              <span className="hidden sm:inline">Live production systems — open them yourself</span>
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-white/65 sm:text-sm sm:text-white/60">
              <span className="sm:hidden">
                Real projects only — no fake rankings, awards, or made-up logos.
              </span>
              <span className="hidden sm:inline">
                Detected → Verified means shipped sites and systems you can click. No invented traffic
                lifts, awards, or fake logos.
              </span>
            </p>
          </div>
          <Link href="/case-studies" className="text-sm font-semibold text-[#93C5FD]">
            All case studies →
          </Link>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {proofItems.map((item, index) => (
            <article
              key={item.href}
              className={`ss-proof-card flex h-full flex-col rounded-xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur ${
                index > 1 ? "ss-home-desktop-only" : ""
              }`}
              style={{ ["--ss-proof-i" as string]: index }}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  {item.type}
                </p>
                <span className="ss-proof-live">
                  <i /> Live
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{item.result}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                <Link href={item.href} className="text-[#93C5FD]">
                  Case study
                </Link>
                <a
                  href={item.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                >
                  Live site →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="ss-home-desktop-only mt-8 grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "Detected",
              body: "Audit blockers on crawl, pages, and conversion paths.",
            },
            {
              label: "Fixed",
              body: "Ship approved website, SEO, or product changes — not decks.",
            },
            {
              label: "Verified",
              body: "Re-check what went live and report with honest evidence.",
            },
          ].map((step, index) => (
            <div
              key={step.label}
              className="ss-proof-step rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3"
              style={{ ["--ss-proof-i" as string]: index }}
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                {step.label}
              </p>
              <p className="mt-1 text-sm text-white/60">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
