import { hasFullPackageAccess } from "@/lib/auth/package-access";
import { readToolSubscription } from "@/lib/tools/subscription";

export { isPaidResearchSlug, isPaidResearchTool } from "@/lib/tools/paid-research";

export async function customerResearchUnlocked(email: string | null | undefined) {
  if (!email) return false;
  if (hasFullPackageAccess(email)) return true;
  const subscription = await readToolSubscription(email).catch(() => null);
  return subscription?.status === "active";
}
