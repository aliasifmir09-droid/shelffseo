import { cn } from "@/lib/utils";

const styles = {
  critical: "bg-[#FEF3F2] text-[#B42318] border-[#FECDCA]",
  high: "bg-[#FFFAEB] text-[#B45309] border-[#FEDF89]",
  medium: "bg-[#EFF8FF] text-[#175CD3] border-[#B2DDFF]",
  low: "bg-[#F8FAFC] text-[#475467] border-[#D0D5DD]",
} as const;

export function SeverityBadge({
  severity,
}: {
  severity: keyof typeof styles;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
        styles[severity],
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {severity}
    </span>
  );
}
