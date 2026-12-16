import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Layered visibility-shelf favicon — matches BrandMark. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B1220",
          borderRadius: 14,
          display: "flex",
          position: "relative",
        }}
      >
        {/* Bottom shelf */}
        <div
          style={{
            position: "absolute",
            left: 12,
            top: 42,
            width: 28,
            height: 6,
            borderRadius: 2,
            background: "#64748B",
            display: "flex",
          }}
        />
        {/* Mid shelf */}
        <div
          style={{
            position: "absolute",
            left: 12,
            top: 30,
            width: 28,
            height: 6,
            borderRadius: 2,
            background: "#2563EB",
            display: "flex",
          }}
        />
        {/* Top shelf */}
        <div
          style={{
            position: "absolute",
            left: 12,
            top: 18,
            width: 20,
            height: 6,
            borderRadius: 2,
            background: "#0F766E",
            display: "flex",
          }}
        />
        {/* Discovery gap */}
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 18,
            width: 6,
            height: 6,
            borderRadius: 2,
            background: "#FFFFFF",
            opacity: 0.92,
            display: "flex",
          }}
        />
        {/* Rising growth bar */}
        <div
          style={{
            position: "absolute",
            left: 46,
            top: 16,
            width: 6,
            height: 34,
            borderRadius: 3,
            background: "#14B8A6",
            display: "flex",
          }}
        />
      </div>
    ),
    size,
  );
}
