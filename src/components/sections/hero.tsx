"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { IDENTITY } from "@/data/content";
import { SmileyCluster } from "@/components/ui/smiley-cluster";
import { DoodleArrow } from "@/components/ui/doodle-arrow";
import { LiveSignalField } from "@/components/canvas/live-signal-field";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const fieldOpacity = useTransform(scrollYProgress, [0, 0.85], [0.68, 0.12]);
  const fieldScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const fieldY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero Introduction"
      className="relative min-h-[100dvh] flex flex-col justify-center bg-[#F5F0E6] pt-28 sm:pt-32 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Quiet Signal Field behind Hero content */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? { opacity: 0.38 }
            : { opacity: fieldOpacity, scale: fieldScale, y: fieldY }
        }
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <LiveSignalField />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 66% at 30% 48%, rgba(243, 239, 231, 0.82) 0%, rgba(243, 239, 231, 0.28) 66%, rgba(243, 239, 231, 0.72) 100%)",
          }}
        />
      </motion.div>

      <div className="site-container relative z-10 w-full">
        {/* Top Folio Metadata Row */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-4 mb-8 sm:mb-10 border-b border-[#0E0E0D]/15"
        >
          <div className="inline-flex items-center gap-2.5 folio-label text-[#0E0E0D]">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span>Open to Opportunities</span>
          </div>
          <div className="flex items-center gap-4 folio-label text-[#585651]">
            <span>CH. 00 — Editorial Folio</span>
            <span className="hidden sm:inline text-[#0E0E0D]/25">|</span>
            <span className="hidden sm:inline">Karur, IN</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Expressive Editorial Typography & Actions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Display Headline combining grotesk + italic Instrument Serif */}
            <h1 className="font-sans font-extrabold text-[clamp(36px,5.2vw,68px)] text-[#0E0E0D] leading-[1.03] tracking-[-0.032em] mb-5 sm:mb-6 max-w-[16ch] sm:max-w-2xl">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.04, ease: EASE }}
                >
                  Engineering that
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.12, ease: EASE }}
                >
                  <em className="font-serif-italic italic font-normal text-accent pr-[0.16em]">
                    doesn&rsquo;t break
                  </em>{" "}
                  <span className="inline-block">when</span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.2, ease: EASE }}
                >
                  it{" "}
                  <em className="font-serif-italic italic font-normal text-[#0E0E0D]">
                    matters
                  </em>
                  .
                </motion.span>
              </span>
            </h1>

            {/* Intro copy */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.26, ease: EASE }}
              className="font-sans text-[16px] sm:text-[18px] text-[#2C2B28] leading-[1.6] max-w-[50ch] mb-6 sm:mb-7"
            >
              I&rsquo;m <strong className="font-semibold text-[#0E0E0D]">Jaiyanth</strong>. I build AI that{" "}
              <em className="font-serif-italic italic text-[1.1em] text-[#0E0E0D]">
                thinks before it speaks
              </em>
              , respects edge cases, and refuses to hallucinate on a Friday.
            </motion.p>

            {/* Original Varying Colored Neo-Brutalist Skill Tags */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.48, delay: 0.32, ease: EASE }}
              className="flex flex-wrap gap-2 mb-9"
            >
              {[
                { label: "Production RAG", bg: "bg-[#FEF08A]" },
                { label: "LangChain & Vector DB", bg: "bg-[#EDE9FE]" },
                { label: "Next.js & TS", bg: "bg-[#DCFCE7]" },
                { label: "Python & FastAPI", bg: "bg-[#E0F2FE]" },
              ].map((skill) => (
                <span
                  key={skill.label}
                  className={`px-2.5 py-1 rounded-md ${skill.bg} text-[#111111] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-wider`}
                >
                  {skill.label}
                </span>
              ))}
            </motion.div>

            {/* Actions with recovered original neo-brutalist colors & DoodleArrow */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.36, ease: EASE }}
              className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto relative"
            >
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-4 relative">
                {/* Original Boxed "LET'S TALK" with Yellow Offset Plate */}
                <div className="relative group flex">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-[#FFD13B] translate-x-1.5 translate-y-1.5 border-2 border-[#111111] transition-transform duration-200 group-hover:translate-x-2 group-hover:translate-y-2"
                  />
                  <a
                    href="/#contact"
                    className="relative w-full inline-flex items-center justify-center min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-white text-[#111111] font-sans font-bold text-[14px] tracking-wide uppercase border-2 border-[#111111] transition-transform duration-200 active:translate-x-1 active:translate-y-1 whitespace-nowrap"
                  >
                    Let&rsquo;s Talk
                  </a>
                </div>

                {/* Doodle Arrow pointing playfully at Let's Talk on desktop */}
                <div className="hidden md:block absolute -top-9 left-[118px] pointer-events-none">
                  <DoodleArrow width={56} height={36} />
                </div>

                <a
                  href="/#work"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 sm:px-5 py-3 rounded-xl bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#111111] font-sans text-[14px] font-bold border-2 border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:shadow-[3.5px_3.5px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-2.5">
                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FEF08A] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 font-sans text-[13px] font-bold transition-all"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 font-sans text-[13px] font-bold transition-all"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Restored Original Smiley Cluster Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center pt-2 lg:pt-0">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: 0.2, ease: EASE }}
              className="relative w-full max-w-[420px] p-5 sm:p-7 rounded-3xl bg-white/85 backdrop-blur-sm border-2 border-[#111111] shadow-[6px_6px_0px_#111111]"
            >
              {/* Quote Top */}
              <div className="mb-4 pb-3 border-b-[1.5px] border-[#0E0E0D]">
                <span className="font-mono text-[10.5px] sm:text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0E0E0D] block">
                  &ldquo;The best way to predict the future&rdquo;
                </span>
              </div>

              {/* Restored Original SmileyCluster (responsive centering on 390px) */}
              <div className="flex justify-center overflow-visible">
                <div className="origin-center scale-[0.94] sm:scale-100">
                  <SmileyCluster />
                </div>
              </div>

              {/* Quote Bottom */}
              <div className="mt-4 pt-3 border-t-[1.5px] border-[#0E0E0D]">
                <span className="font-mono text-[10.5px] sm:text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0E0E0D] block">
                  &ldquo;...is to invent it.&rdquo;
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
