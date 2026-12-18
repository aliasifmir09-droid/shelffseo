import { readOpsSessionFromRequest } from "@/lib/ops/auth";

/**
 * Gate paid vendor spend (DataForSEO / OpenRouter) beyond free-report paths.
 * Free SEO report routes keep their own quota; this is for agent/coding burn.
 * Requires a real verified ops unlock cookie — not a forged name-only cookie.
 */
export function allowPaidVendorSpend(request: Request): boolean {
  if (readOpsSessionFromRequest(request)) return true;
  // Explicit server flag for CI/smoke when needed.
  if (process.env.ALLOW_PAID_VENDOR_SPEND === "1") return true;
  return false;
}
