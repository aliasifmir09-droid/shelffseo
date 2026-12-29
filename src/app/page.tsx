import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { VisibilityObservatory } from "@/components/marketing/visibility-observatory";
import { IntentMarquee } from "@/components/marketing/intent-marquee";
import { SiteCheckBand } from "@/components/marketing/site-check-band";
import { HomeServices } from "@/components/marketing/home-services";
import { MotionReveal } from "@/components/marketing/motion-reveal";
import { ProofStrip } from "@/components/marketing/proof-strip";
import { BuyerPaths } from "@/components/marketing/buyer-paths";
import { NationwideTechBand } from "@/components/marketing/nationwide-tech-band";
import { DigitalPresence } from "@/components/marketing/digital-presence";
import { MethodSequencer } from "@/components/marketing/method-sequencer";
import { MobileActionBar } from "@/components/marketing/mobile-action-bar";
import { company } from "@/lib/content/company";
import { caseStudies, getCaseStudy } from "@/lib/content/case-studies";
import { toolCount } from "@/lib/tools/catalog";
import { pageMetadata } from "@/lib/seo/site";

const toolkitCount = toolCount();

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "ShelfSEO — SEO company in Jackson Heights, NYC",
  description:
    "SEO company at 37-68 74th St, Jackson Heights. Free website check, Fix Sprints, websites from $1,000. Call (917) 460-5550.",
});

const premiumMetrics = [
  { value: "5 pages", label: "Starter website scope" },
  { value: "7–10 days", label: "Typical starter delivery" },
  { value: "$1,000", label: "Website entry point" },
  { value: "Google + AI", label: "Visibility focus" },
];

const featuredWork = [
  {
    slug: "petalswift-nyc-local",
    name: "Petalswift",
    industry: "Local flower delivery",
    role: "Local SEO website",
    idea:
      "A local flower delivery brand redesigned around same-day search intent, clear order cutoffs, and expansion-ready city pages.",
    accent: "#2563EB",
    shipped: "Same-day NYC intent + delivery rules on the primary landing experience",
    screenshot: "/portfolio/petalswift-desktop.jpg",
  },
  {
    slug: "stevdan-prints",
    name: "Stevdan Prints",
    industry: "Print ecommerce",
    role: "Ecommerce website",
    idea:
      "A Hicksville print facility given a live-priced nationwide storefront — artwork upload, checkout, and SEO product paths.",
    accent: "#0B1220",
    shipped: "Live quantity pricing, artwork upload, and checkout for U.S. shipping",
    screenshot: "/portfolio/stevdan-desktop.jpg",
  },
  {
    slug: "jetaeris-national-charter",
    name: "JetAeris",
    industry: "Private aviation",
    role: "National website + SEO structure",
    idea:
      "A USA charter brand with trip-first quote intake, route and city SEO surfaces, and calm high-ticket trust.",
    accent: "#1D4ED8",
    shipped: "Trip quote funnel with route and city SEO architecture",
    screenshot: "/portfolio/jetaeris-desktop.jpg",
  },
  {
    slug: "petshiwu-ecommerce",
    name: "Petshiwu",
    industry: "Pet ecommerce",
    role: "Ecommerce platform",
    idea:
      "A full pet commerce stack — catalog, admin, nationwide delivery messaging, and growth-ready category SEO.",
    accent: "#0F766E",
    shipped: "Storefront + admin platform with nationwide delivery positioning",
    screenshot: "/portfolio/petshiwu-desktop.jpg",
  },
];

export default function HomePage() {
  return (
    <MarketingShell>
      <div className="ss-mobile-home">
      <DigitalPresence />
      <MobileActionBar />

      {/* Opening — immersive Visibility Observatory (agent stage) */}
      <VisibilityObservatory
        headline={company.heroHeadline}
        subheadline={company.heroSubheadline}
      />

      {/* Mobile sales path: convert early, then proof */}
      <SiteCheckBand toolCount={toolkitCount} />
      <ProofStrip />
      <BuyerPaths />

      <div id="how-it-works" className="ss-home-desktop-only scroll-mt-20">
        <NationwideTechBand />
      </div>

      <div className="ss-home-desktop-only">
        <IntentMarquee />
      </div>

      {/* Identity */}
      <section className="ss-home-desktop-only ss-dev-rail ss-identity-digital border-b border-[var(--ss-border)]">
        <div className="ss-container relative z-10 py-20 sm:py-28">
          <MotionReveal>
            <div className="ss-identity-line mb-6" />
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="ss-dev-chip">
                <strong>services</strong> SEO · websites · apps
              </span>
              <span className="ss-dev-chip">
                <strong>proof</strong> NYC + New York
              </span>
              <span className="ss-dev-chip">
                <strong>scale</strong> nationwide U.S.
              </span>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ss-ink-soft)]">
              ShelfSEO · SEO, websites, and apps · Jackson Heights HQ
            </p>
            <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">
              <span className="sm:hidden">SEO, websites, and apps from NYC.</span>
              <span className="hidden sm:inline">
                SEO, website development, and applications for businesses across the U.S.
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-[var(--ss-ink-soft)] sm:text-lg">
              <span className="sm:hidden">
                SEO reports, websites from $1,000, and apps from $8,000.
              </span>
              <span className="hidden sm:inline">
                ShelfSEO provides SEO, website development, and application development for New York
                and U.S. businesses. Start with a free report, a website from $1,000, or an app from
                $8,000.
              </span>
            </p>
            <div className="ss-identity-telemetry mt-8 grid max-w-2xl gap-2 sm:grid-cols-3">
              {[
                { k: "MODE", v: "Detected → Verified" },
                { k: "PROOF", v: "NYC + New York" },
                { k: "SCALE", v: "Nationwide U.S." },
              ].map((item) => (
                <div key={item.k} className="ss-identity-tel-card rounded-xl border border-[var(--ss-border)] bg-white/70 px-3 py-3 backdrop-blur">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                    {item.k}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{item.v}</p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Selected work — large editorial cards (desktop; proof strip covers mobile) */}
      <section className="ss-home-desktop-only border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="ss-eyebrow">Selected work</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Real projects with a clear before and after.
              </h2>
            </div>
            <Link href="/portfolio" className="text-sm font-semibold text-[var(--ss-blue)]">
              View all work →
            </Link>
          </div>

          <div className="mt-14 space-y-8">
            {featuredWork.map((project, index) => {
              const study = getCaseStudy(project.slug);
              const host = study?.url
                ? study.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
                : "";
              const large = index % 2 === 0;
              return (
                <MotionReveal
                  key={project.slug}
                  as="article"
                  delayMs={index * 80}
                  className={`ss-work-card overflow-hidden rounded-[1.25rem] border border-[var(--ss-border)] bg-white shadow-[var(--ss-shadow)] ${
                    index > 0 ? "ss-home-desktop-only" : ""
                  } ${
                    large ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : "lg:grid lg:grid-cols-[1fr_1.35fr]"
                  }`}
                >
                  <div
                    className={`ss-work-stage relative min-h-[300px] overflow-hidden sm:min-h-[380px] ${
                      large ? "" : "lg:order-2"
                    }`}
                    style={{
                      background: `linear-gradient(155deg, ${project.accent} 0%, #070B14 72%)`,
                    }}
                  >
                    <div className="ss-work-hud absolute left-4 top-4 z-10 font-mono text-[9px] uppercase tracking-[0.14em] text-white/55 sm:left-6 sm:top-6">
                      <p>Live project</p>
                      <p className="mt-1 text-[#86EFAC]">Open the real site</p>
                    </div>
                    <div className="absolute inset-5 overflow-hidden rounded-xl border border-white/20 bg-[#070B14] shadow-2xl sm:inset-7">
                      <div className="ss-work-scan" aria-hidden />
                      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3 py-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                        <span className="ml-3 truncate font-mono text-[10px] text-white/45">
                          {host}
                        </span>
                        {project.screenshot ? (
                          <span className="ss-live-badge ml-auto inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#22C55E]">
                            <span className="ss-obs-live-dot h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                            Live
                          </span>
                        ) : null}
                      </div>
                      <div className="relative h-[calc(100%-36px)] overflow-hidden">
                        {project.screenshot ? (
                          <div className="ss-live-scroll">
                            <Image
                              src={project.screenshot}
                              alt={`${project.name} live desktop screenshot`}
                              width={1440}
                              height={900}
                              className="h-auto w-full object-cover object-top"
                              sizes="(max-width: 1024px) 100vw, 55vw"
                              priority={index === 0}
                            />
                          </div>
                        ) : (
                          <div className="flex h-full items-end bg-gradient-to-br from-white/10 to-transparent p-5">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                              Live screenshot coming soon
                            </p>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10">
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                            Shipped feature
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs font-medium text-white/90">
                            {project.shipped}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={`flex flex-col justify-center p-8 sm:p-10 ${large ? "" : "lg:order-1"}`}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ss-teal)]">
                      {project.industry}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[var(--ss-ink-soft)]">
                      ShelfSEO role · {project.role}
                    </p>
                    <p className="mt-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
                      {project.idea}
                    </p>
                    {study ? (
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-3.5">
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ss-ink-soft)]">
                            Before
                          </p>
                          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[var(--ss-ink)]">
                            {study.before}
                          </p>
                        </div>
                        <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-3.5">
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ss-teal)]">
                            After
                          </p>
                          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[var(--ss-ink)]">
                            {study.after}
                          </p>
                        </div>
                      </div>
                    ) : null}
                    {study?.timeline ? (
                      <p className="mt-4 font-mono text-[11px] text-[var(--ss-ink-soft)]">
                        Timeline · {study.timeline}
                      </p>
                    ) : null}
                    <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
                      <Link
                        href={`/case-studies/${project.slug}`}
                        className="text-[var(--ss-blue)]"
                      >
                        View project →
                      </Link>
                      {study?.url ? (
                        <a
                          href={study.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[var(--ss-ink-soft)] hover:text-[var(--ss-ink)]"
                        >
                          Open live site
                        </a>
                      ) : null}
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <HomeServices />

      <div className="ss-home-desktop-only">
        <MethodSequencer />
      </div>

      {/* Metrics — large luminous numerals, atmospheric navy field */}
      <section className="ss-home-desktop-only ss-metrics-panel relative overflow-hidden border-b border-white/5 text-white">
        <div className="ss-container relative py-20 sm:py-28">
          <MotionReveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Measured offers
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Numbers that explain the business.
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/55">
              Prices and delivery times below are the published offers. Ranking results are reported
              only from a client’s own Search Console after the work is live.
            </p>
          </MotionReveal>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {premiumMetrics.map((metric, index) => (
              <MotionReveal key={metric.label} delayMs={index * 90}>
                <p className="ss-metric-hero">{metric.value}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  {metric.label}
                </p>
              </MotionReveal>
            ))}
          </div>
          <p className="mt-14 font-mono text-[11px] text-white/35">
            Live customer data will appear here as projects are completed · Case studies:{" "}
            {caseStudies.length}
          </p>
        </div>
      </section>

      {/* Website offer */}
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container grid gap-10 py-12 sm:gap-12 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="ss-eyebrow">Website Starter</p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              A focused website for businesses ready to look professional and get found.
            </h2>
            <p className="mt-5 max-w-lg text-base text-[var(--ss-ink-soft)]">
              Premium agency quality with a practical entry point — controlled packaging, not a
              discount gimmick.
            </p>
          </div>
          <aside className="rounded-[1.25rem] border border-white/10 bg-[var(--ss-near-black)] p-8 text-white shadow-[var(--ss-shadow)] sm:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
              Product offer
            </p>
            <p className="mt-3 text-4xl font-semibold tracking-tight">From $1,000</p>
            <ul className="mt-8 space-y-3 text-sm text-white/75">
              {[
                "Up to five pages",
                "Mobile design",
                "Contact form",
                "Basic SEO",
                "Analytics",
                "One revision",
                "Launch support",
                "7–10 business days",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 text-[#22C55E]" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/websites/starter"
              className="ss-cta ss-cta-solid mt-9 inline-flex h-12 items-center rounded-md bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Start a website
            </Link>
          </aside>
        </div>
      </section>

      {/* AI visibility */}
      <section className="ss-home-desktop-only border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <MotionReveal>
            <p className="ss-eyebrow">AI search</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Search is becoming an answer.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
              ShelfSEO helps businesses improve how they show up when people ask AI systems — with
              clear brand information, structured content, and monitoring. We do not promise
              guaranteed placement in any AI product.
            </p>
            <Link
              href="/ai-search-visibility"
              className="mt-8 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
            >
              Explore AI visibility →
            </Link>
          </MotionReveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Brand clarity",
              "Service information",
              "Structured content",
              "Search citations",
              "AI answer readiness",
              "Visibility monitoring",
            ].map((item, index) => (
              <MotionReveal
                key={item}
                as="li"
                delayMs={index * 60}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-5 py-4 text-sm font-medium transition hover:border-[var(--ss-blue)]/30 hover:bg-white"
              >
                {item}
              </MotionReveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14 sm:py-16">
          <p className="ss-eyebrow">New York neighborhoods</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
            SEO pages for the neighborhoods people actually search
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            ShelfSEO works from 37-68 74th St, Jackson Heights, NY 11372. These pages
            cover Queens, Manhattan, and Brooklyn Heights searches. Each page is
            written for that area.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm">
            {[
              ["/seo-company-nyc", "SEO company NYC"],
              ["/queens-seo", "Queens SEO"],
              ["/jackson-heights-seo", "Jackson Heights SEO"],
              ["/astoria-seo", "Astoria SEO"],
              ["/long-island-city-seo", "Long Island City SEO"],
              ["/midtown-seo", "Midtown SEO"],
              ["/upper-east-side-seo", "Upper East Side SEO"],
              ["/upper-west-side-seo", "Upper West Side SEO"],
              ["/tribeca-seo", "Tribeca SEO"],
              ["/soho-seo", "SoHo SEO"],
              ["/chelsea-seo", "Chelsea SEO"],
              ["/west-village-seo", "West Village SEO"],
              ["/financial-district-seo", "Financial District SEO"],
              ["/brooklyn-heights-seo", "Brooklyn Heights SEO"],
              ["/seo-for-nyc-law-firms", "SEO for New York law firms"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] px-3 font-medium text-[var(--ss-blue)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14 sm:py-16">
          <p className="ss-eyebrow">Websites and apps</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
            Hire a website developer or an app developer
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            Websites start at $1,000. Apps start at $8,000. ShelfSEO builds both
            from 37-68 74th St, Jackson Heights, NY 11372.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm">
            {[
              ["/websites", "Website developer"],
              ["/nyc-website-development", "NYC website developer"],
              ["/hire-web-developer", "Hire a web developer"],
              ["/websites/starter", "Website from $1,000"],
              ["/website-design-nyc", "Website design NYC"],
              ["/queens-website-design", "Queens website design"],
              ["/manhattan-website-design", "Manhattan website design"],
              ["/midtown-website-design", "Midtown website design"],
              ["/upper-east-side-website-design", "Upper East Side website design"],
              ["/soho-website-design", "SoHo website design"],
              ["/financial-district-website-design", "Financial District website design"],
              ["/brooklyn-heights-website-design", "Brooklyn Heights website design"],
              ["/nyc-app-development", "NYC app developer"],
              ["/hire-app-developer", "Hire an app developer"],
              ["/mobile-app-development", "App developer"],
              ["/mobile-apps", "App packages from $8,000"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-3 font-medium text-[var(--ss-blue)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="ss-hero-panel relative overflow-hidden text-white">
        <div className="ss-container relative flex flex-col gap-8 py-16 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <MotionReveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Check your site — then fix what matters.
            </h2>
            <p className="mt-4 text-[15px] text-white/70 sm:text-base sm:text-white/60">
              Get a free SEO report, start a website from $1,000, or request an app from $8,000.
            </p>
          </MotionReveal>
          <div className="flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="ss-cta ss-cta-solid inline-flex min-h-12 items-center justify-center rounded-md bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              <span className="sm:hidden">Request a call-back</span>
              <span className="hidden sm:inline">Get a 15-minute SEO opportunity call</span>
            </Link>
            <Link
              href="/free-seo-checker"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Free SEO checker
            </Link>
            <Link
              href="/queens-seo"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Queens SEO
            </Link>
            <Link
              href="/manhattan-seo"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Manhattan SEO
            </Link>
            <Link
              href="/seo/new-york"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              New York SEO
            </Link>
            <Link
              href="/seo-company-nyc"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              NYC SEO company
            </Link>
            <Link
              href="/nyc-seo-agency"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              SEO in NYC
            </Link>
            <Link
              href="/national-seo"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              National SEO
            </Link>
            <Link
              href="/websites/starter"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Website from $1,000
            </Link>
            <Link
              href="/mobile-app-development"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Apps from $8,000
            </Link>
          </div>
        </div>
      </section>
      </div>
    </MarketingShell>
  );
}
