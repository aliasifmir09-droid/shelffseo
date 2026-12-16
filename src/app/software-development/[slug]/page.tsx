import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { softwareServices, techStack, getSoftwareBySlug } from "@/lib/content/software-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return softwareServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getSoftwareBySlug(slug);
  if (!item) return {};
  return pageMetadata({ path: `/software-development/${item.slug}`, title: item.name, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getSoftwareBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="Software Development"
        collectionPath="/software-development"
        
        extras={
        <div className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">Technologies we deliver with</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {techStack.map((t) => (
              <li key={t} className="rounded-full border border-[var(--ss-border)] bg-white px-3 py-1 text-sm">{t}</li>
            ))}
          </ul>
        </div>
      }
      />
    </MarketingShell>
  );
}
