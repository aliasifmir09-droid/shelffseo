import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import type { NycAreaPage } from "@/lib/content/nyc-area-pages";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo/site";

export function NycAreaView({ page }: { page: NycAreaPage }) {
  const parent =
    page.path === "/brooklyn-heights-seo"
      ? { name: "Brooklyn SEO", path: "/brooklyn-seo" }
      : { name: "Manhattan SEO", path: "/manhattan-seo" };
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      parent,
      { name: page.name, path: page.path },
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
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.headline,
      url: absoluteUrl(page.path),
      description: page.description,
      about: page.name,
    },
  ];

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={`${page.name} SEO · New York`}
        title={page.headline}
        description={page.description}
        note={`ShelfSEO office: ${companyContact.addressLine}${hasLivePhone() ? ` · ${companyContact.phone}` : ""}. We do not list a separate ${page.name} office.`}
        primaryCta={{ href: "/free-seo-checker", label: "Check one website free" }}
        secondaryCta={{ href: "/contact#request-call", label: "Request a call-back" }}
      />
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Who this page is for</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{page.who}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">How people search in {page.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{page.search}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">What the page has to show</h2>
            <ul className="mt-4 space-y-2">
              {page.mustShow.map((item) => (
                <li key={item} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Problems we look for</h2>
            <ul className="mt-4 space-y-2">
              {page.examples.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm text-[var(--ss-ink-soft)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Work on this page’s searches</h2>
            <ul className="mt-4 space-y-2">
              {page.work.map((item) => (
                <li key={item} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
              Free SEO checker first. Fix Sprint $500–$1,500. Local SEO $750–$2,000. No ranking guarantee.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Questions</h2>
            <div className="mt-4 space-y-3">
              {page.faqs.map((faq) => (
                <div key={faq.q} className="ss-card p-5">
                  <h3 className="font-semibold">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Nearby pages</h2>
            <ul className="mt-4 flex flex-wrap gap-3 text-sm">
              {page.nearby.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-medium text-[var(--ss-blue)]">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/free-seo-checker" className="font-medium text-[var(--ss-blue)]">
                  Free SEO checker
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Start with one URL</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            One email covers one website and 4 free checks in 30 days. Then call {companyContact.phone} if you want the fixes.
          </p>
          <Link
            href="/free-seo-checker"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
          >
            Open the free SEO checker
          </Link>
          <div className="mt-5">
            <LeadForm
              path="seo"
              intent={page.path}
              submitLabel="Request a call-back"
              defaultLocation={page.name}
              defaultState="NY"
              stayOnSuccess
            />
          </div>
        </aside>
      </section>
    </MarketingShell>
  );
}
