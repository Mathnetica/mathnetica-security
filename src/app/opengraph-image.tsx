import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";


export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F5F6F4",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#626B67",
          }}
        >
          Mathnetica
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#191E1D",
              maxWidth: 900,
            }}
          >
            The science of security.
          </div>
          <div style={{ fontSize: 24, color: "#626B67" }}>
            Cybersecurity · Intelligence · Research
          </div>
        </div>
        <div
          style={{
            height: 12,
            width: 180,
            background: "#519F86",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
