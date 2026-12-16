import { NextResponse } from "next/server";

type LeadBody = {
  intent?: string;
  path?: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  website?: string;
  cityState?: string;
  service?: string;
  businessType?: string;
  location?: string;
  budget?: string;
  timeline?: string;
  consultation?: string;
  buyerIntent?: string;
  message?: string;
  consent?: boolean;
  company_website?: string;
};

function refuseCrossSite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return true;
  }
  return false;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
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

  // Honeypot
  if (body.company_website && String(body.company_website).trim()) {
    return NextResponse.json({ ok: true, mode: "sample" });
  }

  if (!body.consent) {
    return NextResponse.json({ error: "Consent required" }, { status: 400 });
  }

  const location = body.cityState || body.location;
  const isAuditGate = body.path === "audit-gate";

  if (isAuditGate) {
    const auditRequired = ["name", "company", "email", "phone", "website", "message"] as const;
    for (const key of auditRequired) {
      if (!body[key] || String(body[key]).trim().length < 1) {
        return NextResponse.json({ error: `Missing ${key}` }, { status: 400 });
      }
    }
    if (!location || String(location).trim().length < 1) {
      return NextResponse.json({ error: "Missing city/state" }, { status: 400 });
    }
  } else {
    const required = [
      "name",
      "company",
      "email",
      "phone",
      "service",
      "businessType",
      "budget",
      "timeline",
    ] as const;
    for (const key of required) {
      if (!body[key] || String(body[key]).trim().length < 1) {
        return NextResponse.json({ error: `Missing ${key}` }, { status: 400 });
      }
    }
    if (!location || String(location).trim().length < 1) {
      return NextResponse.json({ error: "Missing city/state" }, { status: 400 });
    }
  }

  if (!body.email || !isValidEmail(String(body.email))) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Sample mode until CRM/email secrets are bound.
  console.info("[lead]", {
    intent: body.intent ?? "general",
    path: body.path ?? "general",
    buyerIntent: body.buyerIntent ?? "",
    name: body.name,
    company: body.company,
    email: body.email,
    phone: body.phone,
    website: body.website ?? "",
    cityState: location,
    service: body.service ?? "",
    businessType: body.businessType ?? "",
    budget: body.budget ?? "",
    timeline: body.timeline ?? "",
    consultation: body.consultation ?? "",
    message: body.message ?? "",
    consent: true,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    mode: "sample",
    message: "Lead received. A specialist will follow up within one business day.",
    thankYouPath: "/thank-you",
  });
}
