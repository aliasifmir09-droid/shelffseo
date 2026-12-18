import { NextResponse } from "next/server";
import {
  attachOpsSession,
  clearOpsSession,
  opsAuthConfigured,
  opsDevBypassAllowed,
  readOpsSessionOk,
  verifyOpsKey,
} from "@/lib/ops/auth";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { clientIp } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

export async function GET() {
  const unlocked = await readOpsSessionOk();
  return NextResponse.json({
    unlocked,
    authConfigured: opsAuthConfigured(),
    devBypass: opsDevBypassAllowed(),
  });
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`ops-unlock:${ip}`, 12)) {
    return NextResponse.json(
      { error: "Too many unlock attempts." },
      { status: 429 },
    );
  }

  let body: { key?: string };
  try {
    body = (await request.json()) as { key?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const key = String(body.key || "").trim();
  if (!verifyOpsKey(key)) {
    return NextResponse.json(
      {
        error: opsAuthConfigured()
          ? "Invalid ops key."
          : "OPS_DASHBOARD_KEY is not set in this environment.",
        code: "OPS_BAD_KEY",
      },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true, unlocked: true });
  return attachOpsSession(response, key || "dev");
}

export async function DELETE(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  const response = NextResponse.json({ ok: true, unlocked: false });
  return clearOpsSession(response);
}
