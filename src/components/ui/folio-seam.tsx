"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

interface FolioSeamProps {
  from: string;
  to: string;
  label: string;
  dark?: boolean;
  className?: string;
}

/**
 * Connected Chapter Seam (Signature Motif #2)
 * A fine hairline rule with a numbered folio edge that draws horizontally
 * and shifts the index marker as the next chapter enters the viewport.
 */
export function FolioSeam({
  from,
  to,
  label,
  dark = false,
  className = "",
}: FolioSeamProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.42"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const markerX = useTransform(scrollYProgress, [0, 1], [-12, 0]);
  const fromOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.35]);
  const toOpacity = useTransform(scrollYProgress, [0.3, 0.85], [0.35, 1]);

  const borderColor = dark ? "border-white/15" : "border-[#111111]/20";
  const textMuted = dark ? "text-white/55" : "text-[#555555]";
  const textStrong = dark ? "text-[#F5F0E6]" : "text-[#111111]";
  const accentBar = dark ? "bg-[#8B5CF6]" : "bg-[#6C47FF]";
  const accentText = dark ? "text-[#8B5CF6]" : "text-[#6C47FF]";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative w-full py-5 sm:py-6 border-t-2 ${borderColor} ${
        dark ? "bg-[#111111]" : "bg-[#F5F0E6]"
      } ${className}`}
    >
      {/* Scroll-driven transforming hairline rule */}
      <motion.div
        style={{ scaleX: shouldReduceMotion ? 1 : lineScaleX }}
        className={`absolute top-[-1px] left-0 right-0 h-[2px] ${accentBar} origin-left will-change-transform`}
      />

      <div className="site-container flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 folio-label">
          <motion.span
            style={{ opacity: shouldReduceMotion ? 0.4 : fromOpacity }}
            className={textMuted}
          >
            {from}
          </motion.span>
          <span className={`w-6 h-[1px] ${dark ? "bg-white/25" : "bg-[#0E0E0D]/25"}`} />
          <motion.span
            style={{
              opacity: shouldReduceMotion ? 1 : toOpacity,
              x: shouldReduceMotion ? 0 : markerX,
            }}
            className={`font-semibold ${accentText} will-change-transform`}
          >
            {to}
          </motion.span>
        </div>

        <span className={`folio-label ${textStrong} truncate`}>{label}</span>
      </div>
    </div>
  );
}
