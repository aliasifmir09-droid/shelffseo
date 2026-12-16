import Link from "next/link";
import { companyContact, hasLiveCalendar, hasLivePhone } from "@/lib/content/company-contact";

export function BookingPanel() {
  const liveCalendar = hasLiveCalendar();
  const livePhone = hasLivePhone();
  const calendarSrc = companyContact.calendarEmbed || companyContact.calendarUrl;

  return (
    <div className="space-y-5">
      {liveCalendar ? (
        <div className="overflow-hidden rounded-xl border border-[var(--ss-border)] bg-white">
          <iframe
            title="Book a ShelfSEO consultation"
            src={calendarSrc}
            className="h-[640px] w-full"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[var(--ss-border)] bg-[var(--ss-bg)] p-5 text-sm text-[var(--ss-ink-soft)]">
          <p className="font-semibold text-[var(--ss-ink)]">Calendar not connected yet</p>
          <p className="mt-2">
            Set <code className="font-mono text-xs">NEXT_PUBLIC_CALENDAR_URL</code> to your
            Calendly, Cal.com, or HubSpot Meetings link to enable instant booking. Until then,
            use the lead form and we confirm by email.
          </p>
          <Link
            href="#website-seo-form"
            className="mt-4 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Open lead form to request a time
          </Link>
        </div>
      )}

      <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5 text-sm">
        <p className="font-semibold tracking-tight">Company details</p>
        <ul className="mt-3 space-y-1.5 text-[var(--ss-ink-soft)]">
          <li>
            Email:{" "}
            <a className="font-medium text-[var(--ss-ink)]" href={`mailto:${companyContact.email}`}>
              {companyContact.email}
            </a>
          </li>
          <li>
            Phone:{" "}
            {livePhone ? (
              <a className="font-medium text-[var(--ss-ink)]" href={companyContact.phoneHref}>
                {companyContact.phone}
              </a>
            ) : (
              <span>Not published until a real business line is set (no placeholders)</span>
            )}
          </li>
          {companyContact.addressLine ? <li>Address: {companyContact.addressLine}</li> : null}
          <li>{companyContact.locationStatement}</li>
          <li>Hours: {companyContact.hours}</li>
        </ul>
      </div>
    </div>
  );
}
