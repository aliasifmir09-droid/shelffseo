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
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 38,
          paddingRight: 38,
        }}
      >
        <div style={{ width: 104, height: 14, borderRadius: 7, background: "#2563EB", marginBottom: 14 }} />
        <div style={{ width: 84, height: 14, borderRadius: 7, background: "#E8EEF8", marginBottom: 14 }} />
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 60, height: 14, borderRadius: 7, background: "#CBD5E1", marginRight: 14 }} />
          <div style={{ width: 22, height: 22, borderRadius: 999, background: "#0F766E" }} />
        </div>
      </div>
    ),
    size,
  );
}
