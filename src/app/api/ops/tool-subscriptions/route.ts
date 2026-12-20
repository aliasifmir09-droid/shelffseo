import { NextResponse } from "next/server";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";
import {
  activateToolSubscription,
  listToolSubscriptions,
} from "@/lib/tools/subscription";

export async function GET() {
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();
  return NextResponse.json({ subscriptions: await listToolSubscriptions() });
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  let email = "";
  try {
    const body = (await request.json()) as { email?: string };
    email = String(body.email || "");
  } catch {
    return NextResponse.json({ error: "Expected an email." }, { status: 400 });
  }
  const subscription = await activateToolSubscription(email);
  if (!subscription) {
    return NextResponse.json({ error: "No subscription request for that email." }, { status: 404 });
  }
  return NextResponse.json({ subscription });
}
