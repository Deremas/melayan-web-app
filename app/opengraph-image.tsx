import { ImageResponse } from "next/og";

export const alt = "Melayan manufacturing businesses and Nova Water in Ethiopia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#173d31",
        color: "#ffffff",
        padding: "64px 72px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", width: "100%", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <div style={{ display: "flex", width: "64px", height: "64px", flexWrap: "wrap", gap: "4px", padding: "5px", border: "1px solid rgba(255,255,255,.35)" }}>
            <span style={{ width: "25px", height: "25px", background: "#147ba1" }} />
            <span style={{ width: "25px", height: "25px", background: "#647a31" }} />
            <span style={{ width: "25px", height: "25px", background: "#9a5c2e" }} />
            <span style={{ width: "25px", height: "25px", background: "#173d31", border: "1px solid rgba(255,255,255,.65)" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "8px" }}>MELAYAN</span>
            <span style={{ marginTop: "8px", fontSize: "13px", letterSpacing: "6px", color: "rgba(255,255,255,.68)" }}>CORPORATE GROUP</span>
          </div>
        </div>
        <div style={{ display: "flex", maxWidth: "940px", flexDirection: "column" }}>
          <span style={{ fontSize: "78px", fontWeight: 700, lineHeight: 1.02, letterSpacing: "-4px" }}>Manufacturing.<br />Products. Partnerships.</span>
          <span style={{ marginTop: "30px", fontSize: "24px", lineHeight: 1.5, color: "rgba(255,255,255,.72)" }}>Water and beverages, agro-processing, packaging, development, and distribution in Ethiopia.</span>
        </div>
      </div>
    </div>,
    size,
  );
}
