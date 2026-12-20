"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { openCookiePreferences } from "@/components/site/cookie-consent";
import { company } from "@/lib/content/company";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { presenceLaunchNote, presenceLinks } from "@/lib/content/presence";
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
    <footer className="ss-site-footer-digital mt-auto">
      <div className="ss-container grid gap-8 py-10 sm:gap-10 sm:py-14 md:grid-cols-[1.25fr_repeat(4,1fr)]">
        <div>
          <BrandLogo size="md" tone="dark" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            {company.footerMessage}
          </p>
          <p className="mt-3 text-sm font-medium text-white/85">
            SEO, websites, and apps for New York and U.S. businesses
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
            Mission: {company.mission}
          </p>
          <div className="mt-5 space-y-1 text-sm text-white/55">
            <p>
              <a
                className="inline-flex min-h-11 items-center px-1 hover:text-white"
                href={`mailto:${companyContact.email}`}
              >
                {companyContact.email}
              </a>
            </p>
            {hasLivePhone() ? (
              <p>
                <a
                  className="inline-flex min-h-11 items-center px-1 hover:text-white"
                  href={companyContact.phoneHref}
                >
                  {companyContact.phone}
                </a>
              </p>
            ) : (
              <p>
                Prefer email or the{" "}
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center px-1 hover:text-white"
                >
                  contact form
                </Link>
              </p>
            )}
            {companyContact.addressLine ? <p>{companyContact.addressLine}</p> : null}
            <p>{companyContact.locationStatement}</p>
            <p>{companyContact.hours}</p>
            <p>{companyContact.responseTime}</p>
            <div className="pt-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">
                Presence
              </p>
              <p className="mt-1 text-xs text-white/40">{presenceLaunchNote}</p>
              {presenceLinks.some((link) => link.href) ? (
                <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                  {presenceLinks
                    .filter((link) => link.href)
                    .map((link) => (
                      <li key={link.id}>
                        <a
                          className="inline-flex min-h-11 items-center text-sm text-white/70 hover:text-white"
                          href={link.href ?? undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:gap-8 sm:grid-cols-3 md:contents">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200/70">
                {col.title}
              </p>
              <ul className="mt-3 space-y-1">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 w-full items-center rounded-md px-2 text-sm text-white/75 hover:bg-white/5 hover:text-white md:min-h-9"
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
      <div className="border-t border-white/10 bg-black/25">
        <div className="ss-container flex flex-col gap-3 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-xs text-white/45 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 Shelf SEO Inc. All rights reserved.</p>
          <nav
            className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1"
            aria-label="Legal"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center justify-center rounded-md px-3 hover:bg-white/5 hover:text-white sm:justify-start lg:min-h-9"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => openCookiePreferences()}
              className="inline-flex min-h-11 items-center justify-center rounded-md px-3 hover:bg-white/5 hover:text-white sm:justify-start lg:min-h-9"
            >
              Cookie settings
            </button>
          </nav>
          <p className="font-medium text-teal-200/80">
            Detected → recommended → in progress → verified
          </p>
        </div>
      </div>
    </footer>
  );
}
