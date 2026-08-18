import { ImageResponse } from "next/og";

export const alt = "Mayur Jalan — Hardware × Software × Intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090b",
          padding: "72px 80px",
          color: "#eef1f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#4c8dff",
            }}
          />
          <div
            style={{
              fontSize: 20,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#99a2ae",
            }}
          >
            Mayur Jalan
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 128,
              lineHeight: 1,
              letterSpacing: -6,
              fontWeight: 600,
            }}
          >
            I build systems.
          </div>
          <div
            style={{
              marginTop: 34,
              fontSize: 26,
              letterSpacing: 7,
              textTransform: "uppercase",
              color: "#99a2ae",
              display: "flex",
              gap: 18,
            }}
          >
            <span>Hardware</span>
            <span style={{ color: "#4c8dff" }}>·</span>
            <span>Software</span>
            <span style={{ color: "#4c8dff" }}>·</span>
            <span>Intelligence</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#626a76",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 26,
          }}
        >
          <span>RTL · VLSI · RISC-V · AI/ML · Software</span>
          <span>ECE &apos;27</span>
        </div>
      </div>
    ),
    size,
  );
}
