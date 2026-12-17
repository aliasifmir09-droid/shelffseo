import Link from "next/link";
import { GeoFaq } from "@/components/marketing/geo-faq";
import { GeoServiceBand } from "@/components/marketing/geo-service-band";
import { LeadForm } from "@/components/marketing/lead-form";
import { PageHero } from "@/components/marketing/page-hero";
import type { NationalLanding } from "@/lib/content/national-landings";
import { caseStudies } from "@/lib/content/case-studies";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { geoServiceFaqJsonLd } from "@/lib/seo/geo";
import { breadcrumbJsonLd } from "@/lib/seo/site";

const nationalProof = caseStudies.filter((study) =>
  ["jetaeris-national-charter", "petshiwu-ecommerce", "stevdan-prints"].includes(study.slug),
);

const first90Days = [
  {
    label: "Days 1–30",
    body: "Baseline crawl, keyword/market map, technical blockers, and a prioritized fix list with owners.",
  },
  {
    label: "Days 31–60",
    body: "Ship highest-ROI template and content fixes, tighten internal links, and set reporting definitions.",
  },
  {
    label: "Days 61–90",
    body: "Re-scan what changed, expand winning topics/markets, and lock the monthly operating cadence.",
  },
];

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
        secondaryCta={{ href: "/contact#request-call", label: "We'll call you" }}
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
          {isNationwide ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                National delivery proof (live properties)
              </h2>
              <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
                These are real ShelfSEO-built properties with nationwide or multi-market architecture.
                We publish delivery evidence and live links — not invented ranking or revenue lifts.
              </p>
              <ul className="mt-5 space-y-3">
                {nationalProof.map((study) => (
                  <li
                    key={study.slug}
                    className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold tracking-tight">{study.client}</p>
                      <Link
                        href={`/case-studies/${study.slug}`}
                        className="text-sm font-medium text-[var(--ss-blue)]"
                      >
                        Case study →
                      </Link>
                    </div>
                    <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{study.evidence[0]}</p>
                    <p className="mt-1 text-xs text-[var(--ss-ink-soft)]">{study.platform}</p>
                  </li>
                ))}
              </ul>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                First 90 days
              </h2>
              <ol className="mt-5 space-y-3">
                {first90Days.map((step) => (
                  <li
                    key={step.label}
                    className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-[var(--ss-ink)]">{step.label}.</span>{" "}
                    <span className="text-[var(--ss-ink-soft)]">{step.body}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">
                Outcomes measured: indexable commercial pages shipped, technical blockers cleared,
                qualified lead paths improved, and Detected → Verified change reports. Traffic and
                revenue deltas are shared when clients approve measurement windows.
              </p>
            </>
          ) : null}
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
