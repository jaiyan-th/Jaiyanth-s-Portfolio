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
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
        }}
      >
        {/* The neo-brutalist offset shadow from the site's smiley cluster. */}
        <div
          style={{
            position: "absolute",
            left: 4,
            top: 4,
            width: 26,
            height: 26,
            borderRadius: 13,
            background: INK,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 2,
            top: 2,
            display: "flex",
            width: 26,
            height: 26,
            borderRadius: 13,
            border: `1.5px solid ${INK}`,
            background: YELLOW,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              transform: "rotate(-8deg)",
            }}
          >
            <div style={{ display: "flex", gap: 3.5 }}>
              <div style={{ width: 3.2, height: 5.3, borderRadius: 2, background: INK }} />
              <div style={{ width: 3.2, height: 5.3, borderRadius: 2, background: INK }} />
            </div>
            <svg width="16" height="8" viewBox="0 0 32 16" fill="none">
              <path
                d="M3 3C7 11 25 11 29 3"
                stroke={INK}
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    ),
    size
  );
}
