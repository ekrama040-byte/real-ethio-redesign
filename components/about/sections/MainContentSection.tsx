import HeroSection from "@/components/about/sections/HeroSection";
import IntroSection from "@/components/about/sections/IntroSection";
import PhilosophySection from "@/components/about/sections/PhilosophySection";
import StorySection from "@/components/about/sections/StorySection";
import DirectorsSection from "@/components/about/sections/DirectorsSection";
import LatestSection from "@/components/about/sections/LatestSection";

export default function MainContentSection() {
  return (
    <main id="main">
      <HeroSection />
      <IntroSection />
      <PhilosophySection />
      <div className="relative text-ink">
        <StorySection />
        <DirectorsSection />
      </div>
      <LatestSection />
    </main>
  );
}
