import Link from "next/link";
import { GeoFaq } from "@/components/marketing/geo-faq";
import { GeoServiceBand } from "@/components/marketing/geo-service-band";
import { LeadForm } from "@/components/marketing/lead-form";
import { PageHero } from "@/components/marketing/page-hero";
import type { NationalLanding } from "@/lib/content/national-landings";
import { appAdjacentPortfolioProof } from "@/lib/content/app-delivery-patterns";
import { caseStudies } from "@/lib/content/case-studies";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { geoServiceFaqJsonLd } from "@/lib/seo/geo";
import { breadcrumbJsonLd } from "@/lib/seo/site";

const nationalProof = caseStudies.filter((study) =>
  ["jetaeris-national-charter", "petshiwu-ecommerce", "stevdan-prints"].includes(study.slug),
);

const websiteProof = caseStudies.filter((study) =>
  [
    "stevdan-prints",
    "petshiwu-ecommerce",
    "petalswift-nyc-local",
    "jetaeris-national-charter",
  ].includes(study.slug),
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

const websiteDeliverySteps = [
  {
    label: "Week 1",
    body: "Discovery, IA, keyword map, and written scope with pages, stack, and acceptance criteria.",
  },
  {
    label: "Build",
    body: "Design + development on staging — mobile CTAs, forms, analytics, SEO foundations.",
  },
  {
    label: "Launch",
    body: "QA, redirects if redesigning, go-live, Search Console/sitemap, and optional Fix Sprint.",
  },
];

const appDeliverySteps = [
  {
    label: "Discovery",
    body: "Product goals, MVP boundaries, stack recommendation, and fixed-scope estimate.",
  },
  {
    label: "Build",
    body: "Design system, core flows, API/admin, and weekly demos against the written scope.",
  },
  {
    label: "Ship",
    body: "QA, store submission support, ownership handoff, and optional website + SEO beside the app.",
  },
];

export function NationalLandingView({
  page,
  showBuildCue = false,
}: {
  page: NationalLanding;
  showBuildCue?: boolean;
}) {
  const isAppPath =
    page.path.includes("app-development") || page.path.includes("mobile-app");
  const isWebsitePath =
    !isAppPath &&
    (page.path.includes("website") ||
      page.path.includes("web-design") ||
      page.path === "/website-development" ||
      page.path === "/usa-website-development");
  const isNewYork = page.path === "/seo/new-york" || page.path.includes("new-york");
  const isCitySeo = /^\/seo\/[a-z0-9-]+$/.test(page.path) && !isNewYork;
  const isNationwide =
    page.path === "/national-seo" ||
    page.path === "/usa-seo-services" ||
    page.path === "/multi-location-seo" ||
    page.path === "/how-we-rank-nationwide" ||
    isCitySeo;
  const isBuildNationwide = isWebsitePath || isAppPath;
  const active = isNewYork ? "ny" : isNationwide || isBuildNationwide ? "nationwide" : undefined;
  const showGeo = Boolean(active);
  const showNationalProof = isNationwide && !isBuildNationwide;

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
            ? "New York SEO company · Jackson Heights office"
            : isCitySeo
              ? "SEO from the Jackson Heights office"
              : isNationwide
                ? "Nationwide SEO · Jackson Heights office"
                : "Nationwide U.S. · Jackson Heights office"
        }
        title={page.headline}
        description={page.description}
        note={`ShelfSEO office: 37-68 74th St, Jackson Heights, NY 11372.${hasLivePhone() ? ` · ${companyContact.phone}` : ""}`}
        showBuildCue={showBuildCue || isWebsitePath}
        primaryCta={{ href: page.ctaHref, label: page.ctaLabel }}
        secondaryCta={{ href: "/free-seo-checker", label: "Free SEO checker" }}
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
          {showNationalProof ? (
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
          {isWebsitePath ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                Nationwide website proof (live builds)
              </h2>
              <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
                Real ShelfSEO websites shipping for U.S. buyers — ecommerce, national brand, and local
                acquisition. Delivery evidence only; no invented traffic lifts.
              </p>
              <ul className="mt-5 space-y-3">
                {websiteProof.map((study) => (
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
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">How a website ships</h2>
              <ol className="mt-5 space-y-3">
                {websiteDeliverySteps.map((step) => (
                  <li
                    key={step.label}
                    className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-[var(--ss-ink)]">{step.label}.</span>{" "}
                    <span className="text-[var(--ss-ink-soft)]">{step.body}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          {isAppPath ? (
            <>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                App / software proof we can stand behind
              </h2>
              <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
                We do not invent App Store case studies. These are live ShelfSEO software surfaces —
                the same class of work as internal apps and commerce platforms.
              </p>
              <ul className="mt-5 space-y-3">
                {appAdjacentPortfolioProof.map((item) => (
                  <li
                    key={item.href}
                    className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold tracking-tight">{item.title}</p>
                      <Link href={item.href} className="text-sm font-medium text-[var(--ss-blue)]">
                        Portfolio →
                      </Link>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[var(--ss-teal)]">{item.kind}</p>
                    <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.detail}</p>
                  </li>
                ))}
              </ul>
              <h2 className="mt-10 text-2xl font-semibold tracking-tight">How an app ships</h2>
              <ol className="mt-5 space-y-3">
                {appDeliverySteps.map((step) => (
                  <li
                    key={step.label}
                    className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-[var(--ss-ink)]">{step.label}.</span>{" "}
                    <span className="text-[var(--ss-ink-soft)]">{step.body}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Related pages</h2>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            <li>
              <Link href="/locations" className="font-medium text-[var(--ss-blue)]">
                NYC · NY · Nationwide
              </Link>
            </li>
            {isWebsitePath || isAppPath ? (
              <>
                <li>
                  <Link href="/websites" className="font-medium text-[var(--ss-blue)]">
                    Website packages
                  </Link>
                </li>
                <li>
                  <Link href="/mobile-apps" className="font-medium text-[var(--ss-blue)]">
                    App packages
                  </Link>
                </li>
                <li>
                  <Link href="/software-development" className="font-medium text-[var(--ss-blue)]">
                    Custom software
                  </Link>
                </li>
                <li>
                  <Link href="/hire-web-developer" className="font-medium text-[var(--ss-blue)]">
                    Hire a web developer
                  </Link>
                </li>
                <li>
                  <Link href="/usa-website-development" className="font-medium text-[var(--ss-blue)]">
                    USA website development
                  </Link>
                </li>
                <li>
                  <Link href="/usa-app-development" className="font-medium text-[var(--ss-blue)]">
                    USA app development
                  </Link>
                </li>
              </>
            ) : (
              <>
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
                  <Link href="/how-we-rank-nationwide" className="font-medium text-[var(--ss-blue)]">
                    How we rank nationwide
                  </Link>
                </li>
                <li>
                  <Link href="/hire-seo-agency" className="font-medium text-[var(--ss-blue)]">
                    Hire SEO agency
                  </Link>
                </li>
                <li>
                  <Link href="/multi-location-seo" className="font-medium text-[var(--ss-blue)]">
                    Multi-location SEO
                  </Link>
                </li>
                <li>
                  <Link href="/nyc-seo-agency" className="font-medium text-[var(--ss-blue)]">
                    SEO in NYC
                  </Link>
                </li>
                <li>
                  <Link href="/seo/new-york" className="font-medium text-[var(--ss-blue)]">
                    New York SEO
                  </Link>
                </li>
                <li>
                  <Link href="/free-seo-checker" className="font-medium text-[var(--ss-blue)]">
                    Free SEO checker
                  </Link>
                </li>
                <li>
                  <Link href="/seo" className="font-medium text-[var(--ss-blue)]">
                    SEO services
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold tracking-tight">Start nationwide</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Free SEO checker first — then a national call-back for market rollout.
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
          <Link
            href="/free-seo-checker"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
          >
            Get a free SEO report
          </Link>
          <div className="mt-5">
            <LeadForm
              path={page.formPath}
              intent={page.path}
              submitLabel="Request a national call-back"
              compact
              stayOnSuccess
            />
          </div>
        </aside>
      </section>
      {showGeo ? <GeoFaq /> : null}
    </>
  );
}
