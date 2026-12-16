import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { ecommerceServices, ecommerceMetrics, getEcommerceBySlug } from "@/lib/content/ecommerce-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return ecommerceServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getEcommerceBySlug(slug);
  if (!item) return {};
  return pageMetadata({ path: `/ecommerce/${item.slug}`, title: item.name, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getEcommerceBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="Ecommerce"
        collectionPath="/ecommerce"
        
        extras={
        <div className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">Ecommerce metrics we track</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {ecommerceMetrics.map((m) => (
              <li key={m} className="rounded-lg border border-[var(--ss-border)] bg-white px-3 py-2 text-sm">{m}</li>
            ))}
          </ul>
        </div>
      }
      />
    </MarketingShell>
  );
}
