import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { brandingServices, getBrandingBySlug } from "@/lib/content/branding-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return brandingServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getBrandingBySlug(slug);
  if (!item) return {};
  return pageMetadata({ path: `/branding/${item.slug}`, title: item.name, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getBrandingBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="Branding"
        collectionPath="/branding"
        
        
      />
    </MarketingShell>
  );
}
