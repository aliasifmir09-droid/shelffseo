/**
 * Gate paid vendor spend (DataForSEO / OpenRouter) beyond free-report paths.
 * Free SEO report routes keep their own quota; this is for agent/coding burn.
 */
export function allowPaidVendorSpend(request: Request): boolean {
  // Ops session cookie means a staff unlock already happened.
  const cookie = request.headers.get("cookie") || "";
  if (cookie.split(";").some((p) => p.trim().startsWith("ss_ops_session="))) {
    return true;
  }
  // Explicit server flag for CI/smoke when needed.
  if (process.env.ALLOW_PAID_VENDOR_SPEND === "1") return true;
  return false;
}
