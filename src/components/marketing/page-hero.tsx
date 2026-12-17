import Link from "next/link";
import type { ReactNode } from "react";

type Cta = {
  href: string;
  label: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  /** Developer / build terminal cue for website & product pages */
  showBuildCue?: boolean;
  children?: ReactNode;
};

/**
 * Shared digital SEO/AI page hero used across marketing templates.
 * Word motion comes from global `.ss-page-hero` CSS (subtle, sitewide).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  note,
  primaryCta,
  secondaryCta,
  showBuildCue = false,
  children,
}: PageHeroProps) {
  return (
    <section className="ss-page-hero">
      <span className="ss-hud-corner ss-hud-tl" aria-hidden />
      <span className="ss-hud-corner ss-hud-tr" aria-hidden />
      <div className="ss-container relative z-10 py-14 sm:py-16">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
        <p className="ss-page-hero-eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/65">{description}</p>
        {note ? <p className="mt-3 text-sm font-medium text-white/45">{note}</p> : null}
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryCta ? (
              <Link
                href={primaryCta.href}
                className="ss-cta ss-cta-solid inline-flex rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-near-black)]"
              >
                {primaryCta.label}
              </Link>
            ) : null}
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="ss-cta inline-flex rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        )}
        {showBuildCue ? (
          <div className="ss-dev-terminal" aria-hidden>
            <div>
              <span className="ss-dev-prompt">$</span> shelfseo build --seo --ai
              <span className="ss-dev-cursor" />
            </div>
            <div className="ss-dev-muted">→ structure · crawl · measure · ship</div>
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
