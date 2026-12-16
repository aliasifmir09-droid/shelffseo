"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

const businessTypes = [
  "Local business",
  "Ecommerce brand",
  "SaaS / software",
  "Agency",
  "Professional services",
  "Startup",
  "Other",
];

const services = [
  "SEO",
  "Website",
  "Ecommerce",
  "Mobile app",
  "Custom software",
  "AI",
  "Maintenance",
];

export function AuditIntake() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    website: "",
    businessType: "",
    location: "",
    services: [] as string[],
    competitors: "",
  });

  function toggleService(value: string) {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(value)
        ? prev.services.filter((s) => s !== value)
        : [...prev.services, value],
    }));
  }

  function continueNext() {
    if (step < 4) {
      setStep((s) => s + 1);
      return;
    }
    startTransition(() => {
      const params = new URLSearchParams({
        url: form.website,
        type: form.businessType,
        location: form.location,
        services: form.services.join(","),
        competitors: form.competitors,
      });
      router.push(`/dashboard?${params.toString()}`);
    });
  }

  const field =
    "w-full rounded-md border border-[var(--ss-border)] bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--ss-blue)] focus:ring-2 focus:ring-[var(--ss-blue)]/20";

  return (
    <div className="mx-auto max-w-2xl ss-card p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap gap-2">
        {["Website", "Business", "Location", "Services", "Competitors"].map((label, i) => (
          <span
            key={label}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              i === step
                ? "bg-[var(--ss-blue)] text-white"
                : i < step
                  ? "bg-[var(--ss-muted)] text-[var(--ss-ink)]"
                  : "bg-white text-[var(--ss-ink-soft)] border border-[var(--ss-border)]"
            }`}
          >
            {i + 1}. {label}
          </span>
        ))}
      </div>

      {step === 0 ? (
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Website URL</span>
          <input
            className={field}
            type="url"
            required
            placeholder="https://example.com"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </label>
      ) : null}

      {step === 1 ? (
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Business type</span>
          <select
            className={field}
            value={form.businessType}
            onChange={(e) => setForm({ ...form, businessType: e.target.value })}
          >
            <option value="">Select one</option>
            {businessTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      {step === 2 ? (
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Target location</span>
          <input
            className={field}
            placeholder="NYC, United States, or Worldwide"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </label>
      ) : null}

      {step === 3 ? (
        <div>
          <p className="mb-3 text-sm font-medium">Main services needed</p>
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggleService(s)}
                className={`rounded-full border px-3 py-1.5 text-sm ${
                  form.services.includes(s)
                    ? "border-[var(--ss-blue)] bg-blue-50 text-[var(--ss-blue)]"
                    : "border-[var(--ss-border)] bg-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Competitors (optional)</span>
          <textarea
            className={field}
            rows={3}
            placeholder="Competitor domains, one per line"
            value={form.competitors}
            onChange={(e) => setForm({ ...form, competitors: e.target.value })}
          />
          <p className="mt-2 text-xs text-[var(--ss-ink-soft)]">
            Search Console and Analytics can be connected after your project starts.
          </p>
        </label>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Back
          </button>
        ) : null}
        <button
          type="button"
          disabled={
            pending ||
            (step === 0 && !form.website) ||
            (step === 1 && !form.businessType) ||
            (step === 2 && !form.location)
          }
          onClick={continueNext}
          className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
        >
          {step === 4 ? (pending ? "Opening dashboard…" : "See my website issues") : "Continue"}
        </button>
      </div>
    </div>
  );
}
