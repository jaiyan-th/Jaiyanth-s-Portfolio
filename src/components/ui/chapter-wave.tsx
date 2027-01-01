"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

export type WaveVariant = "gentle" | "tilt" | "arch" | "ripple";

interface ChapterWaveProps {
  fromColor: string;
  toColor: string;
  bloomColor?: string;
  variant?: WaveVariant;
  label?: string;
  flip?: boolean;
}

const WAVE_PATHS: Record<WaveVariant, string> = {
  gentle: "M0,48 C280,8 580,78 960,36 C1200,14 1350,38 1440,22 L1440,80 L0,80 Z",
  tilt: "M0,20 C340,72 780,6 1120,46 C1280,62 1380,44 1440,34 L1440,80 L0,80 Z",
  arch: "M0,66 C360,8 1080,8 1440,66 L1440,80 L0,80 Z",
  ripple: "M0,40 C240,74 460,10 720,42 C980,74 1220,14 1440,44 L1440,80 L0,80 Z",
};

/**
 * Scroll-linked organic wave transition with lateral wave glide and expanding color bloom.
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

  const bloomScale = useTransform(scrollYProgress, [0.05, 0.5, 0.95], [0.65, 1.22, 1.0]);
  const bloomOpacity = useTransform(scrollYProgress, [0.05, 0.45, 0.95], [0.25, 0.78, 0.25]);
  const waveY = useTransform(scrollYProgress, [0, 1], [12, -8]);
  const waveX = useTransform(scrollYProgress, [0, 1], flip ? ["2%", "-2%"] : ["-2%", "2%"]);

  const path = WAVE_PATHS[variant];
  const bloom = bloomColor || toColor;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ backgroundColor: fromColor }}
      className="relative w-full overflow-hidden -mt-px -mb-px select-none pointer-events-none"
    >
      {/* Expanding scroll-linked radial color bloom */}
      <motion.div
        style={
          shouldReduceMotion
            ? {
                opacity: 0.42,
                scale: 1,
                background: `radial-gradient(ellipse 72% 95% at 50% 100%, ${bloom} 0%, transparent 72%)`,
              }
            : {
                opacity: bloomOpacity,
                scale: bloomScale,
                background: `radial-gradient(ellipse 72% 95% at 50% 100%, ${bloom} 0%, transparent 72%)`,
              }
        }
        className="absolute inset-x-0 bottom-0 h-32 sm:h-40 origin-bottom will-change-transform"
      />

      {/* Organic SVG wave with gentle scroll glide */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: waveY, x: waveX }}
        className="relative w-[106%] -ml-[3%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className={`block w-full h-12 sm:h-16 md:h-20 ${flip ? "-scale-x-100" : ""}`}
        >
          <path d={path} fill={toColor} />
        </svg>
      </motion.div>

      {label && (
        <div style={{ backgroundColor: toColor }} className="w-full pt-2 pb-1">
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
