"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { CallRequestForm } from "@/components/marketing/call-request-form";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";

const intents = [
  {
    id: "website",
    label: "Website",
    intent: "website-starter",
    next: "We call to confirm pages, timeline, and the $1,000+ nationwide package that fits.",
  },
  {
    id: "apps",
    label: "Apps",
    intent: "app-development",
    next: "We call about MVP scope, platform, timeline, and whether a website should ship beside the app.",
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
  if (!raw) return intents[2];
  const key = raw.toLowerCase();
  if (key.includes("website") || key.includes("starter") || key.includes("web-dev")) {
    return intents[0];
  }
  if (key.includes("app") || key.includes("software") || key.includes("mobile")) {
    return intents[1];
  }
  if (key.includes("ai")) return intents[3];
  if (key.includes("ecom") || key.includes("shop")) return intents[4];
  if (key.includes("corp") || key.includes("enter")) return intents[5];
  if (key.includes("seo") || key.includes("national") || key.includes("opportunity")) {
    return intents[2];
  }
  return intents[2];
}

export function ContactIntake() {
  const searchParams = useSearchParams();
  const selected = useMemo(
    () => matchIntent(searchParams.get("intent") || searchParams.get("service")),
    [searchParams],
  );

  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-[var(--ss-ink)]">What do you need?</p>
      <div className="flex flex-wrap gap-2">
        {intents.map((item) => {
          const active = item.id === selected.id;
          return (
            <Link
              key={item.id}
              href={`/contact?intent=${item.intent}#request-call`}
              className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                active
                  ? "border-[var(--ss-blue)] bg-[var(--ss-blue)] text-white"
                  : "border-[var(--ss-border)] bg-white text-[var(--ss-ink)] hover:border-[var(--ss-blue)]/40"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      <p className="text-sm text-[var(--ss-ink-soft)]">{selected.next}</p>
      <p className="text-xs text-[var(--ss-ink-soft)]">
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
      <CallRequestForm
        key={selected.intent}
        intent={selected.intent}
        submitLabel="Call me about this"
      />
    </div>
  );
}
