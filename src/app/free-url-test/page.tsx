import { permanentRedirect } from "next/navigation";

/** Consolidate ranking signals on /free-seo-report */
export default function FreeUrlTestRedirectPage() {
  permanentRedirect("/free-seo-report");
}
