/** Resend email helper — sample/log fallback when secrets are unset. */

export type LeadMailPayload = {
  intent: string;
  path: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  website?: string;
  cityState?: string;
  service?: string;
  businessType?: string;
  budget?: string;
  timeline?: string;
  consultation?: string;
  buyerIntent?: string;
  message?: string;
};

export function hasResendSecrets(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

function fromAddress(): string {
  // Prefer an address on the verified shelfseo.com domain (Resend rejects
  // onboarding@resend.dev once you need to notify non-account inboxes).
  const configured =
    process.env.RESEND_FROM_EMAIL ||
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL ||
    "hello@shelfseo.com";
  if (configured.includes("<")) return configured;
  return `ShelfSEO <${configured}>`;
}

/** Inbox(es) that receive new leads — default both Gmail + hello@. */
function notifyAddresses(): string[] {
  const configured =
    process.env.LEADS_NOTIFY_EMAIL ||
    "shelfseo@gmail.com,hello@shelfseo.com";
  const list = configured
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  return list.length > 0 ? list : ["shelfseo@gmail.com", "hello@shelfseo.com"];
}

function formatLeadHtml(lead: LeadMailPayload): string {
  const rows = [
    ["Intent", lead.intent],
    ["Path", lead.path],
    ["Name", lead.name],
    ["Company", lead.company],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Website", lead.website || "—"],
    ["City / state", lead.cityState || "—"],
    ["Service", lead.service || "—"],
    ["Business type", lead.businessType || "—"],
    ["Budget", lead.budget || "—"],
    ["Timeline", lead.timeline || "—"],
    ["Consultation", lead.consultation || "—"],
    ["Buyer intent", lead.buyerIntent || "—"],
    ["Message", lead.message || "—"],
  ];
  return `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.5;color:#0B1220">
      <h1 style="font-size:18px;margin:0 0 12px">New ShelfSEO lead</h1>
      <table style="border-collapse:collapse;width:100%;max-width:640px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 8px;border-bottom:1px solid #E6EDF7;font-weight:600;width:140px">${k}</td><td style="padding:6px 8px;border-bottom:1px solid #E6EDF7">${String(v).replace(/</g, "&lt;")}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin-top:16px;font-size:12px;color:#4A5B73">Sent via Resend · ShelfSEO lead inbox</p>
    </div>
  `;
}

function formatLeadText(lead: LeadMailPayload): string {
  return [
    `New ShelfSEO lead`,
    `Intent: ${lead.intent}`,
    `Path: ${lead.path}`,
    `Name: ${lead.name}`,
    `Company: ${lead.company}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Website: ${lead.website || "—"}`,
    `City/state: ${lead.cityState || "—"}`,
    `Service: ${lead.service || "—"}`,
    `Business type: ${lead.businessType || "—"}`,
    `Budget: ${lead.budget || "—"}`,
    `Timeline: ${lead.timeline || "—"}`,
    `Message: ${lead.message || "—"}`,
  ].join("\n");
}

export async function sendLeadNotification(
  lead: LeadMailPayload,
): Promise<{ mode: "live" | "sample"; id?: string; error?: string }> {
  if (!hasResendSecrets()) {
    console.info("[lead:email:sample]", {
      intent: lead.intent,
      path: lead.path,
      recipients: notifyAddresses().length,
      fromConfigured: Boolean(fromAddress()),
    });
    return { mode: "sample" };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const isCall = lead.path === "callback" || lead.intent.includes("call");
    const subject = isCall
      ? `Call request · ${lead.name} · ${lead.phone}`
      : `New lead · ${lead.company || lead.name} · ${lead.intent}`;
    const replyTo =
      lead.email &&
      lead.email !== "noreply@shelfseo.com" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)
        ? lead.email
        : undefined;
    const result = await resend.emails.send({
      from: fromAddress(),
      to: notifyAddresses(),
      ...(replyTo ? { replyTo } : {}),
      subject,
      html: formatLeadHtml(lead),
      text: formatLeadText(lead),
    });

    if (result.error) {
      console.error("[lead:email:error]", result.error);
      return { mode: "sample", error: result.error.message };
    }

    return { mode: "live", id: result.data?.id };
  } catch (err) {
    console.error("[lead:email:exception]", err);
    return {
      mode: "sample",
      error: err instanceof Error ? err.message : "Resend send failed",
    };
  }
}

/** Optional confirmation to the submitter — only when live Resend is configured. */
export async function sendLeadConfirmation(
  lead: LeadMailPayload,
): Promise<void> {
  if (!hasResendSecrets()) return;
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const loginUrl = `${(process.env.NEXT_PUBLIC_APP_URL || "https://www.shelfseo.com").replace(/\/$/, "")}/login`;
    await resend.emails.send({
      from: fromAddress(),
      to: [lead.email],
      subject: "We received your ShelfSEO request",
      text: [
        `Hi ${lead.name},`,
        ``,
        `Thanks for contacting ShelfSEO. We received your request (${lead.intent}).`,
        `A specialist will follow up within one business day.`,
        ``,
        `View your project anytime (email login — no password):`,
        loginUrl,
        ``,
        `— ShelfSEO · Jackson Heights, NY · (917) 460-5550`,
      ].join("\n"),
    });
  } catch (err) {
    console.error("[lead:confirm:error]", err);
  }
}

/** One-tap customer login link. */
export async function sendCustomerLoginLink(input: {
  email: string;
  loginUrl: string;
}): Promise<{ mode: "live" | "sample"; error?: string }> {
  if (!hasResendSecrets()) {
    console.info("[auth:login:sample]", { email: input.email });
    return { mode: "sample" };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: fromAddress(),
      to: [input.email],
      subject: "Your ShelfSEO login link",
      text: [
        `Sign in to ShelfSEO (no password needed):`,
        ``,
        input.loginUrl,
        ``,
        `This link expires in 20 minutes. If you did not request it, ignore this email.`,
        ``,
        `— ShelfSEO`,
      ].join("\n"),
      html: `
        <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.5;color:#0B1220">
          <h1 style="font-size:18px;margin:0 0 12px">Sign in to ShelfSEO</h1>
          <p style="margin:0 0 16px">No password — use this secure link (expires in 20 minutes).</p>
          <p><a href="${input.loginUrl}" style="display:inline-block;background:#2563eb;color:#fff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:600">Open my dashboard</a></p>
          <p style="margin-top:16px;font-size:12px;color:#4A5B73">If you did not request this, you can ignore the email.</p>
        </div>
      `,
    });
    if (result.error) {
      console.error("[auth:login:error]", result.error);
      return { mode: "sample", error: result.error.message };
    }
    return { mode: "live" };
  } catch (err) {
    console.error("[auth:login:exception]", err);
    return {
      mode: "sample",
      error: err instanceof Error ? err.message : "Resend send failed",
    };
  }
}
