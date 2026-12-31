import type { Metadata } from "next";
import { FloatingNav } from "@/components/layout/floating-nav";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/effects/smooth-scroll";

export const metadata: Metadata = {
  title: "About",
  description:
    "Applied AI & Full-Stack Engineer based in Karur, Tamil Nadu. Engineering grounded RAG pipelines, AST-safe SQL agents, and full-stack products.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#111110]">
      <SmoothScroll />
      <FloatingNav />

      <main className="pt-16 sm:pt-20 overflow-x-clip">
        <About headingLevel="h1" />
        <Experience />
      </main>

      <Footer />
    </div>
  );
}
