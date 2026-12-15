import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: "100%", height: "100%", padding: "58px 74px",
        color: "#ede8df", background: "#0a0a0a",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
          S<span style={{ color: "#ff7a45" }}>.</span>
        </div>
        <div style={{ fontSize: 20, letterSpacing: 5, color: "#ff7a45" }}>
          {profile.role.toUpperCase()}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 144, lineHeight: 0.98, fontWeight: 700, letterSpacing: -7 }}>
        <span>SREE</span>
        <div style={{ display: "flex" }}>
          SANKAR S<span style={{ color: "#ff7a45" }}>.</span>
        </div>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #333", paddingTop: 26, fontSize: 32 }}>
        Making complex systems work
        <span style={{ marginLeft: 9, color: "#ff7a45" }}>beautifully together.</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
