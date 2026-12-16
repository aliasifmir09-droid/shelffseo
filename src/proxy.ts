import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isPrivateAppPath } from "@/lib/seo/private-routes";

/**
 * Gate sample workspaces and app shells. Unauthenticated visitors are sent to
 * the intentional public sample-report page — never left on /pages-style demos.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!isPrivateAppPath(pathname)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/sample-report";
  url.search = "";
  url.searchParams.set("from", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/pages/:path*",
    "/pages",
    "/overview/:path*",
    "/overview",
    "/reports/:path*",
    "/reports",
    "/projects/:path*",
    "/projects",
    "/scan/:path*",
    "/scan",
    "/settings/:path*",
    "/settings",
    "/workspace/:path*",
    "/workspace",
    "/onboarding/:path*",
    "/onboarding",
    "/visibility/:path*",
    "/visibility",
    "/fixes/:path*",
    "/fixes",
    "/dashboard/:path*",
    "/dashboard",
    "/corporate-dashboard/:path*",
    "/corporate-dashboard",
    "/content/:path*",
    "/content",
    "/research/:path*",
    "/research",
  ],
};
