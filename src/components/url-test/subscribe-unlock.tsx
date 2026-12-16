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
      <div className="rounded-xl border border-[#99E6F0] bg-[#E6FAFD] p-5">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
          {sampleMode ? "Preview unlock · sample mode" : "Subscribed"}
        </p>
        <h3 className="mt-1 text-lg font-bold text-[#0B1220]">
          Fixes unlocked for this session
        </h3>
        <p className="mt-1 text-sm text-[#4A5B73]">
          Copy developer briefs, open code diffs, and run Autopilot in the
          workspace.{" "}
          {sampleMode
            ? "Sample-mode preview—live APIs turn on when secrets are bound."
            : "Re-run the scan anytime to track readiness as your store changes."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#1A2438] bg-[#0B1220] p-5 text-[#E8EEF8] sm:p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#00B8D4]">
        Free scan complete · subscribe to unlock fixes
      </p>
      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white">
        See the problems free. Unlock the fixes when you&apos;re ready.
      </h3>
      <p className="mt-2 max-w-xl text-sm text-[#A8B6CC]">
        No coding required. Subscribe for plain-English action steps, developer
        briefs, and reviewable patches—plus ongoing re-checks.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#7AD4E4]">
            Free forever
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#C5D3E8]">
            {FREE_INCLUDES.map((line) => (
              <li key={line}>· {line}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-[#00B8D4]/40 bg-white p-4 text-[#0B1220]">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
            With subscribe
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#334155]">
            {SUBSCRIBE_UNLOCKS.map((line) => (
              <li key={line}>· {line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button
          className="rounded-md bg-[#00B8D4] text-[#04131A] hover:bg-[#33CBE0]"
          onClick={onSubscribe}
        >
          Subscribe to unlock fixes
        </Button>
        {sampleMode && onPreviewUnlock ? (
          <Button
            variant="outline"
            className="rounded-md border-white/25 bg-transparent text-white hover:bg-white/10"
            onClick={onPreviewUnlock}
          >
            Preview unlock (sample)
          </Button>
        ) : null}
      </div>
      {sampleMode ? (
        <p className="mt-3 text-xs text-[#8A9BB3]">
          Sample/preview scan until live DataForSEO secrets are added. Billing
          isn&apos;t connected yet—use Preview unlock to try the subscribed
          experience.
        </p>
      ) : null}
    </div>
  );
}

export function LockedFixesTeaser({ patchCount }: { patchCount: number }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#D7E0EE] bg-white p-5">
      <div className="pointer-events-none select-none opacity-40">
        <p className="text-sm font-semibold text-[#0B1220]">
          {patchCount || 3} guided fix
          {(patchCount || 3) === 1 ? "" : "es"} ready
        </p>
        <ul className="mt-3 space-y-2 text-sm text-[#4A5B73]">
          <li>· Add AI shopping store profile (UCP)</li>
          <li>· Clarify shipping & return details for agents</li>
          <li>· Bind product schema to live catalog fields</li>
        </ul>
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-[#F4F7FB]/80">
        <p className="rounded-md border border-[#D7E0EE] bg-white px-4 py-2 text-xs font-bold text-[#0B1220]">
          Fixes locked · subscribe to unlock
        </p>
      </div>
    </div>
  );
}
