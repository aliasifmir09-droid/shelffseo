"use client";

import { Button } from "@/components/ui/button";

const FREE_INCLUDES = [
  "Readiness + SEO scores for your URL",
  "Plain-English list of what’s holding your store back",
  "Clear “what you should do” next steps (no coding jargon)",
];

const SUBSCRIBE_UNLOCKS = [
  "Step-by-step fixes written for store owners",
  "One-click “Copy Fix for Developer” briefs",
  "Reviewable code patches (UCP, schema, policies)",
  "Autopilot: one prompt across code, Python, SEO & deploy",
  "Re-checks as your store updates (ongoing readiness)",
];

export function SubscribeUnlockCard({
  sampleMode,
  unlocked,
  onSubscribe,
  onPreviewUnlock,
}: {
  sampleMode: boolean;
  unlocked: boolean;
  onSubscribe: () => void;
  onPreviewUnlock?: () => void;
}) {
  if (unlocked) {
    return (
      <div className="rounded-xl border border-[#1E5631]/25 bg-[#E6F2EA] p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#1E5631]">
          {sampleMode ? "Preview unlock · sample mode" : "Subscribed"}
        </p>
        <h3 className="mt-1 text-lg font-bold text-[#1A1A1A]">
          Fixes unlocked for this session
        </h3>
        <p className="mt-1 text-sm text-[#3F3F3F]">
          You can copy developer briefs, open code diffs, and run Autopilot in
          the workspace.{" "}
          {sampleMode
            ? "This is a sample-mode preview—live APIs turn on when secrets are bound."
            : "Re-run the scan anytime to track readiness as your store changes."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#1E5631]/20 bg-[#1E5631] p-5 text-[#F5EFE2]">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#dce8df]/90">
        Free scan complete · subscribe to unlock fixes
      </p>
      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">
        See the problems free. Unlock the fixes when you’re ready.
      </h3>
      <p className="mt-2 max-w-xl text-sm text-[#dce8df]/90">
        No coding required. Subscribe for plain-English action steps, developer
        briefs, and reviewable patches—plus ongoing re-checks so your store
        keeps moving forward.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-[#F5EFE2]/20 bg-[#F5EFE2]/10 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#dce8df]">
            Free forever
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#dce8df]/95">
            {FREE_INCLUDES.map((line) => (
              <li key={line}>· {line}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-[#F5EFE2]/35 bg-[#F5EFE2] p-4 text-[#1A1A1A]">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#1E5631]">
            With subscribe
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#3F3F3F]">
            {SUBSCRIBE_UNLOCKS.map((line) => (
              <li key={line}>· {line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button
          className="rounded-md bg-[#F5EFE2] text-[#1E5631] hover:bg-white"
          onClick={onSubscribe}
        >
          Subscribe to unlock fixes
        </Button>
        {sampleMode && onPreviewUnlock ? (
          <Button
            variant="outline"
            className="rounded-md border-[#F5EFE2]/40 bg-transparent text-[#F5EFE2] hover:bg-[#F5EFE2]/10"
            onClick={onPreviewUnlock}
          >
            Preview unlock (sample)
          </Button>
        ) : null}
      </div>
      {sampleMode ? (
        <p className="mt-3 text-xs text-[#dce8df]/75">
          You’re viewing a sample/preview scan until live DataForSEO secrets are
          added. Billing isn’t connected yet—use Preview unlock to try the
          subscribed experience locally.
        </p>
      ) : null}
    </div>
  );
}

export function LockedFixesTeaser({ patchCount }: { patchCount: number }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#d4cbb8] bg-[#fffcf6] p-5">
      <div className="pointer-events-none select-none blur-[2px] opacity-50">
        <p className="text-sm font-semibold text-[#1A1A1A]">
          {patchCount || 3} guided fix
          {(patchCount || 3) === 1 ? "" : "es"} ready
        </p>
        <ul className="mt-3 space-y-2 text-sm text-[#5c5a52]">
          <li>· Add AI shopping store profile (UCP)</li>
          <li>· Clarify shipping & return details for agents</li>
          <li>· Bind product schema to live catalog fields</li>
        </ul>
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-[#F5EFE2]/55 backdrop-blur-[1px]">
        <p className="rounded-full border border-[#1E5631]/25 bg-white px-4 py-2 text-xs font-semibold text-[#1E5631]">
          Fixes locked · subscribe to unlock
        </p>
      </div>
    </div>
  );
}
