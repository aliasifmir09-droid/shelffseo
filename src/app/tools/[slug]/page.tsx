import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { AgencyDigestTool } from "@/components/tools/agency-digest-tool";
import { AgentReadinessTool } from "@/components/tools/agent-readiness-tool";
import { AgenticFeedTool } from "@/components/tools/agentic-feed-tool";
import { AiEngineMatrixTool } from "@/components/tools/ai-engine-matrix-tool";
import { DiffPusherTool } from "@/components/tools/diff-pusher-tool";
import { FunnelVisibilityTool } from "@/components/tools/funnel-visibility-tool";
import { LlmsTxtTool } from "@/components/tools/llms-txt-tool";
import { ToolWorkspace } from "@/components/tools/tool-workspace";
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
  return {
    title: tool.name,
    description: tool.summary,
  };
}

async function ToolPageBody({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  if (slug === "agent-readiness") {
    return <AgentReadinessTool tool={tool} />;
  }
  if (slug === "agentic-feed-validator") {
    return <AgenticFeedTool tool={tool} />;
  }
  if (slug === "llms-txt-generator") {
    return <LlmsTxtTool tool={tool} />;
  }
  if (slug === "diff-pusher") {
    return <DiffPusherTool tool={tool} />;
  }
  if (slug === "ai-engine-matrix") {
    return <AiEngineMatrixTool tool={tool} />;
  }
  if (slug === "funnel-stage-visibility") {
    return <FunnelVisibilityTool tool={tool} />;
  }
  if (slug === "agency-win-digest") {
    return <AgencyDigestTool tool={tool} />;
  }
  if (slug === "prospect-pitch") {
    redirect("/prospect-pitch");
  }

  const payload = buildToolPayload(slug);
  if (!payload) notFound();

  return <ToolWorkspace tool={tool} initialPayload={payload} />;
}

export default function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100svh] items-center justify-center bg-[#eef5f2] text-sm text-muted-foreground">
          Loading tool…
        </div>
      }
    >
      <ToolPageBody params={params} />
    </Suspense>
  );
}
