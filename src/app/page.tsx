import { SmoothScroll } from "@/components/effects/smooth-scroll";
import { FloatingNav } from "@/components/layout/floating-nav";
import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { About } from "@/components/sections/about";
import { SelectedWork } from "@/components/sections/selected-work";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/layout/footer";
import { ChapterWave } from "@/components/ui/chapter-wave";
import { ChapterRuler } from "@/components/ui/chapter-ruler";
import { AmbientBg } from "@/components/effects/ambient-bg";

export default function Home() {
  return (
    <div className="relative bg-[#F5F0E6] min-h-screen text-[#111111]">
      <SmoothScroll />
      <AmbientBg />
      <FloatingNav />

      <main id="main" className="relative z-10 w-full overflow-x-clip">
        <Hero />
        <TechMarquee />
        <About />

        {/* Subtle wave bloom marking transition into Selected Work */}
        <ChapterWave
          fromColor="transparent"
          toColor="rgba(235, 229, 216, 0.55)"
          bloomColor="#6C47FF"
          variant="gentle"
        />
        <ChapterWave
          fromColor="rgba(235, 229, 216, 0.55)"
          toColor="transparent"
          bloomColor="#FFD13B"
          variant="tilt"
        />

        <SelectedWork />

        {/* Subtle wave bloom marking transition into Experience */}
        <ChapterWave
          fromColor="transparent"
          toColor="rgba(237, 233, 254, 0.65)"
          bloomColor="#6C47FF"
          variant="arch"
        />
        <ChapterWave
          fromColor="rgba(237, 233, 254, 0.65)"
          toColor="transparent"
          bloomColor="#4DE07C"
          variant="ripple"
        />

        <Experience />
      </main>

      <Footer />
      <ChapterRuler />
    </div>
  );
}
