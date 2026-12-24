import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { customerResearchUnlocked } from "@/lib/tools/paid-lock";
import { isPaidResearchSlug } from "@/lib/tools/paid-research";
import { listToolResults, readToolSubscription } from "@/lib/tools/subscription";

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json({ error: "Log in to see tool results." }, { status: 401 });
  }
  const [subscription, results, unlocked] = await Promise.all([
    readToolSubscription(session.email),
    listToolResults(session.email),
    customerResearchUnlocked(session.email),
  ]);
  return NextResponse.json({
    subscription,
    toolsUnlocked: unlocked,
    results: unlocked
      ? results
      : results.filter((result) => !isPaidResearchSlug(result.slug)),
  });
}
