import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { companyContact, hasLivePhone } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/team",
  title: "ShelfSEO team and delivery roles",
  description:
    "ShelfSEO works from Jackson Heights, New York. SEO, website, and reporting roles deliver work for businesses across the United States.",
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
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            <p>
              <strong className="text-[var(--ss-ink)]">Vision. </strong>
              {company.vision}
            </p>
            <p>
              <strong className="text-[var(--ss-ink)]">Mission. </strong>
              {company.mission}
            </p>
          </div>
          <div className="mt-6 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-5 text-sm text-[var(--ss-ink-soft)]">
            <p className="font-semibold text-[var(--ss-ink)]">Who does the work</p>
            <p className="mt-2">
              ShelfSEO is operated from Jackson Heights, New York, with a lean core team. SEO,
              website, and application work is delivered by the roles below. Specialized work may
              use vetted subcontractors, and that is disclosed when the engagement requires it.
            </p>
            <p className="mt-3">
              This page does not list invented employee names, photos, or a headcount. Named
              leadership profiles will be added when they are ready. For sales and delivery
              questions, contact the team directly.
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
