import Link from "next/link";
import { CallRequestForm } from "@/components/marketing/call-request-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import type { CommercialLanding } from "@/lib/content/commercial-landings";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { breadcrumbJsonLd } from "@/lib/seo/site";

const relatedNames: Record<string, string> = {
  "/nyc-seo-agency": "NYC SEO agency",
  "/queens-seo": "Queens SEO",
  "/manhattan-seo": "Manhattan SEO",
  "/brooklyn-seo": "Brooklyn SEO",
  "/seo-for-nyc-law-firms": "SEO for NYC law firms",
  "/local-seo-nyc": "Local SEO NYC",
  "/free-seo-checker": "Free SEO checker",
  "/nyc-website-development": "NYC website developer",
  "/nyc-app-development": "NYC app developer",
  "/hire-web-developer": "Hire a web developer",
  "/hire-app-developer": "Hire an app developer",
  "/mobile-app-development": "App developer",
  "/mobile-apps": "App packages",
  "/websites": "Website packages",
  "/custom-web-app-development": "Custom web app development",
  "/contact": "Contact",
  "/manhattan-website-design": "Manhattan website design",
  "/manhattan-website-development": "Manhattan website development",
  "/website-design-nyc": "Website design NYC",
  "/midtown-website-design": "Midtown website design",
  "/midtown-seo": "Midtown SEO",
  "/upper-east-side-website-design": "Upper East Side website design",
  "/upper-east-side-seo": "Upper East Side SEO",
  "/upper-west-side-website-design": "Upper West Side website design",
  "/upper-west-side-seo": "Upper West Side SEO",
  "/tribeca-website-design": "Tribeca website design",
  "/tribeca-seo": "Tribeca SEO",
  "/soho-website-design": "SoHo website design",
  "/soho-seo": "SoHo SEO",
  "/chelsea-website-design": "Chelsea website design",
  "/chelsea-seo": "Chelsea SEO",
  "/west-village-website-design": "West Village website design",
  "/west-village-seo": "West Village SEO",
  "/financial-district-website-design": "Financial District website design",
  "/financial-district-seo": "Financial District SEO",
  "/brooklyn-heights-website-design": "Brooklyn Heights website design",
  "/brooklyn-heights-seo": "Brooklyn Heights SEO",
  "/brooklyn-website-design": "Brooklyn website design",
  "/hire-seo-agency": "Hire an SEO agency",
  "/seo-fix-sprint": "SEO Fix Sprint",
  "/pricing": "Pricing",
};

function relatedLabel(href: string) {
  if (relatedNames[href]) return relatedNames[href];
  return href
    .replace(/^\//, "")
    .split("/")
    .pop()!
    .split("-")
    .map((word) => {
      if (["seo", "nyc", "usa", "ai"].includes(word)) return word.toUpperCase();
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export function CommercialLandingView({ page }: { page: CommercialLanding }) {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/seo" },
      { name: page.title, path: page.path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.title,
      description: page.description,
      url: `https://www.shelfseo.com${page.path}`,
      provider: {
        "@type": "Organization",
        name: "ShelfSEO",
        telephone: "+19174605550",
        address: {
          "@type": "PostalAddress",
          streetAddress: companyContact.streetAddress,
          addressLocality: companyContact.addressLocality,
          addressRegion: companyContact.addressRegion,
          postalCode: companyContact.postalCode,
          addressCountry: "US",
        },
      },
      areaServed: ["New York City", "New York", "United States"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
            <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
            <span className="font-mono text-[10px] text-white/35">×</span>
            <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
          </div>
          <p className="ss-eyebrow">{page.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {page.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{page.description}</p>
          <p className="mt-3 text-sm font-medium text-[var(--ss-ink)]">
            {companyContact.responseTime}
            {hasLivePhone() ? ` · ${companyContact.phone}` : ""}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={
                page.intent === "apps"
                  ? "/contact?intent=app-development#request-call"
                  : page.intent === "websites" || page.intent === "ecommerce"
                    ? "/contact?intent=website-starter#request-call"
                    : "/contact#request-call"
              }
              className="ss-cta ss-cta-solid rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              We&apos;ll call you
            </Link>
            <Link
              href={
                page.intent === "apps"
                  ? "/mobile-apps"
                  : page.intent === "websites"
                    ? "/websites/starter"
                    : "/free-seo-checker"
              }
              className="ss-cta rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              {page.intent === "apps"
                ? "View app packages"
                : page.intent === "websites"
                  ? "Website from $1,000"
                  : "Free SEO checker"}
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What you get</h2>
          <ul className="mt-5 space-y-2">
            {page.bullets.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
              >
                {b}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Why this page exists</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{page.context}</p>
          {page.path === "/jackson-heights-seo" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                SEO from the Jackson Heights office
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                ShelfSEO is at {companyContact.addressLine}. Phone{" "}
                {companyContact.phone}. A local business can start with the free
                checker on one website. The check lists page problems and
                estimated Google figures. It does not promise a ranking.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)]">
                    Free SEO checker
                  </Link>
                  {" — "}one email, one website, 4 free checks in 30 days.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/queens-seo" className="font-semibold text-[var(--ss-blue)]">
                    Queens SEO
                  </Link>
                  {" — "}the borough page for Queens searches.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/seo-company-nyc" className="font-semibold text-[var(--ss-blue)]">
                    SEO company NYC
                  </Link>
                  {" — "}the city page when the search says New York City.
                </li>
              </ul>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                What a Jackson Heights business can hire
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                Fix Sprints start at $500–$1,500. Local SEO starts at
                $750–$2,000. Websites start at $1,000. Apps start at $8,000.
                The office address and phone on this page should match the
                Google Business Profile. We do not publish invented reviews.
              </p>
            </>
          ) : null}
          {page.path === "/seo-company-nyc" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                SEO company NYC from this office
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                ShelfSEO is an SEO company in NYC. The office is{" "}
                {companyContact.addressLine}. Phone {companyContact.phone}.
                Start with a free check of one website, then call if you want
                the titles, pages, or technical fixes done.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)]">
                    SEO checker online
                  </Link>
                  {" — "}one email, one website, 4 free checks in 30 days.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/queens-seo" className="font-semibold text-[var(--ss-blue)]">
                    Queens SEO
                  </Link>
                  {" — "}the borough of the Jackson Heights office.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/seo-for-nyc-law-firms" className="font-semibold text-[var(--ss-blue)]">
                    SEO company for lawyers in New York
                  </Link>
                  {" — "}practice pages and a clear intake path.
                </li>
              </ul>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                What to expect from an SEO company in NYC
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                An NYC SEO company should name its office, publish starting
                prices, and show the work it can verify. ShelfSEO works from{" "}
                {companyContact.addressLine}. Phone {companyContact.phone}.
                There is no separate Manhattan office. The free checker covers
                one website. Paid work starts with a Fix Sprint at
                $500–$1,500 or local SEO at $750–$2,000. Websites start at
                $1,000. Apps start at $8,000. Rankings are not guaranteed.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                Use this page when the search is “SEO company NYC.” Use the
                Queens page for Queens searches, and the law firm page when the
                search names lawyers in New York.
              </p>
            </>
          ) : null}
          {page.path === "/manhattan-website-design" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Manhattan and nearby website pages
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                ShelfSEO does not keep a Manhattan storefront. The office is{" "}
                {companyContact.addressLine}. These pages cover website searches
                that name a neighborhood.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {[
                  ["/midtown-website-design", "Midtown website design"],
                  ["/upper-east-side-website-design", "Upper East Side website design"],
                  ["/upper-west-side-website-design", "Upper West Side website design"],
                  ["/tribeca-website-design", "Tribeca website design"],
                  ["/soho-website-design", "SoHo website design"],
                  ["/chelsea-website-design", "Chelsea website design"],
                  ["/west-village-website-design", "West Village website design"],
                  ["/financial-district-website-design", "Financial District website design"],
                  ["/brooklyn-heights-website-design", "Brooklyn Heights website design"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="flex min-h-11 items-center rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 font-semibold text-[var(--ss-blue)]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Patterns we see</h2>
          <ul className="mt-5 space-y-2">
            {page.examples.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm text-[var(--ss-ink-soft)]"
              >
                {b}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Pricing</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.pricing}</p>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-5 space-y-4">
            {page.faqs.map((f) => (
              <div key={f.q} className="ss-card p-5">
                <h3 className="font-semibold text-[var(--ss-ink)]">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{f.a}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Related</h2>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            {page.related.map((href) => (
              <li key={href}>
                <Link href={href} className="font-medium text-[var(--ss-blue)]">
                  {relatedLabel(href)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/commercial-seo-websites" className="font-medium text-[var(--ss-blue)]">
                All commercial pages
              </Link>
            </li>
          </ul>
        </div>

        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold tracking-tight">We&apos;ll call you</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Name + phone. Usually within minutes on weekdays (ET).
          </p>
          <div className="mt-5">
            <CallRequestForm intent={page.path} compact submitLabel="We'll call you" />
          </div>
        </aside>
      </section>
    </MarketingShell>
  );
}
