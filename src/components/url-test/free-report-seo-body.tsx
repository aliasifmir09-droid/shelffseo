import Link from "next/link";
import {
  expandedFreeReportFaqs,
  freeReportCluster,
} from "@/lib/content/free-report-cluster";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import { toolCount } from "@/lib/tools/catalog";

export function FreeReportSeoBody({
  variant = "report",
}: {
  variant?: "report" | "checker";
}) {
  const count = toolCount();
  const isChecker = variant === "checker";
  const heading = isChecker
    ? "Free SEO checker: full website problem report, then call for the fix"
    : "Free full SEO report: every problem listed, solution by phone";
  const intro = isChecker
    ? freeReportCluster.checkerIntro
    : freeReportCluster.reportIntro;

  return (
    <div className="ss-container space-y-16 py-14">
      <section className="max-w-3xl">
        <p className="ss-eyebrow">Free full report · call for solution</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {intro}
        </p>
        <p className="mt-3 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportSlogans.support} ShelfSEO is an SEO company and website
          agency in New York City serving local and nationwide businesses.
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
          What the free website SEO {isChecker ? "checker" : "report"} covers
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          The free report reads the public page and lists the problems it finds.
          Speed numbers appear only when Google PageSpeed returns a live result.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {freeReportCluster.checks.map((item) => (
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
            after you log in with your email. One email gets one free report for one website.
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

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Who this free SEO report is for
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {freeReportCluster.audiences.map((item) => (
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
          Why website SEO gaps cost you customers
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportCluster.whyGapsMatter.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          After you call — how ShelfSEO solves it
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {freeReportCluster.afterCall.map((item) => (
            <article key={item.t} className="ss-card p-5">
              <h3 className="text-base font-semibold tracking-tight">{item.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {item.d}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Free SEO report glossary
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          Plain definitions so the free report is useful even if you are new to
          SEO.
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {freeReportCluster.glossary.map((item) => (
            <div key={item.t} className="ss-card p-5">
              <dt className="font-semibold tracking-tight text-[var(--ss-ink)]">
                {item.t}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {item.d}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          NYC HQ · nationwide free report path
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportCluster.nycBlock}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {freeReportCluster.geoLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-[var(--ss-blue)] hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Industry SEO — run a free report, then get a fix plan
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          Same free full report. Industry pages explain how we fix problems for
          your type of business.
        </p>
        <ul className="mt-5 flex flex-wrap gap-3 text-sm">
          {freeReportCluster.industries.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex rounded-md border border-[var(--ss-border)] bg-white px-3 py-2 font-medium hover:border-[var(--ss-blue)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Guides that fill the free-report content gap
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {freeReportCluster.relatedGuides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="ss-card block p-5 transition-colors hover:border-[var(--ss-blue)]"
              >
                <span className="font-semibold tracking-tight text-[var(--ss-ink)]">
                  {guide.label}
                </span>
                <span className="mt-2 block text-sm text-[var(--ss-ink-soft)]">
                  {guide.blurb}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {isChecker ? (
        <section className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Free SEO checker vs free SEO report on ShelfSEO
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            Both give you a free full problem list. The{" "}
            <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
              free SEO checker
            </Link>{" "}
            page is for people searching a checker or website SEO audit online.
            The{" "}
            <Link href="/free-seo-report" className="font-semibold text-[var(--ss-blue)] hover:underline">
              free SEO report
            </Link>{" "}
            page is the primary report landing. Same tool, same call-for-solution
            path — different search intent covered so gaps do not send visitors
            to other sites.
          </p>
        </section>
      ) : (
        <section className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Looking for a free SEO checker instead?
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            Same free full problem report lives on our{" "}
            <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
              free SEO checker
            </Link>{" "}
            page if that is the phrase you searched. Either way: see problems
            free, call {companyContact.phone} for the solution.
          </p>
        </section>
      )}

      <section className="max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight">
          Free SEO report FAQ
        </h2>
        <dl className="mt-6 space-y-5">
          {expandedFreeReportFaqs.map((faq) => (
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
        <Link href="/learn/free-seo-report" className="hover:underline">
          How to read the report
        </Link>
        <Link href="/audit" className="hover:underline">
          SEO audit
        </Link>
        <Link href="/tools" className="hover:underline">
          SEO toolkit
        </Link>
        <Link href="/seo" className="hover:underline">
          SEO services
        </Link>
        <Link href="/websites" className="hover:underline">
          Websites
        </Link>
        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </nav>
    </div>
  );
}
