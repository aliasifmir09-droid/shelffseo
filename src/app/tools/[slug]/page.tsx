import type { Metadata } from "next";
import Link from "next/link";
import { io } from "next/cache";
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
import { runClientTool } from "@/lib/tools/run-client-tool";
import { buildToolPayload } from "@/lib/tools/sample-data";
import {
  readToolResult,
  readToolSubscription,
  saveToolResult,
} from "@/lib/tools/subscription";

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
  await io();
  const { slug } = await params;
  const { site } = await searchParams;
  const customerSite = String(site || "").trim();
  const tool = getTool(slug);
  if (!tool) notFound();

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

  const session = await readCustomerSession().catch(() => null);
  const subscription = session?.email
    ? await readToolSubscription(session.email).catch(() => null)
    : null;
  if (subscription?.status === "active" && session?.email) {
    const saved = await readToolResult(session.email, slug).catch(() => null);
    const clientPayload =
      saved && saved.subtitle.includes(subscription.hostname)
        ? saved
        : await runClientTool(slug, subscription.website).catch(() => null);
    if (clientPayload) {
      if (clientPayload !== saved) {
        await saveToolResult(session.email, subscription.website, clientPayload).catch(() => undefined);
      }
      body = (
        <>
          <ToolWorkspace tool={tool} initialPayload={clientPayload} clientSite={subscription.website} />
          {slug === "agent-readiness" ||
          slug === "agentic-feed-validator" ||
          slug === "llms-txt-generator" ||
          slug === "diff-pusher" ||
          slug === "ai-engine-matrix" ||
          slug === "funnel-stage-visibility" ||
          slug === "agency-win-digest" ? (
            <div className="mt-6">{body}</div>
          ) : null}
        </>
      );
    }
  }

  return (
    <AppShell
      eyebrow={`Digital tool · ≈ ${tool.suiteEquivalent}`}
      title={tool.name}
    >
      <p className="mb-3">
        <Link href="/tools" className="text-sm font-semibold text-[var(--ss-blue)]">
          All tools
        </Link>
        {subscription?.status === "active" ? (
          <span className="ml-3 text-sm text-[#4A5B73]">Results for {subscription.hostname}</span>
        ) : customerSite ? (
          <span className="ml-3 text-sm text-[#4A5B73]">Site: {customerSite}</span>
        ) : (
          <Link href="/tools/subscribe" className="ml-3 text-sm font-semibold text-[var(--ss-blue)]">
            Subscribe to see results for your website
          </Link>
        )}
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
