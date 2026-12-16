"use client";

export interface ReadinessCheckItem {
  id: string;
  category:
    | "access"
    | "protocol"
    | "payments"
    | "policies"
    | "catalog"
    | "checkout";
  status: "pass" | "warn" | "fail";
  severity: "low" | "medium" | "high";
  detail: string;
  evidence: string;
  remediation: string;
  patchId?: string | null;
}

interface PreUcpChecklistProps {
  url: string;
  score: number;
  agentCanBuy: boolean;
  checks: ReadinessCheckItem[];
  onOpenPatch?: (patchId: string) => void;
}

const STATUS_STYLES: Record<
  ReadinessCheckItem["status"],
  { label: string; badge: string }
> = {
  pass: {
    label: "Pass",
    badge: "bg-[#E6F2EA] text-[#1E5631] border-[#1E5631]/30",
  },
  warn: {
    label: "Needs review",
    badge: "bg-[#FDF3DC] text-[#7A4F01] border-[#C98A1E]/40",
  },
  fail: {
    label: "Blocking",
    badge: "bg-[#FDECEC] text-[#8E1D1D] border-[#C93B3B]/35",
  },
};

export function PreUcpChecklist({
  url,
  score,
  agentCanBuy,
  checks,
  onOpenPatch,
}: PreUcpChecklistProps) {
  return (
    <section className="rounded-xl border border-[#1E5631]/20 bg-[#F5EFE2] p-6 text-[#1A1A1A]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E5631]/15 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1E5631]">
            Pre-UCP & Agentic Readiness Checklist
          </p>
          <h2 className="mt-1 text-lg font-bold">Storefront Readiness Report</h2>
          <p className="mt-0.5 break-all text-xs text-[#4A4A4A]">{url}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-[#1E5631]/20 bg-white px-3.5 py-2 text-right">
            <div className="text-[11px] uppercase tracking-wide text-[#555555]">
              Readiness Score
            </div>
            <div className="text-xl font-bold text-[#1E5631]">{score}/100</div>
          </div>
          <div
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
              agentCanBuy
                ? "border-[#1E5631]/30 bg-[#E6F2EA] text-[#1E5631]"
                : "border-[#C93B3B]/35 bg-[#FDECEC] text-[#8E1D1D]"
            }`}
          >
            {agentCanBuy ? "Agent Checkout: Ready" : "Agent Checkout: Blocked"}
          </div>
        </div>
      </div>

      <ul className="mt-5 space-y-3">
        {checks.map((item) => {
          const style = STATUS_STYLES[item.status];
          return (
            <li
              key={item.id}
              className="rounded-lg border border-[#1E5631]/15 bg-white p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
                  >
                    {style.label}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-[#555555]">
                    {item.category} · {item.severity}
                  </span>
                </div>

                {item.patchId && onOpenPatch ? (
                  <button
                    type="button"
                    onClick={() => onOpenPatch(item.patchId!)}
                    className="rounded-md bg-[#1E5631] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#164024]"
                  >
                    Inspect Code Diff
                  </button>
                ) : null}
              </div>

              <p className="mt-2.5 text-sm font-medium text-[#1A1A1A]">
                {item.detail}
              </p>
              <p className="mt-1 text-xs text-[#555555]">
                <span className="font-semibold">Evidence:</span> {item.evidence}
              </p>
              <p className="mt-1 text-xs text-[#2E2E2E]">
                <span className="font-semibold">Next step:</span>{" "}
                {item.remediation}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
