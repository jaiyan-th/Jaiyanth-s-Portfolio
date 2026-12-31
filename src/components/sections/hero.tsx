"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "@/data/content";
import { SmileyCluster } from "@/components/ui/smiley-cluster";
import { DoodleArrow } from "@/components/ui/doodle-arrow";
import { LiveSignalField } from "@/components/canvas/live-signal-field";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle recede for the background signal field as the hero leaves view
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.85], [0.78, 0.14]);
  const fieldScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const fieldY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const revealEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero Introduction"
      className="relative min-h-screen min-h-[100dvh] flex flex-col justify-center bg-[#F5F0E6] pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Quiet Signal Field behind Hero content */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? { opacity: 0.45 }
            : { opacity: fieldOpacity, scale: fieldScale, y: fieldY }
        }
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <LiveSignalField />
        {/* Soft cream edge fade keeps headline and intro contrast calm */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 72% 68% at 32% 48%, rgba(245, 240, 230, 0.78) 0%, rgba(245, 240, 230, 0.25) 68%, rgba(245, 240, 230, 0.65) 100%)",
          }}
        />
      </motion.div>

      <div className="site-container max-w-7xl mx-auto w-full px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Big Bold Typography & CTA (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status Pill Badge */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: revealEase }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-6 select-none"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#111111]">
                Open to Opportunities
              </span>
            </motion.div>

            {/* Refined Editorial Display Heading with controlled line breaks */}
            <h1 className="font-sans font-bold text-[clamp(34px,4.5vw,58px)] text-[#111111] leading-[1.09] tracking-[-0.032em] mb-5 sm:mb-6 max-w-[16ch] sm:max-w-2xl">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.04, ease: revealEase }}
                >
                  Engineering that
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.12, ease: revealEase }}
                >
                  <em className="font-serif-italic italic font-normal text-[#6C47FF] pr-[0.18em]">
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
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.2, ease: revealEase }}
                >
                  it{" "}
                  <em className="font-serif-italic italic font-normal text-[#6C47FF]">
                    matters
                  </em>
                  .
                </motion.span>
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.26, ease: revealEase }}
              className="font-sans text-[16px] sm:text-[18px] text-[#2C2C2C] leading-[1.6] max-w-[54ch] mb-6 sm:mb-7 font-normal"
            >
              I&rsquo;m Jaiyanth. I build AI that{" "}
              <span className="font-serif-italic italic font-medium text-[#111111]">
                thinks before it speaks
              </span>
              , respects edge cases, and refuses to hallucinate on a Friday.
            </motion.p>

            {/* Skill Tags */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.32, ease: revealEase }}
              className="flex flex-wrap gap-2 mb-8 sm:mb-9 select-none"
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

            {/* Actions: balanced on 390px (2 primary buttons row + 2 social links row), inline on desktop */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.38, ease: revealEase }}
              className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto relative"
            >
              {/* Primary pair: Let's Talk + Explore Work */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-4 relative">
                {/* Boxed Neo-Brutalist "LET'S TALK" Button */}
                <div className="relative group flex">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-[#FFD13B] translate-x-1.5 translate-y-1.5 border-2 border-[#111111] transition-transform duration-200 group-hover:translate-x-2 group-hover:translate-y-2"
                  />
                  <a
                    href="/#contact"
                    className="relative w-full inline-flex items-center justify-center min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-white hover:bg-white text-[#111111] font-sans font-bold text-[14px] sm:text-[15px] tracking-wide uppercase border-2 border-[#111111] transition-all duration-200 active:translate-x-1 active:translate-y-1 select-none whitespace-nowrap"
                  >
                    Let&rsquo;s Talk
                  </a>
                </div>

                {/* Doodle Arrow pointing playfully at the button on desktop */}
                <div className="hidden md:block absolute -top-9 left-[138px] pointer-events-none">
                  <DoodleArrow width={58} height={38} />
                </div>

                {/* Explore Work primary-secondary */}
                <a
                  href="/#work"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 sm:px-5 py-3 rounded-xl bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#111111] font-sans text-[14px] font-bold border-2 border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:shadow-[3.5px_3.5px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none whitespace-nowrap"
                >
                  <span>Explore Work</span>
                  <span className="text-[13px]" aria-hidden="true">↓</span>
                </a>
              </div>

              {/* Social Links: neat 2-col row on 390px, inline on desktop */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-2.5">
                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#FEF08A] text-[#111111] font-sans text-[13px] font-bold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#111111] font-sans text-[13px] font-bold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Playful Smiley Sticker Cluster (5 cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center lg:items-center pt-4 lg:pt-0">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65, delay: 0.22, ease: revealEase }}
              className="relative p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-sm border-2 border-[#111111] shadow-[6px_6px_0px_#111111]"
            >
              {/* Quote Top: Above Emoji */}
              <div className="mb-4 pb-3 border-b-2 border-[#111111]">
                <span className="font-mono text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider text-[#111111] block">
                  &ldquo;The best way to predict the future&rdquo;
                </span>
              </div>

              {/* The Smiley Cluster */}
              <SmileyCluster />

              {/* Quote Bottom: Below Emoji */}
              <div className="mt-4 pt-3 border-t-2 border-[#111111]">
                <span className="font-mono text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider text-[#111111] block">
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
