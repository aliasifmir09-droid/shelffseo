import { permanentRedirect } from "next/navigation";

/** Consolidate ranking signals on /free-seo-checker. The site redirect keeps the website query. */
export default function FreeSeoReportRedirectPage() {
  permanentRedirect("/free-seo-checker");
}
