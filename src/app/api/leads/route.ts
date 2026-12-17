import { NextResponse } from "next/server";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import {
  sendLeadConfirmation,
  sendLeadNotification,
} from "@/lib/server/resend-mail";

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

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`leads:${ip}`, 8)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again later." },
      { status: 429 },
    );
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
    const auditRequired = [
      "name",
      "company",
      "email",
      "phone",
      "website",
      "message",
    ] as const;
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

  const lead = {
    intent: body.intent ?? "general",
    path: body.path ?? "general",
    buyerIntent: body.buyerIntent ?? "",
    name: String(body.name),
    company: String(body.company),
    email: String(body.email),
    phone: String(body.phone),
    website: body.website ?? "",
    cityState: String(location),
    service: body.service ?? "",
    businessType: body.businessType ?? "",
    budget: body.budget ?? "",
    timeline: body.timeline ?? "",
    consultation: body.consultation ?? "",
    message: body.message ?? "",
  };

  // Redacted operational log — no raw PII in server logs.
  console.info("[lead]", {
    intent: lead.intent,
    path: lead.path,
    hasName: Boolean(lead.name),
    hasCompany: Boolean(lead.company),
    hasEmail: Boolean(lead.email),
    hasPhone: Boolean(lead.phone),
    hasWebsite: Boolean(lead.website),
    hasMessage: Boolean(lead.message),
    service: lead.service || "",
    budget: lead.budget || "",
    timeline: lead.timeline || "",
    consent: true,
    receivedAt: new Date().toISOString(),
  });

  const mailed = await sendLeadNotification(lead);
  if (mailed.mode === "live") {
    void sendLeadConfirmation(lead);
  }

  return NextResponse.json({
    ok: true,
    mode: mailed.mode,
    message:
      mailed.mode === "live"
        ? "Lead emailed to ShelfSEO. A specialist will follow up within one business day."
        : mailed.error
          ? `Lead saved, but email send failed (${mailed.error}). Check Resend domain/from address on Vercel.`
          : "Lead received (email sample mode — RESEND_API_KEY missing on this host). A specialist will follow up within one business day.",
    thankYouPath: "/thank-you",
    emailId: mailed.id,
    emailConfigured: Boolean(process.env.RESEND_API_KEY),
  });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    emailConfigured: Boolean(process.env.RESEND_API_KEY),
    fromConfigured: Boolean(
      process.env.RESEND_FROM_EMAIL || process.env.NEXT_PUBLIC_BUSINESS_EMAIL,
    ),
    notifyConfigured: Boolean(
      process.env.LEADS_NOTIFY_EMAIL || process.env.NEXT_PUBLIC_BUSINESS_EMAIL,
    ),
    hint: "POST lead JSON → emails via Resend when RESEND_API_KEY is set on this host (Vercel Production).",
  });
}
