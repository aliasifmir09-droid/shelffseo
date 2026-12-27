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

const GMAIL_INBOX = "shelfseo@gmail.com";

/** Inbox(es) that receive new leads. Gmail is always included. */
function notifyAddresses(): string[] {
  const configured =
    process.env.LEADS_NOTIFY_EMAIL ||
    `${GMAIL_INBOX},hello@shelfseo.com`;
  const list = configured
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  if (!list.some((address) => address.toLowerCase() === GMAIL_INBOX)) {
    list.unshift(GMAIL_INBOX);
  }
  return list;
}

/** Staff notice when a visitor uses an email or receives a free report. Never includes a login code. */
export async function sendInboxNotice(input: {
  subject: string;
  lines: string[];
}): Promise<void> {
  const text = input.lines.filter(Boolean).join("\n");
  if (!hasResendSecrets()) {
    console.info("[inbox:sample]", {
      subject: input.subject,
      recipients: notifyAddresses().length,
    });
    return;
  }
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: fromAddress(),
      to: notifyAddresses(),
      subject: input.subject,
      text,
      html: `<div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.5;color:#0B1220"><h1 style="font-size:18px;margin:0 0 12px">${escapeHtml(input.subject)}</h1><pre style="white-space:pre-wrap;font-family:inherit;margin:0">${escapeHtml(text)}</pre></div>`,
    });
    if (result.error) {
      console.error("[inbox:error]", result.error);
    }
  } catch (err) {
    console.error("[inbox:exception]", err);
  }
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

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildLoginOtpEmail(input: {
  email: string;
  code: string;
  firstTime: boolean;
}) {
  const code = input.code.replace(/\D/g, "").slice(0, 6);
  const subject = input.firstTime
    ? `Welcome to ShelfSEO — your login code: ${code}`
    : `Your ShelfSEO login code: ${code}`;
  const heading = input.firstTime ? "Welcome to ShelfSEO" : "Your login code";
  const intro = input.firstTime
    ? "Your account is ready. Tap Copy code, then paste it on the login page."
    : "Tap Copy code, then paste it on the login page to open your dashboard.";
  const safeEmail = escapeHtml(input.email);
  const preheader = `Your ShelfSEO login code is ${code}. Tap Copy code, then paste it on the login page. It expires in 10 minutes.`;

  return {
    subject,
    text: [
      input.firstTime ? "Welcome to ShelfSEO." : "ShelfSEO login code.",
      "",
      intro,
      "",
      `Your login code: ${code}`,
      "",
      "Tap Copy code, then paste it on the login page:",
      `https://www.shelfseo.com/copy-code?code=${code}#${code}`,
      "https://www.shelfseo.com/login",
      "",
      "This code expires in 10 minutes.",
      "Do not share this code. ShelfSEO will never ask you for it by phone, chat, or email.",
      "If you did not request it, ignore this email.",
      "",
      "ShelfSEO",
      "37-68 74th St, Jackson Heights, NY 11372",
      "(917) 460-5550",
      "",
      `@www.shelfseo.com #${code}`,
    ].join("\n"),
    html: `
      <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0;padding:0;background:#e8eef6;">
        <tr>
          <td align="center" style="padding:28px 12px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border:1px solid #d7e2f0;border-radius:20px;overflow:hidden;">
              <tr>
                <td style="padding:22px 28px;background:#0b1220;">
                  <table role="presentation" cellspacing="0" cellpadding="0">
                    <tr>
                      <td valign="middle" style="padding:0 12px 0 0;">
                        <img src="https://www.shelfseo.com/brand/icon-180.png" width="40" height="40" alt="ShelfSEO" style="display:block;width:40px;height:40px;border:0;border-radius:10px;" />
                      </td>
                      <td valign="middle" style="font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:700;color:#ffffff;">Shelf<span style="color:#7db4ff;">SEO</span></td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding:26px 28px 8px;font-family:Arial,Helvetica,sans-serif;color:#0b1220;">
                  <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#2563eb;">${
                    input.firstTime ? "Welcome" : "Login code"
                  }</p>
                  <h1 style="margin:0 0 10px;font-size:28px;line-height:1.2;font-weight:700;color:#0b1220;">${heading}</h1>
                  <p style="margin:0;font-size:16px;line-height:1.55;color:#334155;">${intro}</p>
                </td>
              </tr>
              <tr>
                <td style="padding:20px 28px 8px;">
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f8ff;border:1px solid #d6e4fb;border-radius:16px;">
                    <tr>
                      <td align="center" style="padding:18px 16px 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#175cd3;">Copy this code</td>
                    </tr>
                    <tr>
                      <td align="center" style="padding:8px 16px 4px;">
                        <table role="presentation" cellspacing="0" cellpadding="0" style="background:#0b1220;border-radius:14px;">
                          <tr>
                            <td align="center" style="padding:16px 28px;font-family:Consolas,Monaco,monospace;font-size:34px;line-height:1.1;font-weight:700;letter-spacing:0.28em;color:#ffffff;-webkit-user-select:all;-moz-user-select:all;user-select:all;">${code}</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td align="center" style="padding:14px 16px 6px;">
                        <table role="presentation" cellspacing="0" cellpadding="0">
                          <tr>
                            <td align="center" bgcolor="#175cd3" style="background:#175cd3;border-radius:999px;">
                              <a href="https://www.shelfseo.com/copy-code?code=${code}#${code}" style="display:inline-block;padding:12px 22px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;">Copy code</a>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td align="center" style="padding:8px 20px 18px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#334155;">Tap Copy code, then paste it into the code box on the login page.</td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding:18px 28px 6px;">
                  <table role="presentation" cellspacing="0" cellpadding="0">
                    <tr>
                      <td align="center" bgcolor="#175cd3" style="background:#175cd3;border-radius:999px;">
                        <a href="https://www.shelfseo.com/login" style="display:inline-block;padding:13px 24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;">Open login page</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding:10px 28px 4px;">
                  <table role="presentation" cellspacing="0" cellpadding="0">
                    <tr>
                      <td style="padding:6px 10px;background:#eef4ff;border-radius:999px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:#175cd3;">Expires in 10 minutes</td>
                      <td width="8" style="width:8px;font-size:0;line-height:0;">&nbsp;</td>
                      <td style="padding:6px 10px;background:#f8fafc;border-radius:999px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:#475569;">One-time use</td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding:14px 28px 6px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#475569;">
                  Sent to ${safeEmail}.
                </td>
              </tr>
              <tr>
                <td style="padding:0 28px 22px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.55;color:#64748b;">
                  Do not share this code. ShelfSEO will never ask you for it by phone, chat, or email. If you did not request it, you can ignore this email.
                </td>
              </tr>
              <tr>
                <td style="padding:16px 28px 22px;border-top:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.55;color:#94a3b8;">
                  ShelfSEO · 37-68 74th St, Jackson Heights, NY 11372 · (917) 460-5550
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    `,
  };
}

/** Six-digit login code. First-time inboxes get a welcome. */
export async function sendLoginOtpEmail(input: {
  email: string;
  code: string;
  firstTime: boolean;
}): Promise<{ mode: "live" | "sample"; error?: string }> {
  const localOnly =
    process.env.NODE_ENV !== "production" && process.env.VERCEL !== "1";
  if (!hasResendSecrets()) {
    if (localOnly) {
      console.info("[auth:otp:dev]", { email: input.email, code: input.code });
    }
    return { mode: "sample" };
  }

  const message = buildLoginOtpEmail(input);

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: fromAddress(),
      to: [input.email],
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
    if (result.error) {
      console.error("[auth:otp:error]", result.error);
      return { mode: "sample", error: result.error.message };
    }
    return { mode: "live" };
  } catch (err) {
    console.error("[auth:otp:exception]", err);
    return {
      mode: "sample",
      error: err instanceof Error ? err.message : "Resend send failed",
    };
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
