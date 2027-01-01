"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { CaseStudyItem } from "@/data/case-studies";
import { getProjectTheme, renderProjectTitle } from "@/lib/project-theme";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

interface CaseStudyViewProps {
  project: CaseStudyItem;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const CHAPTERS = [
  { id: "context", num: "01", label: "Context & Scope" },
  { id: "problem", num: "02", label: "Users & Problem" },
  { id: "architecture", num: "03", label: "Architecture" },
  { id: "safeguards", num: "04", label: "Safeguards" },
  { id: "impact", num: "05", label: "Impact & Learnings" },
];

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const shouldReduceMotion = useSafeReducedMotion();
  const theme = getProjectTheme(project.slug);
  const displayIndex = `P. ${project.number}`;

  return (
    <div className="bg-[#F5F0E6] text-[#111111]">
      {/* ============================================================
          MASTHEAD (recovered pastel neo-brutalist styling matching project folio)
          ============================================================ */}
      <header className="pt-24 sm:pt-28 pb-10 sm:pb-12 bg-[#F5F0E6]">
        <div className="site-container">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <Link
              href={`/#project-${project.slug}`}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-1.5 rounded-full bg-white hover:bg-[#FFD13B] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to Work</span>
            </Link>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#111111]">
              <span className="w-2 h-2 rounded-full bg-[#6C47FF]" />
              <span className="text-[#6C47FF]">{displayIndex}</span>
              <span className="text-[#111111]/30">·</span>
              <span>Case Study</span>
            </span>
          </div>

          {/* Framed Pastel Masthead Card with Circular Bloom Reveal */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { clipPath: "circle(150% at 50% 45%)", opacity: 1 }
                : { clipPath: "circle(12% at 50% 42%)", opacity: 0.85 }
            }
            animate={{ clipPath: "circle(150% at 50% 45%)", opacity: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.68, ease: EASE }}
            className={`relative overflow-hidden rounded-3xl ${theme.cardBg} border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-6 sm:p-10 lg:p-12 will-change-[clip-path,opacity]`}
          >
            <div className={`absolute top-0 left-0 right-0 h-2 ${theme.stripe} border-b border-[#111111]/20`} />

            {/* Title & Subtitle */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end mb-8 sm:mb-10 pt-1">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] folio-label text-[10.5px] font-bold text-[#6C47FF] mb-4">
                  {project.category} · {project.year}
                </span>
                <h1 className="font-sans font-extrabold text-[clamp(30px,4.6vw,62px)] text-[#111111] leading-[1.03] tracking-[-0.032em] break-words">
                  {renderProjectTitle(project.slug, project.title)}
                </h1>
              </div>

              <div className="lg:col-span-4 lg:pb-1">
                <p className="font-sans text-[15.5px] sm:text-[16.5px] text-[#2C2C2C] leading-[1.6] max-w-[44ch] border-l-[3px] border-[#6C47FF] pl-4">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Project Artwork Plate */}
            {project.image && (
              <figure className="mb-8 sm:mb-10 max-w-5xl mx-auto">
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { clipPath: "circle(150% at 50% 50%)", scale: 1 }
                      : { clipPath: "circle(18% at 50% 50%)", scale: 1.04 }
                  }
                  animate={{ clipPath: "circle(150% at 50% 50%)", scale: 1 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.62, delay: shouldReduceMotion ? 0 : 0.08, ease: EASE }}
                  className="relative w-full aspect-[16/10] lg:aspect-[16/9] overflow-hidden rounded-2xl border-2 border-[#111111] shadow-[5px_5px_0px_#111111] bg-white will-change-[clip-path,transform]"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 92vw, 1024px"
                    style={{ objectPosition: project.imagePosition || "50% 50%" }}
                    className="object-cover"
                    priority
                  />
                </motion.div>
                <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-3 text-[12.5px] text-[#333333]">
                  <span className="inline-flex items-baseline gap-2.5">
                    <span className="folio-label text-[10px] font-bold text-[#6C47FF] shrink-0">
                      FIG. {project.number}
                    </span>
                    <span>{project.imageCaption || project.domain}</span>
                  </span>
                  <span className="folio-label text-[10px] text-[#555555]">{project.domain}</span>
                </figcaption>
              </figure>
            )}

            {/* 4-Column Pastel Meta Cards */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
              <div className="p-4 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                <dt className="folio-label text-[10px] text-[#555555] mb-1">Role</dt>
                <dd className="font-sans font-bold text-[15px] text-[#111111]">{project.role}</dd>
              </div>
              <div className="p-4 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                <dt className="folio-label text-[10px] text-[#555555] mb-1">Duration</dt>
                <dd className="font-sans font-bold text-[15px] text-[#111111]">{project.duration}</dd>
              </div>
              <div className="p-4 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                <dt className="folio-label text-[10px] text-[#555555] mb-1">Status</dt>
                <dd className="font-sans font-bold text-[15px] text-[#111111] inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                  {project.status}
                </dd>
              </div>
              <div className="p-4 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
                <dt className="folio-label text-[10px] text-[#555555] mb-1.5">Links</dt>
                <dd className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFD13B] hover:bg-[#FACC15] border-[1.5px] border-[#111111] font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8F5] hover:bg-[#111111] hover:text-white border-[1.5px] border-[#111111] font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </dd>
              </div>
            </dl>

            {/* Tech Stack Strip */}
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/90 border border-[#111111]/30 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </header>

      {/* ============================================================
          STORY INTERIOR: Sticky Chapter Rail + Editorial Reading Column
          ============================================================ */}
      <div className="site-container py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Chapter Jump Rail (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 self-start">
            <div className="p-5 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111]">
              <div className="folio-label text-[#111111] font-bold pb-3 mb-2 border-b-2 border-[#111111]/15">
                Contents
              </div>
              <nav aria-label="Case study sections" className="flex flex-col divide-y divide-[#111111]/10">
                {CHAPTERS.map((ch) => (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className="py-2.5 flex items-baseline gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#444444] hover:text-[#6C47FF] font-semibold transition-colors"
                  >
                    <span className="text-[#6C47FF] font-bold">{ch.num}</span>
                    <span>{ch.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Reading Flow */}
          <div className="lg:col-span-9 space-y-16 sm:space-y-20 min-w-0">
            {/* 01 Context */}
            <section id="context" className="scroll-mt-24">
              <span className="inline-block px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] folio-label text-[10.5px] font-bold text-[#6C47FF] mb-3">
                01 — Context &amp; Scope
              </span>
              <h2 className="font-sans font-bold text-[clamp(26px,3.2vw,40px)] text-[#111111] leading-[1.08] tracking-[-0.025em] mb-4">
                {project.context.title}
              </h2>
              <p className="font-sans text-[16px] text-[#2C2C2C] leading-[1.7] max-w-[65ch] mb-8">
                {project.context.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {project.context.characteristics.map((c, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] ${
                      ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]"][i % 3]
                    }`}
                  >
                    <span className="folio-label text-[10px] font-bold text-[#6C47FF] block mb-2">
                      0{i + 1}
                    </span>
                    <h3 className="font-sans font-bold text-[17px] text-[#111111] mb-2 leading-snug">
                      {c.title}
                    </h3>
                    <p className="font-sans text-[14px] text-[#2C2C2C] leading-[1.58]">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>

              <blockquote className="p-6 rounded-2xl bg-[#FEF9C3] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] mb-8">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#111111] folio-label text-[10px] font-bold text-[#111111] mb-2">
                  Core Question
                </span>
                <p className="font-serif-italic italic text-[clamp(22px,2.4vw,28px)] text-[#111111] leading-[1.3] max-w-[44ch]">
                  &ldquo;{project.context.highlightedProblem}&rdquo;
                </p>
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.context.roleScope.map((scope) => (
                  <div
                    key={scope.id}
                    className="p-5 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-start gap-3.5"
                  >
                    <span className="px-2 py-0.5 rounded-full bg-[#EDE9FE] border border-[#111111] folio-label text-[10px] text-[#6C47FF] font-bold shrink-0">
                      {scope.id}
                    </span>
                    <div>
                      <h4 className="font-sans font-bold text-[15.5px] text-[#111111] mb-1">
                        {scope.title}
                      </h4>
                      <p className="font-sans text-[14px] text-[#333333] leading-[1.58]">
                        {scope.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 02 Problem */}
            <section id="problem" className="scroll-mt-24 pt-10 border-t-2 border-[#111111]/15">
              <span className="inline-block px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] folio-label text-[10.5px] font-bold text-[#6C47FF] mb-3">
                02 — Users &amp; Problem
              </span>
              <h2 className="font-sans font-bold text-[clamp(24px,3vw,36px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-6 max-w-[30ch]">
                {project.problem.question}
              </h2>

              <div className="p-6 rounded-2xl bg-[#EDE9FE] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] mb-8 max-w-[65ch]">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FEF08A] border border-[#111111] folio-label text-[10px] font-bold text-[#111111] mb-2">
                  Approach
                </span>
                <h3 className="font-sans font-bold text-[18px] text-[#111111] mb-2">
                  {project.problem.approachHeading}
                </h3>
                <p className="font-sans text-[14.5px] text-[#2C2C2C] leading-[1.62]">
                  {project.problem.approachDetail}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {project.problem.challenges.map((ch, idx) => (
                  <div
                    key={ch.id}
                    className={`p-5 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] ${
                      ["bg-[#FEF9C3]", "bg-[#E0F2FE]", "bg-[#DCFCE7]"][idx % 3]
                    }`}
                  >
                    <span className="folio-label text-[10px] font-bold text-[#111111] block mb-2">
                      {ch.id}
                    </span>
                    <h4 className="font-sans font-bold text-[16px] text-[#111111] mb-2">
                      {ch.title}
                    </h4>
                    <p className="font-sans text-[14px] text-[#2C2C2C] leading-[1.58]">
                      {ch.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111]">
                  <h3 className="folio-label text-[#111111] font-bold pb-2.5 mb-4 border-b-2 border-[#111111]/15">
                    Target Users
                  </h3>
                  <ul className="space-y-2.5">
                    {project.problem.users.map((u, i) => (
                      <li key={i} className="flex items-start gap-2.5 font-sans text-[14.5px] text-[#2C2C2C]">
                        <span className="w-2 h-2 rounded-full bg-[#6C47FF] shrink-0 mt-2" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-[#DCFCE7] border-2 border-[#111111] shadow-[4px_4px_0px_#111111]">
                  <h3 className="folio-label text-[#111111] font-bold pb-2.5 mb-4 border-b-2 border-[#111111]/15">
                    Key Challenges Solved
                  </h3>
                  <ul className="space-y-2.5">
                    {project.problem.keyChallenges.map((kc, i) => (
                      <li key={i} className="flex items-start gap-2.5 font-sans text-[14.5px] text-[#111111]">
                        <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-1" />
                        <span>{kc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 03 Architecture */}
            <section id="architecture" className="scroll-mt-24 pt-10 border-t-2 border-[#111111]/15">
              <span className="inline-block px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] folio-label text-[10.5px] font-bold text-[#6C47FF] mb-3">
                03 — Architecture &amp; Pipeline
              </span>
              <h2 className="font-sans font-bold text-[clamp(24px,3vw,36px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-2">
                {project.architecture.heading}
              </h2>
              <p className="font-sans text-[15.5px] text-[#555555] mb-7 max-w-[65ch]">
                {project.architecture.subheading}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {project.architecture.phases.map((ph, idx) => (
                  <div
                    key={ph.id}
                    className={`p-4 rounded-2xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] ${
                      ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]", "bg-[#E0F2FE]"][idx % 4]
                    }`}
                  >
                    <span className="folio-label text-[10px] font-bold text-[#111111] block mb-1.5">
                      {ph.id}
                    </span>
                    <h3 className="font-sans font-bold text-[15.5px] text-[#111111] mb-1">
                      {ph.title}
                    </h3>
                    <p className="font-sans text-[13.5px] text-[#2C2C2C] leading-[1.55]">
                      {ph.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111] divide-y-2 divide-[#111111]/12">
                {project.architecture.steps.map((st) => (
                  <div
                    key={st.step}
                    className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-4 flex items-baseline gap-2.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#FEF08A] border border-[#111111] folio-label text-[10px] font-bold text-[#111111] shrink-0">
                        {st.step}
                      </span>
                      <h4 className="font-sans font-bold text-[16px] text-[#111111]">
                        {st.title}
                      </h4>
                    </div>
                    <p className="md:col-span-8 font-sans text-[14.5px] text-[#2C2C2C] leading-[1.6]">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 Safeguards */}
            <section id="safeguards" className="scroll-mt-24 pt-10 border-t-2 border-[#111111]/15">
              <span className="inline-block px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] folio-label text-[10.5px] font-bold text-[#6C47FF] mb-3">
                04 — Implementation &amp; Safeguards
              </span>
              <h2 className="font-sans font-bold text-[clamp(24px,3vw,36px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-2">
                {project.implementation.heading}
              </h2>
              <p className="font-sans text-[15.5px] text-[#555555] mb-7 max-w-[65ch]">
                {project.implementation.subheading}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.implementation.pillars.map((pil, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex flex-col justify-between gap-4 ${
                      ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]"][idx % 3]
                    }`}
                  >
                    <div>
                      <h3 className="font-sans font-bold text-[18px] text-[#111111] mb-2 leading-snug">
                        {pil.title}
                      </h3>
                      <p className="font-sans text-[14px] text-[#2C2C2C] leading-[1.6]">
                        {pil.desc}
                      </p>
                    </div>
                    <ul className="space-y-1.5 pt-3 border-t-2 border-[#111111]/15">
                      {pil.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="font-mono text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#111111] flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#111111] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 05 Impact & Learnings */}
            <section id="impact" className="scroll-mt-24 pt-10 border-t-2 border-[#111111]/15">
              <span className="inline-block px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] folio-label text-[10.5px] font-bold text-[#6C47FF] mb-3">
                05 — Impact &amp; Learnings
              </span>
              <h2 className="font-sans font-bold text-[clamp(24px,3vw,36px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-7">
                {project.impact.heading}
              </h2>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {project.impact.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] text-center ${
                      ["bg-[#FFD13B]", "bg-[#EDE9FE]", "bg-[#4ADE80]"][idx % 3]
                    }`}
                  >
                    <dd className="font-serif-italic italic text-[clamp(34px,4vw,48px)] text-[#111111] leading-none mb-2">
                      {m.value}
                    </dd>
                    <dt className="folio-label text-[10.5px] font-bold text-[#111111]">
                      {m.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-[#DCFCE7] border-2 border-[#111111] shadow-[4px_4px_0px_#111111]">
                  <h3 className="folio-label text-[#111111] font-bold pb-2.5 mb-4 border-b-2 border-[#111111]/15">
                    Key Production Outcomes
                  </h3>
                  <ul className="space-y-2.5">
                    {project.impact.outcomes.map((o, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-sans text-[14.5px] text-[#111111]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-1" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-[#EDE9FE] border-2 border-[#111111] shadow-[4px_4px_0px_#111111]">
                  <h3 className="folio-label text-[#111111] font-bold pb-2.5 mb-4 border-b-2 border-[#111111]/15">
                    Architectural Learnings
                  </h3>
                  <div className="space-y-4">
                    {project.impact.learnings.map((lrn, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-white/80 border border-[#111111]/25">
                        <h4 className="font-sans font-bold text-[15.5px] text-[#111111] mb-1">
                          {lrn.title}
                        </h4>
                        <p className="font-sans text-[13.5px] text-[#2C2C2C] leading-[1.58]">
                          {lrn.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* ============================================================
          NEXT FOLIO CALLOUT (Original Warm Yellow Neo-Brutalist Card)
          ============================================================ */}
      <section className="bg-[#F5F0E6] pb-16 pt-4">
        <div className="site-container">
          <Link
            href={`/work/${project.nextProject.slug}`}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-3xl bg-[#FEF9C3] hover:bg-[#FDE047] text-[#111111] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[8px_8px_0px_#111111] hover:-translate-y-1 p-7 sm:p-10 transition-all"
          >
            <div className="min-w-0">
              <span className="inline-block px-3 py-0.5 rounded-full bg-white border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] folio-label text-[10.5px] font-bold text-[#111111] mb-3">
                Next Project · {project.nextProject.category}
              </span>
              <h3 className="font-sans font-extrabold text-[clamp(26px,3.8vw,46px)] text-[#111111] leading-[1.06] tracking-[-0.03em] group-hover:text-[#6C47FF] transition-colors break-words">
                {project.nextProject.title}
              </h3>
            </div>
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FFD13B] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] group-hover:bg-[#111111] group-hover:text-white transition-all shrink-0">
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
