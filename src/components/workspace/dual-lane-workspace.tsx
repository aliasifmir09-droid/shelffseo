"use client";

import {
  CursorStyleBuilderStudio,
  type CodeDiffFile,
} from "@/components/workspace/cursor-style-builder-studio";
import {
  ZeroCodeSeoFixCards,
  type ZeroCodeSeoFix,
} from "@/components/workspace/zero-code-seo-fix-cards";
import { ScrollArea } from "@/components/ui/scroll-area";

export function DualLaneWorkspace({
  fixes,
  isSubscribed,
  isSampleMode = true,
  studioFiles,
  studioPrompt,
  onUnlockSubscribe,
  onSendToBuilder,
  onMarkApplied,
  onGeneratePatch,
  onRequestDeploy,
}: {
  fixes: ZeroCodeSeoFix[];
  isSubscribed: boolean;
  isSampleMode?: boolean;
  studioFiles: CodeDiffFile[];
  studioPrompt: string;
  onUnlockSubscribe: () => void;
  onSendToBuilder: (builderPrompt: string, fixTitle: string) => void;
  onMarkApplied: (fixId: string, lift: number) => void;
  onGeneratePatch: (prompt: string) => void;
  onRequestDeploy: (selectedFilePath: string) => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-3 p-3">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1E5631]/15 bg-white/80 px-4 py-2.5">
        <p className="text-xs text-[#3F3F3F]">
          <span className="font-semibold text-[#1E5631]">Two lanes:</span>{" "}
          Store Owner (no-code) plain-English fixes · Builder dark studio with
          Auto-approve OFF
        </p>
        <p className="text-[11px] text-[#5A5A5A]">
          Send to Code Studio keeps TODOs for keys &amp; live endpoints
        </p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="min-h-0 lg:col-span-6">
          <ScrollArea className="h-full max-h-[calc(100svh-14rem)]">
            <ZeroCodeSeoFixCards
              fixes={fixes}
              isSubscribed={isSubscribed}
              isSampleMode={isSampleMode}
              onUnlockSubscribe={onUnlockSubscribe}
              onSendToBuilder={onSendToBuilder}
              onMarkApplied={onMarkApplied}
            />
          </ScrollArea>
        </div>
        <div className="min-h-0 lg:col-span-6">
          <div className="h-full max-h-[calc(100svh-14rem)] min-h-[28rem]">
            <CursorStyleBuilderStudio
              key={studioPrompt}
              files={studioFiles}
              isSampleMode={isSampleMode}
              initialPrompt={studioPrompt}
              onGeneratePatch={onGeneratePatch}
              onRequestDeploy={onRequestDeploy}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
