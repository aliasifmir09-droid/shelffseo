import { NextResponse } from "next/server";
import {
  clearCustomerSession,
  destroyCustomerSession,
} from "@/lib/auth/customer";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  try {
    await destroyCustomerSession();
  } catch {
    /* ignore */
  }
  const response = NextResponse.json({ ok: true });
  return clearCustomerSession(response);
}
