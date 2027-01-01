"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "@/data/content";
import { SmileyCluster } from "@/components/ui/smiley-cluster";
import { DoodleArrow } from "@/components/ui/doodle-arrow";
import { LiveSignalField } from "@/components/canvas/live-signal-field";
import { SmileSeal } from "@/components/ui/smile-seal";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const fieldOpacity = useTransform(scrollYProgress, [0, 0.85], [0.68, 0.14]);
  const fieldScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const cardRotate = useTransform(scrollYProgress, [0, 1], [0, 2.2]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero Introduction"
      className="relative min-h-[100svh] flex flex-col justify-center bg-transparent pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Opening Radial Color Bloom (GPU-only, runs once on page load) */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden"
        >
          <motion.div
            initial={{ scale: 0.2, opacity: 0.72 }}
            animate={{ scale: 2.35, opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background:
                "radial-gradient(circle, rgba(108, 71, 255, 0.34) 0%, rgba(255, 209, 59, 0.26) 42%, rgba(245, 240, 230, 0) 72%)",
            }}
            className="w-[46vmax] h-[46vmax] rounded-full will-change-transform"
          />
          <motion.div
            initial={{ scale: 0.12, opacity: 0.55 }}
            animate={{ scale: 1.85, opacity: 0 }}
            transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-[34vmax] h-[34vmax] rounded-full border-[3px] border-[#6C47FF]/35 will-change-transform"
          />
        </div>
      )}

      {/* Quiet animated dot signal field behind hero */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? { opacity: 0.32 }
            : { opacity: fieldOpacity, scale: fieldScale }
        }
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <LiveSignalField />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 74% 66% at 30% 48%, rgba(245, 240, 230, 0.84) 0%, rgba(245, 240, 230, 0.28) 66%, rgba(245, 240, 230, 0.72) 100%)",
          }}
        />
      </motion.div>

      <div className="site-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Bold Editorial Heading, Original Pastel Chips & Actions */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.8, ease: "easeOut" }}
            style={shouldReduceMotion ? undefined : { y: textY }}
            className="lg:col-span-7 flex flex-col items-start text-left z-10 will-change-transform"
          >
            {/* Status Pill Badge — gentle continuous bob */}
            <motion.div
              animate={shouldReduceMotion ? { y: 0 } : { y: [0, -7, 0] }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { repeat: Infinity, duration: 4, ease: "easeInOut" }
              }
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-5 select-none will-change-transform"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#111111]">
                Open to Opportunities
              </span>
            </motion.div>

            {/* Original Playful Display Heading */}
            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.06, ease: EASE }}
              className="font-sans font-bold text-[clamp(36px,4.6vw,58px)] text-[#111111] leading-[1.08] tracking-[-0.03em] mb-4 sm:mb-5 max-w-2xl"
            >
              Engineering that{" "}
              <em className="font-serif-italic italic font-normal text-[#6C47FF] pr-[0.12em]">
                doesn&rsquo;t break
              </em>{" "}
              when it{" "}
              <em className="font-serif-italic italic font-normal text-[#6C47FF]">
                matters
              </em>
              .
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.14, ease: EASE }}
              className="font-sans text-[16px] sm:text-[18px] text-[#333333] leading-relaxed max-w-xl mb-6"
            >
              I&rsquo;m Jaiyanth. I build AI that{" "}
              <span className="font-serif-italic italic font-medium text-[#111111]">
                thinks before it speaks
              </span>
              , respects edge cases, and refuses to hallucinate on a Friday.
            </motion.p>

            {/* Original Varying Colored Neo-Brutalist Skill Tags */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.2, ease: EASE }}
              className="flex flex-wrap gap-2 mb-7 select-none"
            >
              <span className="px-2.5 py-1 rounded-md bg-[#FEF08A] text-[#111111] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-wider">
                Production RAG
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#EDE9FE] text-[#111111] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-wider">
                LangChain &amp; Vector DB
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#DCFCE7] text-[#111111] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-wider">
                Next.js &amp; TS
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#E0F2FE] text-[#111111] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-wider">
                Python &amp; FastAPI
              </span>
            </motion.div>

            {/* Original Actions with Doodle Arrow */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.26, ease: EASE }}
              className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto relative"
            >
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 relative">
                {/* Boxed Neo-Brutalist "LET'S TALK" Button with yellow offset shadow + magnetic spring */}
                <MagneticButton strength={0.22}>
                  <div className="relative group flex w-full">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-[#FFD13B] translate-x-1.5 translate-y-1.5 border-2 border-[#111111] transition-transform duration-200 group-hover:translate-x-2 group-hover:translate-y-2"
                    />
                    <a
                      href="/#contact"
                      className="relative w-full inline-flex items-center justify-center min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-white text-[#111111] font-sans font-bold text-[14px] tracking-wide uppercase border-2 border-[#111111] transition-all duration-200 active:translate-x-1 active:translate-y-1 select-none whitespace-nowrap"
                    >
                      Let&rsquo;s Talk
                    </a>
                  </div>
                </MagneticButton>

                <div className="hidden md:block absolute -top-9 left-[122px] pointer-events-none">
                  <DoodleArrow width={56} height={36} />
                </div>

                <a
                  href="/#work"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#111111] font-sans text-[13.5px] font-bold border-2 border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:shadow-[3.5px_3.5px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none whitespace-nowrap"
                >
                  <span>Explore Work</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-2.5">
                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#FEF08A] text-[#111111] font-sans text-[13px] font-bold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#111111] font-sans text-[13px] font-bold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Restored Original Smiley Cluster Card */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: cardY, rotate: cardRotate }}
            className="lg:col-span-5 flex flex-col items-center justify-center pt-4 lg:pt-0 will-change-transform"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, x: 0, rotate: 0 }
                  : { opacity: 0, x: 50, rotate: 5 }
              }
              animate={shouldReduceMotion ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 1, x: 0, rotate: 2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8, delay: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
              className="relative w-full max-w-[420px] p-5 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-sm border-2 border-[#111111] shadow-[6px_6px_0px_#111111] transition-transform duration-300 hover:rotate-0 hover:scale-[1.01] will-change-transform"
            >
              {/* Subtle rotating print-stamp seal */}
              <div className="hidden sm:block absolute -top-9 -right-6 z-40">
                <SmileSeal size={92} bgColor="#FFD13B" />
              </div>
              <div className="mb-4 pb-3 border-b-2 border-[#111111]">
                <span className="font-mono text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider text-[#111111] block">
                  &ldquo;The best way to predict the future&rdquo;
                </span>
              </div>

              <div className="flex justify-center overflow-visible">
                <div className="origin-center scale-[0.93] sm:scale-100">
                  <SmileyCluster />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-[#111111]">
                <span className="font-mono text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider text-[#111111] block">
                  &ldquo;...is to invent it.&rdquo;
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
