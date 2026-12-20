import { NextResponse } from "next/server";
import { googleAuthConfigured } from "@/lib/auth/google";

export async function GET() {
  return NextResponse.json({
    google: googleAuthConfigured(),
    password: false,
    otp: true,
    magicLink: false,
  });
}
