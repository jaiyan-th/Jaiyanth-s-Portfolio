"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { WHY_WORK_WITH_ME } from "@/data/content";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { SmileSeal } from "@/components/ui/smile-seal";

const EASE = [0.22, 1, 0.36, 1] as const;

const PRINCIPLE_THEMES = [
  { bg: "bg-[#FEF9C3]", stripe: "bg-[#FFD13B]" },
  { bg: "bg-[#EDE9FE]", stripe: "bg-[#8B5CF6]" },
  { bg: "bg-[#DCFCE7]", stripe: "bg-[#4ADE80]" },
];

interface AboutProps {
  headingLevel?: "h1" | "h2";
}

export function About({ headingLevel = "h2" }: AboutProps) {
  const shouldReduceMotion = useSafeReducedMotion();
  const HeadingTag = headingLevel;

  return (
    <section
      id="about"
      aria-label="About Jaiyanth B & Practice"
      className="relative bg-transparent section-padding scroll-mt-16"
    >
      <div className="site-container">
        {/* Chapter Header & Asymmetric Bio (Left) + Portrait (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14 sm:mb-20">
          {/* Right: Portrait Plate (4 cols on desktop, right side) */}
          <div className="lg:col-span-4 lg:order-2 max-w-[380px] w-full lg:justify-self-end relative">
            <div className="hidden sm:block absolute -top-8 -left-8 z-20">
              <SmileSeal
                size={84}
                bgColor="#EDE9FE"
                text="CSBS ’27 • APPLIED AI • KARUR, IN • "
              />
            </div>
            <motion.figure
              initial={
                shouldReduceMotion
                  ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
                  : { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.9 }
              }
              animate={
                shouldReduceMotion
                  ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
                  : undefined
              }
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: EASE }}
              className="group"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-3xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] bg-white">
                <Image
                  src="/images/jaiyanth-about.jpg"
                  alt="Jaiyanth B — Applied AI & Full-Stack Engineer"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="object-cover object-center grayscale contrast-105 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 px-3.5 py-2 rounded-xl bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-between gap-3 folio-label text-[10px] text-[#111111]">
                <span>PORTRAIT · JAIYANTH B</span>
                <span className="text-[#6C47FF] font-semibold">KARUR, IN</span>
              </figcaption>
            </motion.figure>
          </div>

          {/* Left: Editorial Manifesto & Metadata Cards (8 cols on desktop, left side) */}
          <div className="lg:col-span-8 lg:order-1 flex flex-col justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#6C47FF]" />
                <span className="folio-label text-[10.5px] font-bold text-[#111111]">
                  CH. 01 — Practice &amp; Background
                </span>
              </div>

              <HeadingTag className="font-sans font-extrabold text-[clamp(28px,3.8vw,50px)] text-[#111111] leading-[1.05] tracking-[-0.03em] mb-6 max-w-[20ch]">
                Applied AI systems with{" "}
                <em className="font-serif-italic italic font-normal text-[#6C47FF]">
                  deterministic grounding
                </em>{" "}
                and production rigor.
              </HeadingTag>

              <div className="space-y-4 font-sans text-[16px] text-[#2C2C2C] leading-[1.68] max-w-[62ch]">
                <p>
                  I am a Computer Science &amp; Business Systems (CSBS) student, Batch 2023–2027, at V.S.B. Engineering College. My curriculum unites core computing, data structures, and algorithms with enterprise architecture and business technology.
                </p>
                <p>
                  Alongside coursework, I build practical software systems—specializing in grounded Retrieval-Augmented Generation (RAG) pipelines, AST-safe tool-calling agents, and responsive full-stack web products engineered for reliability and real-world utility.
                </p>
              </div>
            </div>

            {/* Cohesive Neo-Brutalist Metadata Strip */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#FEF9C3] border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                <dt className="folio-label text-[10px] text-[#555555] mb-1">Education</dt>
                <dd className="font-sans font-bold text-[15px] text-[#111111]">B.Tech CSBS &rsquo;27</dd>
                <dd className="font-sans text-[13px] text-[#333333]">V.S.B. Engineering College</dd>
              </div>
              <div className="p-4 rounded-2xl bg-[#EDE9FE] border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                <dt className="folio-label text-[10px] text-[#555555] mb-1">Primary Focus</dt>
                <dd className="font-sans font-bold text-[15px] text-[#111111]">Applied AI &amp; Full-Stack</dd>
                <dd className="font-sans text-[13px] text-[#333333]">RAG, Agents, APIs &amp; Web UI</dd>
              </div>
              <div className="p-4 rounded-2xl bg-[#DCFCE7] border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                <dt className="folio-label text-[10px] text-[#555555] mb-1">Base &amp; Availability</dt>
                <dd className="font-sans font-bold text-[15px] text-[#111111]">Karur, Tamil Nadu</dd>
                <dd className="font-sans text-[13px] text-[#333333]">Open to roles · Replies &lt;24h</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* How I Work — 3 Pastel Neo-Brutalist Cards keeping the redesigned layout */}
        <div className="border-t-2 border-[#111111]/15 pt-10 sm:pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-7">
            <span className="folio-label text-[#111111] font-bold">How I Approach Engineering</span>
            <span className="folio-label text-[#555555]">Principles A — C</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {WHY_WORK_WITH_ME.map((point, idx) => {
              const theme = PRINCIPLE_THEMES[idx % PRINCIPLE_THEMES.length];
              return (
                <motion.div
                  key={point.letter}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 56, filter: "blur(8px)" }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : undefined
                  }
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.7,
                    delay: shouldReduceMotion ? 0 : idx * 0.1,
                    ease: EASE,
                  }}
                  className={`relative overflow-hidden p-6 rounded-3xl ${theme.bg} border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[9px_9px_0px_#111111] hover:-translate-y-2 hover:-translate-x-1 transition-all duration-300 flex flex-col justify-between gap-5 will-change-[transform,opacity,filter]`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-2 ${theme.stripe} border-b border-[#111111]/20`} />
                  <div className="pt-1">
                    <span className="block font-serif-italic italic text-[42px] leading-none text-[#111111] mb-3">
                      /{point.letter}
                    </span>
                    <h3 className="font-sans font-bold text-[19px] text-[#111111] leading-[1.2] tracking-[-0.015em] mb-2.5">
                      {point.title}
                    </h3>
                    <p className="font-sans text-[14.5px] text-[#2C2C2C] leading-[1.6]">
                      {point.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t-2 border-[#111111]/15">
                    {point.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-white border-[1.5px] border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[10px] uppercase tracking-[0.06em] font-bold text-[#111111]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
