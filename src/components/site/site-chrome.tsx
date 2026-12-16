"use client";

import { CookieConsent } from "@/components/site/cookie-consent";
import { SkipLink } from "@/components/site/skip-link";

/** Global chrome shared by marketing and product shells. */
export function SiteChrome() {
  return (
    <>
      <SkipLink />
      <CookieConsent />
    </>
  );
}
