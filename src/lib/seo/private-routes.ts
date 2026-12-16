/**
 * Application / sample-workspace routes that must not appear as public
 * customer data. Proxy redirects these to /sample-report.
 */
export const privateAppRoutes = [
  "/pages",
  "/overview",
  "/reports",
  "/projects",
  "/scan",
  "/settings",
  "/workspace",
  "/onboarding",
  "/visibility",
  "/fixes",
  "/dashboard",
  "/corporate-dashboard",
  "/content",
  "/research",
] as const;

export type PrivateAppRoute = (typeof privateAppRoutes)[number];

export function isPrivateAppPath(pathname: string): boolean {
  const path = pathname.split("?")[0]?.replace(/\/$/, "") || "/";
  return privateAppRoutes.some(
    (route) => path === route || path.startsWith(`${route}/`),
  );
}
