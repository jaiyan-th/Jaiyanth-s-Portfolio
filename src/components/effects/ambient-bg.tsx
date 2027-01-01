"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

/**
 * Full-viewport ambient background layer with vivid-yet-tasteful scroll-linked
 * pastel color blooms and gentle breathing motion.
 * GPU-composited (transform + opacity only); static under prefers-reduced-motion.
 */
export function AmbientBg() {
  const shouldReduceMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();

  // Expressive chapter-linked wash opacities across full scroll [0..1]
  const violetOpacity = useTransform(scrollYProgress, [0, 0.16, 0.34, 0.56, 0.78, 1], [0.55, 0.75, 0.32, 0.62, 0.25, 0.55]);
  const blueOpacity = useTransform(scrollYProgress, [0, 0.14, 0.3, 0.48], [0.1, 0.45, 0.78, 0.18]);
  const yellowOpacity = useTransform(scrollYProgress, [0, 0.26, 0.46, 0.66, 0.88, 1], [0.22, 0.35, 0.78, 0.32, 0.65, 0.5]);
  const greenOpacity = useTransform(scrollYProgress, [0.35, 0.56, 0.74, 0.92], [0, 0.72, 0.55, 0.2]);

  // Noticeable vertical parallax drift for layered depth
  const driftUp = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const driftDown = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const driftMid = useTransform(scrollYProgress, [0, 1], ["-6%", "18%"]);

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute -top-32 -right-24 w-[540px] h-[540px] rounded-full opacity-35"
          style={{
            background: "radial-gradient(circle, #DDD6FE 0%, rgba(245,240,230,0) 70%)",
          }}
        />
        <div
          className="absolute bottom-0 -left-24 w-[500px] h-[500px] rounded-full opacity-35"
          style={{
            background: "radial-gradient(circle, #FEF08A 0%, rgba(245,240,230,0) 70%)",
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
      {/* Crisp subtle studio dot grid */}
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(17, 17, 17, 0.25) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Violet ambient bloom pool */}
      <motion.div
        style={{
          opacity: violetOpacity,
          y: driftUp,
          background:
            "radial-gradient(circle, rgba(108, 71, 255, 0.32) 0%, rgba(237, 233, 254, 0.42) 44%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute -top-24 right-[-6%] w-[62vw] max-w-[780px] aspect-square rounded-full animate-ambient-breathe will-change-transform"
      />

      {/* Sky blue ambient bloom pool */}
      <motion.div
        style={{
          opacity: blueOpacity,
          y: driftDown,
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(224, 242, 254, 0.44) 44%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute top-[16%] left-[-10%] w-[56vw] max-w-[720px] aspect-square rounded-full animate-ambient-breathe-slow will-change-transform"
      />

      {/* Sunny yellow ambient bloom pool */}
      <motion.div
        style={{
          opacity: yellowOpacity,
          y: driftMid,
          background:
            "radial-gradient(circle, rgba(255, 209, 59, 0.36) 0%, rgba(254, 249, 195, 0.45) 45%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute top-[38%] right-[-8%] w-[58vw] max-w-[740px] aspect-square rounded-full animate-ambient-breathe will-change-transform"
      />

      {/* Fresh mint ambient bloom pool */}
      <motion.div
        style={{
          opacity: greenOpacity,
          y: driftUp,
          background:
            "radial-gradient(circle, rgba(77, 224, 124, 0.34) 0%, rgba(220, 252, 231, 0.44) 45%, rgba(245, 240, 230, 0) 72%)",
        }}
        className="absolute bottom-[-10%] left-[8%] w-[56vw] max-w-[720px] aspect-square rounded-full animate-ambient-breathe-slow will-change-transform"
      />
    </div>
  );
}
