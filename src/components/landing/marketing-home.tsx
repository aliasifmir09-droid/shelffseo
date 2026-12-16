import Link from "next/link";
import { HomeUrlForm } from "@/components/onboarding/home-url-form";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";

const pillars = [
  {
    title: "Find",
    body: "Crawl every public page — titles, canonicals, schema, performance, AI visibility, and competitor gaps.",
  },
  {
    title: "Fix",
    body: "Turn findings into reviewable Shopify or GitHub diffs. Auto-approve stays OFF until a human approves.",
  },
  {
    title: "Prove",
    body: "Re-scan after deploy. Connect changes to rankings, AI citations, clicks, and conversions.",
  },
];

/**
 * Public marketing homepage — premium URL onboarding, not the app dashboard.
 */
export function MarketingHome() {
  return (
    <div className="min-h-[100svh] bg-[var(--ss-canvas)] text-[var(--ss-ink)]">
      <MarketingHeader />

      <main>
        <section className="border-b border-[var(--ss-border)] bg-white">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-5xl">
              ShelfSEO
            </p>
            <h1 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-[var(--ss-ink)] sm:text-3xl">
              See what is blocking your website from Google, AI answers, and
              shopping discovery.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ss-slate)] sm:text-base">
              Enter a URL. Crawl public pages. Get a page-by-page report and
              reviewable fixes — without getting lost in dozens of tools.
            </p>
            <div id="analyze" className="mt-8 scroll-mt-24">
              <HomeUrlForm />
            </div>
          </div>
        </section>

        <section className="border-b border-[var(--ss-border)]">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 sm:px-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-2xl border border-[var(--ss-border)] bg-white p-5"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ss-brand)]">
                  {pillar.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ss-slate)]">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-[var(--ss-border)] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              From URL to verified improvement
            </h2>
            <ol className="mt-6 grid gap-3 text-sm text-[var(--ss-slate)] sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Enter site + scan preferences",
                "Crawl every public page",
                "Page audit + recommended fixes",
                "Approve diff → deploy → re-scan",
              ].map((step, i) => (
                <li
                  key={step}
                  className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-canvas)] p-4"
                >
                  <span className="text-[11px] font-bold text-[var(--ss-brand)]">
                    {i + 1}
                  </span>
                  <p className="mt-1 font-medium text-[var(--ss-ink)]">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-xs text-[var(--ss-slate)]">
              Already scanned?{" "}
              <Link href="/overview" className="font-semibold text-[var(--ss-brand)]">
                Open overview
              </Link>{" "}
              · Sample workspaces are labeled and are not verified customer
              outcomes.
            </p>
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
            },
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "ShelfSEO",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: "https://www.shelfseo.com",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
                description: "Free website scan",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "ShelfSEO",
              url: "https://www.shelfseo.com",
            },
          ]),
        }}
      />
    </div>
  );
}
