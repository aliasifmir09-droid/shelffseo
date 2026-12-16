"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  sampleDiffPusherState,
  type PushTarget,
} from "@/lib/agentic/diff-pusher";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

export function DiffPusherTool({ tool }: { tool: ShelfSeoTool }) {
  const state = sampleDiffPusherState();
  const [queued, setQueued] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  function queuePush(target: PushTarget) {
    setQueued(target.id);
    setMessage(
      `Queued ${target.title} with Auto-approve OFF — human review required before Shopify write or GitHub merge.`,
    );
  }

  return (
    <div className="digital-lattice min-h-[100svh] text-[#07111F]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <Link
          href="/tools"
          className="text-xs text-[#4A5B73] hover:text-[#008CA3]"
        >
          ← All tools
        </Link>
        <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
          Execution · Auto-approve OFF
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
          {tool.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A5B73]">{tool.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge className="bg-[#07111F] text-white">Auto-approve OFF</Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            sample · no live Shopify/GitHub write
          </Badge>
        </div>

        {message ? (
          <p className="mt-4 rounded-xl border border-[#00B8D4]/40 bg-[#E6F9FC] px-4 py-3 text-sm text-[#07111F]">
            {message}
          </p>
        ) : null}

        <ul className="mt-8 space-y-3">
          {state.targets.map((target) => (
            <li
              key={target.id}
              className="rounded-xl border border-[#C5D3E8] bg-white/90 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold">{target.title}</h2>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {target.kind}
                    </Badge>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {target.status}
                    </Badge>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[#4A5B73]">
                    {target.destination}
                  </p>
                  <p className="mt-2 text-sm text-[#4A5B73]">{target.summary}</p>
                  {target.todos.length > 0 ? (
                    <ul className="mt-2 list-disc pl-5 text-xs text-amber-900">
                      {target.todos.map((todo) => (
                        <li key={todo}>TODO: {todo}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <Button
                  size="sm"
                  className="rounded-md"
                  disabled={queued === target.id}
                  onClick={() => queuePush(target)}
                >
                  {queued === target.id ? "Queued" : "Queue push"}
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/workspace?tab=autopilot"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Open Autopilot
          </Link>
          <Link
            href="/tools/agentic-feed-validator"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Agentic feed gaps
          </Link>
        </div>
      </div>
    </div>
  );
}
