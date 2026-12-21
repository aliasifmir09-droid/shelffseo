import { NextResponse } from "next/server";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  return NextResponse.json(
    { error: "Password signup is off. Use the email code." },
    { status: 404 },
  );
}
