import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { maintenanceServices, getMaintenanceBySlug } from "@/lib/content/maintenance-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return maintenanceServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getMaintenanceBySlug(slug);
  if (!item) return {};
  return pageMetadata({ path: `/maintenance/${item.slug}`, title: item.name, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getMaintenanceBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="Maintenance"
        collectionPath="/maintenance"
        
        
      />
    </MarketingShell>
  );
}
