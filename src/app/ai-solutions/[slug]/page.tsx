import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceDetail } from "@/components/marketing/service-detail";
import { aiServices, aiBusinessBenefits, getAiBySlug } from "@/lib/content/ai-services";
import { pageMetadata } from "@/lib/seo/site";

export async function generateStaticParams() {
  return aiServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getAiBySlug(slug);
  if (!item) return {};
  return pageMetadata({ path: `/ai-solutions/${item.slug}`, title: item.name, description: item.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getAiBySlug(slug);
  if (!item) notFound();
  return (
    <MarketingShell>
      <ServiceDetail
        service={item}
        collectionLabel="AI Solutions"
        collectionPath="/ai-solutions"
        
        extras={
        <div className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">Business outcomes</h2>
          <ul className="mt-4 space-y-2">
            {aiBusinessBenefits.map((b) => (
              <li key={b} className="text-sm text-[var(--ss-ink-soft)]">• {b}</li>
            ))}
          </ul>
        </div>
      }
      />
    </MarketingShell>
  );
}
