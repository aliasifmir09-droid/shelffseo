import { normalizeEmail } from "@/lib/auth/customer";

const FULL_PACKAGE_EMAILS = new Set(["shelfseo@gmail.com"]);

export function hasFullPackageAccess(email: string) {
  return FULL_PACKAGE_EMAILS.has(normalizeEmail(email));
}

/** Company login can open a report saved under any customer email. */
export function canOpenCustomerReport(sessionEmail: string, reportEmail: string) {
  if (hasFullPackageAccess(sessionEmail)) return true;
  return normalizeEmail(sessionEmail) === normalizeEmail(reportEmail);
}
