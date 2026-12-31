// ============================================================
// COMPREHENSIVE CASE STUDY DATA
// Factual engineering details for Jaiyanth B
// ============================================================

export interface CaseStudyItem {
  slug: string;
  number: string;
  tag: string;
  category: string;
  year: string;
  domain: string;
  title: string;
  subtitle: string;
  role: string;
  duration: string;
  status: string;
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  imagePosition?: string;
  imageCaption?: string;
  stack: string[];

  // 01 Context
  context: {
    title: string;
    description: string;
    characteristics: Array<{
      title: string;
      desc: string;
    }>;
    highlightedProblem: string;
    roleScope: Array<{
      id: string;
      title: string;
      desc: string;
    }>;
  };

  // 02 Users & Problem
  problem: {
    question: string;
    approachHeading: string;
    approachDetail: string;
    challenges: Array<{
      id: string;
      title: string;
      desc: string;
    }>;
    users: string[];
    keyChallenges: string[];
  };

  // 03 System Architecture & Workflow
  architecture: {
    heading: string;
    subheading: string;
    phases: Array<{
      id: string;
      title: string;
      desc: string;
    }>;
    steps: Array<{
      step: string;
      title: string;
      desc: string;
    }>;
  };

  // 04 Implementation Details
  implementation: {
    heading: string;
    subheading: string;
    pillars: Array<{
      title: string;
      desc: string;
      points: string[];
    }>;
  };

  // 05 Impact & Learnings
  impact: {
    heading: string;
    metrics: Array<{
      value: string;
      label: string;
    }>;
    outcomes: string[];
    learnings: Array<{
      title: string;
      desc: string;
    }>;
  };

  nextProject: {
    slug: string;
    title: string;
    category: string;
  };
}

export const CASE_STUDIES: Record<string, CaseStudyItem> = {
  "sql-query-agent": {
    slug: "sql-query-agent",
    number: "01",
    tag: "APPLIED AI · TEXT-TO-SQL AGENT",
    category: "Applied AI · Text-to-SQL",
    year: "2026",
    domain: "Natural Language Interfaces / Analytics",
    title: "SQL Query Agent — Natural Language to SQL",
    subtitle:
      "Ask a question in English, inspect the answer and its source SQL, and explore the results as an interactive table or chart—with AST-level read-only safety guardrails.",
    role: "Full-Stack & AI Engineer",
    duration: "2026",
    status: "Open Source · GitHub",
    repoUrl: "https://github.com/jaiyan-th/SQL-Query-Agent",
    image: "/images/projects/sql-query-agent.jpg",
    imagePosition: "50% 38%",
    imageCaption: "Natural-language SQL workspace and AST-guarded analytics environment.",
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
    context: {
      title: "What is SQL Query Agent?",
      description:
        "SQL Query Agent is a full-stack conversational analytics application. Users sign in, connect live SQLite, PostgreSQL, or MySQL databases (or upload SQLite files), ask business questions in plain English, and inspect the answer alongside source SQL, data tables, and Recharts visualizations.",
      characteristics: [
        {
          title: "Multi-Round Tool Calling",
          desc: "Powered by Groq (llama-3.3-70b-versatile) with up to 8 completion rounds per turn to inspect tables, sample rows, and refine queries.",
        },
        {
          title: "AST-Level SQL Safety",
          desc: "Every generated SQL query is parsed with sqlglot to restrict operations to safe analytics statements, strip vendor comments, and reject writes.",
        },
        {
          title: "Auth & Live DB Manager",
          desc: "HMAC-SHA256 user authentication, saved database history, dynamic PostgreSQL/MySQL/SQLite connections, and image/file chat attachments.",
        },
      ],
      highlightedProblem:
        "How can non-technical users query live relational databases in plain English without exposing the database to destructive SQL or unverified LLM hallucinations?",
      roleScope: [
        {
          id: "01",
          title: "FastAPI Agent & Auth",
          desc: "Engineered the Groq tool-calling loop, HMAC-SHA256 auth, saved DB persistence, and BoundedSemaphore(4) concurrency guard.",
        },
        {
          id: "02",
          title: "AST & Read-Only Safety",
          desc: "Built sqlglot AST validation and read-only SQLAlchemy connection wrappers with 5-second execution timeouts and 100-row caps.",
        },
        {
          id: "03",
          title: "React 18 + Recharts UI",
          desc: "Created the React + Vite + Tailwind frontend with AuthPage, ConnectDbModal, SchemaModal, ResultTable, and ResultChart switching.",
        },
      ],
    },
    problem: {
      question:
        "How do you turn natural language questions into trustworthy, read-only SQL analytics?",
      approachHeading: "Schema-grounded tool calling with deterministic AST guardrails",
      approachDetail:
        "Instead of generating blind SQL in one shot, the agent uses structured tools to list allowlisted tables, inspect sample rows, and validate every statement through sqlglot before execution.",
      challenges: [
        {
          id: "01",
          title: "Write & Injection Prevention",
          desc: "Regex keyword filters are brittle; full AST parsing via sqlglot ensures only read-only analytical SELECT queries execute.",
        },
        {
          id: "02",
          title: "Conversational Follow-Ups",
          desc: "Follow-up questions like 'Only show customers from Tamil Nadu' require retaining structured context across turns.",
        },
        {
          id: "03",
          title: "Timeout & Payload Control",
          desc: "Unbounded result sets can overwhelm both the LLM context window and browser UI, requiring 100-row caps and 5s deadlines.",
        },
      ],
      users: [
        "Business analysts exploring retail and revenue data without writing SQL",
        "Developers needing an auditable, safe Text-to-SQL reference architecture",
        "Teams running self-hosted analytics over SQLite, PostgreSQL, or MySQL",
      ],
      keyChallenges: [
        "Parsing and validating arbitrary LLM-generated SQL before execution",
        "Supporting multi-dialect SQL across SQLite, PostgreSQL, and MySQL",
        "Rendering query results dynamically as both tables and Recharts charts",
      ],
    },
    architecture: {
      heading: "System Architecture & Workflow",
      subheading:
        "FastAPI backend orchestrating Groq tool-calling, sqlglot AST validation, and read-only SQLAlchemy execution.",
      phases: [
        {
          id: "01",
          title: "Schema & Context",
          desc: "app/agent.py sends the user question, conversation history, SQL dialect, and three tool definitions to Groq.",
        },
        {
          id: "02",
          title: "AST Validation",
          desc: "app/safety.py parses the statement tree with sqlglot, allowing analytics operations and blocking writes.",
        },
        {
          id: "03",
          title: "Read-Only Execution",
          desc: "app/db.py executes validated SQL on read-only connections with a 5-second timeout and 100-row cap.",
        },
      ],
      steps: [
        {
          step: "01",
          title: "Question Intake",
          desc: "User submits a natural language question in the React UI, proxied to FastAPI.",
        },
        {
          step: "02",
          title: "Tool Dispatch",
          desc: "Groq requests table listings, schema reflection with 3 sample rows, or SQL execution.",
        },
        {
          step: "03",
          title: "Safety Gate",
          desc: "sqlglot inspects the parsed SQL AST and rejects any non-read-only or disallowed operations.",
        },
        {
          step: "04",
          title: "Visualization",
          desc: "FastAPI returns the final answer, executed SQL statements, and rows for table/Recharts rendering.",
        },
      ],
    },
    implementation: {
      heading: "Core Engineering Pillars",
      subheading:
        "Built for safety, inspectability, and clean local or Dockerized deployment.",
      pillars: [
        {
          title: "Groq Tool-Calling Agent",
          desc: "Multi-round reasoning loop matching tool calls to deterministic Python functions.",
          points: [
            "Supports up to 8 completion rounds per user turn",
            "Maintains 8 exchanges of session history in memory",
            "Returns both the natural-language answer and exact executed SQL",
          ],
        },
        {
          title: "Read-Only Database Guardrails",
          desc: "Defense-in-depth across SQL parsing and database connection configuration.",
          points: [
            "sqlglot AST inspection restricting statements to analytics queries",
            "SQLite opened with mode=ro and query_only pragma",
            "Read-only transactions and execution deadlines for PostgreSQL and MySQL",
          ],
        },
      ],
    },
    impact: {
      heading: "Key Outcomes & Learnings",
      metrics: [
        { value: "Groq", label: "llama-3.3-70b-versatile" },
        { value: "sqlglot", label: "AST Safety Parser" },
        { value: "100 Rows", label: "Bounded Result Cap" },
      ],
      outcomes: [
        "Full-stack Text-to-SQL workspace with inspectable SQL and Recharts visualizations",
        "Zero write-statement exposure via sqlglot AST validation and read-only DB modes",
        "Single-command Docker Compose deployment serving compiled React + FastAPI",
      ],
      learnings: [
        {
          title: "AST Parsing Beats Regex",
          desc: "Validating the parsed SQL syntax tree with sqlglot eliminates entire classes of bypasses that simple string checks miss.",
        },
        {
          title: "Transparency Builds Trust",
          desc: "Always showing the generated SQL alongside the answer lets users verify the logic immediately.",
        },
      ],
    },
    nextProject: {
      slug: "fake-news-detector",
      title: "AI News Verification System",
      category: "Applied AI · Vector RAG",
    },
  },

  "fake-news-detector": {
    slug: "fake-news-detector",
    number: "02",
    tag: "APPLIED AI · VECTOR RAG VERIFICATION",
    category: "Applied AI · Vector RAG",
    year: "2025–26",
    domain: "NLP / Fact Verification",
    title: "AI News Verification System — Vector RAG Fact-Checking",
    subtitle:
      "An LLM + Vector RAG evidence verification system that verifies news URLs and viral claims against real-time reporting from global and regional news sources.",
    role: "AI & Full-Stack Engineer",
    duration: "2025–26",
    status: "Open Source · GitHub",
    repoUrl: "https://github.com/jaiyan-th/AI-Powered-Fake-News-Detecter",
    image: "/images/projects/fake-news-detector.jpg",
    imagePosition: "50% 50%",
    imageCaption: "Claim decomposition, semantic retrieval, and evidence-grounded verdict synthesis.",
    stack: [
      "Python",
      "FastAPI",
      "FastEmbed",
      "Groq",
      "NewsAPI",
      "SerpAPI",
      "Vector RAG",
    ],
    context: {
      title: "What is the AI News Verification System?",
      description:
        "VerifyNews automates multi-source fact-checking without relying on static supervised classifiers. It ingests a news URL or pasted claim, extracts verifiable sub-claims via Groq LLM, retrieves real-time reporting from NewsAPI and Google News, deduplicates syndicated wire stories, and indexes evidence with FastEmbed (BAAI/bge-small-en-v1.5) for semantic retrieval and stance-based verdict synthesis.",
      characteristics: [
        {
          title: "Live Multi-Source Retrieval",
          desc: "Queries NewsAPI and Google News (SerpAPI or RSS) using multi-angle search queries generated from the claim.",
        },
        {
          title: "384-Dim FastEmbed Vector RAG",
          desc: "Embeds deduplicated evidence into an in-memory semantic vector index using BAAI/bge-small-en-v1.5 for top-k retrieval.",
        },
        {
          title: "Stance & Verdict Synthesis",
          desc: "Evaluates each source as SUPPORT, CONTRADICT, or NEUTRAL before synthesizing REAL, FALSE, MISLEADING, or UNVERIFIED.",
        },
      ],
      highlightedProblem:
        "Static fake-news classifiers fail on breaking news and cannot explain why a claim is true or false. Users need live, multi-source evidence with transparent stance attribution.",
      roleScope: [
        {
          id: "01",
          title: "Claim & Query Pipeline",
          desc: "Built URL article extraction (newspaper3k + bs4) and Groq-powered claim and query generation.",
        },
        {
          id: "02",
          title: "Semantic RAG Index",
          desc: "Implemented wire deduplication and in-memory FastEmbed cosine similarity search.",
        },
        {
          id: "03",
          title: "Verdict Engine & UI",
          desc: "Designed the FastAPI /api/v1/verify endpoint and interactive single-page verification UI.",
        },
      ],
    },
    problem: {
      question:
        "How do you verify breaking news claims in real time without relying on stale training data?",
      approachHeading: "Retrieve live reporting first, then reason over deduplicated evidence",
      approachDetail:
        "Instead of asking an LLM what it remembers, the pipeline extracts core claims, fetches fresh reporting across multiple outlets, deduplicates syndicated copies, and scores stance over top-k semantic chunks.",
      challenges: [
        {
          id: "01",
          title: "Syndicated Wire Duplicates",
          desc: "Multiple outlets often republish the same wire story, which can skew naive source counts unless deduplicated.",
        },
        {
          id: "02",
          title: "Nuance & Partial Truths",
          desc: "Many viral claims mix real facts with outdated dates or exaggerated numbers, requiring a dedicated MISLEADING verdict.",
        },
        {
          id: "03",
          title: "Insufficient Evidence Handling",
          desc: "When retrieved reporting is sparse or neutral, the system must surface UNVERIFIED rather than guessing.",
        },
      ],
      users: [
        "Readers checking viral social media claims and forwarded news links",
        "Journalists and researchers cross-referencing breaking coverage across outlets",
        "Developers exploring FastEmbed + Groq Vector RAG architectures",
      ],
      keyChallenges: [
        "Extracting clean article text from diverse news URLs",
        "Deduplicating syndicated stories across publishers",
        "Calibrating 4-way verdicts (REAL, FALSE, MISLEADING, UNVERIFIED)",
      ],
    },
    architecture: {
      heading: "System Architecture & Workflow",
      subheading:
        "End-to-end FastAPI pipeline from URL/text intake to semantic retrieval and stance synthesis.",
      phases: [
        {
          id: "01",
          title: "Extraction & Queries",
          desc: "Extracts article text (newspaper3k + bs4) and generates 3–5 targeted search queries via Groq.",
        },
        {
          id: "02",
          title: "Retrieval & FastEmbed",
          desc: "Fetches NewsAPI & Google News results, deduplicates wire stories, and indexes 384-dim FastEmbed vectors.",
        },
        {
          id: "03",
          title: "Stance & Verdict",
          desc: "Evaluates per-source stance (SUPPORT / CONTRADICT / NEUTRAL) and synthesizes the final verdict.",
        },
      ],
      steps: [
        {
          step: "01",
          title: "Input Ingestion",
          desc: "Accepts a news article URL or pasted text claim at /api/v1/verify.",
        },
        {
          step: "02",
          title: "Claim Decomposition",
          desc: "Groq LLM extracts primary claims, sub-claims, and named entities.",
        },
        {
          step: "03",
          title: "Vector Indexing",
          desc: "Deduplicated articles are embedded with FastEmbed (BAAI/bge-small-en-v1.5) for top-k cosine retrieval.",
        },
        {
          step: "04",
          title: "Transparent Verdict",
          desc: "Synthesizes REAL, FALSE, MISLEADING, or UNVERIFIED with cited evidence snippets.",
        },
      ],
    },
    implementation: {
      heading: "Core Engineering Pillars",
      subheading:
        "Designed for speed, source diversity, and explainable verification.",
      pillars: [
        {
          title: "Multi-Source News Retrieval",
          desc: "Combines NewsAPI and Google News (SerpAPI / RSS) with source normalization.",
          points: [
            "Generates 3–5 targeted search queries per claim",
            "Normalizes and deduplicates cross-publisher syndicated wire stories",
            "Extracts clean article bodies from URLs with newspaper3k and BeautifulSoup",
          ],
        },
        {
          title: "FastEmbed Semantic RAG",
          desc: "Lightweight, fast 384-dimensional dense vector retrieval in Python.",
          points: [
            "Uses BAAI/bge-small-en-v1.5 via FastEmbed with in-memory cosine similarity",
            "Retrieves top-k relevant passages for stance analysis",
            "Produces transparent evidence snippets and confidence breakdowns",
          ],
        },
      ],
    },
    impact: {
      heading: "Key Outcomes & Learnings",
      metrics: [
        { value: "384-dim", label: "FastEmbed Vectors" },
        { value: "4 Verdicts", label: "REAL / FALSE / MISLEADING / UNVERIFIED" },
        { value: "FastAPI", label: "Async Verification API" },
      ],
      outcomes: [
        "Real-time claim verification grounded in live NewsAPI and Google News reporting",
        "Transparent stance breakdown per source instead of opaque black-box scores",
        "Clean single-page UI backed by FastAPI and Groq inference",
      ],
      learnings: [
        {
          title: "Deduplication Matters",
          desc: "Filtering syndicated wire copies prevents a single press release from masquerading as independent consensus.",
        },
        {
          title: "Explicit Uncertainty",
          desc: "Supporting MISLEADING and UNVERIFIED verdicts makes the system honest when evidence is partial or missing.",
        },
      ],
    },
    nextProject: {
      slug: "smarthire-ai",
      title: "SmartHire AI",
      category: "Applied AI · Full-Stack",
    },
  },

  "smarthire-ai": {
    slug: "smarthire-ai",
    number: "03",
    tag: "APPLIED AI · INTERVIEW & ASSESSMENT PLATFORM",
    category: "Applied AI · Full-Stack",
    year: "2025–26",
    domain: "Talent Intelligence / EdTech",
    title: "SmartHire AI — Mock Interview & Assessment Platform",
    subtitle:
      "A production-grade AI interview preparation and candidate assessment platform with a React 19 + TypeScript + Three.js studio, Django 5.2 + Celery backend, client-side webcam vision telemetry, and a 4-pillar scoring engine.",
    role: "Full-Stack & AI Engineer",
    duration: "2025–26",
    status: "Open Source · GitHub",
    repoUrl: "https://github.com/jaiyan-th/SmartHire-AI",
    image: "/images/projects/smarthire-ai.jpg",
    imagePosition: "42% 34%",
    imageCaption: "Candidate assessment workflow combining structured scoring and skill evaluation.",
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
    context: {
      title: "What is SmartHire AI?",
      description:
        "SmartHire AI is a full-stack interview preparation and candidate assessment platform built for students, job seekers, university career cells, and recruitment teams. It pairs a React 19 + TypeScript + Three.js SPA with a Django 5.2 LTS + DRF + Celery backend, unifying Technical, HR, Behavioral (STAR), and Quantitative mock interviews with async ATS resume parsing, client-side webcam vision telemetry, an AI mentor chatbot, recruiter benchmarking, and ReportLab PDF dossiers.",
      characteristics: [
        {
          title: "React 19 + Three.js Studio",
          desc: "11-route TypeScript SPA with Framer Motion, GSAP, Recharts, 3D WebGL visuals (HeroIntelligenceSphere, StudioAIOrb), and a persistent AI Mentor Chatbot.",
        },
        {
          title: "Client-Side Vision Telemetry",
          desc: "LiveVisionTracker analyzes webcam frames locally in the browser for eye-contact %, attention, and behavioral expression alongside WPM speech cadence.",
        },
        {
          title: "Deterministic 4-Pillar Scoring",
          desc: "Combines Communication (30%), Confidence (25%), Technical Relevance (30%), and Professionalism (15%) with Pydantic-validated AI critiques.",
        },
      ],
      highlightedProblem:
        "Job seekers and recruitment teams lack a unified platform that connects resume-to-JD alignment, privacy-preserving live interview telemetry, and auditable multi-pillar candidate scoring.",
      roleScope: [
        {
          id: "01",
          title: "Django 5.2 + Celery Backend",
          desc: "Architected modular DRF APIs (SimpleJWT, drf-spectacular OpenAPI), Celery + Redis async resume workers, PostgreSQL/SQLite persistence, and 3-role RBAC.",
        },
        {
          id: "02",
          title: "Multi-Provider AI Layer",
          desc: "Built AIProviderService supporting Groq (Llama-3.3-70B / 3.1-8B failover), Gemini, OpenAI, and Ollama with prompt-injection filtering and token/cost logging.",
        },
        {
          id: "03",
          title: "React 19 + Telemetry UI",
          desc: "Built the React 19 + TypeScript + Tailwind SPA with LiveVisionTracker webcam analysis, Recharts insights, recruiter benchmarking, and ReportLab PDF dossiers.",
        },
      ],
    },
    problem: {
      question:
        "How do you deliver realistic mock interviews and consistent candidate assessments at scale?",
      approachHeading: "Combine multi-provider AI orchestration with deterministic weighted scoring",
      approachDetail:
        "Use Pydantic-validated LLM services for interview generation, ATS extraction, and mentor chat, pair them with browser-local vision and speech telemetry, and compute final scores deterministically across four weighted pillars.",
      challenges: [
        {
          id: "01",
          title: "Scoring Consistency",
          desc: "Raw LLM grades can drift across sessions; a deterministic 4-pillar formula with Pydantic-validated critiques keeps evaluations consistent and auditable.",
        },
        {
          id: "02",
          title: "Privacy-Preserving Telemetry",
          desc: "Streaming raw webcam video to servers adds latency and privacy risk; LiveVisionTracker computes gaze and attention metrics locally on HTML5 canvas.",
        },
        {
          id: "03",
          title: "Async Resume Processing",
          desc: "Parsing PDF/DOCX resumes and running LLM gap analysis synchronously blocks requests; Celery + Redis background jobs keep the API responsive.",
        },
      ],
      users: [
        "Students and job seekers practicing Technical, HR, and STAR behavioral interviews",
        "University career cells and recruiters benchmarking candidate rosters",
        "Administrators monitoring connection pools, AI usage costs, and model controls",
      ],
      keyChallenges: [
        "Integrating PyPDF2 and python-docx resume parsing with async Celery workers",
        "Running real-time webcam gaze stability and speaking cadence (WPM) in the browser",
        "Generating verifiable ReportLab PDF dossiers and enforcing 3-role RBAC boundaries",
      ],
    },
    architecture: {
      heading: "System Architecture & Workflow",
      subheading:
        "React 19 + TypeScript SPA communicating with a Django 5.2 LTS + DRF + Celery/Redis backend.",
      phases: [
        {
          id: "01",
          title: "Async ATS & Intake",
          desc: "Celery workers parse PDF/DOCX resumes with PyPDF2/python-docx and compute job description skill alignment.",
        },
        {
          id: "02",
          title: "Live Interview Studio",
          desc: "React 19 + Three.js studio runs multi-discipline AI interviews with browser-local LiveVisionTracker and Web Speech cadence tracking.",
        },
        {
          id: "03",
          title: "Scoring & Dossiers",
          desc: "Computes the deterministic 4-pillar score and exports verifiable ReportLab PDF dossiers for recruiter benchmarking.",
        },
      ],
      steps: [
        {
          step: "01",
          title: "Role Auth & OAuth",
          desc: "SimpleJWT authentication (plus Google/GitHub OAuth) with Candidate, Recruiter, and Admin RBAC.",
        },
        {
          step: "02",
          title: "Async Resume ATS",
          desc: "Extracts skills via Celery background tasks and generates a 4-week growth roadmap.",
        },
        {
          step: "03",
          title: "Interview Studio & Vision",
          desc: "Conducts adaptive Q&A via Groq/Gemini/OpenAI while measuring WPM and local webcam eye-contact.",
        },
        {
          step: "04",
          title: "Insights & Recruiter Portal",
          desc: "Visualizes Recharts progression, AI Mentor chat history, candidate rosters, and ReportLab PDF dossiers.",
        },
      ],
    },
    implementation: {
      heading: "Core Engineering Pillars",
      subheading:
        "Engineered with React 19, TypeScript, Django 5.2 LTS, Celery, and Dockerized CI/CD.",
      pillars: [
        {
          title: "4-Pillar Scoring & Multi-Provider AI",
          desc: "Structured evaluation combining async ATS alignment, domain answers, and delivery telemetry.",
          points: [
            "Weighted formula: Communication (30%), Confidence (25%), Technical (30%), Professionalism (15%)",
            "AIProviderService with Groq, Gemini, OpenAI, Ollama, prompt-injection sanitization, and usage logging",
            "ReportLab PDF dossier exports with verification codes and Swagger/OpenAPI docs",
          ],
        },
        {
          title: "React 19 Studio, Recruiter & Admin Governance",
          desc: "Full-featured TypeScript SPA and dedicated portals backed by 7 backend test suites and Playwright E2E.",
          points: [
            "Client-side LiveVisionTracker, Three.js AI orbs, and persistent AI Mentor Chatbot",
            "Recruiter candidate roster filtering, benchmarking, and template builder",
            "Admin diagnostics console, PostgreSQL + Redis + Celery, and GitHub Actions CI/CD",
          ],
        },
      ],
    },
    impact: {
      heading: "Key Outcomes & Learnings",
      metrics: [
        { value: "4-Pillar", label: "Deterministic Scoring" },
        { value: "React 19", label: "TypeScript + Three.js SPA" },
        { value: "Django 5.2", label: "DRF + Celery Backend" },
      ],
      outcomes: [
        "Unified interview prep, ATS analysis, and recruiter assessment in one platform",
        "Deterministic scoring formula making AI-assisted evaluations auditable",
        "Dockerized deployment with GitHub Actions CI pipeline",
      ],
      learnings: [
        {
          title: "Deterministic Weights Over Raw Scores",
          desc: "Separating rubric extraction from a fixed mathematical weighting formula makes candidate comparisons fair and repeatable.",
        },
        {
          title: "Role-Based Architecture",
          desc: "Designing clean RBAC boundaries early kept Candidate, Recruiter, and Admin workflows modular and maintainable.",
        },
      ],
    },
    nextProject: {
      slug: "delhi-citizen-connect",
      title: "Delhi Citizen Connect — AI Civic Grievance Portal",
      category: "Applied AI · Civic Tech",
    },
  },
  "delhi-citizen-connect": {
    slug: "delhi-citizen-connect",
    number: "04",
    tag: "CIVIC TECH · MICROSERVICES",
    category: "Applied AI · Civic Tech",
    year: "2026",
    domain: "Civic Governance · Polyglot AI Microservices",
    title: "Delhi Citizen Connect — AI Civic Grievance Portal",
    subtitle:
      "AI-powered public grievance portal for NCT of Delhi automating multilingual translation, NLP triage, ResNet50 + OpenCV image analysis, semantic duplicate detection, and department routing.",
    role: "Full-Stack & AI Microservices Architect",
    duration: "2026",
    status: "Live Demo & Open Source",
    liveUrl: "https://online-public-grievence-portal.vercel.app/",
    repoUrl: "https://github.com/jaiyan-th/Delhi-Citizen-Connect",
    image: "/images/projects/delhi-citizen-connect.jpg",
    imagePosition: "50% 26%",
    imageCaption: "Civic grievance triage platform routing reports across NCT of Delhi departments.",
    stack: [
      "React 18",
      "Spring Boot 3.2",
      "Java 17",
      "MySQL",
      "Python Flask",
      "PyTorch ResNet50",
      "OpenCV",
      "Transformers",
      "Sentence-Transformers",
      "Leaflet",
      "Recharts",
      "JWT + OAuth",
    ],
    context: {
      title: "Automating Public Grievance Triage at City Scale",
      description:
        "Citizens reporting civic issues (potholes, garbage, water leakage, broken streetlights) often face manual routing delays and duplicate tickets. Delhi Citizen Connect replaces manual triage with an automated polyglot pipeline.",
      characteristics: [
        {
          title: "Polyglot Microservices",
          desc: "React 18 + Vite frontend, Spring Boot 3.2.3 REST API with MySQL 8, and a dedicated Python Flask AI service.",
        },
        {
          title: "Two-Layer Computer Vision",
          desc: "Combines OpenCV HSV color/edge heuristics with PyTorch ResNet50 to classify uploaded civic issue photos.",
        },
        {
          title: "Multilingual & Geospatial",
          desc: "Translates regional-language complaints (e.g., Hindi) and clusters nearby duplicates using Sentence-Transformers.",
        },
      ],
      highlightedProblem:
        "Manual complaint triage bottlenecks municipal departments, drops regional-language reports, and floods queues with duplicate submissions for the same street-level incident.",
      roleScope: [
        {
          id: "01",
          title: "Spring Boot Core API",
          desc: "Built Java 17 / Spring Boot 3.2.3 REST endpoints with Spring Security, JWT, Google OAuth, JPA, and MySQL schema.",
        },
        {
          id: "02",
          title: "Python AI Microservice",
          desc: "Engineered Flask endpoints for NLP categorization, priority scoring, ResNet50 + OpenCV vision, translation, and similarity.",
        },
        {
          id: "03",
          title: "Interactive Civic UI",
          desc: "Developed React 18 dashboards with Leaflet complaint heatmaps, Recharts department analytics, and live status tracking.",
        },
      ],
    },
    problem: {
      question:
        "How can a civic portal automatically translate, verify, deduplicate, and route multimodal citizen complaints to the right Delhi department without manual triage?",
      approachHeading: "Decoupled Spring Boot Core + Python AI Microservice",
      approachDetail:
        "Keep transactional auth, RBAC, and MySQL persistence in Spring Boot while delegating NLP, Computer Vision, and semantic similarity to a containerized Flask AI service.",
      challenges: [
        {
          id: "01",
          title: "Multimodal Noise",
          desc: "Citizen-uploaded photos vary widely in lighting and angle, making single-model image classification brittle.",
        },
        {
          id: "02",
          title: "Duplicate Flooding",
          desc: "Multiple residents often report the same pothole or outage with different wording in the same neighborhood.",
        },
        {
          id: "03",
          title: "Language Barriers",
          desc: "Complaints submitted in regional languages like Hindi need accurate translation before downstream NLP classification.",
        },
      ],
      users: ["Delhi Citizens", "Department Officers (MCD, DJB, BSES, PWD)", "Civic Administrators"],
      keyChallenges: [
        "Combining OpenCV heuristics with PyTorch ResNet50 for reliable issue detection",
        "Detecting semantic + geospatial duplicates with Sentence-Transformers",
        "Securing citizen & admin portals with JWT and Google OAuth",
      ],
    },
    architecture: {
      heading: "System Architecture & Data Flow",
      subheading: "Three-tier polyglot pipeline from citizen submission to department resolution",
      phases: [
        {
          id: "01",
          title: "Intake & Translation",
          desc: "React 18 UI captures text, photos, and GPS coordinates; Deep Translator normalizes regional text to English.",
        },
        {
          id: "02",
          title: "AI Triage & Vision",
          desc: "Flask AI service runs Transformers NLP for category/priority and OpenCV + ResNet50 for image verification.",
        },
        {
          id: "03",
          title: "Deduplication & Routing",
          desc: "Sentence-Transformers checks nearby complaints for duplicates before Spring Boot routes to MCD, DJB, BSES, PWD, or Police.",
        },
      ],
      steps: [
        {
          step: "01",
          title: "Citizen Submission",
          desc: "User files grievance with text/voice, photo, and map pin via React 18 + Leaflet.",
        },
        {
          step: "02",
          title: "Spring Boot Gateway",
          desc: "Validates JWT/OAuth session, persists initial record in MySQL, and dispatches to Flask AI.",
        },
        {
          step: "03",
          title: "AI Enrichment",
          desc: "Flask service returns translated text, civic category, CRITICAL–LOW priority, CV tags, and similarity score.",
        },
        {
          step: "04",
          title: "Heatmap & Resolution",
          desc: "Complaint routes to the target authority and updates live Leaflet heatmaps and Recharts transparency metrics.",
        },
      ],
    },
    implementation: {
      heading: "Core Engineering Pillars",
      subheading: "Production microservices bridging Java enterprise backends and Python AI",
      pillars: [
        {
          title: "Python Flask AI Microservice",
          desc: "Dedicated inference service exposing /ai/categorize, /ai/priority, /ai/analyze-image, /ai/translate, and /ai/similarity.",
          points: [
            "HuggingFace Transformers + keyword heuristics for civic category & CRITICAL–LOW urgency",
            "Two-layer Computer Vision combining OpenCV HSV/edge analysis with PyTorch ResNet50",
            "Sentence-Transformers embeddings paired with geospatial coordinates for duplicate detection",
          ],
        },
        {
          title: "Spring Boot 3.2 + React 18 Platform",
          desc: "Role-based civic platform with geospatial visualization and transparency analytics.",
          points: [
            "Spring Boot 3.2.3 (Java 17, Data JPA, Security, Mail, WebFlux) backed by MySQL 8",
            "JWT + Google OAuth authentication for citizens, department officers, and admins",
            "Leaflet + leaflet.heat complaint heatmaps and Recharts department performance charts",
          ],
        },
      ],
    },
    impact: {
      heading: "Key Outcomes & Learnings",
      metrics: [
        { value: "3-Tier", label: "Polyglot Microservices" },
        { value: "ResNet50", label: "+ OpenCV Vision" },
        { value: "5+ Depts", label: "Automated Routing" },
      ],
      outcomes: [
        "End-to-end automated triage replacing manual civic complaint sorting",
        "Live deployed frontend on Vercel backed by modular Spring Boot & Flask services",
        "Transparent public analytics and geospatial heatmaps across Delhi wards",
      ],
      learnings: [
        {
          title: "Polyglot Service Boundaries",
          desc: "Keeping Java Spring Boot for transactional APIs and Python Flask for PyTorch/Transformers inference plays to each ecosystem's strengths.",
        },
        {
          title: "Two-Layer Vision Reliability",
          desc: "Pairing fast OpenCV color/edge heuristics with ResNet50 handles noisy real-world civic photos better than either approach alone.",
        },
      ],
    },
    nextProject: {
      slug: "sql-query-agent",
      title: "SQL Query Agent",
      category: "Applied AI · Text-to-SQL",
    },
  },
};

// Keep internship aliases pointing to smarthire-ai for Experience section links
CASE_STUDIES["infosys-springboard-internship"] = CASE_STUDIES["smarthire-ai"];
CASE_STUDIES["internship"] = CASE_STUDIES["smarthire-ai"];
