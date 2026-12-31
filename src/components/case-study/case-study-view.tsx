"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import type { CaseStudyItem } from "@/data/case-studies";
import { Reveal } from "@/components/ui/reveal";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import { getProjectRowTheme, renderProjectTitle } from "@/components/sections/selected-work";

interface CaseStudyViewProps {
  project: CaseStudyItem;
}

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const shouldReduceMotion = useReducedMotion();
  const nextCardRef = useRef<HTMLAnchorElement>(null);
  const [nextTilt, setNextTilt] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleNextMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isMobile || shouldReduceMotion || !nextCardRef.current) return;
    const rect = nextCardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setNextTilt({ x: -y * 8, y: x * 8 });
  };

  const handleNextMouseLeave = () => {
    setNextTilt({ x: 0, y: 0 });
  };

  const rowTheme = getProjectRowTheme(project.slug);
  const displayIndex = `P. ${project.number}`;

  return (
    <div className="site-container perspective-1200 pt-2 sm:pt-4 pb-16">
      {/* Top Bar: Back Navigation + Case Study Index matching Selected Work */}
      <div className="mb-4 sm:mb-6 flex items-center justify-between gap-4">
        <Link
          href={`/#project-${project.slug}`}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] px-3.5 py-2 rounded-full bg-white text-[#111111] font-bold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFD13B] hover:-translate-x-0.5 transition-all group min-h-[44px]"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 text-[#111111]" />
          <span>Back to all work</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] font-bold px-3 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-[#111111]">
          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-accent">{displayIndex}</span>
          <span className="text-[#111111]/40">·</span>
          <span>Case Study</span>
        </span>
      </div>

      {/* ============================================================
          HERO / TITLE SECTION (matches Selected Work artwork, number & accent)
          ============================================================ */}
      <header className="mb-12 sm:mb-16 preserve-3d space-y-6">
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] bg-white">
          {/* Matching left accent stripe */}
          <span
            aria-hidden="true"
            className={`absolute top-0 left-0 bottom-0 w-2.5 ${rowTheme.stripe} border-r-2 border-[#111111]`}
          />

          <div className="p-6 pl-8 sm:p-10 sm:pl-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] gap-8 lg:gap-10 items-center">
            <div className="min-w-0">
              <EyebrowPill
                accent={displayIndex}
                text={`${project.category} · ${project.year}`}
                className="mb-4"
              />

              {/* Display Title matching Selected Work italic accent styling */}
              <h1 className="font-sans font-bold text-fluid-hero text-[#111111] mb-4 leading-[1.08] tracking-[-0.032em] break-words">
                {renderProjectTitle(project.slug, project.title)}
              </h1>

              {/* Subtitle Statement with optimal reading width */}
              <p className="lead-intro font-sans text-base sm:text-[17px] text-[var(--body)] leading-[1.6] max-w-[65ch] mb-6">
                {project.subtitle}
              </p>

              {/* Quick Tech Stack Strip */}
              <div className="flex flex-wrap items-center gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-[#FAF8F5] border border-[#111111]/30 font-mono text-[10.5px] uppercase tracking-[0.06em] font-bold text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Matching Project Artwork Frame with short arrival reveal */}
            {project.image && (
              <figure className="w-full">
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
                      : { opacity: 1, clipPath: "inset(14% 0% 0% 0%)", y: 12 }
                  }
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#111111] shadow-[5px_5px_0px_#111111] bg-white"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 92vw, 480px"
                    style={{ objectPosition: project.imagePosition || "50% 50%" }}
                    className="object-cover"
                    priority
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="bg-white text-[#111111] font-mono font-bold text-[10.5px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full border-[1.5px] border-[#111111] shadow-[1.5px_1.5px_0px_#111111] truncate">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] font-bold text-white bg-[#111111] border-[1.5px] border-[#111111] px-2.5 py-1 rounded-full shadow-[1.5px_1.5px_0px_#111111] shrink-0">
                      {project.year}
                    </span>
                  </div>
                </motion.div>
                <figcaption className="mt-2.5 flex items-baseline gap-2 font-mono text-[11px] text-[#555555] leading-relaxed">
                  <span className="uppercase tracking-[0.08em] font-bold text-accent shrink-0">
                    FIG. {project.number}
                  </span>
                  <span className="font-sans text-[13px] text-[#444444]">
                    {project.imageCaption || project.domain}
                  </span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        {/* Meta Strip: 4 individual Neo-Brutalist colorful tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 perspective-1200">
          {[
            { label: "Role", value: project.role, bg: "bg-[#FEF9C3]" },
            { label: "Duration", value: project.duration, bg: "bg-[#EDE9FE]" },
            {
              label: "Status",
              bg: "bg-[#DCFCE7]",
              content: (
                <span className="font-sans text-sm sm:text-base font-bold text-[#111111] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1FB866] border border-[#111111] animate-pulse" />
                  {project.status}
                </span>
              ),
            },
            {
              label: "Project Links",
              bg: "bg-[#E0F2FE]",
              content: (
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#111111] bg-white px-2.5 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:shadow-[3px_3px_0px_#111111] hover:-translate-y-0.5 transition-all inline-flex items-center gap-1 group"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#111111] bg-white px-2.5 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:shadow-[3px_3px_0px_#111111] hover:-translate-y-0.5 transition-all inline-flex items-center gap-1 group"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              ),
            },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={
                shouldReduceMotion || isMobile
                  ? { opacity: 1 }
                  : { opacity: 0, rotateX: -40, y: -16 }
              }
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.12 + idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={shouldReduceMotion || isMobile ? {} : { y: -3 }}
              className={`p-4 sm:p-5 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all flex flex-col justify-between ${item.bg}`}
            >
              <span className="font-mono uppercase tracking-[0.08em] text-[#111111] bg-white/80 px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2 w-max font-bold text-[10px] sm:text-[11px]">
                {item.label}
              </span>
              {item.content || (
                <span className="font-sans text-sm sm:text-base font-bold text-[#111111]">
                  {item.value}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </header>

      {/* ============================================================
          01 CONTEXT
          ============================================================ */}
      <section className="section-padding border-t border-border-line perspective-1200">
        <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-6 pb-4 border-b border-border-line gap-3">
          <div className="space-y-2.5">
            <EyebrowPill accent="01" text="CONTEXT & SCOPE" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              Context &amp; <em className="accent font-serif-italic italic text-accent font-normal accent-underline">Scope</em>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-8 sm:space-y-10">
          <div>
            <h3 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] mb-2 leading-snug">
              {project.context.title}
            </h3>
            <p className="font-sans text-base text-[var(--body)] font-normal leading-[1.65] max-w-[65ch]">
              {project.context.description}
            </p>
          </div>

          {/* Context Cards: 3 cols >=1024px, 2 cols on tablets, 1 col on phones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 perspective-1200">
            {project.context.characteristics.map((c, i) => (
              <motion.div
                key={i}
                initial={
                  shouldReduceMotion || isMobile
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.92, rotateY: -12 }
                }
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={shouldReduceMotion || isMobile ? {} : { y: -4, scale: 1.01 }}
                className={`p-5 sm:p-6 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all flex flex-col justify-between ${
                  ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]"][i % 3]
                }`}
              >
                <div>
                  <span className="w-3 h-3 rounded-full bg-[#111111] block mb-3" />
                  <h4 className="card-title font-sans font-bold text-lg sm:text-xl text-[#111111] mb-1.5 leading-snug">
                    {c.title}
                  </h4>
                  <p className="font-sans text-sm text-[#222222] leading-relaxed font-normal">
                    {c.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Highlighted Problem Quote */}
          <motion.div
            initial={
              shouldReduceMotion || isMobile
                ? { opacity: 1 }
                : { opacity: 0, translateZ: -80, scale: 0.96 }
            }
            whileInView={{ opacity: 1, translateZ: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            whileHover={shouldReduceMotion || isMobile ? {} : { y: -3 }}
            className="p-5 sm:p-6 rounded-2xl bg-[#FEF9C3] relative overflow-hidden border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all"
          >
            <div className="absolute top-0 left-0 w-2.5 h-full bg-[#FFD13B] border-r-2 border-[#111111]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] font-bold block mb-2 w-max">
              Highlighted Problem
            </span>
            <p className="lead-intro font-sans font-bold text-lg sm:text-xl text-[#111111] leading-snug border-none pl-0">
              &ldquo;{project.context.highlightedProblem}&rdquo;
            </p>
          </motion.div>

          {/* Scope Cards: 4 cols >=1024px, 2 on tablets, 1 on phones */}
          <div>
            <h4 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] mb-3 leading-snug">
              My Role &amp; Engineering Scope
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 perspective-1200">
              {project.context.roleScope.map((scope, idx) => (
                <motion.div
                  key={scope.id}
                  initial={
                    shouldReduceMotion || isMobile
                      ? { opacity: 1 }
                      : { opacity: 0, y: 24, rotateZ: (idx - 1.5) * 2 }
                  }
                  whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={shouldReduceMotion || isMobile ? {} : { y: -4, scale: 1.01 }}
                  className={`p-5 sm:p-6 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all flex flex-col justify-between ${
                    ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]", "bg-[#E0F2FE]"][idx % 4]
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2.5 w-max">
                      {scope.id}
                    </span>
                    <h5 className="card-title font-sans font-bold text-base sm:text-lg text-[#111111] mb-1.5 leading-snug">
                      {scope.title}
                    </h5>
                    <p className="font-sans text-sm text-[#222222] leading-relaxed font-normal">
                      {scope.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          02 USERS & PROBLEM
          ============================================================ */}
      <section className="section-padding border-t border-border-line perspective-1200">
        <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-6 pb-4 border-b border-border-line gap-3">
          <div className="space-y-2.5">
            <EyebrowPill accent="02" text="USERS & CHALLENGES" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              Users &amp; <em className="accent font-serif-italic italic text-accent font-normal accent-underline">Problem</em>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-8 sm:space-y-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--body)] block mb-1.5 font-medium">
              The Core Engineering Question
            </span>
            <h3 className="card-title font-sans font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111111] leading-[1.12] max-w-[28ch]">
              {project.problem.question}
            </h3>
          </div>

          {/* Approach Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#EDE9FE] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FEF08A] border border-[#111111] shadow-[1.5px_1.5px_0px_#111111] text-[#111111] font-mono text-[11px] uppercase tracking-[0.08em] font-bold block mb-2.5 w-max">
              Approach
            </span>
            <h4 className="card-title font-sans font-bold text-xl sm:text-2xl text-[#111111] mb-2 leading-snug">
              {project.problem.approachHeading}
            </h4>
            <p className="font-sans text-base text-[#222222] leading-[1.65] font-normal max-w-[65ch]">
              {project.problem.approachDetail}
            </p>
          </div>

          {/* Challenges Grid: 3 cols >=1024px, 2 on tablets, 1 on phones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 perspective-1200">
            {project.problem.challenges.map((ch, idx) => (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={shouldReduceMotion || isMobile ? {} : { y: -4, scale: 1.01 }}
                className={`p-5 sm:p-6 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all ${
                  ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]"][idx % 3]
                }`}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2.5 w-max">
                  {ch.id}
                </span>
                <h5 className="card-title font-sans font-bold text-base sm:text-lg text-[#111111] mb-1.5 leading-snug">
                  {ch.title}
                </h5>
                <p className="font-sans text-sm text-[#222222] leading-relaxed font-normal">
                  {ch.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Target Users & Key Challenges: Stack on phones, 2 cols on >=768px */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FEF9C3] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2.5 w-max">
                Audience
              </span>
              <h4 className="card-title font-sans font-bold text-xl sm:text-2xl text-[#111111] mb-3 leading-snug">
                Target Users
              </h4>
              <ul className="space-y-2.5 font-sans text-sm text-[#222222]">
                {project.problem.users.map((u, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#111111] shrink-0 mt-1.5" />
                    <span className="font-medium">{u}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#DCFCE7] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2.5 w-max">
                Solutions
              </span>
              <h4 className="card-title font-sans font-bold text-xl sm:text-2xl text-[#111111] mb-3 leading-snug">
                Key Challenges Solved
              </h4>
              <ul className="space-y-2.5 font-sans text-sm text-[#222222]">
                {project.problem.keyChallenges.map((kc, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <span className="font-medium">{kc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          03 SYSTEM ARCHITECTURE & WORKFLOW
          ============================================================ */}
      <section className="section-padding border-t border-border-line perspective-1200">
        <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-6 pb-4 border-b border-border-line gap-3">
          <div className="space-y-2.5">
            <EyebrowPill accent="03" text="ARCHITECTURE & PIPELINE" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              System <em className="accent font-serif-italic italic text-accent font-normal accent-underline">Architecture</em>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-8 sm:space-y-10">
          <div>
            <h3 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] mb-2 leading-tight max-w-[62ch]">
              {project.architecture.heading}
            </h3>
            <p className="font-sans text-base text-[var(--body)] font-normal">
              {project.architecture.subheading}
            </p>
          </div>

          {/* 4 Pipeline Phases: 4 cols >=1024px, 2 on tablets, 1 on phones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 perspective-1200">
            {project.architecture.phases.map((ph, idx) => (
              <motion.div
                key={ph.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={shouldReduceMotion || isMobile ? {} : { y: -4, scale: 1.01 }}
                className={`p-5 sm:p-6 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all flex flex-col justify-between ${
                  ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]", "bg-[#E0F2FE]"][idx % 4]
                }`}
              >
                <div>
                  <span className="font-mono uppercase tracking-[0.08em] text-[#111111] font-bold bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2 w-max text-[11px]">
                    {ph.id}
                  </span>
                  <h5 className="card-title font-sans font-bold text-base sm:text-lg text-[#111111] mb-1.5 leading-snug">
                    {ph.title}
                  </h5>
                  <p className="font-sans text-sm text-[#222222] leading-relaxed font-normal">
                    {ph.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sequential Steps: 2 columns >=768px (step label | description), stacked on phones */}
          <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-[#111111] shadow-[6px_6px_0px_#111111] divide-y-2 divide-[#111111]/15 perspective-1200">
            <h4 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] pb-4 leading-snug">
              Execution Pipeline Walkthrough
            </h4>
            {project.architecture.steps.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={
                  shouldReduceMotion || isMobile
                    ? { opacity: 1 }
                    : { opacity: 0, rotateX: -90, y: 24 }
                }
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-4 first:pt-4 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start origin-top preserve-3d group hover:bg-[#FEF9C3]/25 px-2 -mx-2 rounded-xl transition-colors"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-[#FEF08A] px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1.5px_1.5px_0px_#111111] block w-max">
                    {st.step}
                  </span>
                  <h5 className="card-title font-sans font-bold text-base sm:text-lg text-[#111111] mt-1.5 leading-snug">
                    {st.title}
                  </h5>
                </div>
                <div className="md:col-span-8">
                  <p className="font-sans text-sm sm:text-base text-[#222222] leading-relaxed font-normal">
                    {st.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          04 IMPLEMENTATION & SAFEGUARDS
          ============================================================ */}
      <section className="section-padding border-t border-border-line perspective-1200">
        <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-6 pb-4 border-b border-border-line gap-3">
          <div className="space-y-2.5">
            <EyebrowPill accent="04" text="PILLARS & SAFEGUARDS" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              Implementation &amp; <em className="accent font-serif-italic italic text-accent font-normal accent-underline">Safeguards</em>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-8 sm:space-y-10">
          <div>
            <h3 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] mb-2 leading-snug">
              {project.implementation.heading}
            </h3>
            <p className="font-sans text-base text-[var(--body)] font-normal">
              {project.implementation.subheading}
            </p>
          </div>

          {/* Pillars: 3 cols >=1024px, 2 on tablets, 1 on phones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 perspective-1200">
            {project.implementation.pillars.map((pil, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={shouldReduceMotion || isMobile ? {} : { y: -4, scale: 1.01 }}
                className={`p-5 sm:p-6 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all flex flex-col justify-between ${
                  ["bg-[#FEF9C3]", "bg-[#EDE9FE]", "bg-[#DCFCE7]"][idx % 3]
                }`}
              >
                <div>
                  <h4 className="card-title font-sans font-bold text-xl sm:text-2xl text-[#111111] mb-2 leading-snug">
                    {pil.title}
                  </h4>
                  <p className="font-sans text-sm text-[#222222] leading-relaxed mb-4 font-normal">
                    {pil.desc}
                  </p>
                </div>
                <ul className="space-y-2 pt-3.5 border-t-2 border-[#111111]/20">
                  {pil.points.map((pt, pIdx) => (
                    <li key={pIdx} className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#111111] font-bold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#111111] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          05 IMPACT & LEARNINGS
          ============================================================ */}
      <section className="section-padding border-t border-border-line perspective-1200">
        <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-6 pb-4 border-b border-border-line gap-3">
          <div className="space-y-2.5">
            <EyebrowPill accent="05" text="RESULTS & METRICS" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              Impact &amp; <em className="accent font-serif-italic italic text-accent font-normal accent-underline">Learnings</em>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-8 sm:space-y-10">
          <div>
            <h3 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] mb-4 leading-snug">
              {project.impact.heading}
            </h3>

            {/* Metrics Cards: 3 cols >=768px, 1 col on phones */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 perspective-1200">
              {project.impact.metrics.map((m, idx) => (
                <motion.div
                  key={idx}
                  initial={
                    shouldReduceMotion || isMobile
                      ? { opacity: 0, y: 16 }
                      : { opacity: 0, rotateX: -30, y: 20 }
                  }
                  whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={shouldReduceMotion || isMobile ? {} : { y: -4, scale: 1.02 }}
                  className={`p-5 sm:p-6 rounded-2xl border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all text-center ${
                    ["bg-[#FFD13B]", "bg-[#EDE9FE]", "bg-[#4ADE80]"][idx % 3]
                  }`}
                >
                  <p className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-[#111111] mb-1.5 tracking-tight">
                    {m.value}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#111111] font-bold">
                    {m.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Outcomes & Architectural Learnings: Stack below 1024px */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#DCFCE7] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2 w-max">
                Production Impact
              </span>
              <h4 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] mb-3 leading-snug">
                Key Production Outcomes
              </h4>
              <ul className="space-y-2.5 font-sans text-sm text-[#222222]">
                {project.impact.outcomes.map((o, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <span className="font-medium">{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#EDE9FE] border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] transition-all">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111] block mb-2 w-max">
                Engineering Takeaways
              </span>
              <h4 className="card-title font-sans font-bold text-2xl sm:text-3xl text-[#111111] mb-3 leading-snug">
                Architectural Learnings
              </h4>
              <div className="space-y-3.5">
                {project.impact.learnings.map((lrn, idx) => (
                  <div key={idx} className="p-3 bg-white/70 rounded-xl border border-[#111111]/30">
                    <h5 className="card-title font-sans font-bold text-base sm:text-lg text-[#111111] mb-1 leading-snug">
                      {lrn.title}
                    </h5>
                    <p className="font-sans text-sm text-[#222222] leading-relaxed font-normal">
                      {lrn.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          NEXT PROJECT CALLOUT CARD
          ============================================================ */}
      <section className="section-padding border-t border-border-line perspective-1200">
        <Link
          ref={nextCardRef}
          href={`/work/${project.nextProject.slug}`}
          onMouseMove={handleNextMouseMove}
          onMouseLeave={handleNextMouseLeave}
          style={{
            transform:
              isMobile || shouldReduceMotion
                ? "none"
                : `rotateX(${nextTilt.x}deg) rotateY(${nextTilt.y}deg)`,
          }}
          className="group block p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#FEF9C3] hover:bg-[#FDE047] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[9px_9px_0px_#111111] hover:-translate-y-1.5 transition-all duration-200 ease-out will-change-transform min-h-[48px]"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] block mb-2 w-max">
            Next Project
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <h3 className="card-title font-sans font-bold text-fluid-h2 text-[#111111] group-hover:text-[#6C47FF] transition-colors leading-tight mb-1.5 break-words">
                {project.nextProject.title}
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#333333] font-bold">
                {project.nextProject.category}
              </span>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#FFD13B] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center shrink-0 group-hover:bg-[#111111] group-hover:text-white transition-all duration-200">
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}
