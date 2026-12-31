"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

export interface SelectedProjectCard {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  highlights: string[];
  metrics: Array<{ label: string; value: string }>;
  stack: string[];
  image?: string;
  imagePosition?: string;
  imageCaption?: string;
  liveUrl?: string;
  repoUrl?: string;
  isExternal?: boolean;
}

export const PROJECTS_DATA: SelectedProjectCard[] = [
  {
    id: "sql-query-agent",
    index: "P. 01",
    title: "SQL Query Agent — Natural Language to SQL",
    category: "Applied AI · Text-to-SQL",
    year: "2026",
    summary:
      "Ask questions in plain English, inspect the answer alongside its generated SQL, and explore results as interactive tables or Recharts charts—backed by Groq tool-calling, sqlglot AST safety validation, and saved DB connections.",
    highlights: [
      "Multi-round Groq LLM tool-calling loop inspecting live schemas, sample rows, and file/image attachments.",
      "AST-level SQL safety validation via sqlglot restricting operations to analytics queries with 100-row caps and 5s timeouts.",
      "React 18 + Vite + Recharts UI with HMAC-SHA256 user auth and live PostgreSQL, MySQL, and SQLite connection management.",
    ],
    metrics: [
      { label: "LLM Engine", value: "Groq Llama 3.3" },
      { label: "SQL Guardrails", value: "sqlglot AST" },
      { label: "DB Support", value: "PG / MySQL / SQLite" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Groq",
      "SQLAlchemy",
      "sqlglot",
      "React",
      "Recharts",
      "Tailwind CSS",
    ],
    image: "/images/projects/sql-query-agent.jpg",
    imagePosition: "50% 38%",
    imageCaption: "Natural-language SQL workspace and AST-guarded analytics environment.",
    repoUrl: "https://github.com/jaiyan-th/SQL-Query-Agent",
  },
  {
    id: "fake-news-detector",
    index: "P. 02",
    title: "AI News Verification System — Vector RAG Fact-Checking",
    category: "Applied AI · RAG Verification",
    year: "2025–26",
    summary:
      "An LLM + Vector RAG evidence verification system that extracts claims, retrieves real-time reporting from NewsAPI and Google News, and synthesizes transparent verdicts with FastEmbed semantic search.",
    highlights: [
      "Automated claim and entity extraction paired with targeted multi-angle search query generation via Groq LLM.",
      "Cross-publisher wire deduplication and in-memory semantic indexing using FastEmbed (BAAI/bge-small-en-v1.5).",
      "Stance evaluation (SUPPORT, CONTRADICT, NEUTRAL) synthesizing REAL, FALSE, MISLEADING, or UNVERIFIED verdicts.",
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
    imagePosition: "50% 50%",
    imageCaption: "Claim decomposition, semantic retrieval, and evidence-grounded verdict synthesis.",
    repoUrl: "https://github.com/jaiyan-th/AI-Powered-Fake-News-Detecter",
  },
  {
    id: "smarthire-ai",
    index: "P. 03",
    title: "SmartHire AI — Mock Interview & Assessment Platform",
    category: "Applied AI · Full-Stack",
    year: "2025–26",
    summary:
      "A production-grade AI mock interview and candidate assessment platform featuring a React 19 + TypeScript + Three.js studio, Django 5.2 + Celery backend, client-side webcam vision telemetry, and a deterministic 4-pillar scoring engine.",
    highlights: [
      "React 19 + TypeScript + Three.js interview studio with client-side LiveVisionTracker gaze/attention telemetry and WPM cadence tracking.",
      "Async Celery + Redis ATS resume analyzer using PyPDF2/python-docx and Pydantic-validated multi-provider AI orchestration (Groq, Gemini, OpenAI, Ollama).",
      "Deterministic 4-pillar scoring engine, persistent AI Mentor Chatbot, recruiter benchmarking portal, and ReportLab PDF dossiers.",
    ],
    metrics: [
      { label: "Scoring Engine", value: "4-Pillar" },
      { label: "Frontend", value: "React 19 + TS" },
      { label: "Backend", value: "Django 5.2 + Celery" },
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
      "Docker",
    ],
    image: "/images/projects/smarthire-ai.jpg",
    imagePosition: "42% 34%",
    imageCaption: "Candidate assessment workflow combining structured scoring and skill evaluation.",
    repoUrl: "https://github.com/jaiyan-th/SmartHire-AI",
  },
  {
    id: "delhi-citizen-connect",
    index: "P. 04",
    title: "Delhi Citizen Connect — AI Civic Grievance Portal",
    category: "Applied AI · Civic Tech",
    year: "2026",
    summary:
      "Full-stack microservices public grievance platform for NCT of Delhi—automating multilingual translation, NLP triage, ResNet50 + OpenCV image analysis, duplicate detection, and department routing.",
    highlights: [
      "Polyglot architecture: Spring Boot 3.2 + MySQL core paired with a Python Flask AI microservice.",
      "Two-layer Computer Vision (OpenCV + PyTorch ResNet50), Sentence-Transformers deduplication, and Leaflet heatmaps.",
      "Automated routing to Delhi departments (MCD, DJB, BSES, PWD, Delhi Police) with Recharts transparency analytics.",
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
    image: "/images/projects/delhi-citizen-connect.jpg",
    imagePosition: "50% 26%",
    imageCaption: "Civic grievance triage platform routing reports across NCT of Delhi departments.",
    liveUrl: "https://online-public-grievence-portal.vercel.app/",
    repoUrl: "https://github.com/jaiyan-th/Delhi-Citizen-Connect",
  },
];

export function renderProjectTitle(id: string, defaultTitle: string) {
  if (id === "sql-query-agent") {
    return (
      <>
        SQL Query Agent — Natural Language to{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">SQL</em>
      </>
    );
  }
  if (id === "fake-news-detector") {
    return (
      <>
        AI News Verification System — Vector RAG{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">Fact-Checking</em>
      </>
    );
  }
  if (id === "smarthire-ai") {
    return (
      <>
        SmartHire AI — Mock Interview &amp;{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">Assessment</em>
      </>
    );
  }
  if (id === "delhi-citizen-connect") {
    return (
      <>
        Delhi Citizen Connect — AI Civic{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">Grievance Portal</em>
      </>
    );
  }
  return defaultTitle;
}

export function getProjectRowTheme(id: string) {
  switch (id) {
    case "sql-query-agent":
      return {
        layerBg: "bg-[#E0F2FE]/80 hover:bg-[#E0F2FE]",
        activeBg: "bg-[#E0F2FE]",
        stripe: "bg-[#38BDF8]",
        badge: "bg-white text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111]",
      };
    case "fake-news-detector":
      return {
        layerBg: "bg-[#FEF9C3]/85 hover:bg-[#FEF9C3]",
        activeBg: "bg-[#FEF9C3]",
        stripe: "bg-[#FFD13B]",
        badge: "bg-white text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111]",
      };
    case "smarthire-ai":
      return {
        layerBg: "bg-[#EDE9FE]/85 hover:bg-[#EDE9FE]",
        activeBg: "bg-[#EDE9FE]",
        stripe: "bg-[#6C47FF]",
        badge: "bg-white text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111]",
      };
    case "delhi-citizen-connect":
      return {
        layerBg: "bg-[#DCFCE7]/85 hover:bg-[#DCFCE7]",
        activeBg: "bg-[#DCFCE7]",
        stripe: "bg-[#4DE07C]",
        badge: "bg-white text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111]",
      };
    default:
      return {
        layerBg: "bg-white",
        activeBg: "bg-white",
        stripe: "bg-[#111111]",
        badge: "bg-[#FEF9C3] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111]",
      };
  }
}

export function SelectedWork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      aria-label="02 Selected Work"
      className="relative flex flex-col justify-center section-padding border-t-2 border-[#111111]/20 bg-transparent scroll-mt-16"
    >
      <div className="site-container">
        {/* Section Header with animated divider rule */}
        <Reveal className="relative flex flex-col sm:flex-row sm:items-baseline justify-between pb-5 mb-6 gap-3">
          <div className="flex flex-col gap-2.5">
            <EyebrowPill accent="SELECTED WORK" text="2024–26" />
            <h2 className="font-sans font-bold text-fluid-h2 text-[#111111] leading-[1.05] tracking-[-0.035em]">
              Selected{" "}
              <em className="accent font-serif-italic italic text-accent font-normal accent-underline">
                Work
              </em>
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#555555]">
            Engineered Systems &amp; Full-Stack Products
          </span>

          {/* Animated editorial divider rule */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111]/30 origin-left"
          />
        </Reveal>

        {/* Section Intro Paragraph with 2px solid accent left vertical line */}
        <div className="lead-intro mb-8 max-w-3xl">
          <p>
            Natural-language SQL agents, vector RAG fact-verification pipelines, AI assessment platforms, and civic grievance microservices.
          </p>
        </div>

        {/* Editorial Scroll-Linked Projects Index */}
        <ProjectsList projects={PROJECTS_DATA} />

        {/* Other Projects -> Explore GitHub CTA */}
        <Reveal className="mt-10 pt-6 border-t-2 border-[#111111]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-bold">
              More Projects &amp; Experiments
            </span>
            <p className="font-sans text-[14px] sm:text-[15px] text-[var(--body)]">
              Want to see my other repositories, full-stack builds, and AI prototypes?
            </p>
          </div>
          <a
            href="https://github.com/jaiyan-th"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[48px] rounded-full bg-[#111111] text-white font-mono text-[12px] uppercase tracking-[0.08em] font-bold border-2 border-[#111111] shadow-[4px_4px_0px_#FFD13B] hover:bg-[#FFD13B] hover:text-[#111111] hover:shadow-[4px_4px_0px_#111111] transition-all duration-200 shrink-0"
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

interface ProjectsListProps {
  projects: SelectedProjectCard[];
}

export function ProjectsList({ projects }: ProjectsListProps) {
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [scrollActiveIndex, setScrollActiveIndex] = useState<number>(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [focusIndex, setFocusIndex] = useState<number | null>(null);
  const [scrollDirection, setScrollDirection] = useState<"down" | "up">("down");
  const lastScrollYRef = useRef<number>(0);
  const lastPointerPosRef = useRef<{ x: number; y: number }>({ x: -1, y: -1 });
  const shouldReduceMotion = useReducedMotion();

  const activeIndex = focusIndex ?? hoverIndex ?? scrollActiveIndex;
  const activeProject = projects[activeIndex] ?? projects[0];

  // Compute which row is closest to / crossing ~55% of viewport height
  const updateActiveFromScroll = useCallback(() => {
    if (typeof window === "undefined") return;
    const currentY = window.scrollY;
    const delta = currentY - lastScrollYRef.current;

    if (Math.abs(delta) > 1) {
      setScrollDirection(delta > 0 ? "down" : "up");
      // Clear any stationary hover override so scrolling always takes priority
      setHoverIndex(null);
      lastScrollYRef.current = currentY;
    }

    const triggerLine = window.innerHeight * 0.55;
    let chosenIndex = 0;
    let foundCrossing = false;

    for (let i = 0; i < rowRefs.current.length; i++) {
      const el = rowRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerLine) {
        chosenIndex = i;
        foundCrossing = true;
      }
    }

    if (!foundCrossing) {
      chosenIndex = 0;
    }

    setScrollActiveIndex((prev) => (prev === chosenIndex ? prev : chosenIndex));
  }, []);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateActiveFromScroll();
      });
    };

    // Initial check & restore focus indicator if returning via browser Back
    updateActiveFromScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Also subscribe to the single Lenis scroll controller if present
    const lenis = (
      window as unknown as {
        __lenis?: {
          on?: (event: string, cb: () => void) => void;
          off?: (event: string, cb: () => void) => void;
        };
      }
    ).__lenis;
    if (lenis?.on) {
      lenis.on("scroll", onScroll);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (lenis?.off) {
        lenis.off("scroll", onScroll);
      }
    };
  }, [updateActiveFromScroll]);

  const handleRowPointerMove = (idx: number, e: React.PointerEvent<HTMLAnchorElement>) => {
    const prev = lastPointerPosRef.current;
    // Only treat as deliberate hover if the pointer actually moved
    if (Math.abs(e.clientX - prev.x) > 1 || Math.abs(e.clientY - prev.y) > 1) {
      lastPointerPosRef.current = { x: e.clientX, y: e.clientY };
      setHoverIndex(idx);
    }
  };

  const handleRowClick = (projectId: string) => {
    try {
      sessionStorage.setItem("last-opened-project", projectId);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  return (
    <div
      className="relative w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.75fr)] lg:gap-8 xl:gap-10 items-start"
      onPointerLeave={() => setHoverIndex(null)}
    >
      {/* Left Column: Consistent Editorial Index Rows */}
      <div className="space-y-5 min-w-0">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            id={`project-${project.id}`}
            ref={(el) => {
              rowRefs.current[idx] = el;
            }}
            className="scroll-mt-28"
          >
            <ProjectRow
              project={project}
              index={idx}
              isActive={activeIndex === idx}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
              onPointerMove={(e) => handleRowPointerMove(idx, e)}
              onFocus={() => setFocusIndex(idx)}
              onBlur={() => setFocusIndex((prev) => (prev === idx ? null : prev))}
              onClick={() => handleRowClick(project.id)}
            />
          </div>
        ))}
      </div>

      {/* Right Column: Single Sticky Editorial Preview Frame (Desktop >=1024px) */}
      <div className="hidden lg:block sticky top-28 self-start">
        <ProjectPreview
          activeProject={activeProject}
          direction={scrollDirection}
          shouldReduceMotion={Boolean(shouldReduceMotion)}
        />
      </div>
    </div>
  );
}

interface ProjectPreviewProps {
  activeProject: SelectedProjectCard;
  direction: "down" | "up";
  shouldReduceMotion: boolean;
}

export function ProjectPreview({
  activeProject,
  direction,
  shouldReduceMotion,
}: ProjectPreviewProps) {
  const rowTheme = getProjectRowTheme(activeProject.id);
  const incomingClip =
    direction === "down" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";
  const incomingY = direction === "down" ? 18 : -18;

  return (
    <div
      data-project-preview={activeProject.id}
      className="w-full"
    >
      {/* Frame header metadata tied to active project */}
      <div className="flex items-center justify-between mb-3 px-0.5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] font-bold">
          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-accent">{activeProject.index}</span>
          <span className="text-[#111111]/40">/</span>
          <span className="text-[#555555]">Preview</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#555555] font-medium">
          {activeProject.year}
        </span>
      </div>

      {/* Consistent 16:10 Editorial Preview Frame */}
      <Link
        href={`/work/${activeProject.id}`}
        aria-label={`Open case study: ${activeProject.title}`}
        className="group block relative w-full aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] bg-white focus-visible:outline-none"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeProject.id}
            initial={
              shouldReduceMotion
                ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }
                : { opacity: 1, clipPath: incomingClip, y: incomingY }
            }
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
            exit={{
              opacity: 0,
              transition: { duration: shouldReduceMotion ? 0 : 0.18, ease: "easeOut" },
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 w-full h-full will-change-[clip-path,transform]"
          >
            {activeProject.image ? (
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                sizes="(max-width: 1280px) 36vw, 480px"
                style={{ objectPosition: activeProject.imagePosition || "50% 50%" }}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                priority
              />
            ) : (
              <div className="w-full h-full flex flex-col justify-between p-6 bg-[#FAF8F5] text-[#111111]">
                <span className="font-mono text-xs font-bold text-accent">
                  {activeProject.index}
                </span>
                <p className="font-sans font-bold text-lg leading-snug">
                  {activeProject.title}
                </p>
              </div>
            )}

            {/* Subtle bottom overlay badge matching existing neo-brutalist pills */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
              <span className="bg-white text-[#111111] font-mono font-bold text-[10.5px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full border-[1.5px] border-[#111111] shadow-[1.5px_1.5px_0px_#111111] truncate">
                {activeProject.category}
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] font-bold text-white bg-[#111111] border-[1.5px] border-[#111111] px-2.5 py-1 rounded-full shadow-[1.5px_1.5px_0px_#111111] shrink-0">
                Open ↗
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </Link>

      {/* Editorial Caption synced with active project */}
      <div className={`mt-4 p-4 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] ${rowTheme.activeBg}`}>
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] font-bold text-[#111111]">
            FIG. {activeProject.index.replace("P. ", "")}
          </span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#333333] font-medium">
            {activeProject.metrics[0]?.value}
          </span>
        </div>
        <p className="font-sans text-[13.5px] text-[#222222] leading-snug">
          {activeProject.imageCaption}
        </p>
      </div>
    </div>
  );
}

interface ProjectRowProps {
  project: SelectedProjectCard;
  index: number;
  isActive: boolean;
  shouldReduceMotion: boolean;
  onPointerMove: (e: React.PointerEvent<HTMLAnchorElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
  onClick: () => void;
}

export function ProjectRow({
  project,
  index,
  isActive,
  shouldReduceMotion,
  onPointerMove,
  onFocus,
  onBlur,
  onClick,
}: ProjectRowProps) {
  const href = project.isExternal ? project.liveUrl || "#" : `/work/${project.id}`;
  const rowTheme = getProjectRowTheme(project.id);
  const badgeStyle = rowTheme.badge;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      <Link
        href={href}
        onPointerMove={onPointerMove}
        onFocus={onFocus}
        onBlur={onBlur}
        onClick={onClick}
        data-active={isActive ? "true" : "false"}
        className={`group relative overflow-hidden block rounded-2xl transition-[box-shadow,background-color,border-color] duration-200 focus-visible:outline-none border-2 ${
          isActive
            ? `${rowTheme.activeBg} border-[#111111] shadow-[6px_6px_0px_#6C47FF]`
            : `${rowTheme.layerBg} border-[#111111] shadow-[3px_3px_0px_#111111]`
        }`}
      >
        {/* Left Accent Color Layer Stripe */}
        <span
          aria-hidden="true"
          className={`absolute top-0 left-0 bottom-0 w-2.5 border-r-2 border-[#111111] transition-colors duration-200 ${
            isActive ? "bg-accent" : rowTheme.stripe
          }`}
        />

        {/* Desktop Layout (>=1024px): strict aligned grid — text remains stationary */}
        <div className="hidden lg:grid lg:grid-cols-[64px_minmax(0,1fr)_88px] items-start gap-x-5 py-7 pl-8 pr-6">
          {/* Col 1: Project Number */}
          <div className="pt-1 font-mono text-[11px] uppercase tracking-[0.08em] font-bold flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                isActive ? "bg-accent" : "bg-[#111111]/35"
              }`}
              aria-hidden="true"
            />
            <span className={isActive ? "text-accent" : "text-[#111111]"}>
              {project.index}
            </span>
          </div>

          {/* Col 2: Title, Summary, Meta Row (stationary so reading stays calm) */}
          <div className="min-w-0">
            <h3
              className={`card-title font-sans font-bold text-[22px] xl:text-[24px] leading-[1.2] tracking-[-0.025em] break-words transition-colors duration-200 ${
                isActive ? "text-accent" : "text-[#111111]"
              }`}
            >
              {renderProjectTitle(project.id, project.title)}
            </h3>

            <p className="font-sans text-[14.5px] text-[var(--body)] mt-2.5 leading-[1.6] max-w-[60ch]">
              {project.summary}
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3.5 border-t border-[#111111]/15">
              <span
                className={`inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-[0.08em] font-bold ${badgeStyle}`}
              >
                {project.category}
              </span>
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-white/85 border border-[#111111]/20 font-mono text-[10px] uppercase tracking-[0.06em] font-semibold text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Col 3: Year + Arrow (fixed column prevents collision with long titles) */}
          <div className="flex flex-col items-end justify-between gap-4 pt-0.5 shrink-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#111111] font-bold whitespace-nowrap">
              {project.year}
            </span>
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 border-2 border-[#111111] ${
                isActive
                  ? "bg-[#FFD13B] text-[#111111] shadow-[2px_2px_0px_#111111]"
                  : "bg-white text-[#111111] shadow-[1.5px_1.5px_0px_#111111]"
              }`}
            >
              <ArrowUpRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  isActive ? "translate-x-[1px] -translate-y-[1px]" : ""
                }`}
              />
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Layout (<1024px): Inline 16:10 image + native vertical scroll + one-tap card */}
        <div className="block lg:hidden pl-6 pr-4 py-5 sm:pl-8 sm:pr-6 sm:py-6">
          {/* Top metadata row */}
          <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#111111] mb-3">
            <span className="inline-flex items-center gap-1.5 text-accent font-bold">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              {project.index}
            </span>
            <div className="flex items-center gap-2 font-bold shrink-0">
              <span>{project.year}</span>
              <span className="w-7 h-7 rounded-full bg-white border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] inline-flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5 text-[#111111]" />
              </span>
            </div>
          </div>

          {/* Inline consistent 16:10 project image */}
          {project.image && (
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] bg-white mb-4">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 88vw, 680px"
                style={{ objectPosition: project.imagePosition || "50% 50%" }}
                className="object-cover"
              />
            </div>
          )}

          {/* Title & Description */}
          <h3 className="card-title font-sans font-bold text-[19px] sm:text-[22px] leading-[1.22] text-[#111111] group-hover:text-accent transition-colors mb-2 break-words">
            {renderProjectTitle(project.id, project.title)}
          </h3>

          <p className="font-sans text-[14px] text-[var(--body)] leading-[1.55] mb-3.5 line-clamp-3">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full ${badgeStyle} font-mono text-[10.5px] uppercase tracking-[0.08em] font-bold`}
            >
              {project.category}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
