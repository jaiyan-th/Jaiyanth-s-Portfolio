"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

export type WaveVariant = "gentle" | "tilt" | "arch" | "ripple";

interface ChapterWaveProps {
  /** Background color of the section above the seam */
  fromColor: string;
  /** Background color of the section below the seam */
  toColor: string;
  /** Optional subtle bloom accent color (defaults to toColor) */
  bloomColor?: string;
  /** Shallow organic curve variant for restrained visual variety */
  variant?: WaveVariant;
  /** Optional chapter transition label (e.g. "01 → 02 · Selected Work") */
  label?: string;
  /** Flip curve horizontally for asymmetry */
  flip?: boolean;
}

const WAVE_PATHS: Record<WaveVariant, string> = {
  gentle: "M0,48 C280,10 580,74 960,40 C1200,18 1350,36 1440,26 L1440,80 L0,80 Z",
  tilt: "M0,22 C340,68 780,8 1120,44 C1280,60 1380,46 1440,38 L1440,80 L0,80 Z",
  arch: "M0,62 C360,12 1080,12 1440,62 L1440,80 L0,80 Z",
  ripple: "M0,40 C240,70 460,12 720,42 C980,72 1220,16 1440,46 L1440,80 L0,80 Z",
};

/**
 * Open full-width chapter seam combining a shallow organic wave edge
 * with a scroll-linked subtle radial color bloom into the incoming canvas.
 * GPU-composited (transform + opacity only); static under prefers-reduced-motion.
 */
export function ChapterWave({
  fromColor,
  toColor,
  bloomColor,
  variant = "gentle",
  label,
  flip = false,
}: ChapterWaveProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bloomScale = useTransform(scrollYProgress, [0.05, 0.5, 0.9], [0.7, 1.12, 1.0]);
  const bloomOpacity = useTransform(scrollYProgress, [0.05, 0.42, 0.9], [0.22, 0.65, 0.25]);
  const waveY = useTransform(scrollYProgress, [0, 1], [8, -4]);

  const path = WAVE_PATHS[variant];
  const bloom = bloomColor || toColor;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ backgroundColor: fromColor }}
      className="relative w-full overflow-x-clip overflow-y-hidden -mt-px -mb-px select-none pointer-events-none"
    >
      {/* Subtle scroll-linked color bloom spreading across the boundary */}
      <motion.div
        style={
          shouldReduceMotion
            ? { opacity: 0.4, scale: 1, background: `radial-gradient(ellipse 68% 90% at 50% 100%, ${bloom} 0%, transparent 72%)` }
            : {
                opacity: bloomOpacity,
                scale: bloomScale,
                background: `radial-gradient(ellipse 68% 90% at 50% 100%, ${bloom} 0%, transparent 72%)`,
              }
        }
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 origin-bottom will-change-transform"
      />

      {/* Shallow organic SVG wave */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: waveY }}
        className="relative w-full will-change-transform"
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className={`block w-full h-10 sm:h-14 md:h-16 ${flip ? "-scale-x-100" : ""}`}
        >
          <path d={path} fill={toColor} />
        </svg>
      </motion.div>

      {/* Optional quiet folio seam label */}
      {label && (
        <div
          style={{ backgroundColor: toColor }}
          className="w-full pt-2 pb-1"
        >
          <div className="site-container flex items-center justify-between gap-4">
            <span className="h-px flex-1 bg-[#111111]/12" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#555555] shrink-0">
              {label}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
