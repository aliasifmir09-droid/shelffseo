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
          background: "linear-gradient(135deg, #07101F 0%, #0B1A33 50%, #0F766E 170%)",
          color: "white",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#07101F",
              border: "1px solid rgba(255,255,255,0.14)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              paddingLeft: 14,
              marginRight: 20,
              position: "relative",
            }}
          >
            <div style={{ width: 32, height: 6, borderRadius: 2, background: "#2563EB", marginBottom: 6, marginLeft: 6, display: "flex" }} />
            <div style={{ width: 32, height: 6, borderRadius: 2, background: "#93C5FD", marginBottom: 6, marginLeft: 3, display: "flex" }} />
            <div style={{ width: 32, height: 6, borderRadius: 2, background: "rgba(232,238,248,0.55)", display: "flex" }} />
            <div
              style={{
                position: "absolute",
                top: 14,
                right: 12,
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "#14B8A6",
                display: "flex",
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>
            <span>Shelf</span>
            <span style={{ color: "#93C5FD" }}>SEO</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 920,
              marginBottom: 16,
            }}
          >
            Technology transformation for search visibility.
          </div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.72)", maxWidth: 820 }}>
            SEO, websites, and AI visibility — with Detected → Verified reporting.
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
