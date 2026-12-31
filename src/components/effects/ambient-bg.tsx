"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

/**
 * Full-viewport ambient background layer providing smooth scroll-linked
 * pastel color blooms and gentle depth drift across homepage sections.
 * Pure GPU transforms & opacity; pointer-events-none; static on reduced motion.
 */
export function AmbientBg() {
  const shouldReduceMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();

  // Soft chapter-linked wash opacities across full page scroll [0..1]
  const violetOpacity = useTransform(scrollYProgress, [0, 0.2, 0.42, 0.65], [0.22, 0.52, 0.24, 0.45]);
  const blueOpacity = useTransform(scrollYProgress, [0.18, 0.36, 0.54], [0, 0.55, 0.1]);
  const yellowOpacity = useTransform(scrollYProgress, [0.28, 0.48, 0.72, 1], [0.12, 0.52, 0.18, 0.48]);
  const greenOpacity = useTransform(scrollYProgress, [0.46, 0.66, 0.85], [0, 0.5, 0.12]);

  // Subtle vertical parallax drift for ambient pools & shapes
  const driftA = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const driftB = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const rotateSlow = useTransform(scrollYProgress, [0, 1], [0, 110]);

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, #EDE9FE 0%, rgba(245,240,230,0) 72%)",
          }}
        />
        <div
          className="absolute bottom-0 -left-24 w-[480px] h-[480px] rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, #FEF9C3 0%, rgba(245,240,230,0) 72%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Subtle architectural dot texture across the warm cream canvas */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(17, 17, 17, 0.22) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Electric Violet ambient bloom pool */}
      <motion.div
        style={{
          opacity: violetOpacity,
          y: driftA,
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(237, 233, 254, 0.22) 45%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute -top-28 right-[-8%] w-[56vw] max-w-[720px] aspect-square rounded-full will-change-transform"
      />

      {/* Sky Blue ambient bloom pool */}
      <motion.div
        style={{
          opacity: blueOpacity,
          y: driftB,
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(224, 242, 254, 0.18) 48%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute top-[18%] left-[-12%] w-[50vw] max-w-[660px] aspect-square rounded-full will-change-transform"
      />

      {/* Sunny Yellow ambient bloom pool */}
      <motion.div
        style={{
          opacity: yellowOpacity,
          y: driftA,
          background:
            "radial-gradient(circle, rgba(255, 209, 59, 0.3) 0%, rgba(254, 249, 195, 0.2) 48%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute top-[42%] right-[-10%] w-[52vw] max-w-[680px] aspect-square rounded-full will-change-transform"
      />

      {/* Fresh Mint ambient bloom pool */}
      <motion.div
        style={{
          opacity: greenOpacity,
          y: driftB,
          background:
            "radial-gradient(circle, rgba(77, 224, 124, 0.28) 0%, rgba(220, 252, 231, 0.18) 48%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute bottom-[-12%] left-[12%] w-[50vw] max-w-[660px] aspect-square rounded-full will-change-transform"
      />

      {/* Subtle scroll-rotating geometric outline accents (low contrast, playful print feel) */}
      <motion.div
        style={{ rotate: rotateSlow, y: driftA }}
        className="hidden lg:block absolute top-[26%] right-[4%] w-16 h-16 rounded-full border-2 border-dashed border-[#6C47FF]/25 will-change-transform"
      />
      <motion.div
        style={{ rotate: rotateSlow, y: driftB }}
        className="hidden lg:block absolute top-[62%] left-[3%] w-12 h-12 rounded-xl border-2 border-[#111111]/12 will-change-transform"
      />
    </div>
  );
}
