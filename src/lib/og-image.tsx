import { ImageResponse } from "next/og";

/** Shared look for every social-share image (1200×630, brand black + lime). */
export const ogSize = { width: 1200, height: 630 };

export function renderOgImage({
  eyebrow,
  headline,
  highlight,
  sub,
}: {
  eyebrow?: string;
  headline: string;
  highlight?: string;
  sub: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#000000",
        color: "#FFFFFF",
      }}
    >
      <div style={{ display: "flex", fontSize: 56, fontWeight: 800, letterSpacing: "-0.05em" }}>
        sippa<span style={{ color: "#C3FF00" }}>.</span>
        {eyebrow && (
          <span style={{ marginLeft: 24, fontSize: 32, color: "#B3B3B3", alignSelf: "center" }}>
            {eyebrow}
          </span>
        )}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 40,
          fontSize: 84,
          fontWeight: 800,
          lineHeight: 1.05,
        }}
      >
        <span>{headline}</span>
        {highlight && <span style={{ color: "#C3FF00" }}>{highlight}</span>}
      </div>
      <div style={{ marginTop: 32, fontSize: 32, color: "#B3B3B3" }}>{sub}</div>
    </div>,
    ogSize,
  );
}
