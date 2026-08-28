import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Akil Ayman — AI Engineer, AI Automation Builder & Web3 Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 48,
          background: "#050505",
          padding: "76px 84px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -180,
            width: 720,
            height: 720,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(110,107,255,0.42) 0%, rgba(110,107,255,0) 68%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#6e6bff",
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {site.eyebrow.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              lineHeight: 1.05,
              letterSpacing: -3,
              fontWeight: 600,
            }}
          >
            <div style={{ display: "flex" }}>{site.headline[0]}</div>
            <div style={{ display: "flex", color: "rgba(255,255,255,0.5)" }}>
              {site.headline[1]}
            </div>
          </div>
          <div
            style={{
              fontSize: 25,
              color: "rgba(255,255,255,0.42)",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            {site.sub}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 3,
            color: "rgba(255,255,255,0.35)",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
          }}
        >
          <div>{site.name.toUpperCase()}</div>
          <div>AKILAYMAAN.ME</div>
        </div>
      </div>
    ),
    size,
  );
}
