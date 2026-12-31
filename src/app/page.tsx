import { SmoothScroll } from "@/components/effects/smooth-scroll";
import { FloatingNav } from "@/components/layout/floating-nav";
import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { About } from "@/components/sections/about";
import { SelectedWork } from "@/components/sections/selected-work";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/layout/footer";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { FolioSeam } from "@/components/ui/folio-seam";

export default function Home() {
  return (
    <div className="bg-[#F5F0E6] min-h-screen text-[#111111]">
      <SmoothScroll />
      <CustomCursor />
      <FloatingNav />

      <main id="main" className="relative w-full max-w-full overflow-x-clip z-10">
        {/* CH. 00 — Editorial Masthead */}
        <Hero />

        {/* Quiet Capability Ledger Strip */}
        <TechMarquee />

        {/* Seam 00 -> 01 */}
        <FolioSeam from="00" to="01" label="Practice & Philosophy" />

        {/* CH. 01 — About & How I Work */}
        <About />

        {/* Seam 01 -> 02 */}
        <FolioSeam from="01" to="02" label="Selected Work Index" />

        {/* CH. 02 — Curated Project Folios (4 distinct visual compositions) */}
        <SelectedWork />

        {/* Seam 02 -> 03 (consistent warm paper canvas into Experience dossier card) */}
        <FolioSeam from="02" to="03" label="Experience Dossier" />

        {/* CH. 03 — Infosys Springboard Internship Dossier */}
        <Experience />

        {/* Seam 03 -> 04 (returns to archival paper) */}
        <FolioSeam from="03" to="04" label="Closing / Contact" />
      </main>

      {/* CH. 04 — Closing Folio & Direct Contact */}
      <Footer />
    </div>
  );
}
