"use client";

import { openCookiePreferences } from "@/components/site/cookie-consent";

export function CookiePrefsButton({
  label = "Manage cookie preferences",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button type="button" onClick={() => openCookiePreferences()} className={className}>
      {label}
    </button>
  );
}
