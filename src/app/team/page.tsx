import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/team",
  title: "Team and delivery model",
  description:
    "ShelfSEO is an NYC-based team serving businesses nationwide. Honest delivery roles until named founder bios are published.",
});

const roles = [
  {
    title: "SEO specialists",
    detail: "Audits, prioritization, Fix Sprints, local and national ranking programs.",
  },
  {
    title: "Website and product delivery",
    detail: "Starter, Growth, and Corporate website builds with SEO foundations and launch support.",
  },
  {
    title: "Implementation and reporting",
    detail: "Approvals, deployment coordination, re-scans, and Detected → Verified client reporting.",
  },
];

export default function TeamPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container max-w-3xl py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Team</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            NYC headquarters · nationwide delivery
          </h1>
          <p className="mt-5 text-lg text-[var(--ss-ink-soft)]">{company.tagline}</p>
          <div className="mt-6 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-5 text-sm text-[var(--ss-ink-soft)]">
            <p className="font-semibold text-[var(--ss-ink)]">Delivery model</p>
            <p className="mt-2">
              ShelfSEO is operated from New York with a lean core team. Specialized website,
              development, and SEO work may involve vetted subcontractors under confidentiality
              expectations — disclosed when required by the engagement. We do not invent staff
              photos or fictional employee bios.
            </p>
            <p className="mt-3">
              Named founder and leadership profiles with photos will be published here when ready.
              Until then, contact the operating team directly for sales and delivery questions.
            </p>
          </div>
          <div className="mt-6 space-y-1 text-sm text-[var(--ss-ink-soft)]">
            <p>
              Email:{" "}
              <a className="font-medium text-[var(--ss-ink)]" href={`mailto:${companyContact.email}`}>
                {companyContact.email}
              </a>
            </p>
            {hasLivePhone() ? (
              <p>
                Phone:{" "}
                <a className="font-medium text-[var(--ss-ink)]" href={companyContact.phoneHref}>
                  {companyContact.phone}
                </a>
              </p>
            ) : null}
            <p>{companyContact.locationStatement}</p>
            <p>{companyContact.hours}</p>
            <p>{companyContact.responseTime}</p>
            <p className="pt-2">{company.googleBusinessProfileNote}</p>
          </div>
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
