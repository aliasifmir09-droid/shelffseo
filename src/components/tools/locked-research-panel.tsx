import Link from "next/link";

export function LockedResearchPanel({
  toolName,
  site,
  requested,
}: {
  toolName: string;
  site?: string;
  requested?: boolean;
}) {
  return (
    <section className="ss-dash-panel ss-dash-lock" aria-label="Locked keyword results">
      <p className="ss-dash-crumb">Locked</p>
      <h2>{toolName} is locked</h2>
      <p className="ss-dash-muted">
        The free scan shows website issues
        {site ? ` for ${site}` : ""}, and you can scan one other site. Keyword
        volume, ranking keywords, and keyword ideas stay locked until the paid
        tools are on. After payment is confirmed, this page shows the live result.
      </p>
      {requested ? (
        <p className="ss-dash-ok">
          Request received. Results stay locked until payment is confirmed.
        </p>
      ) : null}
      <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
        <Link href="/tools/subscribe" className="ss-lock-btn ss-lock-btn-primary">
          Pay to unlock
        </Link>
        <Link href="/contact?intent=tools-subscribe" className="ss-lock-btn">
          Contact ShelfSEO
        </Link>
        <a href="tel:+19174605550" className="ss-lock-btn">
          Call (917) 460-5550
        </a>
      </div>
    </section>
  );
}
