import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B1220",
          borderRadius: 18,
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
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: -2,
            marginTop: -2,
          }}
        >
          S
        </div>
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 10,
            height: 10,
            borderRadius: 999,
            background: "#14B8A6",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            top: 30,
            height: 4,
            borderRadius: 2,
            background: "#3B82F6",
            display: "flex",
          }}
        />
      </div>
    ),
    size,
  );
}
