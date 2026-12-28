import DirectorSection from "@/components/about/sections/DirectorSection";
import DirectorSection2 from "@/components/about/sections/DirectorSection2";

export default function DirectorsSection() {
  return (
    <section className="directors on-dark" aria-labelledby="team-title">
      <div className="container directors__head">
        <p className="label-caps" data-module="reveal" data-reveal="lines">
          Our team
        </p>
        <h2 className="directors__title t-2xl" id="team-title" data-module="reveal" data-delay="0.1">
          Local expertise, one
          <br />
          point of accountability.
        </h2>
      </div>
      <hr
        className="about-rule"
        aria-hidden="true"
        data-module="draw-line"
        data-trigger=".directors__head"
        data-start="bottom 100%"
        data-end="center 55%"
      />
      <div className="container directors__grid">
        <DirectorSection />
        <DirectorSection2 />
      </div>
    </section>
  );
}
