"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { CallRequestForm } from "@/components/marketing/call-request-form";

const auditGoals = [
  "More Google rankings and traffic",
  "More AI search visibility",
  "More calls and leads",
  "Fix technical SEO",
  "New or redesigned website",
  "Ecommerce SEO growth",
  "Not sure yet",
];

type Props = {
  intent?: string;
  path?: "seo" | "corporate" | "audit-gate" | "general" | "callback";
  compact?: boolean;
  submitLabel?: string;
  defaultWebsite?: string;
  defaultLocation?: string;
  defaultState?: string;
  onSuccess?: () => void;
  /** When true, stay on page instead of navigating to /thank-you */
  stayOnSuccess?: boolean;
};

/**
 * Marketing lead capture. Default is the short “We’ll call you” form.
 * Only `path="audit-gate"` keeps the longer report-unlock fields.
 */
export function LeadForm({
  intent = "general",
  path = "general",
  compact = false,
  submitLabel,
  defaultWebsite = "",
  defaultLocation = "",
  onSuccess,
  stayOnSuccess = false,
}: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  if (path !== "audit-gate") {
    return (
      <CallRequestForm
        intent={intent}
        compact={compact}
        submitLabel={submitLabel || "We'll call you"}
        defaultWebsite={defaultWebsite}
        onSuccess={onSuccess}
        stayOnSuccess={stayOnSuccess}
      />
    );
  }

  const field =
    "w-full min-h-11 rounded-md border border-[var(--ss-border)] bg-white px-3 py-2.5 text-base text-[var(--ss-ink)] outline-none focus:border-[var(--ss-blue)] focus:ring-2 focus:ring-[var(--ss-blue)]/20 sm:text-sm";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (String(data.get("company_website") || "").trim()) {
      setStatus("ok");
      setMessage("Thanks — we received your request.");
      form.reset();
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            intent: data.get("intent") || intent,
            path: "audit-gate",
            name: data.get("name"),
            company: data.get("company"),
            email: data.get("email"),
            phone: data.get("phone"),
            website: data.get("website"),
            cityState: data.get("cityState"),
            businessType: data.get("company"),
            service: "Complete audit report",
            budget: "Report request",
            timeline: "ASAP",
            consultation: "Phone call-back",
            message: data.get("message"),
            consent: data.get("consent") === "on",
          }),
        });
        if (!res.ok) throw new Error("failed");
        setStatus("ok");
        setMessage(
          "Thanks — your complete report request is in. We’ll call you shortly about next steps.",
        );
        form.reset();
        onSuccess?.();
        if (!stayOnSuccess) {
          router.push("/thank-you?path=audit-gate");
        }
      } catch {
        setStatus("error");
        setMessage("Something went wrong. Call (917) 460-5550 or email hello@shelfseo.com to continue.");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-3">
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="intent" value={intent} />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Name</span>
          <input name="name" required className={field} autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Business</span>
          <input name="company" required className={field} autoComplete="organization" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Email</span>
          <input name="email" type="email" required className={field} autoComplete="email" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Phone</span>
          <input name="phone" type="tel" required className={field} autoComplete="tel" />
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium">Website</span>
          <input
            name="website"
            type="url"
            required
            placeholder="https://"
            defaultValue={defaultWebsite}
            className={field}
            autoComplete="url"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">City / state</span>
          <input
            name="cityState"
            required
            className={field}
            placeholder="e.g. Chicago, IL"
            defaultValue={defaultLocation}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Main goal</span>
          <select name="message" required className={field} defaultValue="">
            <option value="" disabled>
              Select a goal
            </option>
            {auditGoals.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 rounded border-[var(--ss-border)]"
        />
        <span>
          OK to call or email me about this report.{" "}
          <a href="/privacy" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
            Privacy
          </a>
        </span>
      </label>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)] disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : submitLabel || "Get my report — we'll call you"}
      </button>
      {status !== "idle" ? (
        <p
          className={
            status === "ok" ? "text-sm text-[var(--ss-green)]" : "text-sm text-[var(--ss-critical)]"
          }
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
