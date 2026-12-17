"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CallRequestForm } from "@/components/marketing/call-request-form";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";

const intents = [
  {
    id: "website",
    label: "Website",
    intent: "website-starter",
    next: "We call to confirm pages, timeline, and the $1,000+ package that fits.",
  },
  {
    id: "seo",
    label: "SEO",
    intent: "seo-opportunity",
    next: "We call with a short opportunity review — what to fix first and rough scope.",
  },
  {
    id: "ai",
    label: "AI visibility",
    intent: "ai-visibility",
    next: "We call to map AI/search readiness and what a baseline assessment covers.",
  },
  {
    id: "ecommerce",
    label: "Ecommerce",
    intent: "ecommerce",
    next: "We call about catalog/platform scope and ecommerce SEO or storefront work.",
  },
  {
    id: "corporate",
    label: "Corporate",
    intent: "corporate-assessment",
    next: "We call about stakeholders, security needs, and a corporate assessment path.",
  },
] as const;

function matchIntent(raw: string | null) {
  if (!raw) return intents[1];
  const key = raw.toLowerCase();
  if (key.includes("website") || key.includes("starter")) return intents[0];
  if (key.includes("ai")) return intents[2];
  if (key.includes("ecom") || key.includes("shop")) return intents[3];
  if (key.includes("corp") || key.includes("enter")) return intents[4];
  if (key.includes("seo") || key.includes("national") || key.includes("opportunity")) {
    return intents[1];
  }
  return intents[1];
}

export function ContactIntake() {
  const searchParams = useSearchParams();
  const initial = useMemo(
    () => matchIntent(searchParams.get("intent") || searchParams.get("service")),
    [searchParams],
  );
  const [selected, setSelected] = useState<(typeof intents)[number]>(initial);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-[var(--ss-ink)]">What do you need?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {intents.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "border-[var(--ss-blue)] bg-[var(--ss-blue)] text-white"
                    : "border-[var(--ss-border)] bg-white text-[var(--ss-ink)] hover:border-[var(--ss-blue)]/40"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{selected.next}</p>
        <p className="mt-2 text-xs text-[var(--ss-ink-soft)]">
          No calendar to book — ShelfSEO calls you. Expect ~15 minutes on the first call.
          {hasLivePhone() ? (
            <>
              {" "}
              Prefer to dial?{" "}
              <a className="font-semibold text-[var(--ss-blue)]" href={companyContact.phoneHref}>
                {companyContact.phone}
              </a>
            </>
          ) : null}
        </p>
      </div>
      <CallRequestForm
        key={selected.intent}
        intent={selected.intent}
        submitLabel="Call me about this"
        compact={false}
      />
    </div>
  );
}
