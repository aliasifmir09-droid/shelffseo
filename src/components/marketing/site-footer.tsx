"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { openCookiePreferences } from "@/components/site/cookie-consent";
import { company } from "@/lib/content/company";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { footerColumns } from "@/lib/nav";

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/security", label: "Security" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/service-agreement", label: "Service agreement" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--ss-border)] bg-white">
      <div className="ss-container grid gap-8 py-10 sm:gap-10 sm:py-14 md:grid-cols-[1.25fr_repeat(3,1fr)]">
        <div>
          <BrandLogo size="md" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            {company.footerMessage}
          </p>
          <p className="mt-3 text-sm font-medium text-[var(--ss-ink)]">
            Websites + SEO + Apps · Serving businesses nationwide.
          </p>
          <div className="mt-5 space-y-1 text-sm text-[var(--ss-ink-soft)]">
            <p>
              <a className="hover:text-[var(--ss-ink)]" href={`mailto:${companyContact.email}`}>
                {companyContact.email}
              </a>
            </p>
            {hasLivePhone() ? (
              <p>
                <a className="hover:text-[var(--ss-ink)]" href={companyContact.phoneHref}>
                  {companyContact.phone}
                </a>
              </p>
            ) : (
              <p>
                Prefer email or the{" "}
                <Link href="/contact" className="hover:text-[var(--ss-ink)]">
                  contact form
                </Link>
              </p>
            )}
            {companyContact.addressLine ? <p>{companyContact.addressLine}</p> : null}
            <p>{companyContact.locationStatement}</p>
            <p>{companyContact.hours}</p>
            <p>{companyContact.responseTime}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:contents">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-sm text-[var(--ss-ink)] hover:text-[var(--ss-blue)] md:min-h-0"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container flex flex-col gap-4 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-xs text-[var(--ss-ink-soft)] lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 ShelfSEO. All rights reserved.</p>
          <nav
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
            aria-label="Legal"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-10 items-center hover:text-[var(--ss-ink)] lg:min-h-0"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => openCookiePreferences()}
              className="inline-flex min-h-10 items-center hover:text-[var(--ss-ink)] lg:min-h-0"
            >
              Cookie settings
            </button>
          </nav>
          <p className="font-medium text-[var(--ss-ink)]">
            Detected → recommended → in progress → verified
          </p>
        </div>
      </div>
    </footer>
  );
}
