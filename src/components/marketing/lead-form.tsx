"use client";

import { useState, useTransition } from "react";

const services = [
  "SEO audit / SEO services",
  "Website design or redesign",
  "Ecommerce website",
  "Mobile app",
  "Custom software",
  "AI solution",
  "Branding / design",
  "Maintenance / support",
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

type Props = {
  intent?: string;
  compact?: boolean;
  submitLabel?: string;
};

export function LeadForm({
  intent = "general",
  compact = false,
  submitLabel = "Request a quote",
}: Props) {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    startTransition(async () => {
      try {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            intent,
            name: data.get("name"),
            company: data.get("company"),
            email: data.get("email"),
            phone: data.get("phone"),
            website: data.get("website"),
            service: data.get("service"),
            businessType: data.get("businessType"),
            location: data.get("location"),
            budget: data.get("budget"),
            timeline: data.get("timeline"),
            message: data.get("message"),
          }),
        });
        if (!res.ok) throw new Error("failed");
        setStatus("ok");
        setMessage(
          "Thanks — we received your request. A ShelfSEO specialist will follow up shortly.",
        );
        form.reset();
      } catch {
        setStatus("error");
        setMessage("Something went wrong. Email hello@shelfseo.com or call +1 (212) 555-0148.");
      }
    });
  }

  const field =
    "w-full rounded-md border border-[var(--ss-border)] bg-white px-3 py-2.5 text-sm text-[var(--ss-ink)] outline-none focus:border-[var(--ss-blue)] focus:ring-2 focus:ring-[var(--ss-blue)]/20";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="intent" value={intent} />
      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-3 sm:grid-cols-2"}>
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
            className={field}
            autoComplete="url"
          />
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
          <span className="mb-1.5 block font-medium">Business type</span>
          <input name="businessType" required className={field} placeholder="e.g. ecommerce brand" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Location</span>
          <input
            name="location"
            required
            className={field}
            placeholder="City, region, or Worldwide"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Budget range</span>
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
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium">Project timeline</span>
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
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium">Message</span>
          <textarea
            name="message"
            rows={compact ? 3 : 4}
            className={field}
            placeholder="Tell us about the project, goals, or current site."
          />
        </label>
      </div>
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
