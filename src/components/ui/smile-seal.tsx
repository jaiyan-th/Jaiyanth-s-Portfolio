"use client";

import * as React from "react";

interface SmileSealProps {
  text?: string;
  size?: number;
  bgColor?: string;
  className?: string;
}

/**
 * Original print-stamp seal derived from the portfolio's smile cluster.
 * Pairs a slowly rotating circular mono caption with the signature curved smile mark.
 * Automatically pauses under prefers-reduced-motion.
 */
export function SmileSeal({
  text = "APPLIED AI • FULL-STACK • FOLIO ’26 • ",
  size = 96,
  bgColor = "#FFD13B",
  className = "",
}: SmileSealProps) {
  const id = React.useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size, backgroundColor: bgColor }}
      className={`relative rounded-full border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center select-none pointer-events-none ${className}`}
    >
      {/* Slowly rotating outer text ring */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full animate-seal-spin"
      >
        <defs>
          <path
            id={`seal-path-${id}`}
            d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill="#111111"
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="1.6"
          className="font-mono uppercase"
        >
          <textPath href={`#seal-path-${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center signature smile mark */}
      <div className="relative z-10 w-[44%] h-[44%] rounded-full bg-white border-[1.5px] border-[#111111] flex flex-col items-center justify-center">
        <div className="flex items-center gap-[4px] mb-[2px]">
          <span className="w-[3.5px] h-[6px] rounded-full bg-[#111111]" />
          <span className="w-[3.5px] h-[6px] rounded-full bg-[#111111]" />
        </div>
        <svg viewBox="0 0 24 12" className="w-[54%] h-[28%] stroke-[#111111] stroke-[2.4] fill-none">
          <path d="M2 2.5C5.5 9.5 18.5 9.5 22 2.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
