"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

const CHAPTERS = [
  { id: "hero", num: "00", label: "Index" },
  { id: "about", num: "01", label: "About" },
  { id: "work", num: "02", label: "Work" },
  { id: "experience", num: "03", label: "Exp" },
  { id: "contact", num: "04", label: "Talk" },
];

/**
 * Tactile horizontal chapter ruler scrubber docked bottom-center on desktop.
 * Shows live scroll chapter position across vertical hairline ticks and supports
 * one-click smooth jumps with URL hash synchronization.
 */
export function ChapterRuler() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [visible, setVisible] = React.useState(false);
  const shouldReduceMotion = useSafeReducedMotion();

  React.useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > 220);
      const marker = window.innerHeight * 0.42;
      let current = 0;
      for (let i = 0; i < CHAPTERS.length; i++) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = i;
        }
      }
      setActiveIndex(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const jumpTo = (id: string, idx: number) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.history.replaceState(null, "", `#${id}`);
    setActiveIndex(idx);
    const lenis = (
      window as unknown as {
        __lenis?: {
          scrollTo: (target: HTMLElement, opts?: { offset?: number; duration?: number }) => void;
        };
      }
    ).__lenis;
    if (lenis?.scrollTo) {
      lenis.scrollTo(el, { offset: -64, duration: shouldReduceMotion ? 0 : 0.75 });
    } else {
      el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <motion.nav
      aria-label="Chapter progress ruler"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 14,
      }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border-2 border-[#111111] shadow-[3px_3px_0px_#111111] ${
        visible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {CHAPTERS.map((ch, idx) => {
        const isActive = activeIndex === idx;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(ch.id, idx)}
            aria-current={isActive ? "true" : undefined}
            className="relative px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.08em] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {isActive && (
              <motion.span
                layoutId="ruler-active-pill"
                className="absolute inset-0 rounded-full bg-[#6C47FF]"
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            )}
            <span
              className={`relative z-10 w-px h-2.5 ${
                isActive ? "bg-white/70" : "bg-[#111111]/25"
              }`}
              aria-hidden="true"
            />
            <span
              className={`relative z-10 font-bold ${
                isActive ? "text-white" : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              {ch.num}
            </span>
            {isActive && (
              <span className="relative z-10 font-bold text-white/95">{ch.label}</span>
            )}
          </button>
        );
      })}
    </motion.nav>
  );
}
