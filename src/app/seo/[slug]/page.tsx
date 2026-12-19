import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { seoServices, seoJourney, getSeoBySlug } from "@/lib/content/seo-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return seoServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getSeoBySlug(slug);
  if (!item) return {};
  const title = item.title.replace(/\s+[—-]\s+ShelfSEO$/, "").trim() || item.name;
  return pageMetadata({ path: `/seo/${item.slug}`, title, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getSeoBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="SEO"
        collectionPath="/seo"
        process={seoJourney}
        
      />
    </MarketingShell>
  );
}
