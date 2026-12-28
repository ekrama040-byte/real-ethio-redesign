import ProjectsIntroSection from "@/components/home/sections/ProjectsIntroSection";
import SlideSection from "@/components/home/sections/SlideSection";
import SlideSection2 from "@/components/home/sections/SlideSection2";
import SlideSection3 from "@/components/home/sections/SlideSection3";
import Projects from "@/components/home/layout/Projects";
import NewsletterSection from "@/components/home/sections/NewsletterSection";

export default function FeaturedProjectsSection() {
  return (
    <section
      className="projects-stage"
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
      <div className="projects__fade" data-ref="fade" aria-hidden="true" />
      <div className="projects__track" data-ref="track">
        <div className="projects__slides" data-ref="slides">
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
