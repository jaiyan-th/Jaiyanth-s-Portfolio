import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFD13B",
          color: "#111111",
          border: "2px solid #111111",
          borderRadius: 5,
          fontSize: 23,
          fontWeight: 800,
          fontFamily: "sans-serif",
          letterSpacing: "-1.2px",
          textShadow: "0.4px 0 #111111, -0.4px 0 #111111",
          lineHeight: 1,
        }}
      >
        JB
      </div>
    ),
    size
  );
}
