"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Briefcase } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const shouldReduceMotion = useSafeReducedMotion();

  const focusAreas = [
    {
      index: "01",
      label: "Orchestration",
      title: "AI Interview Intelligence",
      description:
        "Built multi-discipline mock interviews (Technical, HR, Behavioral STAR, Quantitative) powered by Groq and OpenAI.",
      bg: "bg-[#FEF9C3]",
      stripe: "bg-[#FFD13B]",
    },
    {
      index: "02",
      label: "Telemetry",
      title: "ATS & Vision Pipeline",
      description:
        "Implemented PDF/DOCX resume skill extraction alongside real-time webcam gaze stability and speaking cadence (WPM) tracking.",
      bg: "bg-[#EDE9FE]",
      stripe: "bg-[#8B5CF6]",
    },
    {
      index: "03",
      label: "Backend",
      title: "4-Pillar Scoring & DRF",
      description:
        "Architected Django 5.2 LTS + DRF APIs with a deterministic 4-pillar scoring engine, RBAC portals, and certified PDF dossiers.",
      bg: "bg-[#DCFCE7]",
      stripe: "bg-[#4ADE80]",
    },
  ];

  const tools = ["Python", "Django 5.2", "DRF", "Groq", "OpenAI", "PostgreSQL", "Docker"];

  return (
    <section
      id="experience"
      aria-label="Work Experience & Internship"
      className="relative bg-transparent section-padding scroll-mt-16"
    >
      <div className="site-container">
        {/* Crisp White Neo-Brutalist Dossier Card (NO dark slab!) */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 60, filter: "blur(10px)" }
          }
          animate={shouldReduceMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.75, ease: EASE }}
          className="relative overflow-hidden rounded-3xl bg-white text-[#111111] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-6 sm:p-10 lg:p-12 will-change-[transform,opacity,filter]"
        >
          {/* Top Electric Violet Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#6C47FF]" />

          {/* Chapter Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 mb-8 border-b-2 border-[#111111]/15">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE9FE] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-4">
                <Briefcase className="w-3.5 h-3.5 text-[#6C47FF]" />
                <span className="folio-label text-[10.5px] font-bold text-[#111111]">
                  CH. 03 — Experience Dossier
                </span>
              </div>
              <h2 className="font-sans font-extrabold text-[clamp(30px,4.2vw,56px)] text-[#111111] leading-[1.02] tracking-[-0.03em]">
                {EXPERIENCE.organisation}{" "}
                <em className="font-serif-italic italic font-normal text-[#6C47FF]">
                  Internship 7.0
                </em>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-2.5">
              <span className="folio-label text-[#555555] font-bold">{EXPERIENCE.period}</span>
              <a
                href="https://verify.onwingspan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] hover:bg-[#BBF7D0] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#111111] transition-colors w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                <span>Verified Certificate</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Role & Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-10">
            <div className="lg:col-span-4 space-y-1">
              <div className="folio-label text-[#555555]">Role</div>
              <div className="font-sans font-bold text-[20px] text-[#111111]">{EXPERIENCE.role}</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6C47FF] font-bold">
                Batch B1 · Applied AI Track
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="font-sans text-[16px] text-[#2C2C2C] leading-[1.65] max-w-[60ch]">
                {EXPERIENCE.reflection}
              </p>
            </div>
          </div>

          {/* 3 Pastel Engineering Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-9">
            {focusAreas.map((area, idx) => (
              <motion.div
                key={area.index}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 36, filter: "blur(6px)" }
                }
                animate={shouldReduceMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  delay: shouldReduceMotion ? 0 : idx * 0.1,
                  ease: EASE,
                }}
                className={`relative overflow-hidden p-5 rounded-2xl ${area.bg} border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[8px_8px_0px_#111111] hover:-translate-y-2 hover:-translate-x-1 transition-[box-shadow,transform] duration-300 will-change-[transform,opacity,filter]`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${area.stripe}`} />
                <div className="flex items-center gap-2 folio-label text-[10px] mb-2.5 pt-1">
                  <span className="text-[#6C47FF] font-bold">{area.index}</span>
                  <span className="text-[#555555]">· {area.label}</span>
                </div>
                <h3 className="font-sans font-bold text-[18px] text-[#111111] leading-snug mb-2">
                  {area.title}
                </h3>
                <p className="font-sans text-[14px] text-[#2C2C2C] leading-[1.58]">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Yellow Highlight Outcome Strip linking to SmartHire AI */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#FEF9C3] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#111111] font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#6C47FF]">
                Primary Deliverable · SmartHire AI
              </span>
              <div className="flex flex-wrap gap-1.5">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-0.5 rounded-md bg-white border border-[#111111]/30 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#111111]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/work/smarthire-ai"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 font-sans text-[13.5px] font-bold transition-all shrink-0 whitespace-nowrap"
            >
              <span>Open SmartHire AI Folio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
