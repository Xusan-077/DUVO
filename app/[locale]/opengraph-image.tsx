import { ImageResponse } from "next/og"

export const alt = "DUVO — Digital Product Studio"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: 80,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            left: 80,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "rgba(47, 99, 232, 0.16)",
            filter: "blur(10px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 40,
            right: -80,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(23, 184, 144, 0.16)",
            filter: "blur(10px)",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 40,
            fontWeight: 700,
            color: "#111113",
            letterSpacing: "-0.02em",
          }}
        >
          DUVO
          <span style={{ color: "#2F63E8" }}>.</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              color: "#111113",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 900,
            }}
          >
            We build digital products that move businesses forward.
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
