import { NextResponse } from "next/server";
import { googleAuthConfigured } from "@/lib/auth/google";

export async function GET() {
  return NextResponse.json({
    google: googleAuthConfigured(),
    password: true,
    magicLink: true,
  });
}
