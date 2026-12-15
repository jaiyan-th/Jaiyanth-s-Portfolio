import type { Metadata } from "next";
import Link from "next/link";
import { CASE_STUDIES } from "@/data/case-studies";
import { FloatingNav } from "@/components/layout/floating-nav";
import { HowIWork } from "@/components/sections/how-i-work";
import { ContactCta } from "@/components/sections/contact-cta";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/effects/smooth-scroll";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import { ArrowUpRight, Github } from "lucide-react";

export const metadata: Metadata = {
  title: "Work · Jaiyanth B",
  description:
    "Selected engineering work across applied AI, RAG systems, and full-stack architectures.",
};

const renderProjectTitle = (title: string, slug: string) => {
  if (slug === "sql-query-agent") {
    return (
      <>
        SQL Query Agent — Natural Language to{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">SQL</em>
      </>
    );
  }
  if (slug === "fake-news-detector") {
    return (
      <>
        AI News Verification System — Vector RAG{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">Fact-Checking</em>
      </>
    );
  }
  if (slug === "smarthire-ai") {
    return (
      <>
        SmartHire AI — Mock Interview &amp;{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">Assessment</em>
      </>
    );
  }
  if (slug === "delhi-citizen-connect") {
    return (
      <>
        Delhi Citizen Connect — AI Civic{" "}
        <em className="accent font-serif-italic italic text-accent font-normal">Grievance Portal</em>
      </>
    );
  }
  return title;
};

export default function WorkIndexPage() {
  const projects = Array.from(
    new Map(Object.values(CASE_STUDIES).map((item) => [item.slug, item])).values()
  );

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[#111111] transition-colors selection:bg-[#111111] selection:text-white">
      <SmoothScroll />
      <CustomCursor />
      <FloatingNav />

      <main className="pt-28 sm:pt-36 pb-16 overflow-x-clip">
        <div className="site-container">
          {/* Work Page Header */}
          <div className="mb-8 sm:mb-10 space-y-2.5">
            <EyebrowPill accent="SELECTED WORK" text="2024–26" />
            <h1 className="font-sans font-bold text-fluid-hero text-[#111111] leading-[1.05] tracking-[-0.035em] max-w-4xl">
              Selected work across <em className="accent font-serif-italic italic text-accent font-normal">applied AI</em>, RAG systems, and <em className="accent font-serif-italic italic text-accent font-normal accent-underline">full-stack</em> products
            </h1>
            <p className="lead-intro font-sans text-base sm:text-lg text-[var(--body)] leading-relaxed max-w-[62ch]">
              Engineered systems built for correctness, low latency, and verifiable data provenance.
            </p>
          </div>

          {/* List of Case Studies: tightened 16-20px vertical padding */}
          <div className="divide-y divide-border-line border-t border-b border-border-line mb-12 sm:mb-16">
            {projects.map((item) => (
              <div
                key={item.slug}
                className="group relative py-5 sm:py-6 transition-all duration-300 hover:bg-white px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-xl hover:shadow-md min-h-[64px]"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center">
                  {/* Column 1: Index Number */}
                  <div className="md:col-span-1">
                    <span className="font-mono text-xs text-accent font-medium tracking-[0.08em] uppercase">
                      {item.number}
                    </span>
                  </div>

                  {/* Column 2: Title, Summary, Stack */}
                  <div className="md:col-span-6 transition-transform duration-300 group-hover:translate-x-1.5">
                    <div className="flex items-center gap-3 mb-1.5">
                      <Link
                        href={`/work/${item.slug}`}
                        className="card-title font-sans font-bold text-xl sm:text-2xl text-[#111111] group-hover:text-accent transition-colors tracking-tight leading-snug"
                      >
                        {renderProjectTitle(item.title, item.slug)}
                      </Link>
                    </div>
                    <p className="font-sans text-sm text-[var(--body)] leading-relaxed mb-3 font-normal max-w-[62ch]">
                      {item.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="chip inline-flex items-center px-2.5 py-1 rounded-[4px] bg-[#FAF8F5] text-[#111111] text-[11px] font-mono uppercase tracking-[0.08em] border border-[#111111]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: Category */}
                  <div className="hidden md:block md:col-span-2 font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
                    {item.category}
                  </div>

                  {/* Column 4: Year */}
                  <div className="hidden md:block md:col-span-1 font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted text-right">
                    {item.year}
                  </div>

                  {/* Column 5: Action Link to Detail */}
                  <div className="md:col-span-2 flex items-center justify-start md:justify-end gap-3 pt-2 md:pt-0">
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Repository"
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-border-line text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-all shadow-xs"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}

                    <Link
                      href={`/work/${item.slug}`}
                      className="neo-pill-btn px-5 py-2 font-sans text-xs sm:text-sm font-medium min-h-[44px]"
                    >
                      <span>Read Case</span>
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Explore GitHub for other projects */}
          <div className="mb-12 sm:mb-16 p-6 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#E8472B] font-bold">
                Other Projects
              </span>
              <p className="font-sans text-sm sm:text-base text-[var(--body)]">
                Explore my GitHub for additional full-stack apps, AI experiments, and open-source work.
              </p>
            </div>
            <a
              href="https://github.com/jaiyan-th"
              target="_blank"
              rel="noreferrer"
              className="neo-pill-btn px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] font-bold min-h-[44px] inline-flex items-center gap-2 shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>Explore GitHub for my work</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* How I Work Section */}
        <HowIWork />

        {/* Contact CTA */}
        <ContactCta />
      </main>

      <Footer />
    </div>
  );
}
