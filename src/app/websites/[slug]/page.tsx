import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { websiteServices, websiteProcess, websitePromise, getWebsiteBySlug } from "@/lib/content/website-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return websiteServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getWebsiteBySlug(slug);
  if (!item) return {};
  return pageMetadata({ path: `/websites/${item.slug}`, title: item.name, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWebsiteBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="Websites"
        collectionPath="/websites"
        process={websiteProcess}
        extras={
        <div className="mt-10 rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-xl font-semibold tracking-tight">Website promise</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{websitePromise}</p>
        </div>
      }
      />
    </MarketingShell>
  );
}
