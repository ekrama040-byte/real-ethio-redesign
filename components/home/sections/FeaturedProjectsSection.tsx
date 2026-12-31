import ProjectsIntroSection from "@/components/home/sections/ProjectsIntroSection";
import SlideSection from "@/components/home/sections/SlideSection";
import SlideSection2 from "@/components/home/sections/SlideSection2";
import SlideSection3 from "@/components/home/sections/SlideSection3";
import Projects from "@/components/home/layout/Projects";
import NewsletterSection from "@/components/home/sections/NewsletterSection";

export default function FeaturedProjectsSection() {
  return (
    <section
      id="residences"
      className="projects-stage relative mt-[30vh] bg-transparent text-cream max-lg:mt-section lg:mb-[30vh] lg:h-svh lg:overflow-hidden"
      data-module="ground projects"
      data-ground="dark"
      data-theme="dark"
      data-small-start="top bottom"
      data-small-end="top 70%"
      data-pin-container=""
      data-cue-source=""
      data-len-intro="1"
      data-len-grow="1.5"
      data-len-idle="0.6"
      data-len-carousel="1.5"
      data-len-transition="0.6"
      data-len-newsletter="3.2"
      aria-label="Featured projects"
    >
      <ProjectsIntroSection />
      <div className="projects__fade z-4 h-[34vh] bg-linear-[180deg,#0000006b,#0000004d_22%,#00000029,#0000000f_70%,#00000004_88%,#0000] opacity-0 pointer-events-none max-lg:hidden lg:absolute lg:inset-x-0 lg:top-0" data-ref="fade" aria-hidden="true" />
      <div className="lg:absolute lg:inset-0" data-ref="track">
        <div className="projects__slides absolute inset-0 max-lg:relative max-lg:pb-section max-lg:after:absolute max-lg:after:inset-x-0 max-lg:after:bottom-0 max-lg:after:h-40 max-lg:after:bg-linear-[to_bottom,transparent,var(--lv-ground-dark)_55%] max-lg:after:pointer-events-none" data-ref="slides">
          <SlideSection />
          <SlideSection2 />
          <SlideSection3 />
          <Projects />
        </div>
        <NewsletterSection />
      </div>
    </section>
  );
}
