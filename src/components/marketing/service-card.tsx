import Link from "next/link";
import type { OverviewService } from "@/lib/content/types";

const accents: Record<OverviewService["accent"], string> = {
  blue: "bg-[var(--ss-blue)]",
  violet: "bg-[var(--ss-violet)]",
  teal: "bg-[var(--ss-teal)]",
  navy: "bg-[var(--ss-navy)]",
};

export function ServiceCard({ service }: { service: OverviewService }) {
  return (
    <article className="ss-card flex h-full flex-col p-6">
      <div className={`mb-4 h-1.5 w-10 rounded-full ${accents[service.accent]}`} />
      <h3 className="text-lg font-semibold tracking-tight text-[var(--ss-ink)]">
        {service.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
        {service.summary}
      </p>
      <dl className="mt-5 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-[var(--ss-ink)]">Who it is for</dt>
          <dd className="mt-1 text-[var(--ss-ink-soft)]">{service.whoFor}</dd>
        </div>
        <div>
          <dt className="font-medium text-[var(--ss-ink)]">Main deliverables</dt>
          <dd className="mt-1 text-[var(--ss-ink-soft)]">
            {service.deliverables.join(" · ")}
          </dd>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <div>
            <dt className="font-medium text-[var(--ss-ink)]">Timeline</dt>
            <dd className="mt-1 text-[var(--ss-ink-soft)]">{service.timeline}</dd>
          </div>
          <div>
            <dt className="font-medium text-[var(--ss-ink)]">Starting price</dt>
            <dd className="mt-1 text-[var(--ss-ink-soft)]">{service.startingPrice}</dd>
          </div>
        </div>
      </dl>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href={service.href}
          className="rounded-md bg-[var(--ss-navy)] px-3 py-2 text-sm font-semibold text-white hover:bg-black"
        >
          View service
        </Link>
        <Link
          href={`/contact?service=${encodeURIComponent(service.name)}`}
          className="rounded-md border border-[var(--ss-border)] px-3 py-2 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
        >
          Request quote
        </Link>
      </div>
    </article>
  );
}
