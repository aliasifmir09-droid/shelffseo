import Link from "next/link";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import { freeReportFaqs } from "@/lib/seo/free-report";
import { toolCount } from "@/lib/tools/catalog";

const checks = [
  {
    t: "On-page SEO",
    d: "Titles, meta descriptions, headings, thin content signals, and page clarity that affect clicks and rankings.",
  },
  {
    t: "Technical SEO",
    d: "Crawl and index barriers, status codes, canonical cues, and structure issues that block search visibility.",
  },
  {
    t: "Schema & rich results",
    d: "Missing or weak structured data that limits how Google and AI systems understand your pages.",
  },
  {
    t: "AI search readiness",
    d: "Signals that help AI answers and shopping assistants find, trust, and cite your site.",
  },
  {
    t: "Mobile & performance cues",
    d: "Experience issues that hurt engagement and can hold back rankings on real devices.",
  },
  {
    t: "Prioritized problem list",
    d: "Errors, warnings, and notices so you know what matters first — then call us to fix it.",
  },
];

export function FreeReportSeoBody({
  variant = "report",
}: {
  variant?: "report" | "checker";
}) {
  const count = toolCount();
  const heading =
    variant === "checker"
      ? "Free SEO checker: full problem report, then call for the fix"
      : "Free full SEO report: every problem listed, solution by phone";

  return (
    <div className="ss-container space-y-14 py-14">
      <section className="max-w-3xl">
        <p className="ss-eyebrow">Free full report · call for solution</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportSlogans.support} ShelfSEO is an SEO company and website
          agency in New York City serving local and nationwide businesses. The
          free report shows problems. Calling us starts the solution — websites,
          SEO, and measurable growth.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={companyContact.phoneHref}
            className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
          >
            Call {companyContact.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
          >
            {freeReportSlogans.ctaContact}
          </Link>
          <Link
            href="/seo"
            className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-[var(--ss-blue)]"
          >
            SEO services
          </Link>
          <Link
            href="/websites/starter"
            className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-[var(--ss-blue)]"
          >
            Starter website
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          What the free website SEO report covers
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          Powered by ShelfSEO’s {count}-tool SEO toolkit and live SEO API when
          connected. You get a free full report — not a teaser that hides the
          problems.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {checks.map((item) => (
            <article key={item.t} className="ss-card p-5">
              <h3 className="text-base font-semibold tracking-tight">{item.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {item.d}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          How to use your free SEO report
        </h2>
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            <strong className="font-semibold text-[var(--ss-ink)]">
              Paste your URL
            </strong>{" "}
            into the free SEO report form above — no account required.
          </li>
          <li>
            <strong className="font-semibold text-[var(--ss-ink)]">
              Read the full problem list
            </strong>{" "}
            — SEO score, errors, warnings, and notices in plain English.
          </li>
          <li>
            <strong className="font-semibold text-[var(--ss-ink)]">
              Call ShelfSEO for the solution
            </strong>{" "}
            at {companyContact.phone}. We implement website and SEO fixes so
            rankings and leads can improve.
          </li>
        </ol>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Why businesses choose ShelfSEO after a free report
        </h2>
        <ul className="space-y-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            <strong className="font-semibold text-[var(--ss-ink)]">
              Free full problem report
            </strong>{" "}
            — see what is hurting search visibility before you spend.
          </li>
          <li>
            <strong className="font-semibold text-[var(--ss-ink)]">
              Solution by phone
            </strong>{" "}
            — talk to the team that builds websites and runs SEO, not a
            software upsell wall.
          </li>
          <li>
            <strong className="font-semibold text-[var(--ss-ink)]">
              NYC HQ · nationwide reach
            </strong>{" "}
            — {companyContact.addressLine}. Local SEO and national growth
            from one partner.
          </li>
          <li>
            <strong className="font-semibold text-[var(--ss-ink)]">
              Websites + SEO together
            </strong>{" "}
            — Starter sites from $1,000 and SEO programs that fix the issues
            the report finds.
          </li>
        </ul>
      </section>

      <section className="max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight">
          Free SEO report FAQ
        </h2>
        <dl className="mt-6 space-y-5">
          {freeReportFaqs.map((faq) => (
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
          {freeReportSlogans.support}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#site-checker"
            className="inline-flex h-11 items-center rounded-md bg-white px-4 text-sm font-semibold text-[var(--ss-near-black)]"
          >
            Get free full report
          </a>
          <a
            href={companyContact.phoneHref}
            className="inline-flex h-11 items-center rounded-md border border-white/20 px-4 text-sm font-semibold text-white"
          >
            Call {companyContact.phone}
          </a>
        </div>
      </section>

      <nav
        aria-label="Related ShelfSEO pages"
        className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--ss-ink-soft)]"
      >
        <Link href="/free-seo-report" className="font-semibold text-[var(--ss-blue)] hover:underline">
          Free SEO report
        </Link>
        <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
          Free SEO checker
        </Link>
        <Link href="/seo" className="hover:underline">
          SEO services
        </Link>
        <Link href="/nyc-seo-agency" className="hover:underline">
          NYC SEO company
        </Link>
        <Link href="/national-seo" className="hover:underline">
          Nationwide SEO
        </Link>
        <Link href="/websites/starter" className="hover:underline">
          Website from $1,000
        </Link>
        <Link href="/tools" className="hover:underline">
          SEO toolkit
        </Link>
        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </nav>
    </div>
  );
}
