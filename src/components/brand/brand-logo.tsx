import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string | null;
  className?: string;
  markOnly?: boolean;
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: 30, word: "text-[15px]", gap: "gap-2" },
  md: { mark: 36, word: "text-[17px]", gap: "gap-2.5" },
  lg: { mark: 48, word: "text-[24px]", gap: "gap-3" },
};

/**
 * Technology-transformation mark:
 * stacked system layers morph into an ascending digital signal —
 * platforms → visibility → growth.
 */
export function BrandMark({
  size = 36,
  className,
  tone = "light",
}: {
  size?: number;
  className?: string;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  const tile = isDark ? "#FFFFFF" : "#07101F";
  const layerA = isDark ? "#0B1220" : "#E8EEF8";
  const layerB = isDark ? "#1E293B" : "#93C5FD";
  const layerC = isDark ? "#0F766E" : "#2563EB";
  const signal = isDark ? "#0F766E" : "#14B8A6";
  const node = isDark ? "#0B1220" : "#FFFFFF";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("ss-logo-shine shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill={tile} />

      {/* Base platform layer */}
      <rect x="12" y="42" width="28" height="6" rx="2" fill={layerA} opacity="0.55" />
      {/* Mid transformation layer — shifted / evolving */}
      <rect x="15" y="32" width="28" height="6" rx="2" fill={layerB} opacity="0.9" />
      {/* Top digital layer */}
      <rect x="18" y="22" width="28" height="6" rx="2" fill={layerC} />

      {/* Transformation arrow / ascending path */}
      <path
        d="M40 44c5.5-4 9.5-9.5 11.5-16.5"
        stroke={signal}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M47.2 25.2l5.2-1.4-1.1 5.4"
        stroke={signal}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Digital node / AI visibility pulse */}
      <circle cx="51.5" cy="23.5" r="4" fill={signal} />
      <circle cx="51.5" cy="23.5" r="1.6" fill={node} />

      {/* Subtle network ticks — tech system */}
      <circle cx="18" cy="25" r="1.4" fill={signal} opacity="0.85" />
      <circle cx="15" cy="35" r="1.2" fill={layerB} opacity="0.9" />
      <circle cx="12" cy="45" r="1.1" fill={layerA} opacity="0.8" />
    </svg>
  );
}

export function BrandLogo({
  href = "/",
  className,
  markOnly = false,
  tone = "light",
  size = "md",
}: Props) {
  const s = sizes[size];
  const content = (
    <span className={cn("inline-flex min-w-0 items-center", s.gap, className)}>
      <BrandMark size={s.mark} tone={tone} />
      {!markOnly ? (
        <span
          className={cn(
            "truncate font-semibold tracking-[-0.045em]",
            s.word,
            tone === "dark" ? "text-white" : "text-[var(--ss-ink)]",
          )}
        >
          Shelf
          <span className={tone === "dark" ? "text-sky-300" : "text-[var(--ss-blue)]"}>
            SEO
          </span>
        </span>
      ) : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="group inline-flex min-w-0 max-w-full items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[var(--ss-blue)]/40"
      aria-label="ShelfSEO home"
    >
      {content}
    </Link>
  );
}
