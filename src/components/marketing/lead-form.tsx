"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

const seoServices = [
  "SEO audit",
  "Local SEO",
  "National SEO",
  "AI search visibility",
  "Website Starter ($1,000)",
  "Website redesign",
  "Ecommerce SEO",
  "SEO Fix Sprint",
  "Monthly SEO",
  "Not sure yet",
];

const corporateServices = [
  "Enterprise SEO",
  "AI search visibility",
  "Corporate website",
  "Ecommerce platform",
  "Custom software",
  "Mobile app",
  "Digital transformation",
  "Corporate Growth Assessment",
  "Not sure yet",
];

const budgets = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

const timelines = [
  "ASAP",
  "2–4 weeks",
  "1–2 months",
  "3+ months",
  "Exploring options",
];

const consultations = [
  "Phone call",
  "Video call",
  "Email report first",
  "Book a calendar consultation",
  "No preference",
];

const industries = [
  "Law firm",
  "Dental / medical practice",
  "Contractor / home services",
  "Real estate",
  "Ecommerce",
  "SaaS",
  "B2B / professional services",
  "Financial services",
  "Multi-location business",
  "Agency / white-label partner",
  "Corporate marketing team",
  "Other small business",
];

const usStates = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA",
  "ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK",
  "OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
];

const auditGoals = [
  "More Google rankings and traffic",
  "More AI search visibility",
  "More calls and leads",
  "Fix technical SEO",
  "New or redesigned website",
  "Ecommerce SEO growth",
  "Not sure yet",
];

const buyerIntents = [
  { value: "website-now", label: "I need a website now" },
  { value: "local-leads", label: "I need more local leads" },
  { value: "seo-audit", label: "I need an SEO audit" },
  { value: "national-seo", label: "I need a national SEO program" },
  { value: "corporate", label: "I represent a corporate team" },
];

type Props = {
  intent?: string;
  path?: "seo" | "corporate" | "audit-gate" | "general";
  compact?: boolean;
  submitLabel?: string;
  defaultWebsite?: string;
  defaultLocation?: string;
  defaultState?: string;
  onSuccess?: () => void;
  /** When true, stay on page instead of navigating to /thank-you */
  stayOnSuccess?: boolean;
};

export function LeadForm({
  intent = "general",
  path = "general",
  compact = false,
  submitLabel = "Submit request",
  defaultWebsite = "",
  defaultLocation = "",
  defaultState = "",
  onSuccess,
  stayOnSuccess = false,
}: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const services =
    path === "corporate"
      ? corporateServices
      : path === "seo"
        ? seoServices
        : [...seoServices.slice(0, 5), ...corporateServices.slice(0, 4), "Not sure yet"];

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots that fill hidden fields are rejected silently.
    if (String(data.get("company_website") || "").trim()) {
      setStatus("ok");
      setMessage("Thanks — we received your request.");
      form.reset();
      return;
    }

    startTransition(async () => {
      try {
        const payload =
          path === "audit-gate"
            ? {
                intent: data.get("intent") || intent,
                path,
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
                consultation: "Email report first",
                message: data.get("message"),
                consent: data.get("consent") === "on",
              }
            : {
                intent: data.get("intent") || intent,
                path,
                name: data.get("name"),
                company: data.get("company"),
                email: data.get("email"),
                phone: data.get("phone"),
                website: data.get("website"),
                cityState: `${data.get("city") || ""}, ${data.get("state") || ""}`.trim(),
                service: data.get("service"),
                businessType: data.get("industry") || data.get("businessType"),
                location: `${data.get("city") || ""}, ${data.get("state") || ""}`.trim(),
                budget: data.get("budget"),
                timeline: data.get("timeline"),
                consultation: data.get("consultation"),
                buyerIntent: data.get("buyerIntent"),
                message: data.get("message"),
                consent: data.get("consent") === "on",
              };

        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("failed");
        setStatus("ok");
        setMessage(
          path === "audit-gate"
            ? "Thanks — your complete report request is in. A ShelfSEO specialist will follow up within one business day."
            : "Thanks — we received your request. We respond within one business day.",
        );
        form.reset();
        onSuccess?.();
        if (!stayOnSuccess) {
          router.push(`/thank-you?path=${encodeURIComponent(path)}`);
        }
      } catch {
        setStatus("error");
        setMessage("Something went wrong. Email hello@shelfseo.com to continue.");
      }
    });
  }

  const field =
    "w-full min-h-11 rounded-md border border-[var(--ss-border)] bg-white px-3 py-2.5 text-base text-[var(--ss-ink)] outline-none focus:border-[var(--ss-blue)] focus:ring-2 focus:ring-[var(--ss-blue)]/20 sm:text-sm";

  const consentBlock = (
    <div className="space-y-2 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
      <label className="flex items-start gap-2">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 rounded border-[var(--ss-border)]"
        />
        <span>
          I agree that ShelfSEO may contact me by email or phone about this request. See our{" "}
          <a href="/privacy" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
            Privacy policy
          </a>{" "}
          and{" "}
          <a href="/terms" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
            Terms
          </a>
          . Lead records are retained as needed for delivery and accounting (
          <a href="/data-retention" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
            data retention
          </a>
          ).
        </span>
      </label>
      <p>We respond to new project inquiries within one business day (ET).</p>
    </div>
  );

  const honeypot = (
    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>
        Company website
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );

  if (path === "audit-gate") {
    return (
      <form onSubmit={onSubmit} className="relative space-y-3">
        {honeypot}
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
        {consentBlock}
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)] disabled:opacity-60 sm:w-auto"
        >
          {pending ? "Sending…" : submitLabel}
        </button>
        {status !== "idle" ? (
          <p
            className={
              status === "ok"
                ? "text-sm text-[var(--ss-green)]"
                : "text-sm text-[var(--ss-critical)]"
            }
            role="status"
          >
            {message}
          </p>
        ) : null}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-3" noValidate={false}>
      {honeypot}
      <input type="hidden" name="intent" value={intent} />
      <div className="grid gap-3 sm:grid-cols-2">
        {!compact ? (
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium">What do you need?</span>
            <select name="buyerIntent" required className={field} defaultValue="">
              <option value="" disabled>
                Select the best fit
              </option>
              {buyerIntents.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Name</span>
          <input name="name" required className={field} autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Company</span>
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
          <span className="mb-1.5 block font-medium">Website URL</span>
          <input
            name="website"
            type="url"
            placeholder="https://"
            defaultValue={defaultWebsite}
            className={field}
            autoComplete="url"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">City</span>
          <input
            name="city"
            required
            className={field}
            placeholder="e.g. Austin"
            defaultValue={defaultLocation}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">State</span>
          <select name="state" required className={field} defaultValue={defaultState}>
            <option value="" disabled>
              Select state
            </option>
            {usStates.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium">Industry</span>
          <select name="industry" required className={field} defaultValue="">
            <option value="" disabled>
              Select industry
            </option>
            {industries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Service needed</span>
          <select name="service" required className={field} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Budget</span>
          <select name="budget" required className={field} defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Timeline</span>
          <select name="timeline" required className={field} defaultValue="">
            <option value="" disabled>
              Select a timeline
            </option>
            {timelines.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Consultation preference</span>
          <select name="consultation" required className={field} defaultValue="">
            <option value="" disabled>
              Select preference
            </option>
            {consultations.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium">
            {compact ? "Message" : "Project description"}
          </span>
          <textarea
            name="message"
            rows={compact ? 3 : 4}
            className={field}
            placeholder="Goals, current issues, or what success looks like."
          />
        </label>
      </div>
      {consentBlock}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)] disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : submitLabel}
      </button>
      {status !== "idle" ? (
        <p
          className={
            status === "ok"
              ? "text-sm text-[var(--ss-green)]"
              : "text-sm text-[var(--ss-critical)]"
          }
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
