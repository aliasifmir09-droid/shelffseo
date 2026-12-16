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
          background: "#07101F",
          borderRadius: 16,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 12,
          position: "relative",
        }}
      >
        <div style={{ width: 28, height: 5, borderRadius: 2, background: "#2563EB", marginBottom: 5, marginLeft: 6, display: "flex" }} />
        <div style={{ width: 28, height: 5, borderRadius: 2, background: "#93C5FD", marginBottom: 5, marginLeft: 3, display: "flex" }} />
        <div style={{ width: 28, height: 5, borderRadius: 2, background: "rgba(232,238,248,0.55)", display: "flex" }} />
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 12,
            width: 10,
            height: 10,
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
