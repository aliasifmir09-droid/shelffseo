"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { companyContact } from "@/lib/content/company-contact";

type Props = {
  intent?: string;
  submitLabel?: string;
  defaultWebsite?: string;
  onSuccess?: () => void;
  stayOnSuccess?: boolean;
  /** Quieter layout for sidebars / compact CTAs */
  compact?: boolean;
};

/**
 * Short Petshiwu-style call request: name + phone, optional website/email.
 * ShelfSEO calls the lead — no calendar booking.
 */
export function CallRequestForm({
  intent = "call-request",
  submitLabel = "We'll call you",
  defaultWebsite = "",
  onSuccess,
  stayOnSuccess = false,
  compact = false,
}: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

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
            path: "callback",
            name: data.get("name"),
            phone: data.get("phone"),
            email: data.get("email") || "",
            website: data.get("website") || "",
            company: data.get("name"),
            service: String(data.get("intent") || intent),
            message:
              String(data.get("note") || "").trim() ||
              `Call request (${String(data.get("intent") || intent)}) — please call this number.`,
            consent: data.get("consent") === "on",
          }),
        });
        if (!res.ok) {
          const body = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(body?.error || "failed");
        }
        setStatus("ok");
        setMessage(
          "Got it — we’ll call you shortly. During business hours that’s usually within minutes.",
        );
        form.reset();
        onSuccess?.();
        if (!stayOnSuccess) {
          router.push("/thank-you?path=callback");
        }
      } catch {
        setStatus("error");
        setMessage(
          `Something went wrong. Call ${companyContact.phone} or email ${companyContact.email}.`,
        );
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

      {!compact ? (
        <div className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-bg)] px-3 py-2.5 text-sm text-[var(--ss-ink-soft)]">
          <span className="font-semibold text-[var(--ss-ink)]">We’ll call you.</span> Drop your
          number — a ShelfSEO specialist rings you shortly (usually within minutes on weekdays,
          ET).
        </div>
      ) : null}

      <div className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Name</span>
          <input name="name" required className={field} autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Phone</span>
          <input
            name="phone"
            type="tel"
            required
            className={field}
            autoComplete="tel"
            placeholder="(555) 555-5555"
          />
        </label>
        <label className={`block text-sm ${compact ? "" : "sm:col-span-2"}`}>
          <span className="mb-1.5 block font-medium">
            Website <span className="font-normal text-[var(--ss-ink-soft)]">(optional)</span>
          </span>
          <input
            name="website"
            type="url"
            placeholder="https://"
            defaultValue={defaultWebsite}
            className={field}
            autoComplete="url"
          />
        </label>
        <label className={`block text-sm ${compact ? "" : "sm:col-span-2"}`}>
          <span className="mb-1.5 block font-medium">
            Email <span className="font-normal text-[var(--ss-ink-soft)]">(optional)</span>
          </span>
          <input name="email" type="email" className={field} autoComplete="email" />
        </label>
        {!compact ? (
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium">
              What should we know?{" "}
              <span className="font-normal text-[var(--ss-ink-soft)]">(optional)</span>
            </span>
            <input
              name="note"
              className={field}
              placeholder="Website, SEO, app — whatever you need"
            />
          </label>
        ) : null}
      </div>

      <label className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 rounded border-[var(--ss-border)]"
        />
        <span>
          OK to call or text me about this request.{" "}
          <a href="/privacy" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
            Privacy
          </a>
        </span>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)] disabled:opacity-60"
      >
        {pending ? "Sending…" : submitLabel}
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
