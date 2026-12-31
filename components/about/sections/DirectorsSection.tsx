import DirectorSection from "@/components/about/sections/DirectorSection";
import DirectorSection2 from "@/components/about/sections/DirectorSection2";

export default function DirectorsSection() {
  return (
    <section className="pt-[clamp(7rem,11vw,10rem)] pb-[clamp(8rem,20vw,18rem)]" aria-labelledby="team-title">
      <div className="directors__head grid gap-10 mx-auto w-full max-w-400 px-gutter pb-[clamp(3rem,4.6vw,4.25rem)]">
        <p className="leading-[1.28] uppercase" data-module="reveal" data-reveal="lines">
          Our team
        </p>
        <h2 className="text-fluid-2xl font-normal leading-[1.2] tracking-display" id="team-title" data-module="reveal" data-delay="0.1">
          Local expertise, one
          <br />
          point of accountability.
        </h2>
      </div>
      <hr
        className="h-px w-full bg-cream/35"
        aria-hidden="true"
        data-module="draw-line"
        data-trigger=".directors__head"
        data-start="bottom 100%"
        data-end="center 55%"
      />
      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-x-16 mx-auto w-full max-w-400 px-gutter pt-[clamp(3rem,5.4vw,4.75rem)] max-md:grid-cols-1 max-md:gap-y-24">
        <DirectorSection />
        <DirectorSection2 />
      </div>
    </section>
  );
}
