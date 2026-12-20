import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { listToolResults, readToolSubscription } from "@/lib/tools/subscription";

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json({ error: "Log in to see tool results." }, { status: 401 });
  }
  const [subscription, results] = await Promise.all([
    readToolSubscription(session.email),
    listToolResults(session.email),
  ]);
  return NextResponse.json({ subscription, results });
}
