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
        The free scan shows the mistakes
        {site ? ` on ${site}` : " on the website"}, and you can scan one other
        site. ShelfSEO does not take payment online. Contact us for the solution.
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
