import Link from "next/link";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import { toolCount } from "@/lib/tools/catalog";

const faqs = [
  {
    q: "Is this free SEO report like Semrush’s free SEO checker?",
    a: "Yes in the workflow: paste a URL, get a score, see prioritized errors, warnings, and notices. The difference is what happens next — Semrush pushes a software subscription; ShelfSEO offers website development and SEO services to fix what the report finds.",
  },
  {
    q: "Do I need to sign up to see my free website SEO audit?",
    a: "No. You can run the free SEO report and read issues without creating an account. Optional DIY unlock steps are available; hiring ShelfSEO for websites or SEO does not require a SaaS login.",
  },
  {
    q: "Why do Semrush and Ahrefs often rank #1 for “free SEO checker”?",
    a: "Domain authority, exact-match titles, huge free-tools hubs, and years of backlinks. We compete with sharper intent pages (free SEO report / free SEO checker), clear FAQ schema, and a conversion path those tools cannot offer: we build and rank your site.",
  },
  {
    q: "What does ShelfSEO check in the free report?",
    a: `On-page SEO, technical signals, schema gaps, and AI search readiness — backed by our ${toolCount()}-tool toolkit and live SEO API when connected.`,
  },
  {
    q: "How do I go from a free report to a website or SEO project?",
    a: "After your score, use Get SEO that fixes this or Rebuild with a Starter website. Or contact ShelfSEO in NYC — we serve local and nationwide clients.",
  },
];

export function FreeReportSeoBody() {
  const count = toolCount();

  return (
    <div className="ss-container space-y-14 py-14">
      <section className="max-w-3xl">
        <p className="ss-eyebrow">Why they rank — and how we win customers</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          Control the free-test market without becoming another Semrush
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportSlogans.vsSoftware} Big platforms win “free SEO checker”
          searches with authority and tool hubs. ShelfSEO wins the{" "}
          <strong className="font-semibold text-[var(--ss-ink)]">
            next step
          </strong>
          : people who already know their site has problems and need a website
          or SEO partner.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            t: "Exact keywords on-page",
            d: "Titles and H1s target free SEO report, free SEO checker, and free website SEO audit — the same queries Semrush owns with brand power.",
          },
          {
            t: "Score people recognize",
            d: "SEO score out of 100 plus Errors / Warnings / Notices — the Semrush-style pattern visitors already trust.",
          },
          {
            t: "Convert to services",
            d: "Dual CTAs after every report: SEO that fixes issues, or a Starter website rebuild — not a $139/mo dashboard.",
          },
        ].map((item) => (
          <article key={item.t} className="ss-card p-5">
            <h3 className="text-base font-semibold tracking-tight">{item.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              {item.d}
            </p>
          </article>
        ))}
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Free SEO checker vs ShelfSEO free SEO report
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[var(--ss-border)]">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-[var(--ss-near-black)] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Factor</th>
                <th className="px-4 py-3 font-semibold">Semrush / Ahrefs style</th>
                <th className="px-4 py-3 font-semibold">ShelfSEO</th>
              </tr>
            </thead>
            <tbody className="text-[var(--ss-ink)]">
              {[
                [
                  "Free start",
                  "Paste URL / verify site",
                  "Paste URL — no verification",
                ],
                [
                  "What you see",
                  "Score + issues → upgrade SaaS",
                  "Score + Errors/Warnings/Notices → hire us",
                ],
                [
                  "End goal",
                  "Monthly software seat",
                  "Website build + SEO growth",
                ],
                [
                  "Toolkit",
                  "Hundreds of product modules",
                  `${count} SEO tools + live SEO API report`,
                ],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-[var(--ss-border)]">
                  <td className="px-4 py-3 font-medium">{row[0]}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{row[1]}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight">
          Free SEO report FAQ
        </h2>
        <dl className="mt-6 space-y-5">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <dt className="font-semibold tracking-tight text-[var(--ss-ink)]">
                {faq.q}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {faq.a}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-near-black)] px-6 py-8 text-white sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
          {freeReportSlogans.chip}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
          {freeReportSlogans.hero}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/65">
          {freeReportSlogans.market}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#site-checker"
            className="inline-flex h-11 items-center rounded-md bg-white px-4 text-sm font-semibold text-[var(--ss-near-black)]"
          >
            Run free SEO report
          </a>
          <Link
            href="/websites/starter"
            className="inline-flex h-11 items-center rounded-md border border-white/20 px-4 text-sm font-semibold text-white"
          >
            {freeReportSlogans.ctaWebsite}
          </Link>
          <Link
            href="/seo"
            className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-sky-300"
          >
            {freeReportSlogans.ctaSeo}
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
    </div>
  );
}
