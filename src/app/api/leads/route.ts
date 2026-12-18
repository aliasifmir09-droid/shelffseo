import { NextResponse } from "next/server";
import { saveCustomerReport } from "@/lib/auth/reports";
import { autoScanOpsCase } from "@/lib/ops/auto-scan";
import { createOpsCaseFromLead } from "@/lib/ops/cases";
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

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10;
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`leads:${ip}`, 6)) {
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

  const path = body.path ?? "general";
  const isCallback = path === "callback";
  const isAuditGate = path === "audit-gate";
  const isCompareUnlock = path === "compare-unlock";
  const location = body.cityState || body.location;

  if (isCompareUnlock) {
    if (!body.email || !isValidEmail(String(body.email).trim())) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }
    if (!body.website || String(body.website).trim().length < 1) {
      return NextResponse.json({ error: "Missing website" }, { status: 400 });
    }
    if (!body.message || String(body.message).trim().length < 1) {
      return NextResponse.json(
        { error: "Missing competitor website" },
        { status: 400 },
      );
    }
  } else if (isCallback) {
    if (!body.name || String(body.name).trim().length < 1) {
      return NextResponse.json({ error: "Missing name" }, { status: 400 });
    }
    if (!body.phone || !isValidPhone(String(body.phone))) {
      return NextResponse.json({ error: "Valid phone required" }, { status: 400 });
    }
    if (body.email && String(body.email).trim() && !isValidEmail(String(body.email))) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
  } else if (isAuditGate) {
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
    if (!body.email || !isValidEmail(String(body.email))) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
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
    if (!body.email || !isValidEmail(String(body.email))) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
  }

  const email = String(body.email || "").trim();
  const lead = {
    intent:
      body.intent ??
      (isCompareUnlock
        ? "competitor-compare"
        : isCallback
          ? "call-request"
          : "general"),
    path,
    buyerIntent: body.buyerIntent ?? "",
    name: String(
      body.name ||
        (isCompareUnlock && email ? email.split("@")[0] : "") ||
        "",
    ),
    company: String(body.company || body.name || ""),
    email,
    phone: String(body.phone || ""),
    website: body.website ?? "",
    cityState: String(location || ""),
    service:
      body.service ??
      (isCompareUnlock
        ? "Competitor compare unlock"
        : isCallback
          ? "Call request"
          : ""),
    businessType: body.businessType ?? "",
    budget: body.budget ?? (isCompareUnlock ? "Compare unlock" : ""),
    timeline: body.timeline ?? (isCallback || isCompareUnlock ? "ASAP" : ""),
    consultation:
      body.consultation ??
      (isCompareUnlock
        ? "Email compare unlock"
        : isCallback
          ? "Phone call-back"
          : ""),
    message: body.message ?? "",
  };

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

  let opsCaseId: string | null = null;
  try {
    const opsCase = await createOpsCaseFromLead({
      intent: lead.intent,
      path: lead.path,
      name: lead.name,
      company: lead.company,
      email: lead.email,
      phone: lead.phone,
      website: lead.website,
      cityState: lead.cityState,
      service: lead.service,
      businessType: lead.businessType,
      budget: lead.budget,
      timeline: lead.timeline,
      message: lead.message,
    });
    opsCaseId = opsCase.id;
    if (opsCase.website.trim()) {
      void autoScanOpsCase(opsCase.id, opsCase.website)
        .then(async (scanned) => {
          if (!scanned || !lead.email) return;
          await saveCustomerReport({
            email: lead.email,
            website: scanned.website || opsCase.website,
            score: scanned.score,
            mode: scanned.scanMode,
            source: "lead-auto-scan",
            summary: `${scanned.issues.length} issues · status ${scanned.status}`,
            issues: scanned.issues,
            opsCaseId: scanned.id,
          });
        })
        .catch((error) => {
          console.error(
            "[ops/auto-scan]",
            error instanceof Error ? error.message : error,
          );
        });
    } else if (lead.email) {
      void saveCustomerReport({
        email: lead.email,
        website: lead.website || "",
        source: "lead",
        summary: lead.message || lead.service || "Contact request",
        issues: [],
        opsCaseId: opsCase.id,
      }).catch(() => undefined);
    }
  } catch (error) {
    console.error(
      "[ops/ingest]",
      error instanceof Error ? error.message : error,
    );
  }

  // Resend requires a to/from; confirmation only when the lead gave an email.
  const mailed = await sendLeadNotification({
    ...lead,
    email: lead.email || "noreply@shelfseo.com",
  });
  if (mailed.mode === "live" && lead.email && isValidEmail(lead.email)) {
    void sendLeadConfirmation({
      ...lead,
      email: lead.email,
    });
  }

  return NextResponse.json({
    ok: true,
    mode: mailed.mode,
    message: isCompareUnlock
      ? mailed.mode === "live"
        ? "Competitor compare unlocked. We emailed ShelfSEO your request."
        : "Competitor compare unlocked for this session."
      : isCallback
        ? mailed.mode === "live"
          ? "Call request emailed to ShelfSEO. We’ll call you shortly."
          : "Call request received. We’ll call you shortly."
        : mailed.mode === "live"
          ? "Lead emailed to ShelfSEO. A specialist will follow up within one business day."
          : "Lead received. A specialist will follow up within one business day.",
    thankYouPath: "/thank-you",
    emailId: mailed.id,
    emailConfigured: Boolean(process.env.RESEND_API_KEY),
    opsCaseId,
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
    hint: "POST callback { name, phone, consent }, compare-unlock { email, website, message, consent }, audit-gate, or full lead JSON → Resend when configured.",
  });
}
