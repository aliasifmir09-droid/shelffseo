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
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "white",
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: -4,
            marginTop: -4,
          }}
        >
          S
        </div>
        <div
          style={{
            position: "absolute",
            top: 36,
            right: 36,
            width: 26,
            height: 26,
            borderRadius: 999,
            background: "#14B8A6",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 42,
            right: 42,
            top: 86,
            height: 10,
            borderRadius: 5,
            background: "#3B82F6",
            display: "flex",
          }}
        />
      </div>
    ),
    size,
  );
}
