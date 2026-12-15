"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Github,
  Globe,
  Database,
  ShieldCheck,
  Sparkles,
  Layers,
  Cpu,
  MapPin,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

export interface SelectedProjectCard {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  filterGroup: "Applied AI" | "Full-Stack" | "Civic Tech";
  year: string;
  summary: string;
  highlights: string[];
  metrics: Array<{ label: string; value: string }>;
  stack: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  theme: {
    headerBg: string;
    pillBg: string;
    accentHex: string;
    dotBg: string;
    bentoSpan: string;
  };
}

export const PROJECTS_DATA: SelectedProjectCard[] = [
  {
    id: "sql-query-agent",
    index: "P. 01",
    title: "SQL Query Agent — Natural Language to SQL",
    shortTitle: "SQL Query Agent",
    category: "Applied AI · Text-to-SQL",
    filterGroup: "Applied AI",
    year: "2026",
    summary:
      "Ask analytical questions in plain English, inspect the generated SQL alongside results, and explore interactive Recharts—backed by Groq tool-calling and sqlglot AST safety guardrails.",
    highlights: [
      "Multi-round Groq LLM tool-calling loop inspecting live schemas and sample rows.",
      "sqlglot AST safety validator blocking DML/DDL with 100-row caps and 5s timeouts.",
    ],
    metrics: [
      { label: "LLM Engine", value: "Groq Llama 3.3" },
      { label: "Guardrails", value: "sqlglot AST" },
      { label: "Databases", value: "PG / MySQL / SQLite" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Groq",
      "SQLAlchemy",
      "sqlglot",
      "React",
      "Recharts",
    ],
    repoUrl: "https://github.com/jaiyan-th/SQL-Query-Agent",
    theme: {
      headerBg: "bg-[#E0F2FE]",
      pillBg: "bg-[#BAE6FD]",
      accentHex: "#0284C7",
      dotBg: "bg-[#38BDF8]",
      bentoSpan: "lg:col-span-7",
    },
  },
  {
    id: "fake-news-detector",
    index: "P. 02",
    title: "AI News Verification System — Vector RAG Fact-Checking",
    shortTitle: "AI News Verification",
    category: "Applied AI · Vector RAG",
    filterGroup: "Applied AI",
    year: "2025–26",
    summary:
      "An LLM + Vector RAG evidence verification pipeline that extracts claims, retrieves live reporting via NewsAPI and Google News, and synthesizes transparent verdicts with FastEmbed.",
    highlights: [
      "Automated claim extraction + multi-angle search query generation via Groq.",
      "Wire deduplication and 384-dim FastEmbed semantic indexing for stance synthesis.",
    ],
    metrics: [
      { label: "Embeddings", value: "FastEmbed" },
      { label: "Vector Dim", value: "384-dim" },
      { label: "Backend", value: "FastAPI" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "FastEmbed",
      "Groq",
      "NewsAPI",
      "SerpAPI",
      "Vector RAG",
    ],
    image: "/images/projects/fake-news-detector.jpg",
    repoUrl: "https://github.com/jaiyan-th/AI-Powered-Fake-News-Detecter",
    theme: {
      headerBg: "bg-[#FEF9C3]",
      pillBg: "bg-[#FEF08A]",
      accentHex: "#CA8A04",
      dotBg: "bg-[#FFD13B]",
      bentoSpan: "lg:col-span-5",
    },
  },
  {
    id: "smarthire-ai",
    index: "P. 03",
    title: "SmartHire AI — Mock Interview & Assessment Platform",
    shortTitle: "SmartHire AI",
    category: "Applied AI · Full-Stack",
    filterGroup: "Full-Stack",
    year: "2025–26",
    summary:
      "Production-grade AI mock interview and candidate assessment platform featuring a React 19 + Three.js studio, Django 5.2 + Celery backend, webcam telemetry, and deterministic 4-pillar scoring.",
    highlights: [
      "Client-side LiveVisionTracker gaze telemetry + speaking cadence (WPM) tracking.",
      "Async Celery + Redis ATS resume analyzer and multi-provider AI orchestration.",
    ],
    metrics: [
      { label: "Scoring", value: "4-Pillar Engine" },
      { label: "Frontend", value: "React 19 + TS" },
      { label: "Backend", value: "Django 5.2" },
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Django 5.2",
      "DRF",
      "Celery",
      "PostgreSQL",
      "Groq",
      "Three.js",
    ],
    repoUrl: "https://github.com/jaiyan-th/SmartHire-AI",
    theme: {
      headerBg: "bg-[#EDE9FE]",
      pillBg: "bg-[#DDD6FE]",
      accentHex: "#6C47FF",
      dotBg: "bg-[#6C47FF]",
      bentoSpan: "lg:col-span-5",
    },
  },
  {
    id: "delhi-citizen-connect",
    index: "P. 04",
    title: "Delhi Citizen Connect — AI Civic Grievance Portal",
    shortTitle: "Delhi Citizen Connect",
    category: "Applied AI · Civic Tech",
    filterGroup: "Civic Tech",
    year: "2026",
    summary:
      "Full-stack microservices public grievance platform for NCT of Delhi—automating multilingual translation, NLP triage, ResNet50 + OpenCV image analysis, duplicate detection, and department routing.",
    highlights: [
      "Polyglot architecture: Spring Boot 3.2 + MySQL core paired with a Python Flask AI microservice.",
      "Two-layer CV (OpenCV + PyTorch ResNet50), Sentence-Transformers deduplication & Leaflet heatmaps.",
    ],
    metrics: [
      { label: "Architecture", value: "3-Tier Microservices" },
      { label: "Vision AI", value: "ResNet50 + OpenCV" },
      { label: "Routing", value: "5+ Delhi Depts" },
    ],
    stack: [
      "React 18",
      "Spring Boot",
      "Java 17",
      "MySQL",
      "Python",
      "Flask",
      "PyTorch",
      "OpenCV",
      "Transformers",
      "Leaflet",
    ],
    liveUrl: "https://online-public-grievence-portal.vercel.app/",
    repoUrl: "https://github.com/jaiyan-th/Delhi-Citizen-Connect",
    theme: {
      headerBg: "bg-[#DCFCE7]",
      pillBg: "bg-[#BBF7D0]",
      accentHex: "#15803D",
      dotBg: "bg-[#4DE07C]",
      bentoSpan: "lg:col-span-7",
    },
  },
];

const CATEGORY_FILTERS = ["All", "Applied AI", "Full-Stack", "Civic Tech"] as const;
const QUICK_TECH_TAGS = ["Python", "FastAPI", "Groq", "React", "Spring Boot", "PyTorch"] as const;

export function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORY_FILTERS)[number]>("All");
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.filterGroup === activeCategory;
      const matchesTech =
        !activeTech ||
        project.stack.some((s) => s.toLowerCase().includes(activeTech.toLowerCase()));
      return matchesCategory && matchesTech;
    });
  }, [activeCategory, activeTech]);

  const isDefaultAll = activeCategory === "All" && !activeTech;

  return (
    <section
      id="work"
      aria-label="02 Selected Work"
      className="relative min-h-[100svh] flex flex-col justify-center section-padding border-t-2 border-[#111111]/20 bg-transparent scroll-mt-16"
    >
      <div className="site-container max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 border-b-2 border-[#111111] mb-6 gap-3">
          <div className="flex flex-col gap-2.5">
            <EyebrowPill accent="SELECTED WORK" text="2024–26 · 04 SYSTEMS" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              Selected{" "}
              <em className="accent font-serif-italic italic text-accent font-normal accent-underline">
                Work
              </em>
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#555555] font-bold">
            Engineered Systems &amp; Full-Stack Products
          </span>
        </Reveal>

        {/* Intro + Interactive Filter & Tech X-Ray Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-7">
          <div className="lead-intro max-w-xl">
            <p>
              Natural-language SQL agents, vector RAG fact-checking, AI interview studios, and polyglot civic platforms.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] w-fit">
            {CATEGORY_FILTERS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-1.5 rounded-xl font-mono text-[11px] uppercase tracking-[0.06em] font-bold transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-[#111111] hover:bg-[#F5F0E6]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workCategoryPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#111111] z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tech Stack X-Ray Strip */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#555555] font-bold mr-1">
            Stack Filter:
          </span>
          {QUICK_TECH_TAGS.map((tech) => {
            const isSelected = activeTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveTech(isSelected ? null : tech)}
                className={`px-2.5 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.06em] font-bold border-2 border-[#111111] transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#FFD13B] text-[#111111] shadow-[2px_2px_0px_#111111] -translate-y-0.5"
                    : "bg-white/80 text-[#333333] hover:bg-white hover:shadow-[2px_2px_0px_#111111]"
                }`}
              >
                {tech}
              </button>
            );
          })}
          {activeTech && (
            <button
              type="button"
              onClick={() => setActiveTech(null)}
              className="font-mono text-[10.5px] uppercase tracking-[0.06em] font-bold text-[#E8472B] hover:underline ml-1 cursor-pointer"
            >
              Clear ×
            </button>
          )}
        </div>

        {/* Asymmetric Bento Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6"
            >
              {filteredProjects.map((project, idx) => {
                const spanClass = isDefaultAll
                  ? project.theme.bentoSpan
                  : filteredProjects.length === 1
                  ? "lg:col-span-12"
                  : "lg:col-span-6";

                return (
                  <BentoProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    spanClass={spanClass}
                    shouldReduceMotion={Boolean(shouldReduceMotion)}
                  />
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-8 rounded-3xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] text-center"
            >
              <p className="font-sans text-base font-semibold text-[#111111] mb-2">
                No projects match that exact combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setActiveTech(null);
                }}
                className="px-4 py-2 rounded-full bg-[#FFD13B] border-2 border-[#111111] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_#111111] cursor-pointer"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Explore GitHub CTA */}
        <Reveal className="mt-8 pt-6 border-t-2 border-[#111111]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#E8472B] font-bold">
              More Projects &amp; Experiments
            </span>
            <p className="font-sans text-[14px] sm:text-[15px] text-[var(--body)]">
              Want to explore my other repositories, full-stack builds, and AI prototypes?
            </p>
          </div>
          <a
            href="https://github.com/jaiyan-th"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#111111] text-white font-mono text-[12px] uppercase tracking-[0.08em] font-bold border-2 border-[#111111] shadow-[4px_4px_0px_#FFD13B] hover:bg-[#FFD13B] hover:text-[#111111] hover:shadow-[4px_4px_0px_#111111] transition-all duration-200 shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>Explore GitHub for my work</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function BentoProjectCard({
  project,
  index,
  spanClass,
  shouldReduceMotion,
}: {
  project: SelectedProjectCard;
  index: number;
  spanClass: string;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.article
      layout
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`${spanClass} group relative flex flex-col justify-between rounded-3xl bg-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[8px_8px_0px_#111111] hover:-translate-y-1 transition-all duration-200 overflow-hidden`}
    >
      {/* Colored Bento Header Strip */}
      <div className={`${project.theme.headerBg} px-5 sm:px-6 pt-5 pb-4 border-b-2 border-[#111111]`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[10.5px] font-extrabold text-[#111111] uppercase tracking-[0.06em]">
              <span className={`w-2 h-2 rounded-full ${project.theme.dotBg}`} />
              {project.index}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full ${project.theme.pillBg} border border-[#111111] font-mono text-[10.5px] font-bold text-[#111111] uppercase tracking-[0.06em]`}
            >
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#111111] text-[#4DE07C] font-mono text-[10px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4DE07C] animate-pulse" />
                Live
              </span>
            )}
            <span className="font-mono text-[11px] font-bold text-[#111111]">
              {project.year}
            </span>
          </div>
        </div>

        <Link href={`/work/${project.id}`} className="block group/title">
          <h3 className="font-sans font-bold text-[20px] sm:text-[22px] text-[#111111] leading-snug tracking-[-0.02em] group-hover/title:text-[#6C47FF] transition-colors">
            {project.title}
          </h3>
        </Link>
      </div>

      {/* Card Body: Visual Micro-Widget + Summary + Highlights */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          {/* Tailored Visual Architecture Strip per Project */}
          <ProjectVisualWidget project={project} />

          <p className="font-sans text-[14px] text-[#2C2C2C] leading-relaxed">
            {project.summary}
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#111111]/20"
              >
                <div className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#555555] font-bold truncate">
                  {metric.label}
                </div>
                <div className="font-sans text-[12.5px] sm:text-[13px] font-extrabold text-[#111111] truncate mt-0.5">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stack Pills & Action Bar */}
        <div className="space-y-4 pt-3 border-t-2 border-[#111111]/10">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-md bg-[#F5F0E6] border border-[#111111]/25 font-mono text-[10px] uppercase tracking-[0.06em] font-semibold text-[#111111]"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 6 && (
              <span className="px-2 py-0.5 rounded-md bg-white border border-[#111111]/20 font-mono text-[10px] font-bold text-[#555555]">
                +{project.stack.length - 6}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <Link
              href={`/work/${project.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111111] text-white hover:bg-[#6C47FF] font-mono text-[11px] uppercase tracking-[0.06em] font-bold border-2 border-[#111111] shadow-[2.5px_2.5px_0px_#FFD13B] hover:shadow-[3px_3px_0px_#111111] transition-all"
            >
              <span>Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#4DE07C] hover:bg-[#38d36b] text-[#111111] font-mono text-[11px] uppercase tracking-[0.06em] font-bold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] transition-all"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.shortTitle} GitHub Repository`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FFD13B] text-[#111111] font-mono text-[11px] uppercase tracking-[0.06em] font-bold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectVisualWidget({ project }: { project: SelectedProjectCard }) {
  if (project.id === "sql-query-agent") {
    const steps = ["NL Prompt", "Groq Tool-Call", "sqlglot AST", "Read-Only DB"];
    return (
      <div className="p-3 rounded-2xl bg-[#111111] text-white border-2 border-[#111111] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] font-bold">
          <Database className="w-3.5 h-3.5" />
          <span>Execution Pipeline</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-white/10 border border-white/15 font-mono text-[10px] text-white">
                {step}
              </span>
              {i < steps.length - 1 && (
                <span className="text-[#FFD13B] font-mono text-[10px]">→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === "fake-news-detector") {
    return (
      <div className="relative rounded-2xl border-2 border-[#111111] overflow-hidden bg-[#FAF8F5]">
        {project.image && (
          <div className="relative w-full h-32 sm:h-36">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FFD13B] text-[#111111] font-mono text-[9.5px] font-extrabold uppercase border border-[#111111]">
                <ShieldCheck className="w-3 h-3" />
                Stance Synthesis
              </span>
              <span className="font-mono text-[9.5px] text-white/95 uppercase tracking-wider font-bold">
                SUPPORT · CONTRADICT · NEUTRAL
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (project.id === "smarthire-ai") {
    const pillars = [
      { label: "Comm", pct: 30, color: "bg-[#6C47FF]" },
      { label: "Tech", pct: 30, color: "bg-[#4DE07C]" },
      { label: "Conf", pct: 25, color: "bg-[#FFD13B]" },
      { label: "Prof", pct: 15, color: "bg-[#38BDF8]" },
    ];
    return (
      <div className="p-3 rounded-2xl bg-[#FAF8F5] border-2 border-[#111111] space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider font-bold text-[#111111]">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#6C47FF]" />
            4-Pillar Deterministic Weights
          </span>
          <span className="text-[#6C47FF]">Infosys Springboard</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {pillars.map((p) => (
            <div key={p.label} className="space-y-1">
              <div className="h-2 rounded-full bg-white border border-[#111111] overflow-hidden">
                <div className={`h-full ${p.color}`} style={{ width: `${p.pct * 3}%` }} />
              </div>
              <div className="flex justify-between font-mono text-[9.5px] font-bold text-[#333333]">
                <span>{p.label}</span>
                <span>{p.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Delhi Citizen Connect
  return (
    <div className="p-3 rounded-2xl bg-[#111111] text-white border-2 border-[#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#4DE07C] font-bold shrink-0">
        <Layers className="w-3.5 h-3.5" />
        <span>Microservices</span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 border border-white/15">
          <MapPin className="w-2.5 h-2.5 text-[#FFD13B]" />
          React + Leaflet
        </span>
        <span className="text-[#4DE07C]">↔</span>
        <span className="px-2 py-0.5 rounded bg-white/10 border border-white/15">
          Spring Boot + MySQL
        </span>
        <span className="text-[#4DE07C]">↔</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#4DE07C]/20 border border-[#4DE07C]/40 text-[#4DE07C]">
          <Cpu className="w-2.5 h-2.5" />
          Flask AI (ResNet50)
        </span>
      </div>
    </div>
  );
}
