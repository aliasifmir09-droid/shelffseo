import { CallRequestForm } from "@/components/marketing/call-request-form";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";

/** Short call-request panel for landings and sidebars. */
export function BookingPanel({ intent = "call-request" }: { intent?: string }) {
  return (
    <div className="space-y-4">
      <CallRequestForm intent={intent} compact submitLabel="We'll call you" stayOnSuccess={false} />
      {hasLivePhone() ? (
        <p className="text-center text-sm text-[var(--ss-ink-soft)]">
          Or call{" "}
          <a className="font-semibold text-[var(--ss-ink)]" href={companyContact.phoneHref}>
            {companyContact.phone}
          </a>
        </p>
      ) : null}
    </div>
  );
}
