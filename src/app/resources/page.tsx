import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/resources",
  title: "Resources",
  description: "ShelfSEO resources on SEO audits, website launches, app delivery, and digital growth.",
});

const links = [
  { href: "/seo/seo-audit", title: "SEO audit journey", detail: "How we crawl, prioritize, and repair." },
  { href: "/websites/website-design", title: "Website delivery process", detail: "Discovery through launch and maintenance." },
  { href: "/mobile-apps", title: "Mobile app process", detail: "From requirements to store submission." },
  { href: "/pricing", title: "Pricing ranges", detail: "Starting prices and scope guidance." },
  { href: "/security", title: "Security & approvals", detail: "Human approval and secure delivery." },
  { href: "/audit", title: "Free audit", detail: "Enter a URL and see the sample report." },
];

export default function ResourcesPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Resources</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">Practical guides and process pages</h1>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="ss-card block p-5 hover:border-[var(--ss-blue)]">
            <h2 className="font-semibold tracking-tight">{link.title}</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{link.detail}</p>
          </Link>
        ))}
      </section>
    </MarketingShell>
  );
}
