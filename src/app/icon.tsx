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
          background: YELLOW,
          border: `2px solid ${INK}`,
          borderRadius: 5,
        }}
      >
        {/* A portfolio briefcase, drawn for clarity at browser-tab size. */}
        <div style={{ position: "relative", display: "flex", width: 24, height: 22 }}>
          <div
            style={{
              position: "absolute",
              left: 7,
              top: 0,
              width: 10,
              height: 8,
              border: `3px solid ${INK}`,
              borderRadius: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              display: "flex",
              left: 0,
              top: 6,
              width: 24,
              height: 16,
              overflow: "hidden",
              background: INK,
              borderRadius: 3,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 6,
                width: 24,
                height: 2,
                background: YELLOW,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 10,
                top: 4,
                width: 4,
                height: 6,
                background: YELLOW,
                borderRadius: 1,
              }}
            />
          </div>
        </div>
      </div>
    ),
    size
  );
}
