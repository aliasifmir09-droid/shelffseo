import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { SearchVisibilityField } from "@/components/marketing/search-visibility-field";
import { HomeServices } from "@/components/marketing/home-services";
import { MotionReveal } from "@/components/marketing/motion-reveal";
import { company } from "@/lib/content/company";
import { caseStudies, getCaseStudy } from "@/lib/content/case-studies";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Digital experiences built to be found — websites, SEO, AI visibility",
  description: company.positioning,
});

const methodSteps = [
  "Detect",
  "Prioritize",
  "Design",
  "Build",
  "Optimize",
  "Verify",
];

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
    visualTone: "#EEF2FF",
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
    visualTone: "#F1F5F9",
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
    visualTone: "#EFF6FF",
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
    visualTone: "#F0FDFA",
  },
];

export default function HomePage() {
  return (
    <MarketingShell>
      {/* Opening — immersive identity + visibility field */}
      <section className="ss-hero-panel relative overflow-hidden text-white">
        <div className="ss-container relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:py-28">
          <div className="ss-fade-up relative z-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              NYC · USA · Website · SEO · AI visibility
            </p>
            <h1 className="mt-6 max-w-xl text-[2.35rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              {company.heroHeadline}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
              {company.heroSubheadline}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/websites/starter"
                className="ss-cta ss-cta-solid inline-flex h-12 items-center rounded-md bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)] hover:bg-white/90"
              >
                Start a website
              </Link>
              <Link
                href="/portfolio"
                className="ss-cta inline-flex h-12 items-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore our work
              </Link>
            </div>
          </div>
          <SearchVisibilityField />
        </div>
      </section>

      {/* Identity */}
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-20 sm:py-28">
          <MotionReveal>
            <div className="ss-identity-line mb-6" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ss-ink-soft)]">
              ShelfSEO
            </p>
            <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">
              Website design, SEO, and AI search visibility.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ss-ink-soft)]">
              We build digital experiences that are clear, discoverable, and measurable.
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* Selected work — large editorial cards */}
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="ss-eyebrow">Selected work</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Projects with a clear idea.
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
                    {/* Desktop frame */}
                    <div
                      className="absolute left-5 right-[22%] top-6 overflow-hidden rounded-xl border border-white/20 bg-white shadow-2xl sm:left-8 sm:right-[26%] sm:top-8"
                      style={{ backgroundColor: project.visualTone }}
                    >
                      <div className="flex items-center gap-1.5 border-b border-black/5 bg-white px-3 py-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                        <span className="ml-3 truncate font-mono text-[10px] text-black/40">
                          {host}
                        </span>
                      </div>
                      <div className="space-y-3 px-4 py-5 sm:px-5">
                        <div className="h-2 w-1/4 rounded bg-black/15" />
                        <div className="h-3 w-3/5 rounded bg-black/10" />
                        <div className="h-2 w-2/5 rounded bg-black/8" />
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          <div className="aspect-[4/3] rounded-md bg-white/80 shadow-sm" />
                          <div className="aspect-[4/3] rounded-md bg-white/80 shadow-sm" />
                          <div className="aspect-[4/3] rounded-md bg-white/80 shadow-sm" />
                        </div>
                        <div className="mt-2 rounded-md border border-black/5 bg-white/90 px-3 py-2">
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-black/40">
                            Shipped feature
                          </p>
                          <p className="mt-1 line-clamp-2 text-[11px] font-medium text-black/70">
                            {project.shipped}
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* Mobile frame */}
                    <div className="ss-work-phone absolute bottom-5 right-4 w-[78px] overflow-hidden rounded-[1.1rem] border-[3px] border-white/25 bg-white shadow-xl sm:bottom-8 sm:right-7 sm:w-[96px]">
                      <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-black/10" />
                      <div className="space-y-1.5 px-1.5 py-2" style={{ backgroundColor: project.visualTone }}>
                        <div className="h-1.5 w-2/3 rounded bg-black/15" />
                        <div className="h-1 w-full rounded bg-black/8" />
                        <div className="aspect-[3/4] rounded-md bg-white/85 shadow-sm" />
                        <div className="h-1.5 w-full rounded bg-black/10" />
                      </div>
                    </div>
                    <p className="absolute bottom-3 left-5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/45 sm:left-8">
                      Desktop + mobile preview
                    </p>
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

      {/* Method */}
      <section className="ss-hero-panel relative overflow-hidden border-b border-white/5 text-white">
        <div className="ss-container relative py-20 sm:py-24">
          <MotionReveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
              The ShelfSEO method
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Detected work. Verified outcomes.
            </h2>
          </MotionReveal>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {methodSteps.map((step, index) => (
              <MotionReveal
                key={step}
                as="li"
                delayMs={index * 70}
                className="ss-method-step rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-6 backdrop-blur-sm"
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#60A5FA]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 text-lg font-semibold tracking-tight">{step}</p>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Metrics — large luminous numerals, atmospheric navy field */}
      <section className="ss-metrics-panel relative overflow-hidden border-b border-white/5 text-white">
        <div className="ss-container relative py-20 sm:py-28">
          <MotionReveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Measured offers
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Numbers that explain the business.
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/55">
              Customer ranking lifts appear only when verified. Sample report figures elsewhere are
              labeled fictional sample data.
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
        <div className="ss-container grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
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
      <section className="border-b border-[var(--ss-border)] bg-white">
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

      {/* Final CTA */}
      <section className="ss-hero-panel relative overflow-hidden text-white">
        <div className="ss-container relative flex flex-col gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <MotionReveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Have a website to build or improve?
            </h2>
            <p className="mt-4 text-base text-white/60">
              Beautiful, discoverable, and measurable — start a website or request an SEO audit.
            </p>
          </MotionReveal>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/websites/starter"
              className="ss-cta ss-cta-solid inline-flex h-12 items-center rounded-md bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Start a website
            </Link>
            <Link
              href="/audit"
              className="ss-cta inline-flex h-12 items-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Get an SEO audit
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
