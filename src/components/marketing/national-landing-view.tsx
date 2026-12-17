import Link from "next/link";
import { GeoFaq } from "@/components/marketing/geo-faq";
import { GeoServiceBand } from "@/components/marketing/geo-service-band";
import { LeadForm } from "@/components/marketing/lead-form";
import { PageHero } from "@/components/marketing/page-hero";
import type { NationalLanding } from "@/lib/content/national-landings";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { geoServiceFaqJsonLd } from "@/lib/seo/geo";
import { breadcrumbJsonLd } from "@/lib/seo/site";

export function NationalLandingView({
  page,
  showBuildCue = false,
}: {
  page: NationalLanding;
  showBuildCue?: boolean;
}) {
  const isWebsitePath =
    page.path.includes("website") ||
    page.path.includes("web-design") ||
    page.path.includes("development");
  const isNewYork = page.path === "/seo/new-york" || page.path.includes("new-york");
  const isNationwide =
    page.path === "/national-seo" ||
    page.path === "/usa-seo-services" ||
    page.path === "/multi-location-seo";
  const active = isNewYork ? "ny" : isNationwide ? "nationwide" : undefined;
  const showGeo = Boolean(active) || isWebsitePath;

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations" },
      { name: page.title, path: page.path },
    ]),
    ...(showGeo ? [geoServiceFaqJsonLd()] : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={
          isNewYork
            ? "New York SEO company · NYC headquarters"
            : isNationwide
              ? "Nationwide SEO company · NYC headquarters"
              : "Nationwide U.S. · NYC headquarters"
        }
        title={page.headline}
        description={page.description}
        note={`NYC-based team serving businesses nationwide.${hasLivePhone() ? ` · ${companyContact.phone}` : ""}`}
        showBuildCue={showBuildCue || isWebsitePath}
        primaryCta={{ href: page.ctaHref, label: page.ctaLabel }}
        secondaryCta={{ href: "/contact#website-seo-form", label: "Contact form" }}
      />
      {showGeo ? <GeoServiceBand active={active} compact /> : null}
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Service details</h2>
          <ul className="mt-5 space-y-2">
            {page.serviceDetails.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
              >
                {b}
              </li>
            ))}
          </ul>
          {page.examples.length > 0 ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Local examples and patterns
              </h2>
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
            </>
          ) : null}
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">
            Search behavior and market context
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            {page.localContext}
          </p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Scope and pricing</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.pricing}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Related pages</h2>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            <li>
              <Link href="/locations" className="font-medium text-[var(--ss-blue)]">
                NYC · NY · Nationwide
              </Link>
            </li>
            <li>
              <Link href="/nyc-seo-agency" className="font-medium text-[var(--ss-blue)]">
                NYC SEO company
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
              <Link href="/seo/local-seo" className="font-medium text-[var(--ss-blue)]">
                Local SEO
              </Link>
            </li>
            <li>
              <Link href="/seo" className="font-medium text-[var(--ss-blue)]">
                SEO services
              </Link>
            </li>
          </ul>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold tracking-tight">Start with a review</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Share your site and goals. We respond with next steps and scope options.
            {hasLivePhone() ? (
              <>
                {" "}
                Call{" "}
                <a className="font-semibold text-[var(--ss-blue)]" href={companyContact.phoneHref}>
                  {companyContact.phone}
                </a>
                .
              </>
            ) : null}
          </p>
          <div className="mt-5">
            <LeadForm
              path={page.formPath}
              intent={page.path}
              submitLabel="Request a review"
              compact
            />
          </div>
        </aside>
      </section>
      {showGeo ? <GeoFaq /> : null}
    </>
  );
}
