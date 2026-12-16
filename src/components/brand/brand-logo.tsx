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
 * ShelfSEO mark: rounded navy tile with an “S” path built from page shelves
 * and a teal visibility pulse — designed to read at favicon size.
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
  const tile = isDark ? "#FFFFFF" : "#0B1220";
  const shelf = isDark ? "#0B1220" : "#FFFFFF";
  const accent = isDark ? "#0F766E" : "#3B82F6";
  const pulse = isDark ? "#0F766E" : "#14B8A6";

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
      <rect width="64" height="64" rx="18" fill={tile} />
      {/* Soft inner frame */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        stroke={isDark ? "rgba(11,18,32,0.08)" : "rgba(255,255,255,0.12)"}
        strokeWidth="1"
      />
      {/* S-curve shelves */}
      <path
        d="M44.5 20.5c-2.2-3.4-6.4-5.5-12.1-5.5-8.2 0-13.6 4.1-13.6 10.1 0 4.5 2.9 7.4 10.4 9.1l5.2 1.2c4.8 1.1 6.8 2.6 6.8 5.4 0 3.3-3.1 5.4-8.1 5.4-4.4 0-7.9-1.7-9.9-4.8"
        stroke={shelf}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Middle shelf accent bar */}
      <rect x="18" y="30.5" width="22" height="3.2" rx="1.6" fill={accent} />
      {/* Visibility pulse */}
      <circle cx="47" cy="18" r="4.2" fill={pulse} />
      <circle
        cx="47"
        cy="18"
        r="7.2"
        stroke={pulse}
        strokeOpacity="0.35"
        strokeWidth="2"
      />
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
          <span className={tone === "dark" ? "text-teal-300" : "text-[var(--ss-blue)]"}>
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
