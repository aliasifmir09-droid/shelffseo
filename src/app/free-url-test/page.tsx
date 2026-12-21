import { permanentRedirect } from "next/navigation";

/** Consolidate ranking signals on /free-seo-checker. The site redirect keeps the website query. */
export default function FreeUrlTestRedirectPage() {
  permanentRedirect("/free-seo-checker");
}
