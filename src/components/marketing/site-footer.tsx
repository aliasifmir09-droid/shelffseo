import Link from "next/link";
import { company } from "@/lib/content/company";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { footerColumns } from "@/lib/nav";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--ss-border)] bg-white">
      <div className="ss-container grid gap-10 py-14 md:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ss-navy)] text-sm font-bold text-white">
              S
            </span>
            <span className="text-[15px] font-semibold tracking-tight">ShelfSEO</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            {company.footerMessage}
          </p>
          <p className="mt-3 text-sm font-medium text-[var(--ss-ink)]">
            NYC-based team serving businesses nationwide.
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
            <p>{companyContact.locationStatement}</p>
            <p>{companyContact.hours}</p>
            <p>{companyContact.responseTime}</p>
          </div>
        </div>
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
                    className="text-sm text-[var(--ss-ink)] hover:text-[var(--ss-blue)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--ss-border)]">
        <div className="ss-container flex flex-col gap-2 py-5 text-xs text-[var(--ss-ink-soft)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ShelfSEO. All rights reserved.</p>
          <p>Detected → recommended → in progress → verified</p>
        </div>
      </div>
    </footer>
  );
}
