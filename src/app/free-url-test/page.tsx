import { permanentRedirect } from "next/navigation";

/** Consolidate ranking signals on /free-seo-report and keep the website query. */
export default async function FreeUrlTestRedirectPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value) query.set(key, value);
  }
  const suffix = query.toString();
  permanentRedirect(suffix ? `/free-seo-report?${suffix}` : "/free-seo-report");
}
