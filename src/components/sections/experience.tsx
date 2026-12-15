"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Briefcase,
  Cpu,
  Terminal,
  Code2,
  ArrowRight,
  ExternalLink,
  GitBranch,
  CheckCircle2,
  Workflow,
  Sparkles,
} from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

const FOCUS_AREAS = [
  {
    id: "01",
    tag: "feat/interview-intelligence",
    badge: "MULTIMODAL AI",
    badgeBg: "bg-[#FEF9C3]",
    icon: Cpu,
    title: "AI Interview Intelligence",
    description:
      "Built multi-discipline mock interviews (Technical, HR, Behavioral STAR, Quantitative) powered by Groq and OpenAI with prompt-injection sanitization.",
    deliverables: ["Dynamic follow-up probing", "4 interview tracks", "Pydantic-validated critiques"],
  },
  {
    id: "02",
    tag: "feat/ats-telemetry",
    badge: "VISION + AUDIO",
    badgeBg: "bg-[#EDE9FE]",
    icon: Terminal,
    title: "ATS & Telemetry Pipeline",
    description:
      "Implemented async Celery + Redis PDF/DOCX resume skill extraction alongside browser-local webcam gaze stability and speaking cadence (WPM) tracking.",
    deliverables: ["PyPDF2 / python-docx parser", "LiveVisionTracker gaze", "Real-time WPM cadence"],
  },
  {
    id: "03",
    tag: "feat/scoring-drf",
    badge: "SYSTEMS & RBAC",
    badgeBg: "bg-[#DCFCE7]",
    icon: Code2,
    title: "4-Pillar Scoring & DRF",
    description:
      "Architected Django 5.2 LTS + DRF APIs with a deterministic 4-pillar scoring formula, Candidate/Recruiter/Admin RBAC portals, and ReportLab PDF dossiers.",
    deliverables: ["Deterministic 4-pillar weights", "3 role-based portals", "Verified PDF dossiers"],
  },
];

const SYSTEM_FLOW = [
  {
    step: "01",
    label: "Client Studio",
    detail: "React 19 + TypeScript + Three.js studio with browser-local LiveVisionTracker",
    bg: "bg-[#E0F2FE]",
  },
  {
    step: "02",
    label: "API & Async Queue",
    detail: "Django 5.2 LTS + DRF (SimpleJWT) + Celery & Redis background ATS workers",
    bg: "bg-[#EDE9FE]",
  },
  {
    step: "03",
    label: "Multi-Provider AI",
    detail: "Unified AIProviderService orchestrating Groq, Gemini, OpenAI & Ollama",
    bg: "bg-[#FEF9C3]",
  },
  {
    step: "04",
    label: "Auditable Dossier",
    detail: "Deterministic 4-pillar scoring engine exporting ReportLab PDFs",
    bg: "bg-[#DCFCE7]",
  },
];

const DELIVERY_METRICS = [
  { value: "4-Pillar", label: "Scoring Engine" },
  { value: "2x", label: "Vision & Audio" },
  { value: "4 LLMs", label: "Multi-Provider" },
  { value: "CI/CD", label: "Docker + Actions" },
];

const TOOLS = [
  "Python",
  "Django 5.2",
  "DRF",
  "Celery",
  "Groq",
  "OpenAI",
  "PostgreSQL",
  "Docker",
];

export function Experience() {
  const [activeTab, setActiveTab] = useState<"changelog" | "architecture">("changelog");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-label="03 Work Experience & Internship"
      className="relative min-h-[100svh] flex flex-col justify-center section-padding border-t-2 border-[#111111] bg-[#F5F0E6] scroll-mt-20 transition-colors"
    >
      <div className="site-container max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8 pb-4 border-b-2 border-[#111111] gap-3">
          <div className="flex flex-col gap-2.5">
            <EyebrowPill accent="WHERE I'VE BUILT" text="INTERNSHIP 7.0" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              Work{" "}
              <em className="accent font-serif-italic italic text-accent font-normal accent-underline">
                Experience
              </em>
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#555555] font-bold">
            Applied AI &amp; Industry Internship
          </span>
        </Reveal>

        {/* Split Bento Layout: Left Telemetry Card (4 cols) + Right Interactive Log (8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: High-Contrast Sticky Mission Telemetry Bento */}
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-[#111111] text-white border-2 border-[#111111] shadow-[6px_6px_0px_#6C47FF] p-6 space-y-5"
          >
            {/* Top Role & Org Header */}
            <div className="space-y-3 pb-4 border-b border-white/15">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C47FF] text-white font-mono text-[10.5px] font-extrabold uppercase tracking-wider border border-white/20">
                  <Briefcase className="w-3.5 h-3.5" />
                  {EXPERIENCE.organisation}
                </span>
                <span className="font-mono text-[11px] text-[#FFD13B] font-bold">
                  {EXPERIENCE.period}
                </span>
              </div>

              <div>
                <h3 className="font-sans font-bold text-2xl text-white leading-tight">
                  {EXPERIENCE.role}
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/70 mt-1">
                  Infosys Springboard Internship 7.0 (B1)
                </p>
              </div>

              <a
                href="https://verify.onwingspan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4DE07C] hover:bg-[#38d36b] text-[#111111] font-mono text-[11px] font-extrabold uppercase tracking-wider border-2 border-[#111111] transition-colors w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-[#111111] animate-pulse" />
                <span>Verified Certificate</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* 2x2 Delivery Telemetry Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {DELIVERY_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="p-3 rounded-2xl bg-white/5 border border-white/15"
                >
                  <div className="font-sans font-extrabold text-lg text-[#FFD13B] leading-none">
                    {metric.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-white/70 mt-1.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Role Mission Summary */}
            <p className="font-sans text-[13.5px] text-white/80 leading-relaxed">
              {EXPERIENCE.reflection}
            </p>

            {/* Core Stack Matrix */}
            <div className="pt-4 border-t border-white/15 space-y-2.5">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/60 font-bold block">
                Production Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 font-mono text-[10.5px] font-bold text-white uppercase tracking-wider"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.aside>

          {/* RIGHT COLUMN: Interactive Engineering Changelog + Flagship Spotlight */}
          <div className="lg:col-span-8 space-y-6">
            {/* Interactive Branch / View Switcher Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111]">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#111111] uppercase tracking-wider">
                <GitBranch className="w-4 h-4 text-[#6C47FF]" />
                <span>main · internship-deliverables</span>
              </div>

              <div className="flex items-center gap-1.5 bg-[#F5F0E6] p-1 rounded-xl border-2 border-[#111111] w-fit">
                <button
                  type="button"
                  onClick={() => setActiveTab("changelog")}
                  className={`relative px-3.5 py-1.5 rounded-lg font-mono text-[10.5px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                    activeTab === "changelog" ? "text-white" : "text-[#111111]"
                  }`}
                >
                  {activeTab === "changelog" && (
                    <motion.span
                      layoutId="expTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#111111] z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Terminal className="w-3 h-3" />
                    Engineering Log
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("architecture")}
                  className={`relative px-3.5 py-1.5 rounded-lg font-mono text-[10.5px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                    activeTab === "architecture" ? "text-white" : "text-[#111111]"
                  }`}
                >
                  {activeTab === "architecture" && (
                    <motion.span
                      layoutId="expTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#6C47FF] z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Workflow className="w-3 h-3" />
                    System Flow
                  </span>
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === "changelog" ? (
                <motion.div
                  key="changelog"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-[2px] before:bg-[#111111]"
                >
                  {FOCUS_AREAS.map((area) => {
                    const Icon = area.icon;
                    return (
                      <div
                        key={area.id}
                        className="relative rounded-2xl bg-white border-2 border-[#111111] p-5 shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] hover:-translate-y-0.5 transition-all"
                      >
                        {/* Timeline Node */}
                        <div className="absolute -left-[31px] sm:-left-[35px] top-6 w-6 h-6 rounded-full bg-[#FFD13B] border-2 border-[#111111] flex items-center justify-center font-mono text-[10px] font-extrabold text-[#111111]">
                          {area.id}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-xl ${area.badgeBg} border-2 border-[#111111] flex items-center justify-center shadow-[1.5px_1.5px_0px_#111111]`}>
                              <Icon className="w-4 h-4 text-[#111111]" />
                            </div>
                            <span className="font-mono text-[11px] font-bold text-[#6C47FF]">
                              {area.tag}
                            </span>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full ${area.badgeBg} border border-[#111111] font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#111111]`}
                          >
                            {area.badge}
                          </span>
                        </div>

                        <h4 className="font-sans font-bold text-lg sm:text-xl text-[#111111] mb-1.5">
                          {area.title}
                        </h4>
                        <p className="font-sans text-[14px] text-[#333333] leading-relaxed mb-3.5">
                          {area.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-3 border-t border-[#111111]/15">
                          {area.deliverables.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#111111]/20 font-mono text-[10.5px] font-semibold text-[#111111]"
                            >
                              <CheckCircle2 className="w-3 h-3 text-[#16A34A]" />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl bg-white border-2 border-[#111111] p-6 shadow-[4px_4px_0px_#111111] space-y-4"
                >
                  <div className="flex items-center justify-between border-b-2 border-[#111111]/15 pb-3">
                    <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                      End-to-End Platform Pipeline
                    </span>
                    <span className="font-mono text-[10.5px] font-bold text-[#6C47FF] uppercase">
                      4-Stage Execution
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {SYSTEM_FLOW.map((node) => (
                      <div
                        key={node.step}
                        className={`p-4 rounded-2xl ${node.bg} border-2 border-[#111111] shadow-[3px_3px_0px_#111111]`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded bg-white border border-[#111111] font-mono text-[10px] font-extrabold">
                            STAGE {node.step}
                          </span>
                        </div>
                        <h4 className="font-sans font-bold text-base text-[#111111] mb-1">
                          {node.label}
                        </h4>
                        <p className="font-sans text-[13px] text-[#2C2C2C] leading-relaxed">
                          {node.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Flagship Internship Deliverable Spotlight Card */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#FFFDF5] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-2.5 bg-[#FFD13B]" />
              <div className="pl-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF08A] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[10px] font-extrabold text-[#111111] uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" />
                      FLAGSHIP DELIVERABLE
                    </span>
                    <span className="font-mono text-[10.5px] font-bold text-[#6C47FF] uppercase">
                      INTERVIEW INTELLIGENCE PLATFORM
                    </span>
                  </div>
                  <h4 className="font-sans font-bold text-lg sm:text-xl text-[#111111] leading-snug mb-1">
                    SmartHire AI — Mock Interview &amp; Candidate Assessment
                  </h4>
                  <p className="font-sans text-[13.5px] text-[#444444] leading-relaxed max-w-xl">
                    Full-stack AI interview studio, async ATS resume analyzer, webcam/audio telemetry, and deterministic 4-pillar scoring shipped during Internship 7.0.
                  </p>
                </div>

                <Link
                  href="/work/smarthire-ai"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] font-mono text-[11.5px] uppercase tracking-wider font-extrabold border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-y-0.5 transition-all shrink-0"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
