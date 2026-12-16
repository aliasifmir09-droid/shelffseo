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
          background: "#07101F",
          borderRadius: 40,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 34,
          position: "relative",
        }}
      >
        <div style={{ width: 78, height: 14, borderRadius: 5, background: "#2563EB", marginBottom: 12, marginLeft: 16, display: "flex" }} />
        <div style={{ width: 78, height: 14, borderRadius: 5, background: "#93C5FD", marginBottom: 12, marginLeft: 8, display: "flex" }} />
        <div style={{ width: 78, height: 14, borderRadius: 5, background: "rgba(232,238,248,0.55)", display: "flex" }} />
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 36,
            width: 26,
            height: 26,
            borderRadius: 999,
            background: "#14B8A6",
            display: "flex",
          }}
        />
      </div>
    ),
    size,
  );
}
