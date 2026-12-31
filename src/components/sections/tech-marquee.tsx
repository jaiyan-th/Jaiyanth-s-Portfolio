"use client";

const CAPABILITIES = [
  "Applied AI Engineering",
  "RAG Architecture",
  "Groq Tool-Calling Agents",
  "sqlglot AST Guardrails",
  "FastAPI & Django 5.2",
  "Next.js & TypeScript",
  "PostgreSQL & Vector Search",
  "Spring Boot Microservices",
];

const BULLET_COLORS = ["#FFD13B", "#4ADE80", "#38BDF8", "#FF4D4D", "#EDE9FE"];

export function TechMarquee() {
  const track = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <div
      aria-label="Core engineering capabilities"
      className="relative w-full bg-[#6C47FF] border-y-2 border-[#111111] py-4 overflow-hidden select-none z-20"
    >
      <div className="animate-folio-ticker items-center whitespace-nowrap">
        {track.map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-5 sm:gap-6 px-3 sm:px-4">
            <span className="font-sans font-bold text-[14px] sm:text-[15.5px] text-white tracking-wide uppercase">
              {item}
            </span>
            <span
              style={{ backgroundColor: BULLET_COLORS[idx % BULLET_COLORS.length] }}
              className="inline-flex items-center justify-center w-6 h-6 rounded-full border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] shrink-0"
              aria-hidden="true"
            >
              <span className="text-[11px] leading-none text-[#111111]">☻</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
