import Link from "next/link";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { GEO_PILLARS } from "@/lib/seo/geo";

type Props = {
  active?: "nyc" | "ny" | "nationwide";
  compact?: boolean;
};

/**
 * Consistent NAP + NYC / New York / Nationwide internal-link cluster for geo ranking.
 */
export function GeoServiceBand({ active, compact = false }: Props) {
  return (
    <section className={compact ? "border-b border-[var(--ss-border)] bg-white" : "ss-dev-rail"}>
      <div className="ss-container relative z-10 py-8 sm:py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ss-ink-soft)]">
              SEO company · NYC · New York · Nationwide
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              HQ {companyContact.addressLine}
              {hasLivePhone() ? (
                <>
                  {" "}
                  ·{" "}
                  <a className="font-semibold text-[var(--ss-blue)]" href={companyContact.phoneHref}>
                    {companyContact.phone}
                  </a>
                </>
              ) : null}
            </p>
          </div>
          <Link
            href="/locations"
            className="text-sm font-semibold text-[var(--ss-blue)] hover:underline"
          >
            All locations →
          </Link>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {GEO_PILLARS.map((pillar) => {
            const isActive = active === pillar.id;
            return (
              <Link
                key={pillar.id}
                href={pillar.href}
                className={
                  isActive
                    ? "ss-card block border-[var(--ss-blue)] p-5"
                    : "ss-card block p-5 hover:border-[var(--ss-blue)]"
                }
                aria-current={isActive ? "page" : undefined}
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                  {pillar.label}
                </p>
                <p className="mt-2 text-base font-semibold tracking-tight text-[var(--ss-ink)]">
                  {pillar.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                  {pillar.summary}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
