import { websiteDeliveryProcess } from "@/lib/content/website-packages";

export function WebsiteProcess({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={
        compact
          ? "border-y border-[var(--ss-border)] bg-white"
          : "border-b border-[var(--ss-border)] bg-white"
      }
    >
      <div className={compact ? "ss-container py-12" : "ss-container py-16"}>
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Website process</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Discover → Plan → Design → Build → Optimize → Launch → Grow
          </h2>
          <p className="mt-4 text-[var(--ss-ink-soft)]">
            SEO and AI visibility are built into every phase — not bolted on after launch.
          </p>
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {websiteDeliveryProcess.map((item, index) => (
            <li
              key={item.step}
              className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4"
            >
              <p className="text-xs font-semibold text-[var(--ss-blue)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-sm font-semibold tracking-tight">{item.step}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
