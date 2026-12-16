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
          borderRadius: 16,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 14,
          paddingRight: 14,
        }}
      >
        <div style={{ width: 36, height: 5, borderRadius: 3, background: "#2563EB", marginBottom: 6 }} />
        <div style={{ width: 28, height: 5, borderRadius: 3, background: "#E8EEF8", marginBottom: 6 }} />
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 20, height: 5, borderRadius: 3, background: "#CBD5E1", marginRight: 6 }} />
          <div style={{ width: 8, height: 8, borderRadius: 999, background: "#0F766E" }} />
        </div>
      </div>
    ),
    size,
  );
}
