import type { Metadata } from "next";
import Link from "next/link";
import { io } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CustomerToolFrame } from "@/components/auth/customer-tool-frame";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { AgencyDigestTool } from "@/components/tools/agency-digest-tool";
import { AgentReadinessTool } from "@/components/tools/agent-readiness-tool";
import { AgenticFeedTool } from "@/components/tools/agentic-feed-tool";
import { AiEngineMatrixTool } from "@/components/tools/ai-engine-matrix-tool";
import { DiffPusherTool } from "@/components/tools/diff-pusher-tool";
import { FunnelVisibilityTool } from "@/components/tools/funnel-visibility-tool";
import { LlmsTxtTool } from "@/components/tools/llms-txt-tool";
import { LockedResearchPanel } from "@/components/tools/locked-research-panel";
import { ToolWorkspace } from "@/components/tools/tool-workspace";
import { readCustomerSession } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";
import { listAllCustomerReports, listCustomerReports } from "@/lib/auth/reports";
import { pageMetadata } from "@/lib/seo/site";
import { getTool, tools } from "@/lib/tools/catalog";
import {
  customerResearchUnlocked,
  isPaidResearchTool,
} from "@/lib/tools/paid-lock";
import { runClientTool, toolCacheIsFresh } from "@/lib/tools/run-client-tool";
import { normalizeWebsite } from "@/lib/tools/subscription";
import { buildToolPayload } from "@/lib/tools/sample-data";
import {
  readToolResult,
  readToolSubscription,
  saveToolResult,
} from "@/lib/tools/subscription";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

function hostKey(raw: string) {
  const value = raw.trim();
  if (!value) return "";
  try {
    return new URL(value.startsWith("http") ? value : `https://${value}`)
      .hostname.replace(/^www\./, "")
      .toLowerCase();
  } catch {
    return value.replace(/^www\./, "").toLowerCase();
  }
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
  const reports = session?.email
    ? hasFullPackageAccess(session.email)
      ? await listAllCustomerReports(40).catch(() => [])
      : await listCustomerReports(session.email, 5).catch(() => [])
    : [];
  const researchUnlocked = await customerResearchUnlocked(session?.email);
  if (isPaidResearchTool(tool) && !researchUnlocked) {
    const lock = (
      <LockedResearchPanel
        toolName={tool.name}
        site={customerSite || reports[0]?.hostname || subscription?.hostname}
        requested={subscription?.status === "requested"}
      />
    );
    if (customerSite || session?.email) {
      return (
        <CustomerToolFrame
          site={customerSite || reports[0]?.hostname || "Your website"}
          title={tool.name}
        >
          {lock}
        </CustomerToolFrame>
      );
    }
    return (
      <MarketingShell>
        <section className="ss-container py-8 sm:py-10">
          <p className="ss-eyebrow">Locked keyword tool</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ss-ink)]">
            {tool.name}
          </h1>
          <div className="mt-6">{lock}</div>
        </section>
      </MarketingShell>
    );
  }
  const siteHost = hostKey(customerSite);
  const savedReport = siteHost
    ? reports.find((report) => hostKey(report.hostname || report.website) === siteHost)
    : undefined;
  if (subscription?.status === "active" && session?.email) {
    const saved = await readToolResult(session.email, slug).catch(() => null);
    const clientPayload =
      toolCacheIsFresh(saved, subscription.hostname, tool)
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

  if (customerSite) {
    const fullAccess = Boolean(session?.email && hasFullPackageAccess(session.email));
    const website =
      savedReport?.website ||
      subscription?.website ||
      (fullAccess ? normalizeWebsite(customerSite) || "" : "");
    const allowed =
      Boolean(session?.email) &&
      (Boolean(savedReport) ||
        fullAccess ||
        (subscription?.status === "active" &&
          hostKey(subscription.hostname) === siteHost));
    let livePayload = null;
    if (allowed && session?.email && website) {
      const saved = await readToolResult(session.email, slug).catch(() => null);
      livePayload = toolCacheIsFresh(saved, siteHost, tool)
        ? saved
        : await runClientTool(slug, website).catch(() => null);
      if (livePayload && livePayload !== saved) {
        await saveToolResult(session.email, website, livePayload).catch(() => undefined);
      }
    }

    return (
      <CustomerToolFrame site={siteHost || customerSite} title={tool.name}>
        {livePayload ? (
          <ToolWorkspace
            tool={tool}
            initialPayload={livePayload}
            clientSite={siteHost || customerSite}
            variant="dash"
          />
        ) : (
          <section className="ss-dash-panel">
            <div className="ss-dash-panel-head">
              <h2>Open the saved report first</h2>
              <span>Same website</span>
            </div>
            <p className="ss-dash-muted">
              {allowed
                ? `The live result for ${siteHost || customerSite} could not be read. Open the saved report and try this tool again.`
                : `This tool shows the live result for ${siteHost || customerSite}. Log in with the email that saved the report for this website. The sample store is not this website.`}
            </p>
            <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
              <Link href="/login?next=/account" className="ss-dash-btn-primary">
                Log in
              </Link>
              <Link href="/account" className="ss-dash-btn-ghost">
                Open dashboard
              </Link>
            </div>
          </section>
        )}
      </CustomerToolFrame>
    );
  }

  if (session?.email && hasFullPackageAccess(session.email) && reports[0]?.website) {
    const website = reports[0].website;
    const siteHost = hostKey(reports[0].hostname || website);
    const saved = await readToolResult(session.email, slug).catch(() => null);
    const livePayload = toolCacheIsFresh(saved, siteHost, tool)
      ? saved
      : await runClientTool(slug, website).catch(() => null);
    if (livePayload && livePayload !== saved) {
      await saveToolResult(session.email, website, livePayload).catch(() => undefined);
    }
    return (
      <CustomerToolFrame site={siteHost} title={tool.name}>
        {livePayload ? (
          <ToolWorkspace
            tool={tool}
            initialPayload={livePayload}
            clientSite={siteHost}
            variant="dash"
          />
        ) : (
          <section className="ss-dash-panel">
            <p className="ss-dash-muted">
              The live result for {siteHost} could not be read. Open the saved report and try again.
            </p>
          </section>
        )}
      </CustomerToolFrame>
    );
  }

  const ownHeading =
    slug === "agentic-feed-validator" ||
    slug === "llms-txt-generator" ||
    slug === "diff-pusher" ||
    slug === "ai-engine-matrix" ||
    slug === "funnel-stage-visibility" ||
    slug === "agency-win-digest";

  return (
    <MarketingShell>
      <section className="ss-container py-8 sm:py-10">
        {ownHeading ? null : (
          <>
            <p className="ss-eyebrow">{`Digital tool · ≈ ${tool.suiteEquivalent}`}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ss-ink)]">
              {tool.name}
            </h1>
          </>
        )}
        <p className="mb-3 mt-3">
          <Link href="/tools" className="text-sm font-semibold text-[var(--ss-blue)]">
            All tools
          </Link>
          {subscription?.status === "active" ? (
            <span className="ml-3 text-sm text-[#4A5B73]">Results for {subscription.hostname}</span>
          ) : customerSite ? (
            <span className="ml-3 text-sm text-[#4A5B73]">Site: {customerSite}</span>
          ) : (
            <Link href="/contact" className="ml-3 text-sm font-semibold text-[var(--ss-blue)]">
              Contact ShelfSEO for the solution
            </Link>
          )}
        </p>
        {ownHeading ? null : (
          <p className="mb-5 max-w-2xl text-sm text-[#4A5B73]">{tool.summary}</p>
        )}
        {body}
      </section>
    </MarketingShell>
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
        <CustomerToolFrame site="Website" title="Loading tool">
          <section className="ss-dash-panel">
            <p className="ss-dash-muted">Loading the result for this website…</p>
          </section>
        </CustomerToolFrame>
      }
    >
      <ToolPageBody params={params} searchParams={searchParams} />
    </Suspense>
  );
}
