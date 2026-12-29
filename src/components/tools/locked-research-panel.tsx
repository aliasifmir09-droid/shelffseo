import Link from "next/link";

export function LockedResearchPanel({
  toolName,
  site,
}: {
  toolName: string;
  site?: string;
  requested?: boolean;
}) {
  return (
    <section className="ss-dash-panel ss-dash-lock" aria-label="Website issues and contact">
      <p className="ss-dash-crumb">Contact for the solution</p>
      <h2>{toolName} is not part of the free scan</h2>
      <p className="ss-dash-muted">
        One email covers one website and 4 free checks in 30 days. Log in and run
        the free check to see the mistakes
        {site ? ` on ${site}` : " on that website"}. After the report is saved,
        the account can search keywords and compare another domain. This public
        page stays locked. Call ShelfSEO if you want this research done for you.
      </p>
      <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
        <Link href="/contact" className="ss-lock-btn ss-lock-btn-primary">
          Contact ShelfSEO
        </Link>
        <a href="tel:+19174605550" className="ss-lock-btn">
          Call (917) 460-5550
        </a>
        <Link href="/free-seo-checker" className="ss-lock-btn">
          See the mistakes
        </Link>
      </div>
    </section>
  );
}
