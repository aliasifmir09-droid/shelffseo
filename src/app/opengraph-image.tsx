import { ImageResponse } from "next/og";

export const alt = "ShelfSEO — SEO and AI visibility for U.S. businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0B1220 0%, #132033 55%, #0F766E 160%)",
          color: "white",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#0B1220",
              border: "1px solid rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 18,
              position: "relative",
            }}
          >
            <div style={{ display: "flex", color: "white", fontSize: 34, fontWeight: 700, letterSpacing: -2 }}>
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
          </div>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>
            <span>Shelf</span>
            <span style={{ color: "#93C5FD" }}>SEO</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 900,
              marginBottom: 18,
            }}
          >
            Get found across Google and AI search.
          </div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.72)", maxWidth: 820 }}>
            Nationwide SEO, websites, and AI visibility — with Detected → Verified reporting.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 20, color: "rgba(255,255,255,0.55)" }}>
          NYC headquarters · Serving businesses across the United States · shelfseo.com
        </div>
      </div>
    ),
    size,
  );
}
