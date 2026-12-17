import Link from "next/link";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";

const callPaths = [
  {
    title: "Website & SEO review",
    detail: "Tell us your URL and goals — we call back with a clear next step.",
    duration: "Callback",
  },
  {
    title: "Website Starter consult",
    detail: "Scope the $1,000 package, content needs, and launch timeline.",
    duration: "Callback",
  },
  {
    title: "Corporate growth assessment",
    detail: "Enterprise SEO, platforms, apps, and reporting fit.",
    duration: "Callback",
  },
];

/** Call-back panel — ShelfSEO contacts the lead; no self-serve calendar. */
export function BookingPanel() {
  const livePhone = hasLivePhone();

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {callPaths.map((item) => (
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

      <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5 text-sm text-[var(--ss-ink-soft)]">
        <p className="font-semibold text-[var(--ss-ink)]">We call you</p>
        <p className="mt-2">
          Submit a form with your phone number. A ShelfSEO specialist calls within one business
          day — no need to pick a meeting slot.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="#website-seo-form"
            className="inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Request a call
          </Link>
          {livePhone ? (
            <a
              href={companyContact.phoneHref}
              className="inline-flex rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold text-[var(--ss-ink)]"
            >
              Or call {companyContact.phone}
            </a>
          ) : null}
        </div>
      </div>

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
      </ul>
    </div>
  );
}
