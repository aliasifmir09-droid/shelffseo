import Link from "next/link";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
import { toolCount } from "@/lib/tools/catalog";

const pillars = [
  {
    title: "Find",
    body: "Crawl technical checks, structured data, content gaps, AI prompt visibility, shopping-agent readiness, and competitor comparisons.",
  },
  {
    title: "Fix",
    body: "Turn findings into plain-English steps and reviewable code diffs with an approval step for Shopify or GitHub — Auto-approve OFF by default.",
  },
  {
    title: "Prove",
    body: "Re-scan, track rankings and AI mentions, and connect shipped changes to clicks, conversions, and revenue over time.",
  },
];

const sampleNote =
  "Sample illustrations are labeled and fictional. They are not a customer workspace or verified outcome.";

/**
 * Public marketing homepage — separate from the authenticated /projects trial app.
 */
export function MarketingHome() {
  const count = toolCount();

  return (
    <div className="min-h-[100svh] bg-[#F5F6FA] text-[#0B1220]">
      <MarketingHeader />

      <main>
        <section className="relative overflow-hidden border-b border-[#E8EAF2] bg-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(0,184,212,0.14),transparent_58%)]"
          />
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-6xl">
              ShelfSEO
            </p>
            <p className="mt-3 max-w-2xl text-lg font-semibold tracking-tight text-[#0B1220] sm:text-2xl">
              Find what prevents your store from appearing in Google, AI
              answers, and agentic shopping — then ship reviewable fixes.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A5B73] sm:text-base">
              Built for ecommerce and Shopify teams who need SEO audits, AI
              visibility, and agent-ready shopping signals that become approved
              code — not another chart dashboard.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/free-url-test"
                className="rounded-xl bg-[#00B8D4] px-5 py-3 text-sm font-bold text-[#04131A] hover:bg-[#33CBE0]"
              >
                Run a free URL test
              </Link>
              <Link
                href="/methodology"
                className="rounded-xl border border-[#D7E0EE] bg-white px-5 py-3 text-sm font-semibold text-[#0B1220] hover:border-[#00B8D4]"
              >
                See the Find → Fix → Prove method
              </Link>
            </div>
            <p className="mt-3 text-xs text-[#6B7C94]">
              Primary CTA: free scan with visible findings. Trial dashboard and
              Autopilot stay on product routes.
            </p>
          </div>
        </section>

        <section className="border-b border-[#E8EAF2]">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 sm:px-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-2xl border border-[#E8EAF2] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.03)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008CA3]">
                  {pillar.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5B73]">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-[#E8EAF2] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008CA3]">
              Product
            </p>
            <h2 className="mt-2 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
              One free scan. Then reviewable fixes.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#4A5B73]">
              {count} tools spanning Google SEO, AI visibility, and agentic
              commerce readiness. Start with a free URL test — upgrade for
              Autopilot, diffs, and ongoing monitoring.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  href: "/features",
                  title: "Platform overview",
                  blurb: "How ShelfSEO connects audit → fix → prove",
                },
                {
                  href: "/tools",
                  title: "Digital tools catalog",
                  blurb: `${count} Semrush-class + agentic tools`,
                },
                {
                  href: "/pricing",
                  title: "Pricing",
                  blurb: "Free scan first. Pay when you ship fixes.",
                },
                {
                  href: "/solutions/ecommerce",
                  title: "Ecommerce & Shopify",
                  blurb: "PDPs, feeds, schema, UCP/ACP readiness",
                },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="rounded-2xl border border-[#E8EAF2] bg-[#F8FAFD] p-4 transition hover:border-[#00B8D4]"
                >
                  <p className="text-sm font-bold text-[#0B1220]">{card.title}</p>
                  <p className="mt-1 text-xs text-[#6B7C94]">{card.blurb}</p>
                </Link>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-[#E8EAF2] bg-[#F8FAFD] px-4 py-3 text-xs text-[#6B7C94]">
              {sampleNote} Open{" "}
              <Link href="/projects" className="font-semibold text-[#008CA3]">
                /projects
              </Link>{" "}
              only when you want the labeled free-trial demo workspace.
            </p>
          </div>
        </section>

        <section>
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-14 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
                Ready to see what’s blocking traffic?
              </h2>
              <p className="mt-2 text-sm text-[#4A5B73]">
                Run a free URL test on your store. No credit card. Sample mode
                until live API keys are bound.
              </p>
            </div>
            <Link
              href="/free-url-test"
              className="shrink-0 rounded-xl bg-[#00B8D4] px-5 py-3 text-center text-sm font-bold text-[#04131A] hover:bg-[#33CBE0]"
            >
              Run a free URL test
            </Link>
          </div>
        </section>
      </main>

      <MarketingFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "ShelfSEO",
              url: "https://www.shelfseo.com",
              description:
                "ShelfSEO finds what prevents stores from appearing in Google, AI answers, and agentic shopping, then turns findings into reviewable fixes.",
            },
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "ShelfSEO",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: "https://www.shelfseo.com",
              description:
                "SEO audit, AI visibility, and agentic commerce readiness with reviewable Shopify/GitHub diffs.",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
                description: "Free URL test; paid plans for Autopilot and diffs",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "ShelfSEO",
              url: "https://www.shelfseo.com",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://www.shelfseo.com/free-url-test?url={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            },
          ]),
        }}
      />
    </div>
  );
}
