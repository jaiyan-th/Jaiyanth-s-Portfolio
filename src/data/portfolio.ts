// ============================================================
// PORTFOLIO CONTENT
// Factual data only — no invented metrics, employment, or awards
// ============================================================

import type {
  NavItem,
  SkillGroup,
  Project,
  ExperienceItem,
  ResearchPaper,
  Metric,
  ContactLink,
} from "@/types/portfolio";

export const IDENTITY = {
  name: "Jaiyanth B",
  role: "AI + Full-Stack Engineer",
  education: "Computer Science & Business Systems (Batch 2023–2027) · VSB Engineering College",
  location: "Karur, Tamil Nadu, India",
  email: "jaiyanthofficial@gmail.com",
  github: "https://github.com/jaiyan-th",
  githubPending: false,
  linkedin: "https://www.linkedin.com/in/jaiyan-th/",
  linkedinPending: false,
  heroStatement: "Applied AI engineering for systems that make sense.",
  heroSupporting: "I’m an engineer who makes complex things feel obvious — turning AI ideas into web apps people can actually use.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/#about", index: "01" },
  { label: "Skills", href: "/#skills", index: "02" },
  { label: "Work", href: "/#work", index: "03" },
  { label: "Experience", href: "/#experience", index: "04" },
  { label: "Contact", href: "/#contact", index: "05" },
];

export const ABOUT = {
  statement:
    "I translate ambiguous problems into engineered, useful software — moving carefully from signal, to system, to story.",
  biography: [
    "I'm a Computer Science & Business Systems (CSBS) student (Batch 2023–2027) at V.S.B. Engineering College, focused on Applied AI and Full-Stack Engineering. My curriculum integrates computational science with enterprise business workflows, while my personal engineering focuses on building grounded RAG pipelines, modern web applications, and resilient cloud backends.",
    "I care about the full path — clean data, dependable APIs, accessible interfaces, and code that another engineer can read. I've completed an AI internship building production prototypes and shipped four selected projects that anchor everything I've learned.",
    "I'm currently open to applied-AI and full-stack engineering roles where rigour, taste, and care for the user matter as much as the model.",
  ],
  metrics: [
    { value: "4", label: "Selected projects", detail: "SQL Query Agent · AI News Verification · SmartHire AI · Delhi Citizen Connect" },
    { value: "6", label: "Evidence-based skill groups", detail: "Languages · Frontend · Backend · Databases · AI & ML · Tools" },
    { value: "1", label: "AI internship", detail: "Infosys Springboard · Jun–Aug 2026" },
    { value: "2027", label: "Graduation batch", detail: "B.Tech CSBS · VSB Engineering College" },
  ] as Metric[],
  expertise: [
    "RAG",
    "LLMs",
    "NLP",
    "Vector Databases",
    "Embeddings",
    "Semantic Search",
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
    "FastAPI",
    "Flask",
    "REST APIs",
    "Supabase",
    "PostgreSQL",
    "Prisma ORM",
    "AES-256-GCM",
    "JWT",
    "OAuth",
    "Prompt Engineering",
    "Conversational AI",
    "Image Recognition",
    "Groq",
    "Mistral",
    "Product Thinking",
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    index: "01",
    label: "Languages",
    title: "Programming Languages",
    description:
      "Core languages used across AI workflows, full-stack backends, and systems engineering.",
    skills: ["Python", "SQL", "Java"],
    evidence: "Used across AI workflows, full-stack backends, and system development.",
    impact: "Provides the foundational logic for data pipelines, backend APIs, relational queries, and algorithms.",
  },
  {
    id: "frontend",
    index: "02",
    label: "Frontend",
    title: "Frontend Technologies",
    description:
      "Component-driven web interfaces built for accessibility, performance, and responsive UI.",
    skills: ["HTML", "CSS", "React", "Tailwind CSS", "JavaScript"],
    evidence: "Used for responsive, component-driven user interfaces.",
    impact: "Delivers responsive layout architecture, component states, and modern UI interactions.",
  },
  {
    id: "backend",
    index: "03",
    label: "Backend",
    title: "Backend Technologies",
    description:
      "Structured, secure backends — REST APIs, JWT authentication, and microservice architectures.",
    skills: ["FastAPI", "Flask", "REST API", "JWT Authentication"],
    evidence: "Used for structured, secure REST API architectures and authentication.",
    impact: "Ensures type-safe API routing, token authorization, request validation, and service integration.",
  },
  {
    id: "databases",
    index: "04",
    label: "Databases",
    title: "Databases",
    description:
      "Relational databases and vector stores for persistent application data and semantic search.",
    skills: ["Supabase", "MySQL", "PostgreSQL", "Qdrant (Vector Database)"],
    evidence: "Relational and vector database systems for persistent data and semantic search.",
    impact: "Powers ACID relational transactions and high-dimensional vector embeddings for AI retrieval.",
  },
  {
    id: "ai",
    index: "05",
    label: "AI & ML",
    title: "AI & ML",
    description:
      "Applied AI — retrieval-augmented generation, machine learning, NLP, and LLM reasoning.",
    skills: ["Machine Learning", "NLP", "RAG", "LangChain", "Prompt Engineering"],
    evidence: "Applied AI workflows, retrieval-augmented pipelines, and LLM reasoning.",
    impact: "Orchestrates semantic document retrieval, fact-checking verification, and intelligent agent workflows.",
  },
  {
    id: "tools",
    index: "06",
    label: "Tools",
    title: "Tools",
    description:
      "Engineering tools for version control, API testing, UI design, analytics, and workflow automation.",
    skills: ["Git", "GitHub", "Postman", "Figma", "Stitch", "Power BI"],
    evidence: "Engineering tools for version control, API testing, UI design, and analytics.",
    impact: "Streamlines git collaboration, endpoint testing, design prototypes, and analytical dashboards.",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "sql-query-agent",
    number: "01",
    category: "Applied AI · Text-to-SQL",
    title: "SQL Query Agent",
    summary:
      "A full-stack natural-language to SQL analytics agent powered by Groq tool-calling, sqlglot AST safety validation, HMAC-authenticated saved database connections, and interactive Recharts visualizations.",
    stack: ["Python", "FastAPI", "Groq", "SQLAlchemy", "sqlglot", "React", "Recharts", "Tailwind CSS"],
    engineeringFocus: "Tool-calling LLM agent · sqlglot AST guardrails · live DB connection manager",
    repository: "https://github.com/jaiyan-th/SQL-Query-Agent",
    visual: "route-geometry",
    layout: "featured",
    caseStudy: {
      overview:
        "SQL Query Agent lets users ask analytical questions in plain English, inspect the generated SQL query, and explore results as tables or Recharts visualizations. It pairs a React 18 + Vite + Tailwind UI (with auth, schema browser, saved DB modals, and file/image attachments) with a FastAPI backend running Groq (llama-3.3-70b-versatile) multi-round tool-calling against SQLite, PostgreSQL, or MySQL.",
      problem:
        "Non-technical stakeholders need answers from relational databases without writing SQL, while naive LLM-to-SQL pipelines risk destructive queries, schema hallucinations, or unguarded execution.",
      approach:
        "Expose structured schema inspection and query execution tools to the LLM, parse every generated statement with sqlglot to enforce read-only analytics operations, and execute against read-only database connections with strict row caps, 5-second timeouts, and per-user HMAC-signed sessions.",
      architecture:
        "React 18 + Vite + Recharts UI → FastAPI backend (HMAC Auth, BoundedSemaphore(4)) → Groq LLM tool-calling loop → sqlglot AST safety validator → SQLAlchemy read-only connection (SQLite / PostgreSQL / MySQL).",
      features: [
        "Multi-round Groq tool-calling agent (up to 8 rounds) with live schema & sample-row reflection",
        "sqlglot AST parser blocking DML/DDL writes and allowlisting analytics functions",
        "Dynamic DB connection manager for PostgreSQL, MySQL, and uploaded SQLite files",
        "HMAC-SHA256 user auth with saved database history and per-user chat persistence",
        "Interactive Recharts visualizations, inspectable SQL drawer, and image/file attachments",
        "Docker multi-stage deployment with Playwright E2E and Python unittest CI checks",
      ],
      challenges:
        "Preventing unsafe or malformed SQL from reaching the database required parsing the full SQL AST with sqlglot and stripping vendor comment directives rather than relying on fragile regex keyword checks.",
      learnings:
        "Enforcing safety invariants at both the AST and database connection-mode layers makes LLM tool-calling reliable and safe for real analytical workloads.",
    },
  },
  {
    slug: "fake-news-detector",
    number: "02",
    category: "Applied AI · Vector RAG",
    title: "AI News Verification System",
    summary:
      "An LLM + Vector RAG evidence verification system that extracts claims, retrieves real-time reporting via NewsAPI and Google News, and synthesizes transparent verdicts with FastEmbed semantic search.",
    stack: ["Python", "FastAPI", "FastEmbed", "Groq", "NewsAPI", "SerpAPI", "Vector RAG"],
    engineeringFocus: "Vector RAG evidence pipeline · semantic search · stance & verdict synthesis",
    repository: "https://github.com/jaiyan-th/AI-Powered-Fake-News-Detecter",
    visual: "evidence-network",
    image: "/images/projects/fake-news-detector.jpg",
    layout: "reversed",
    caseStudy: {
      overview:
        "AI News Verification System ingests a news URL or pasted text claim, extracts verifiable claims and entities via Groq LLM, retrieves live coverage from NewsAPI and Google News, deduplicates syndicated wire stories, and indexes evidence with FastEmbed (BAAI/bge-small-en-v1.5) for semantic retrieval and stance-based verdict synthesis.",
      problem:
        "Users encountering viral claims cannot easily cross-check multiple news outlets, and traditional supervised classifiers fail on breaking events or lack transparent source citations.",
      approach:
        "Replace static classification with a live retrieval-augmented pipeline: extract claims, generate multi-angle search queries, retrieve and deduplicate live articles, index 384-dim FastEmbed vectors, evaluate per-source stance (SUPPORT / CONTRADICT / NEUTRAL), and synthesize a transparent verdict.",
      architecture:
        "FastAPI (/api/v1/verify) → Article extractor (newspaper3k + bs4) → Groq claim & query extraction → NewsAPI & Google News retrieval → wire deduplication → FastEmbed 384-dim semantic index → Groq stance & verdict synthesis.",
      features: [
        "URL article extraction and raw text claim verification",
        "Automated claim decomposition and multi-angle query generation",
        "Live multi-source retrieval via NewsAPI and Google News (SerpAPI / RSS)",
        "Cross-publisher syndicated wire deduplication",
        "FastEmbed (BAAI/bge-small-en-v1.5) semantic evidence retrieval",
        "Transparent REAL / FALSE / MISLEADING / UNVERIFIED verdicts with stance breakdown",
      ],
      challenges:
        "Syndicated wire stories across multiple outlets inflated support counts artificially; adding source normalization and wire deduplication ensured diverse, independent evidence weighting.",
      learnings:
        "Combining dense semantic retrieval with explicit stance evaluation produces far more explainable and trustworthy fact-checking than opaque probability scores.",
    },
  },
  {
    slug: "smarthire-ai",
    number: "03",
    category: "Applied AI · Full-Stack",
    title: "SmartHire AI",
    summary:
      "A production-grade AI mock interview and candidate assessment platform featuring a React 19 + TypeScript + Three.js studio, Django 5.2 + Celery backend, client-side webcam vision telemetry, and a deterministic 4-pillar scoring engine.",
    stack: ["React 19", "TypeScript", "Django 5.2", "DRF", "Celery", "PostgreSQL", "Groq", "Three.js", "Docker"],
    engineeringFocus: "Multi-provider AI orchestration · client-side vision telemetry · deterministic 4-pillar scoring",
    repository: "https://github.com/jaiyan-th/SmartHire-AI",
    visual: "career-layers",
    layout: "cinematic",
    caseStudy: {
      overview:
        "SmartHire AI is an AI-powered mock interview and candidate assessment platform built for job seekers, university career cells, and recruitment teams. It pairs a React 19 + TypeScript + Three.js SPA with a Django 5.2 LTS + DRF + Celery backend, combining multi-discipline mock interviews, async ATS resume parsing, client-side webcam vision telemetry, an AI mentor chatbot, recruiter benchmarking, and ReportLab PDF dossiers.",
      problem:
        "Interview preparation and candidate evaluation tools rarely unify resume alignment, live behavioral/speech telemetry, and structured multi-pillar scoring into a single auditable workflow.",
      approach:
        "Architect a Django 5.2 LTS + DRF + Celery/Redis backend paired with a React 19 + TypeScript + Tailwind + Framer Motion frontend, integrating a multi-provider AI layer (Groq, Gemini, OpenAI, Ollama) with Pydantic schema validation, a deterministic 4-pillar scoring formula, and browser-local LiveVisionTracker telemetry.",
      architecture:
        "React 19 + TypeScript + Three.js + Recharts SPA → Django 5.2 LTS & DRF API (SimpleJWT, drf-spectacular) → Celery + Redis async workers & PostgreSQL → Multi-Provider AI Service (Groq / Gemini / OpenAI / Ollama) → ReportLab PDF dossier generator.",
      features: [
        "Multi-discipline mock interviews (Technical, HR, Behavioral STAR, Quantitative) in a live studio",
        "Async Celery + Redis ATS resume analyzer with PyPDF2/python-docx parsing and JD alignment",
        "Client-side LiveVisionTracker webcam gaze/attention telemetry & speaking cadence (WPM) analysis",
        "Deterministic 4-pillar weighted scoring engine with Pydantic-validated AI critiques",
        "Persistent AI Mentor Chatbot with voice input and past-doubt similarity search",
        "Recruiter benchmarking portal, Admin diagnostics console, and ReportLab PDF dossiers",
      ],
      challenges:
        "Keeping real-time interview feedback responsive and privacy-preserving while combining LLM evaluation with webcam/audio telemetry required running LiveVisionTracker locally in the browser and isolating heavy resume parsing into Celery background jobs.",
      learnings:
        "Layering deterministic weighted scoring and Pydantic output validation over multi-provider LLM orchestration gives both candidates and recruiters consistent, auditable results.",
    },
  },
  {
    slug: "delhi-citizen-connect",
    number: "04",
    category: "Applied AI · Civic Tech",
    title: "Delhi Citizen Connect",
    summary:
      "An AI-powered public grievance portal for NCT of Delhi built with Spring Boot 3.2, React 18, MySQL, and a Python Flask AI microservice—automating multilingual translation, NLP categorization, ResNet50 + OpenCV image analysis, and semantic duplicate detection.",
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
    engineeringFocus: "Polyglot microservices · ResNet50 + OpenCV vision · Sentence-Transformers deduplication",
    repository: "https://github.com/jaiyan-th/Delhi-Citizen-Connect",
    liveUrl: "https://online-public-grievence-portal.vercel.app/",
    visual: "civic-routing",
    layout: "featured",
    caseStudy: {
      overview:
        "Delhi Citizen Connect streamlines how citizens file, track, and resolve civic complaints across Delhi government departments. Incoming grievances (text, photos, and GPS coordinates) are automatically translated, categorized, prioritized, checked for nearby semantic duplicates, and routed to authorities like MCD Sanitation, DJB Water, BSES Electricity, PWD Roads, or Delhi Police.",
      problem:
        "Traditional civic grievance portals rely on manual triage and routing, causing delays, duplicate tickets for the same street-level issue, language barriers for regional-language citizens, and poor transparency.",
      approach:
        "Pair a Spring Boot 3.2.3 REST API + MySQL core backend and React 18 + Leaflet heatmap frontend with a dedicated Python Flask AI microservice combining HuggingFace Transformers, Deep Translator, Sentence-Transformers, and a two-layer OpenCV + PyTorch ResNet50 image analyzer.",
      architecture:
        "React 18 + Vite + Leaflet UI (:3000) → Spring Boot 3.2.3 REST API (:8080, JWT + Google OAuth) & MySQL (:3306) → Python Flask AI Microservice (:5000: Transformers NLP, ResNet50 + OpenCV CV, Sentence-Transformers similarity, Deep Translator).",
      features: [
        "AI-powered civic categorization and CRITICAL/HIGH/MEDIUM/LOW urgency detection via HuggingFace Transformers",
        "Two-layer Computer Vision pipeline (OpenCV HSV/edge heuristics + PyTorch ResNet50) for garbage, potholes, water leaks, and streetlights",
        "Multi-lingual complaint translation (e.g., Hindi to English) via Deep Translator before NLP triage",
        "Semantic + geospatial duplicate detection using Sentence-Transformers and coordinates",
        "Automated routing to Delhi departments (MCD, DJB, BSES, PWD, Delhi Police) with interactive Leaflet heatmaps",
        "Public transparency dashboards with Recharts analytics and JWT + Google OAuth role-based access",
      ],
      challenges:
        "Coordinating low-latency inference across a polyglot Java Spring Boot backend and Python AI microservice while keeping image analysis accurate across varied citizen-uploaded photos required combining fast OpenCV heuristics with ResNet50 classification.",
      learnings:
        "Isolating ML inference into a dedicated Flask microservice with clean REST contracts lets the Spring Boot core handle auth, persistence, and routing reliably while AI models evolve independently.",
    },
  },
];

export const EXPERIENCE: ExperienceItem = {
  role: "AI Intern",
  organisation: "Infosys Springboard",
  period: "Jun–Aug 2026",
  reflection:
    "Completed Infosys Springboard Internship 7.0 (B1) building SmartHire AI — an AI-driven interview intelligence platform for communication and candidate skill evaluation, featuring multi-discipline mock interviews, ATS resume analysis, real-time telemetry, and a deterministic 4-pillar scoring engine.",
  work: [
    "SmartHire AI",
    "Django 5.2 LTS & DRF",
    "Groq & OpenAI LLMs",
    "ATS resume parsing",
    "Real-time audio & gaze telemetry",
    "4-pillar scoring engine",
    "PostgreSQL & Docker",
    "GitHub Actions CI/CD",
  ],
};

export const RESEARCH: ResearchPaper = {
  title:
    "An AI Intelligence Wellness Framework Integrating Image Recognition and Conversational AI for Preventive Healthcare",
  venue: "ICETSIS 2026",
  location: "Bahrain",
  date: "May 2026",
  organiser: "IEEE Bahrain Section",
  status: "co-authored",
  abstract:
    "A preventive-healthcare framework that combines image recognition with a conversational AI layer to surface early wellness signals, guide users through structured follow-up questions, and route them toward appropriate care. The framework emphasizes explainability, low-friction interaction, and clinician-friendly summaries.",
  concepts: [
    "Image recognition",
    "Conversational AI",
    "Preventive healthcare",
    "Research collaboration",
    "Technical presentation",
  ],
  certificateUrl: "https://drive.google.com/file/d/1ro5v9Cb1Un-pj2ZEiKdZVDEPDeOpfEU_/view?usp=sharing",
};

// Supplementary research context — does not modify the paper itself.
// Used only for the expanded Research section layout.
export const RESEARCH_CONTEXT = {
  highlights: [
    {
      index: "01",
      title: "Multimodal signal capture",
      description:
        "Image-recognition input layer extracts visual wellness indicators from user-uploaded images, normalised for downstream reasoning.",
    },
    {
      index: "02",
      title: "Structured conversational triage",
      description:
        "A conversational-AI layer asks targeted follow-up questions, reducing ambiguity before any recommendation is surfaced.",
    },
    {
      index: "03",
      title: "Explainable preventive routing",
      description:
        "Outputs are traceable to the captured signals and dialogue, producing clinician-friendly summaries rather than opaque scores.",
    },
  ],
  methodology: [
    "Literature review of preventive-AI frameworks",
    "Architecture design for multimodal intake",
    "Image-recognition model selection and evaluation",
    "Conversational flow design with safety constraints",
    "Explainability layer for clinician review",
    "Co-authoring and technical presentation",
  ],
  outcomes: [
    "Co-authored framework accepted at ICETSIS 2026",
    "Architecture integrating image + conversational AI",
    "Explainability-first design for preventive healthcare",
    "Clinician-friendly summary format",
  ],
} as const;

export const CONTACT_LINKS: ContactLink[] = [
  { label: "Email", value: IDENTITY.email, href: `mailto:${IDENTITY.email}` },
  { label: "GitHub", value: "github.com/jaiyan-th", href: IDENTITY.github, pending: IDENTITY.githubPending },
  { label: "LinkedIn", value: "in/jaiyan-th", href: IDENTITY.linkedin, pending: IDENTITY.linkedinPending },
  { label: "Location", value: IDENTITY.location },
];

export const SITE = {
  url: "https://jaiyanthb.com",
  title: "Jaiyanth B | Developer Portfolio",
  description: IDENTITY.heroSupporting,
  ogImage: "/opengraph-image",
} as const;
