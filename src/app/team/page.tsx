import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/team",
  title: "Team",
  description:
    "ShelfSEO is an NYC-based team serving businesses nationwide across SEO, AI visibility, websites, and digital development.",
});

const roles = [
  {
    title: "SEO and AI visibility specialists",
    detail: "Audits, prioritization, Fix Sprints, and monthly growth programs.",
  },
  {
    title: "Website and product builders",
    detail: "Starter, Growth, and Corporate website delivery with SEO foundations.",
  },
  {
    title: "Implementation and reporting",
    detail: "Approvals, deployment coordination, re-scans, and client dashboard reporting.",
  },
];

export default function TeamPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container max-w-3xl py-14">
          <p className="ss-eyebrow">Team</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            NYC-based team serving businesses nationwide
          </h1>
          <p className="mt-5 text-lg text-[var(--ss-ink-soft)]">
            {company.tagline}
          </p>
          <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
            We publish named founder/team bios and photos when ready. Until then, this page
            describes delivery roles honestly — no invented staff profiles or stock headshots
            presented as employees.
          </p>
          <div className="mt-6 space-y-1 text-sm text-[var(--ss-ink-soft)]">
            <p>Email: {company.email}</p>
            <p>{company.location}</p>
            <p>{company.serviceArea}</p>
            <p>{company.phoneNote}</p>
            <p className="pt-2">{company.googleBusinessProfileNote}</p>
          </div>
          <p className="mt-6 text-sm text-[var(--ss-ink-soft)]">{company.nycNiche}</p>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 md:grid-cols-3">
        {roles.map((role) => (
          <article key={role.title} className="ss-card p-6">
            <h2 className="text-lg font-semibold tracking-tight">{role.title}</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{role.detail}</p>
          </article>
        ))}
      </section>
      <section className="ss-container pb-16">
        <Link
          href="/contact"
          className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Contact the team
        </Link>
      </section>
    </MarketingShell>
  );
}
