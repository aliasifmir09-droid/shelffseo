import Link from "next/link";
import { company } from "@/lib/content/company";

/**
 * Always-visible mobile action bar — clear next steps without jargon.
 */
export function MobileActionBar() {
  return (
    <div className="ss-mobile-action-bar" role="navigation" aria-label="Quick actions">
      <Link href={company.phoneHref} className="ss-mobile-action-bar-btn ss-mobile-action-bar-call">
        Call us
      </Link>
      <Link
        href="/free-seo-checker"
        className="ss-mobile-action-bar-btn ss-mobile-action-bar-report"
      >
        Free checker
      </Link>
      <Link
        href="/nyc-seo-agency"
        className="ss-mobile-action-bar-btn ss-mobile-action-bar-site"
      >
        SEO NYC
      </Link>
    </div>
  );
}
