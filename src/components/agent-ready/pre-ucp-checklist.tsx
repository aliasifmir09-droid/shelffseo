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
    badge: "bg-[#E6FAFD] text-[#008CA3] border-[#99E6F0]",
  },
  warn: {
    label: "Review",
    badge: "bg-white text-[#0B1220] border-[#D7E0EE]",
  },
  fail: {
    label: "Blocking",
    badge: "bg-[#F4F7FB] text-[#0B1220] border-[#C5D3E8]",
  },
};

export function PreUcpChecklist({
  url,
  score,
  agentCanBuy,
  checks,
  onOpenPatch,
}: PreUcpChecklistProps) {
  const passCount = checks.filter((c) => c.status === "pass").length;
  const warnCount = checks.filter((c) => c.status === "warn").length;
  const failCount = checks.filter((c) => c.status === "fail").length;

  return (
    <section className="overflow-hidden rounded-xl border border-[#D7E0EE] bg-white text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EDF7] bg-[#F8FAFD] px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
            Pre-UCP & Agentic Readiness Checklist
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">
            Storefront Readiness Report
          </h2>
          <p className="mt-0.5 break-all font-mono text-[11px] text-[#6B7C94]">
            {url}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="min-w-[112px] rounded-lg border border-[#D7E0EE] bg-white px-3.5 py-2 text-right">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              Readiness Score
            </div>
            <div className="text-xl font-bold tabular-nums text-[#008CA3]">
              {score}
              <span className="text-sm font-semibold text-[#6B7C94]">/100</span>
            </div>
          </div>
          <div
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
              agentCanBuy
                ? "border-[#99E6F0] bg-[#E6FAFD] text-[#008CA3]"
                : "border-[#D7E0EE] bg-white text-[#0B1220]"
            }`}
          >
            {agentCanBuy ? "Agent Checkout: Ready" : "Agent Checkout: Blocked"}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px border-b border-[#E6EDF7] bg-[#E6EDF7] sm:grid-cols-4">
        {[
          { label: "Checks", value: String(checks.length) },
          { label: "Pass", value: String(passCount) },
          { label: "Review", value: String(warnCount) },
          { label: "Blocking", value: String(failCount) },
        ].map((metric) => (
          <div key={metric.label} className="bg-white px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              {metric.label}
            </p>
            <p className="mt-0.5 text-lg font-bold tabular-nums tracking-tight text-[#0B1220]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <ul className="space-y-3 p-4 sm:p-5">
        {checks.map((item) => {
          const style = STATUS_STYLES[item.status];
          return (
            <li
              key={item.id}
              className="rounded-lg border border-[#D7E0EE] bg-[#FCFDFE] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                  >
                    {style.label}
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wide text-[#6B7C94]">
                    {item.category} · {item.severity}
                  </span>
                </div>

                {item.patchId && onOpenPatch ? (
                  <button
                    type="button"
                    onClick={() => onOpenPatch(item.patchId!)}
                    className="rounded-md bg-[#00B8D4] px-3 py-1.5 text-xs font-bold text-[#04131A] transition hover:bg-[#33CBE0]"
                  >
                    Inspect Code Diff
                  </button>
                ) : null}
              </div>

              <p className="mt-2.5 text-sm font-medium text-[#0B1220]">
                {item.detail}
              </p>
              <p className="mt-1 text-xs text-[#4A5B73]">
                <span className="font-semibold text-[#0B1220]">Evidence:</span>{" "}
                {item.evidence}
              </p>
              <p className="mt-1 text-xs text-[#4A5B73]">
                <span className="font-semibold text-[#008CA3]">Next step:</span>{" "}
                {item.remediation}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
