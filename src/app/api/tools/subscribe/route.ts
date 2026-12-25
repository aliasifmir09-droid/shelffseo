import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { createOpsCaseFromLead } from "@/lib/ops/cases";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import {
  readToolSubscription,
  requestToolSubscription,
} from "@/lib/tools/subscription";

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json({ authenticated: false, subscription: null });
  }
  const subscription = await readToolSubscription(session.email);
  return NextResponse.json({
    authenticated: true,
    email: session.email,
    subscription,
  });
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json(
      { error: "Log in to subscribe the tools to your website.", loginPath: "/login?next=/tools/subscribe" },
      { status: 401 },
    );
  }

  const ip = clientIp(request);
  if (!await checkRateLimit(`tools-subscribe:${ip}`, 8, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many subscribe requests. Try again later." }, { status: 429 });
  }

  let website = "";
  try {
    const body = (await request.json()) as { website?: string };
    website = String(body.website || "");
  } catch {
    return NextResponse.json({ error: "Expected a website." }, { status: 400 });
  }

  try {
    const subscription = await requestToolSubscription(session.email, website);
    if (subscription) {
      await createOpsCaseFromLead({
        intent: "tools-subscribe",
        path: "/tools/subscribe",
        name: session.email,
        company: subscription.hostname,
        email: session.email,
        phone: "",
        website: subscription.website,
        cityState: "",
        service: "SEO tools subscription",
        businessType: "",
        budget: "",
        timeline: "",
        message: "Client asked to subscribe the SEO tools to this website. Turn the tools on after the subscription is confirmed.",
      }).catch(() => null);
    }
    return NextResponse.json({ subscription });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save the subscription request." },
      { status: 400 },
    );
  }
}
