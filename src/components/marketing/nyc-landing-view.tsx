import Link from "next/link";
import { GeoFaq } from "@/components/marketing/geo-faq";
import { GeoServiceBand } from "@/components/marketing/geo-service-band";
import { LeadForm } from "@/components/marketing/lead-form";
import { PageHero } from "@/components/marketing/page-hero";
import type { NycLanding } from "@/lib/content/nyc-landings";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { breadcrumbJsonLd } from "@/lib/seo/site";
import { geoServiceFaqJsonLd } from "@/lib/seo/geo";

export function NycLandingView({ page }: { page: NycLanding }) {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations" },
      { name: page.title, path: page.path },
    ]),
    geoServiceFaqJsonLd(),
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="SEO in NYC · New York headquarters"
        title={page.headline}
        description={page.description}
        note={`HQ ${companyContact.addressLine}${hasLivePhone() ? ` · ${companyContact.phone}` : ""} · Serving NYC, New York, and nationwide.`}
        primaryCta={{ href: page.ctaHref, label: page.cta }}
        secondaryCta={{ href: "/contact#request-call", label: "Request an NYC call-back" }}
      >
        {hasLivePhone() ? (
          <p className="mt-4 text-sm text-white/60">
            Call{" "}
            <a className="font-semibold text-sky-300 hover:text-sky-200" href={companyContact.phoneHref}>
              {companyContact.phone}
            </a>{" "}
            · SEO company in New York City
          </p>
        ) : null}
      </PageHero>

      <GeoServiceBand active="nyc" compact />

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Who this is for</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.audience}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">NYC search behavior</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.behavior}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Local examples</h2>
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
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">What we deliver</h2>
          <ul className="mt-5 space-y-2">
            {page.services.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
              >
                {b}
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Pricing approach</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.pricing}</p>
          {page.path === "/queens-seo" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Queens SEO from this office
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                ShelfSEO does Queens SEO from {companyContact.addressLine}. Phone{" "}
                {companyContact.phone}. Email {companyContact.email}. A Queens
                business needs pages, Maps details, and site fixes so a nearby
                searcher can find the company and call. The first step is a free
                check of one public URL.
              </p>
              <div className="mt-5 space-y-4">
                <div className="ss-card p-5">
                  <h3 className="font-semibold text-[var(--ss-ink)]">Where is the Queens SEO office?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                    {companyContact.addressLine}. Phone {companyContact.phone}.
                    The same name, address, and phone should appear on the
                    website and on Google Business Profile.
                  </p>
                </div>
                <div className="ss-card p-5">
                  <h3 className="font-semibold text-[var(--ss-ink)]">How does a Queens business start?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                    Run the free SEO checker on one public URL. Then call if you
                    want the local pages, Maps details, or site fixes done.
                    Rankings are not guaranteed.
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  Same name, address, and phone on the site and on Google Business Profile.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  Service pages that say which Queens neighborhoods the business actually serves.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  A free check of one public URL before any paid local SEO work.
                </li>
              </ul>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                What Queens SEO work includes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                A Queens SEO company has to match the search a nearby customer
                actually types. That can be Queens, Jackson Heights, Astoria,
                Flushing, or Long Island City. The work starts with one public
                URL, then the pages, titles, and phone path that search needs.
                Local SEO starts at $750–$2,000. A Fix Sprint is $500–$1,500. A
                starter website starts at $1,000. Rankings are not guaranteed.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                The Google Business Profile for this office is still in
                verification. Until Google approves it, the website keeps the
                same name, address, and phone: ShelfSEO, {companyContact.addressLine},{" "}
                {companyContact.phone}.
              </p>
              <p className="mt-4 text-sm">
                <Link href="/seo-company-nyc" className="font-medium text-[var(--ss-blue)]">
                  SEO company NYC
                </Link>
                {" · "}
                <Link href="/jackson-heights-seo" className="font-medium text-[var(--ss-blue)]">
                  Jackson Heights SEO
                </Link>
                {" · "}
                <Link href="/astoria-seo" className="font-medium text-[var(--ss-blue)]">
                  Astoria SEO
                </Link>
                {" · "}
                <Link href="/long-island-city-seo" className="font-medium text-[var(--ss-blue)]">
                  Long Island City SEO
                </Link>
                {" · "}
                <Link href="/free-seo-checker" className="font-medium text-[var(--ss-blue)]">
                  Open the free SEO checker
                </Link>
                {" · "}
                <Link href="/google-business-profile-checklist" className="font-medium text-[var(--ss-blue)]">
                  Google Business Profile checklist
                </Link>
              </p>
            </>
          ) : null}
          {page.path === "/nyc-website-development" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Hire the website developer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                ShelfSEO builds NYC websites from {companyContact.addressLine}.
                A Starter site is up to 5 pages, from $1,000, with a contact
                form, click-to-call, and basic on-page SEO. Live work includes
                Stevdan Prints, Petshiwu, Petalswift, and JetAeris.
              </p>
              <p className="mt-4 text-sm">
                <Link href="/websites" className="font-medium text-[var(--ss-blue)]">
                  Website packages
                </Link>
                {" · "}
                <Link href="/websites/starter" className="font-medium text-[var(--ss-blue)]">
                  Starter from $1,000
                </Link>
                {" · "}
                <Link href="/hire-web-developer" className="font-medium text-[var(--ss-blue)]">
                  Hire a web developer
                </Link>
                {" · "}
                <Link href="/queens-website-design" className="font-medium text-[var(--ss-blue)]">
                  Queens website design
                </Link>
                {" · "}
                <Link href="/nyc-app-development" className="font-medium text-[var(--ss-blue)]">
                  NYC app developer
                </Link>
              </p>
            </>
          ) : null}
          {page.path === "/seo-for-nyc-law-firms" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                SEO company for lawyers in New York
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                ShelfSEO is an SEO company for lawyers in New York, working from{" "}
                {companyContact.addressLine}. Phone {companyContact.phone}. A
                useful firm page names the practice, the borough the firm
                serves, and the next step for a client. We do not promise a
                ranking, and we do not invent case results or reviews.
              </p>
              <div className="mt-5 space-y-4">
                <div className="ss-card p-5">
                  <h3 className="font-semibold text-[var(--ss-ink)]">
                    What should a New York lawyer look for in an SEO company?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                    Practice pages that match the searches clients actually use,
                    attorney bios that link to those pages, and a phone or
                    intake form that works on a phone. Ask for a written scope
                    before paid work starts.
                  </p>
                </div>
                <div className="ss-card p-5">
                  <h3 className="font-semibold text-[var(--ss-ink)]">
                    Do you guarantee rankings for law firm searches?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                    No. Directory sites already occupy many New York lawyer
                    results. We fix the firm’s own pages and technical issues.
                    Rankings depend on Google and on the competition.
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  One page per practice the firm actually handles.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  Attorney bios that link to those practice pages.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  A phone number and intake form that work on a phone.
                </li>
              </ul>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                How a New York firm should start
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                Start with the free SEO checker on the firm homepage or one
                practice page. The report covers that one URL. If the firm wants
                the practice pages, bios, and intake path fixed, call{" "}
                {companyContact.phone}. A Fix Sprint is $500–$1,500. Growth
                websites are scoped after the check. We do not publish invented
                case results, and we do not guarantee a place in lawyer searches.
              </p>
              <p className="mt-4 text-sm">
                <Link href="/industries/law-firms" className="font-medium text-[var(--ss-blue)]">
                  SEO and websites for law firms
                </Link>
                {" · "}
                <Link href="/seo-company-nyc" className="font-medium text-[var(--ss-blue)]">
                  SEO company NYC
                </Link>
                {" · "}
                <Link href="/midtown-seo" className="font-medium text-[var(--ss-blue)]">
                  Midtown SEO
                </Link>
                {" · "}
                <Link href="/seo-for-law-firms" className="font-medium text-[var(--ss-blue)]">
                  SEO for law firms nationwide
                </Link>
                {" · "}
                <Link href="/free-seo-checker" className="font-medium text-[var(--ss-blue)]">
                  Free SEO checker
                </Link>
              </p>
            </>
          ) : null}
          {page.path === "/manhattan-seo" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Manhattan areas this page covers
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                ShelfSEO does not keep a separate Manhattan storefront. The office
                is {companyContact.addressLine}. Phone {companyContact.phone}.
                These are the Manhattan and nearby areas where the search is
                usually specific, so the page has to be specific too.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/midtown-seo" className="font-semibold text-[var(--ss-blue)]">Midtown SEO</Link>
                  {" — "}law, finance, and consulting firms people compare before they call.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/upper-east-side-seo" className="font-semibold text-[var(--ss-blue)]">Upper East Side SEO</Link>
                  {" — "}practices people search by neighborhood and specialty, then call.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/upper-west-side-seo" className="font-semibold text-[var(--ss-blue)]">Upper West Side SEO</Link>
                  {" — "}neighborhood searches for practices and family services.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/tribeca-seo" className="font-semibold text-[var(--ss-blue)]">Tribeca SEO</Link>
                  {" — "}studios and firms whose brand is known and whose service is not.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/soho-seo" className="font-semibold text-[var(--ss-blue)]">SoHo SEO</Link>
                  {" — "}retail, studios, and hospitality searches that lead to a visit.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/chelsea-seo" className="font-semibold text-[var(--ss-blue)]">Chelsea SEO</Link>
                  {" — "}galleries, studios, clinics, and neighborhood services.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/west-village-seo" className="font-semibold text-[var(--ss-blue)]">West Village SEO</Link>
                  {" — "}nearby searches for practices, shops, and local services.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/financial-district-seo" className="font-semibold text-[var(--ss-blue)]">Financial District SEO</Link>
                  {" — "}finance and B2B searches that need the offer explained.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  <Link href="/brooklyn-heights-seo" className="font-semibold text-[var(--ss-blue)]">Brooklyn Heights SEO</Link>
                  {" — "}a Brooklyn neighborhood, linked with{" "}
                  <Link href="/brooklyn-seo" className="font-medium text-[var(--ss-blue)]">
                    Brooklyn SEO
                  </Link>
                  .
                </li>
              </ul>
              <p className="mt-4 text-sm">
                <Link href="/free-seo-checker" className="font-medium text-[var(--ss-blue)]">
                  Open the free SEO checker
                </Link>
                {" · "}
                <Link href="/manhattan-website-design" className="font-medium text-[var(--ss-blue)]">
                  Manhattan website design
                </Link>
                {" · "}
                <Link href="/midtown-website-design" className="font-medium text-[var(--ss-blue)]">
                  Midtown website design
                </Link>
                {" · "}
                <Link href="/queens-seo" className="font-medium text-[var(--ss-blue)]">
                  Queens SEO
                </Link>
              </p>
            </>
          ) : null}
          {page.path === "/brooklyn-seo" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Brooklyn Heights
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                Brooklyn Heights searches often name the neighborhood and a
                profession. That page stays with Brooklyn SEO. It is not a
                Manhattan neighborhood page.
              </p>
              <p className="mt-4 text-sm">
                <Link href="/brooklyn-heights-seo" className="font-medium text-[var(--ss-blue)]">
                  Brooklyn Heights SEO
                </Link>
              </p>
            </>
          ) : null}
          {page.path === "/nyc-seo-agency" ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Why SEO customers pick ShelfSEO
              </h2>
              <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  SEO, website development, and application development from one NYC team.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  Free digital SEO report — see the problems before you buy a retainer.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  Built for NYC/NY density: borough pages, Maps, Fix Sprints, Detected → Verified.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  Clear prices: Fix Sprint $500–$1,500 · Local SEO from $750 · websites from $1,000 · apps from $8,000.
                </li>
                <li className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                  Queens HQ — compete as a real NYC SEO company, not a faceless national call center.
                </li>
              </ul>
            </>
          ) : null}
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">NYC · New York · Nationwide</h2>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            <li>
              <Link href="/nyc-seo-agency" className="font-medium text-[var(--ss-blue)]">
                SEO in NYC
              </Link>
            </li>
            <li>
              <Link href="/seo-company-nyc" className="font-medium text-[var(--ss-blue)]">
                NYC SEO company
              </Link>
            </li>
            <li>
              <Link href="/free-seo-checker" className="font-medium text-[var(--ss-blue)]">
                Free SEO checker
              </Link>
            </li>
            <li>
              <Link href="/seo/new-york" className="font-medium text-[var(--ss-blue)]">
                New York SEO
              </Link>
            </li>
            <li>
              <Link href="/national-seo" className="font-medium text-[var(--ss-blue)]">
                Nationwide SEO
              </Link>
            </li>
            <li>
              <Link href="/usa-seo-services" className="font-medium text-[var(--ss-blue)]">
                USA SEO services
              </Link>
            </li>
            <li>
              <Link href="/locations" className="font-medium text-[var(--ss-blue)]">
                All locations
              </Link>
            </li>
          </ul>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Start here</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Fastest path for SEO customers: free report, then a call-back.
            {hasLivePhone() ? (
              <>
                {" "}
                Or call{" "}
                <a className="font-semibold text-[var(--ss-blue)]" href={companyContact.phoneHref}>
                  {companyContact.phone}
                </a>
                .
              </>
            ) : null}
          </p>
          <Link
            href="/free-seo-checker"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
          >
            Get a free SEO report
          </Link>
          <div className="mt-5">
            <LeadForm
              path="seo"
              intent={page.path}
              submitLabel="Request a call-back"
              defaultLocation="New York"
              defaultState="NY"
              stayOnSuccess
            />
          </div>
        </aside>
      </section>
      <GeoFaq />
    </div>
  );
}
