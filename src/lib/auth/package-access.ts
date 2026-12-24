import { normalizeEmail } from "@/lib/auth/customer";

const FULL_PACKAGE_EMAILS = new Set(["shelfseo@gmail.com"]);

export function hasFullPackageAccess(email: string) {
  return FULL_PACKAGE_EMAILS.has(normalizeEmail(email));
}
