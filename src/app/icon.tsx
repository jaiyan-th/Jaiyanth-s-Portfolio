import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const INK = "#111111";
const YELLOW = "#FFD13B";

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
        }}
      >
        {/* Sunny-yellow smiley, matching the portfolio's smiley cluster. */}
        <div
          style={{
            position: "relative",
            display: "flex",
            width: 32,
            height: 32,
            background: YELLOW,
            border: `2px solid ${INK}`,
            borderRadius: 16,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 7,
              top: 6,
              width: 4,
              height: 7,
              background: INK,
              borderRadius: 2,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 7,
              top: 6,
              width: 4,
              height: 7,
              background: INK,
              borderRadius: 2,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 5,
              top: 15,
              width: 18,
              height: 9,
              borderLeft: `2px solid ${INK}`,
              borderRight: `2px solid ${INK}`,
              borderBottom: `2px solid ${INK}`,
              borderBottomLeftRadius: 9,
              borderBottomRightRadius: 9,
            }}
          />
        </div>
      </div>
    ),
    size
  );
}
