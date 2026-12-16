import { NextResponse } from "next/server";

type LeadBody = {
  intent?: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  website?: string;
  service?: string;
  businessType?: string;
  location?: string;
  budget?: string;
  timeline?: string;
  message?: string;
};

function refuseCrossSite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return true;
  }
  return false;
}

export async function POST(request: Request) {
  if (refuseCrossSite(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const required = ["name", "company", "email", "phone", "service", "businessType", "location", "budget", "timeline"] as const;
  for (const key of required) {
    if (!body[key] || String(body[key]).trim().length < 1) {
      return NextResponse.json({ error: `Missing ${key}` }, { status: 400 });
    }
  }

  // Sample mode until CRM/email secrets are bound.
  console.info("[lead]", {
    intent: body.intent ?? "general",
    name: body.name,
    company: body.company,
    email: body.email,
    phone: body.phone,
    website: body.website ?? "",
    service: body.service,
    businessType: body.businessType,
    location: body.location,
    budget: body.budget,
    timeline: body.timeline,
    message: body.message ?? "",
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    mode: "sample",
    message: "Lead received. A specialist will follow up.",
  });
}
