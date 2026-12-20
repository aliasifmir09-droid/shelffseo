import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/site/app-shell";
import { AgencyDigestTool } from "@/components/tools/agency-digest-tool";
import { AgentReadinessTool } from "@/components/tools/agent-readiness-tool";
import { AgenticFeedTool } from "@/components/tools/agentic-feed-tool";
import { AiEngineMatrixTool } from "@/components/tools/ai-engine-matrix-tool";
import { DiffPusherTool } from "@/components/tools/diff-pusher-tool";
import { FunnelVisibilityTool } from "@/components/tools/funnel-visibility-tool";
import { LlmsTxtTool } from "@/components/tools/llms-txt-tool";
import { ToolWorkspace } from "@/components/tools/tool-workspace";
import { readCustomerSession } from "@/lib/auth/customer";
import { pageMetadata } from "@/lib/seo/site";
import { getTool, tools } from "@/lib/tools/catalog";
import { buildToolPayload } from "@/lib/tools/sample-data";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: "Tool" };
  return pageMetadata({
    path: `/tools/${tool.slug}`,
    title: tool.name,
    description: tool.summary,
  });
}

async function ToolPageBody({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ site?: string }>;
}) {
  const { slug } = await params;
  const { site } = await searchParams;
  const customerSite = String(site || "").trim();
  const tool = getTool(slug);
  if (!tool) notFound();

  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    const next = customerSite
      ? `/tools/${slug}?site=${encodeURIComponent(customerSite)}`
      : `/tools/${slug}`;
    redirect(`/login?next=${encodeURIComponent(next)}`);
  }

  if (slug === "prospect-pitch") {
    redirect("/prospect-pitch");
  }

  let body: React.ReactNode;
  if (slug === "agent-readiness") {
    body = <AgentReadinessTool tool={tool} />;
  } else if (slug === "agentic-feed-validator") {
    body = <AgenticFeedTool tool={tool} />;
  } else if (slug === "llms-txt-generator") {
    body = <LlmsTxtTool tool={tool} />;
  } else if (slug === "diff-pusher") {
    body = <DiffPusherTool tool={tool} />;
  } else if (slug === "ai-engine-matrix") {
    body = <AiEngineMatrixTool tool={tool} />;
  } else if (slug === "funnel-stage-visibility") {
    body = <FunnelVisibilityTool tool={tool} />;
  } else if (slug === "agency-win-digest") {
    body = <AgencyDigestTool tool={tool} />;
  } else {
    const payload = buildToolPayload(slug);
    if (!payload) notFound();
    body = <ToolWorkspace tool={tool} initialPayload={payload} />;
  }

  return (
    <AppShell
      eyebrow={`Digital tool · ≈ ${tool.suiteEquivalent}`}
      title={tool.name}
    >
      <p className="mb-3">
        <Link href="/account" className="text-sm font-semibold text-[var(--ss-blue)]">
          Back to dashboard
        </Link>
        {customerSite ? (
          <span className="ml-3 text-sm text-[#4A5B73]">Site: {customerSite}</span>
        ) : null}
      </p>
      <p className="mb-5 max-w-2xl text-sm text-[#4A5B73]">{tool.summary}</p>
      {body}
    </AppShell>
  );
}

export default function ToolPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ site?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <AppShell title="Loading tool…" hideTitle>
          <div className="rounded-2xl border border-[#E8EAF2] bg-white p-8 text-sm text-[#6B7C94]">
            Loading tool…
          </div>
        </AppShell>
      }
    >
      <ToolPageBody params={params} searchParams={searchParams} />
    </Suspense>
  );
}
