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
import { getProjectTheme, renderProjectTitle } from "@/lib/project-theme";
import { ArrowUpRight, Github } from "lucide-react";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected engineering work across applied AI, RAG systems, and full-stack architectures.",
};

export default function WorkIndexPage() {
  const projects = Array.from(
    new Map(Object.values(CASE_STUDIES).map((item) => [item.slug, item])).values()
  );

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#111111] selection:bg-[#6C47FF] selection:text-white">
      <SmoothScroll />
      <CustomCursor />
      <FloatingNav />

      <main className="pt-28 sm:pt-36 pb-16 overflow-x-clip">
        <div className="site-container">
          {/* Work Page Header */}
          <div className="mb-10 sm:mb-12 space-y-3">
            <EyebrowPill accent="SELECTED WORK" text="2024–26" />
            <h1 className="font-sans font-extrabold text-[clamp(32px,4.8vw,62px)] text-[#111111] leading-[1.04] tracking-[-0.032em] max-w-4xl text-balance">
              Selected work across{" "}
              <em className="font-serif-italic italic font-normal text-[#6C47FF]">applied AI</em>, RAG
              systems, and{" "}
              <em className="font-serif-italic italic font-normal text-[#6C47FF]">full-stack</em>{" "}
              products
            </h1>
            <p className="lead-intro font-sans text-base sm:text-lg text-[#2C2C2C] leading-relaxed max-w-[62ch]">
              Engineered systems built for correctness, low latency, and verifiable data provenance.
            </p>
          </div>

          {/* Cohesive Pastel Neo-Brutalist Project Cards */}
          <div className="space-y-5 mb-12 sm:mb-16">
            {projects.map((item) => {
              const theme = getProjectTheme(item.slug);
              return (
                <article
                  key={item.slug}
                  className={`relative overflow-hidden p-6 sm:p-8 rounded-3xl ${theme.cardBg} border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:shadow-[7px_7px_0px_#111111] hover:-translate-y-0.5 transition-all`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.stripe}`} />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start lg:items-center pt-1">
                    {/* Index Number */}
                    <div className="lg:col-span-1">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111] font-mono text-[11px] font-bold text-[#6C47FF] tracking-[0.06em]">
                        P. {item.number}
                      </span>
                    </div>

                    {/* Title, Summary, Stack */}
                    <div className="lg:col-span-5 min-w-0">
                      <h2 className="font-sans font-bold text-[22px] sm:text-[26px] text-[#111111] leading-[1.15] tracking-[-0.02em] mb-2">
                        <Link
                          href={`/work/${item.slug}`}
                          className="hover:text-[#6C47FF] transition-colors"
                        >
                          {renderProjectTitle(item.slug, item.title)}
                        </Link>
                      </h2>
                      <p className="font-sans text-[14.5px] text-[#2C2C2C] leading-[1.6] mb-3.5 max-w-[60ch]">
                        {item.subtitle}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md bg-white border border-[#111111]/30 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#111111]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Category & Year */}
                    <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-start gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-white border-[1.5px] border-[#111111] font-mono text-[10px] font-bold uppercase tracking-[0.07em] text-[#111111] whitespace-nowrap">
                        {item.category}
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#555555]">
                        {item.year}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="lg:col-span-3 flex items-center lg:justify-end gap-2.5">
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Repository"
                          className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border-2 border-[#111111] shadow-[2.5px_2.5px_0px_#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-all shrink-0"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}

                      <Link
                        href={`/work/${item.slug}`}
                        className="studio-btn-primary whitespace-nowrap shrink-0"
                      >
                        <span>Read Case</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Cohesive Other Projects Card */}
          <div className="mb-12 sm:mb-16 p-6 sm:p-7 rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0px_#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="folio-label text-[#6C47FF] font-bold">Other Projects</span>
              <p className="font-sans text-[14.5px] sm:text-[15px] text-[#2C2C2C]">
                Explore my GitHub for additional full-stack apps, AI experiments, and open-source work.
              </p>
            </div>
            <a
              href="https://github.com/jaiyan-th"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 font-sans text-[13.5px] font-bold transition-all shrink-0 whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              <span>Explore GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <HowIWork />
        <ContactCta />
      </main>

      <Footer />
    </div>
  );
}
