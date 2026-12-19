export const LOGIN_NEXT_COOKIE = "ss_login_next";

/** Allow only same-site relative paths, including a query string. */
export function safeLoginNext(raw: string | null | undefined): string | null {
  const value = String(raw || "").trim();
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  if (value.includes("\\") || value.includes("\n") || value.includes("\r")) return null;
  if (value.length > 800) return null;
  const path = value.split("?")[0]?.split("#")[0] || "";
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("://")) return null;
  return value;
}

export function loginNextFromCookie(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const part = cookieHeader
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${LOGIN_NEXT_COOKIE}=`));
  if (!part) return null;
  try {
    return safeLoginNext(decodeURIComponent(part.slice(LOGIN_NEXT_COOKIE.length + 1)));
  } catch {
    return null;
  }
}
