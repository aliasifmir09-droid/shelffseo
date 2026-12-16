import Link from "next/link";
import { companyContact, hasLiveCalendar, hasLivePhone } from "@/lib/content/company-contact";

const bookingTypes = [
  {
    title: "15-minute website & SEO review",
    detail: "Quick diagnosis of visibility blockers and next-step options.",
    duration: "15 min",
  },
  {
    title: "30-minute Website Starter consultation",
    detail: "Scope the $1,000 package, content needs, and launch timeline.",
    duration: "30 min",
  },
  {
    title: "45-minute corporate growth assessment",
    detail: "Enterprise SEO, platforms, AI visibility, and reporting fit.",
    duration: "45 min",
  },
];

export function BookingPanel() {
  const liveCalendar = hasLiveCalendar();
  const livePhone = hasLivePhone();
  const calendarSrc = companyContact.calendarEmbed || companyContact.calendarUrl;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {bookingTypes.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ss-teal)]">
              {item.duration}
            </p>
            <h3 className="mt-2 text-sm font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 text-xs text-[var(--ss-ink-soft)]">{item.detail}</p>
          </div>
        ))}
      </div>

      {liveCalendar ? (
        <div className="overflow-hidden rounded-xl border border-[var(--ss-border)] bg-white">
          <div className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm text-[var(--ss-ink-soft)]">
            Instant booking · timezone shown in calendar · confirmation and reminder emails from
            your scheduling provider · reschedule from the invite.
          </div>
          <iframe
            title="Book a ShelfSEO consultation"
            src={calendarSrc}
            className="h-[640px] w-full"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[var(--ss-border)] bg-[var(--ss-bg)] p-5 text-sm text-[var(--ss-ink-soft)]">
          <p className="font-semibold text-[var(--ss-ink)]">Connect instant booking to go live</p>
          <p className="mt-2">
            Set <code className="font-mono text-xs">NEXT_PUBLIC_CALENDAR_URL</code> (or{" "}
            <code className="font-mono text-xs">NEXT_PUBLIC_CALENDAR_EMBED</code>) to your
            Calendly, Cal.com, or HubSpot Meetings link. Create three event types matching the
            durations above, with timezone, confirmation, reminder, and reschedule rules.
          </p>
          <p className="mt-3">
            Until the calendar is connected, use the lead form — we confirm a time by email within
            one business day.
          </p>
          <Link
            href="#website-seo-form"
            className="mt-4 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Request a consultation by form
          </Link>
        </div>
      )}

      <ul className="space-y-1 text-sm text-[var(--ss-ink-soft)]">
        <li>
          Email:{" "}
          <a className="font-medium text-[var(--ss-ink)]" href={`mailto:${companyContact.email}`}>
            {companyContact.email}
          </a>
        </li>
        {livePhone ? (
          <li>
            Phone:{" "}
            <a className="font-medium text-[var(--ss-ink)]" href={companyContact.phoneHref}>
              {companyContact.phone}
            </a>
          </li>
        ) : null}
        {companyContact.addressLine ? <li>Address: {companyContact.addressLine}</li> : null}
        <li>{companyContact.locationStatement}</li>
        <li>Hours: {companyContact.hours}</li>
        <li>Response: {companyContact.responseTime}</li>
      </ul>
    </div>
  );
}
