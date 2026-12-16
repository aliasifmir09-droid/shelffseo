import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B1220",
          borderRadius: 40,
          display: "flex",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 118,
            width: 78,
            height: 16,
            borderRadius: 5,
            background: "#64748B",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 86,
            width: 78,
            height: 16,
            borderRadius: 5,
            background: "#2563EB",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 54,
            width: 56,
            height: 16,
            borderRadius: 5,
            background: "#0F766E",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 54,
            width: 16,
            height: 16,
            borderRadius: 5,
            background: "#FFFFFF",
            opacity: 0.92,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 128,
            top: 46,
            width: 18,
            height: 96,
            borderRadius: 8,
            background: "#14B8A6",
            display: "flex",
          }}
        />
      </div>
    ),
    size,
  );
}
