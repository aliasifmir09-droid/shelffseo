import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";

export async function GET() {
  try {
    const session = await readCustomerSession();
    if (!session) {
      return NextResponse.json({ authenticated: false });
    }
    return NextResponse.json({
      authenticated: true,
      email: session.email,
    });
  } catch {
    return NextResponse.json({ authenticated: false });
  }
}
