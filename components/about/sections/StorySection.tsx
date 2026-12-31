export default function StorySection() {
  return (
    <section
      className="story relative"
      data-module="ground"
      data-ground="dark"
      data-trigger=".philosophy__grid"
      data-start="top 8%"
      data-end="top -42%"
      aria-labelledby="story-title"
    >
      <div className="grid justify-items-center gap-6 mx-auto w-full max-w-400 px-gutter pt-section-tight pb-24 text-center text-ink">
        <p className="leading-[1.28] uppercase" data-module="reveal" data-reveal="lines">
          Our story
        </p>
        <h2 className="text-fluid-2xl font-normal leading-[1.2] tracking-display" id="story-title" data-module="reveal" data-delay="0.1">
          How we got here
        </h2>
      </div>
      <hr className="h-px w-full bg-cream/35" aria-hidden="true" data-module="draw-line" />
      <div data-module="story-timeline">
        <div className="story__steps relative grid gap-y-[clamp(10rem,22vw,20rem)] pt-[clamp(4rem,7.4vw,6.75rem)] max-lg:gap-y-36 max-lg:mx-gutter max-lg:pl-10 max-lg:border-l max-lg:border-(--story-line)" data-ref="steps" />
      </div>
      <hr className="h-px w-full bg-cream/35" aria-hidden="true" />
    </section>
  );
}
