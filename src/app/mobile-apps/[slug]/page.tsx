import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { mobileServices, mobileProcess, mobileFeatures, getMobileBySlug } from "@/lib/content/mobile-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return mobileServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getMobileBySlug(slug);
  if (!item) return {};
  return pageMetadata({ path: `/mobile-apps/${item.slug}`, title: item.name, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getMobileBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="Mobile Apps"
        collectionPath="/mobile-apps"
        process={mobileProcess}
        extras={
        <div className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">Common app features</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {mobileFeatures.map((f) => (
              <li key={f} className="rounded-lg border border-[var(--ss-border)] bg-white px-3 py-2 text-sm">{f}</li>
            ))}
          </ul>
        </div>
      }
      />
    </MarketingShell>
  );
}
