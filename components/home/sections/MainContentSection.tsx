import HeroSection from "@/components/home/sections/HeroSection";
import HeroIntroBand from "@/components/home/sections/HeroIntroBand";
import ProcessSection from "@/components/home/sections/ProcessSection";
import FeaturedProjectsSection from "@/components/home/sections/FeaturedProjectsSection";
import FeaturedSection from "@/components/home/sections/FeaturedSection";
import TeamsSection from "@/components/home/sections/TeamsSection";

export default function MainContentSection() {
  return (
    <main id="main">
      <div className="hero-stage relative z-2 h-[calc(var(--video-scroll)+var(--wipe)-var(--wipe-overlap))] bg-transparent" data-module="hero-stage" data-theme="dark" data-video-seconds="11.958333">
        <HeroSection />
      </div>
      <HeroIntroBand />
      <ProcessSection />
      <FeaturedProjectsSection />
      <FeaturedSection />
      <TeamsSection />
    </main>
  );
}
