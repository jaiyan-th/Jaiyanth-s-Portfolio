"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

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
    index: "01",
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
    stack: ["Python", "FastAPI", "Groq", "SQLAlchemy", "sqlglot", "React", "Recharts", "Tailwind CSS"],
    image: "/images/projects/sql-query-agent.jpg",
    imagePosition: "50% 38%",
    imageCaption: "Natural-language SQL workspace and AST-guarded analytics environment.",
    repoUrl: "https://github.com/jaiyan-th/SQL-Query-Agent",
  },
  {
    id: "fake-news-detector",
    index: "02",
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
    stack: ["Python", "FastAPI", "FastEmbed", "Groq", "NewsAPI", "SerpAPI", "Vector RAG"],
    image: "/images/projects/fake-news-detector.jpg",
    imagePosition: "50% 50%",
    imageCaption: "Claim decomposition, semantic retrieval, and evidence-grounded verdict synthesis.",
    repoUrl: "https://github.com/jaiyan-th/AI-Powered-Fake-News-Detecter",
  },
  {
    id: "smarthire-ai",
    index: "03",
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
    stack: ["React 19", "TypeScript", "Django 5.2", "DRF", "Celery", "PostgreSQL", "Groq", "Three.js", "Docker"],
    image: "/images/projects/smarthire-ai.jpg",
    imagePosition: "42% 34%",
    imageCaption: "Candidate assessment workflow combining structured scoring and skill evaluation.",
    repoUrl: "https://github.com/jaiyan-th/SmartHire-AI",
  },
  {
    id: "delhi-citizen-connect",
    index: "04",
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
    stack: ["React 18", "Spring Boot", "Java 17", "MySQL", "Python", "Flask", "PyTorch", "OpenCV", "Transformers", "Leaflet"],
    image: "/images/projects/delhi-citizen-connect.jpg",
    imagePosition: "50% 26%",
    imageCaption: "Civic grievance triage platform routing reports across NCT of Delhi departments.",
    liveUrl: "https://online-public-grievence-portal.vercel.app/",
    repoUrl: "https://github.com/jaiyan-th/Delhi-Citizen-Connect",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function getProjectTheme(id: string) {
  switch (id) {
    case "sql-query-agent":
      return { cardBg: "bg-[#E0F2FE]", stripe: "bg-[#38BDF8]", pillBg: "bg-white" };
    case "fake-news-detector":
      return { cardBg: "bg-[#FEF9C3]", stripe: "bg-[#FFD13B]", pillBg: "bg-white" };
    case "smarthire-ai":
      return { cardBg: "bg-[#EDE9FE]", stripe: "bg-[#6C47FF]", pillBg: "bg-white" };
    case "delhi-citizen-connect":
      return { cardBg: "bg-[#DCFCE7]", stripe: "bg-[#4DE07C]", pillBg: "bg-white" };
    default:
      return { cardBg: "bg-white", stripe: "bg-[#6C47FF]", pillBg: "bg-[#FAF8F5]" };
  }
}

export function renderProjectTitle(id: string, defaultTitle: string) {
  const accentClass = "font-serif-italic italic font-normal text-[#6C47FF]";

  if (id === "sql-query-agent") {
    return (
      <>
        SQL Query Agent —{" "}
        <em className={accentClass}>Natural Language to SQL</em>
      </>
    );
  }
  if (id === "fake-news-detector") {
    return (
      <>
        AI News Verification —{" "}
        <em className={accentClass}>Vector RAG Fact-Checking</em>
      </>
    );
  }
  if (id === "smarthire-ai") {
    return (
      <>
        SmartHire AI —{" "}
        <em className={accentClass}>Mock Interview &amp; Assessment</em>
      </>
    );
  }
  if (id === "delhi-citizen-connect") {
    return (
      <>
        Delhi Citizen Connect —{" "}
        <em className={accentClass}>AI Civic Grievance Portal</em>
      </>
    );
  }
  return defaultTitle;
}

function FolioHeader({ project }: { project: SelectedProjectCard }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-7 sm:mb-8 border-b-2 border-[#111111]/15">
      <div className="flex items-center gap-2.5 folio-label">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-[#6C47FF] font-bold">
          P. {project.index}
        </span>
        <span className="text-[#555555]">/ 04</span>
        <span className="hidden sm:inline text-[#111111]/30">—</span>
        <span className="hidden sm:inline text-[#111111] font-bold">{project.category}</span>
      </div>
      <span className="px-2.5 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#111111]">
        {project.year}
      </span>
    </div>
  );
}

function FolioPlate({
  project,
  aspectClass,
  sizes,
  badgeText,
  priority = false,
}: {
  project: SelectedProjectCard;
  aspectClass: string;
  sizes: string;
  badgeText?: string;
  priority?: boolean;
}) {
  const shouldReduceMotion = useSafeReducedMotion();

  return (
    <Link
      href={`/work/${project.id}`}
      aria-label={`Open case study: ${project.title}`}
      className={`group block relative w-full ${aspectClass} overflow-hidden rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111]`}
    >
      <motion.div
        initial={
          shouldReduceMotion
            ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
            : { clipPath: "inset(10% 0% 0% 0%)", scale: 1.03 }
        }
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: EASE }}
        className="relative w-full h-full will-change-[clip-path,transform]"
      >
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes={sizes}
            style={{ objectPosition: project.imagePosition || "50% 50%" }}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            priority={priority}
          />
        )}

        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 pointer-events-none">
          <span className="inline-block px-2.5 py-1 rounded-full bg-white text-[#111111] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[10px] font-bold uppercase tracking-[0.09em]">
            {badgeText || `PLATE ${project.index}`}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111111] group-hover:bg-[#FFD13B] text-white group-hover:text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] font-mono text-[10px] font-bold uppercase tracking-[0.09em] transition-colors">
            <span>Open Folio</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </motion.div>
    </Link>
  );
}

function MetricLedger({
  metrics,
  columns = 1,
}: {
  metrics: Array<{ label: string; value: string }>;
  columns?: 1 | 3;
}) {
  if (columns === 3) {
    return (
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="px-3.5 py-2.5 rounded-xl bg-white/90 border-2 border-[#111111] shadow-[2px_2px_0px_#111111]"
          >
            <dt className="folio-label text-[10px] text-[#555555] mb-0.5">{m.label}</dt>
            <dd className="font-sans font-bold text-[14px] text-[#111111]">{m.value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="rounded-xl bg-white/90 border-2 border-[#111111] shadow-[2.5px_2.5px_0px_#111111] divide-y divide-[#111111]/15 px-4">
      {metrics.map((m) => (
        <div key={m.label} className="py-2.5 flex items-baseline justify-between gap-4">
          <dt className="folio-label text-[10px] text-[#555555]">{m.label}</dt>
          <dd className="font-sans font-bold text-[14px] text-right text-[#111111]">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function FolioActions({ project }: { project: SelectedProjectCard }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <Link href={`/work/${project.id}`} className="studio-btn-primary">
        <span>Read Case Study</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </Link>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 font-sans text-[13.5px] font-bold transition-all"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Live Demo</span>
        </a>
      )}

      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="studio-btn-secondary"
        >
          <Github className="w-3.5 h-3.5" />
          <span>Source</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}

export function SelectedWork() {
  const [p1, p2, p3, p4] = PROJECTS_DATA;
  const shouldReduceMotion = useSafeReducedMotion();

  const folioMotionProps = shouldReduceMotion
    ? {
        initial: { opacity: 1, y: 0, filter: "blur(0px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      }
    : {
        initial: { opacity: 0, y: 65, filter: "blur(10px)" },
        whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
        viewport: { once: true, amount: 0.1 },
        transition: { duration: 0.75, ease: EASE },
      };

  return (
    <section
      id="work"
      aria-label="Selected Work Folios"
      className="relative bg-transparent section-padding scroll-mt-16"
    >
      <div className="site-container space-y-10 sm:space-y-12">
        {/* Chapter Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-4">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#6C47FF]" />
              <span className="folio-label text-[10.5px] font-bold text-[#111111]">
                CH. 02 — Curated Folios (2024–26)
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-[clamp(34px,5.2vw,72px)] text-[#111111] leading-[0.98] tracking-[-0.032em]">
              Selected{" "}
              <em className="font-serif-italic italic font-normal text-[#6C47FF] pr-[0.08em]">
                Work
              </em>
              <span className="font-mono text-[0.34em] font-bold text-[#555555] align-super ml-2.5 tracking-[0.06em]">
                (04)
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="font-sans text-[15.5px] text-[#2C2C2C] leading-[1.6] max-w-[42ch] border-l-[3px] border-[#6C47FF] pl-4">
              Four engineered systems across text-to-SQL agents, semantic RAG verification, interview intelligence, and civic microservices—each presented as a standalone folio.
            </p>
          </div>
        </div>

        {/* FOLIO 01 — Sky Blue Neo-Brutalist Card · Wide Left Plate + Right Spec Ledger */}
        <motion.article
          id={`project-${p1.id}`}
          {...folioMotionProps}
          className="relative overflow-hidden scroll-mt-24 rounded-3xl bg-[#E0F2FE] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[10px_10px_0px_#111111] hover:-translate-y-2 hover:-translate-x-1 transition-[box-shadow,transform] duration-300 p-6 sm:p-9 lg:p-10 will-change-[transform,opacity,filter]"
        >
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#38BDF8] border-b border-[#111111]/20" />
          <FolioHeader project={p1} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <FolioPlate
                project={p1}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 92vw, 54vw"
                priority
              />
              <p className="mt-3 flex items-baseline gap-2.5 text-[12.5px] text-[#333333]">
                <span className="folio-label text-[10px] font-bold text-[#6C47FF] shrink-0">FIG. 01</span>
                <span>{p1.imageCaption}</span>
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <h3 className="font-sans font-bold text-[clamp(24px,2.6vw,34px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-3.5">
                  <Link href={`/work/${p1.id}`} className="hover:text-[#6C47FF] transition-colors">
                    {renderProjectTitle(p1.id, p1.title)}
                  </Link>
                </h3>
                <p className="font-sans text-[15px] text-[#2C2C2C] leading-[1.6]">
                  {p1.summary}
                </p>
              </div>

              <MetricLedger metrics={p1.metrics} />

              <div className="flex flex-wrap gap-1.5">
                {p1.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white border border-[#111111]/30 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <FolioActions project={p1} />
            </div>
          </div>
        </motion.article>

        {/* FOLIO 02 — Butter Yellow Neo-Brutalist Card · Inverted Right-Heavy Spread */}
        <motion.article
          id={`project-${p2.id}`}
          {...folioMotionProps}
          className="relative overflow-hidden scroll-mt-24 rounded-3xl bg-[#FEF9C3] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[10px_10px_0px_#111111] hover:-translate-y-2 hover:-translate-x-1 transition-[box-shadow,transform] duration-300 p-6 sm:p-9 lg:p-10 will-change-[transform,opacity,filter]"
        >
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#FFD13B] border-b border-[#111111]/20" />
          <FolioHeader project={p2} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-5">
              <div>
                <h3 className="font-sans font-bold text-[clamp(24px,2.6vw,34px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-3.5">
                  <Link href={`/work/${p2.id}`} className="hover:text-[#6C47FF] transition-colors">
                    {renderProjectTitle(p2.id, p2.title)}
                  </Link>
                </h3>
                <p className="font-sans text-[15px] text-[#2C2C2C] leading-[1.6]">
                  {p2.summary}
                </p>
              </div>

              <MetricLedger metrics={p2.metrics} />

              <div className="flex flex-wrap gap-1.5">
                {p2.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white border border-[#111111]/30 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <FolioActions project={p2} />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <FolioPlate
                project={p2}
                aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                sizes="(max-width: 1024px) 92vw, 54vw"
              />
              <p className="mt-3 flex items-baseline gap-2.5 text-[12.5px] text-[#333333]">
                <span className="folio-label text-[10px] font-bold text-[#6C47FF] shrink-0">FIG. 02</span>
                <span>{p2.imageCaption}</span>
              </p>
            </div>
          </div>
        </motion.article>

        {/* FOLIO 03 — Soft Lavender Neo-Brutalist Card · Image LEFT + Content RIGHT (alternates with 02 & 04) */}
        <motion.article
          id={`project-${p3.id}`}
          {...folioMotionProps}
          className="relative overflow-hidden scroll-mt-24 rounded-3xl bg-[#EDE9FE] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[10px_10px_0px_#111111] hover:-translate-y-2 hover:-translate-x-1 transition-[box-shadow,transform] duration-300 p-6 sm:p-9 lg:p-10 will-change-[transform,opacity,filter]"
        >
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#6C47FF] border-b border-[#111111]/20" />
          <FolioHeader project={p3} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <FolioPlate
                project={p3}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 92vw, 54vw"
                badgeText="PLATE 03 · INFOSYS SPRINGBOARD"
              />
              <p className="mt-3 flex items-baseline gap-2.5 text-[12.5px] text-[#333333]">
                <span className="folio-label text-[10px] font-bold text-[#6C47FF] shrink-0">FIG. 03</span>
                <span>{p3.imageCaption}</span>
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <h3 className="font-sans font-bold text-[clamp(24px,2.6vw,34px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-3.5">
                  <Link href={`/work/${p3.id}`} className="hover:text-[#6C47FF] transition-colors">
                    {renderProjectTitle(p3.id, p3.title)}
                  </Link>
                </h3>
                <p className="font-sans text-[15px] text-[#2C2C2C] leading-[1.6]">
                  {p3.summary}
                </p>
              </div>

              <MetricLedger metrics={p3.metrics} />

              <div className="flex flex-wrap gap-1.5">
                {p3.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white border border-[#111111]/30 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <FolioActions project={p3} />
            </div>
          </div>
        </motion.article>

        {/* FOLIO 04 — Mint Green Neo-Brutalist Card · Content LEFT + Image RIGHT (alternates with 03) */}
        <motion.article
          id={`project-${p4.id}`}
          {...folioMotionProps}
          className="relative overflow-hidden scroll-mt-24 rounded-3xl bg-[#DCFCE7] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[10px_10px_0px_#111111] hover:-translate-y-2 hover:-translate-x-1 transition-[box-shadow,transform] duration-300 p-6 sm:p-9 lg:p-10 will-change-[transform,opacity,filter]"
        >
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#4DE07C] border-b border-[#111111]/20" />
          <FolioHeader project={p4} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] folio-label text-[10px] font-bold text-[#111111] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  Featured Civic Microservices
                </span>
                <h3 className="font-sans font-bold text-[clamp(24px,2.6vw,34px)] text-[#111111] leading-[1.1] tracking-[-0.025em] mb-3.5">
                  <Link href={`/work/${p4.id}`} className="hover:text-[#6C47FF] transition-colors">
                    {renderProjectTitle(p4.id, p4.title)}
                  </Link>
                </h3>
                <p className="font-sans text-[15px] text-[#2C2C2C] leading-[1.6]">
                  {p4.summary}
                </p>
              </div>

              <MetricLedger metrics={p4.metrics} />

              <div className="flex flex-wrap gap-1.5">
                {p4.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white border border-[#111111]/30 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <FolioActions project={p4} />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <FolioPlate
                project={p4}
                aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                sizes="(max-width: 1024px) 92vw, 54vw"
                badgeText="PLATE 04 · LIVE DEPLOYMENT"
              />
              <p className="mt-3 flex items-baseline gap-2.5 text-[12.5px] text-[#333333]">
                <span className="folio-label text-[10px] font-bold text-[#6C47FF] shrink-0">FIG. 04</span>
                <span>{p4.imageCaption}</span>
              </p>
            </div>
          </div>
        </motion.article>

        {/* Cohesive Archive / GitHub CTA Card */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="folio-label text-[#6C47FF] font-bold">More Projects &amp; Experiments</span>
            <p className="font-sans text-[14.5px] text-[#2C2C2C]">
              Additional repositories, prototypes, and full-stack builds live on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/jaiyan-th"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 font-sans text-[13.5px] font-bold transition-all shrink-0 whitespace-nowrap"
          >
            <Github className="w-4 h-4" />
            <span>Explore GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
