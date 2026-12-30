export default function StorySection() {
  return (
    <section
      className="story"
      data-module="ground"
      data-ground="dark"
      data-trigger=".philosophy__grid"
      data-start="top 8%"
      data-end="top -42%"
      aria-labelledby="story-title"
    >
      <div className="container story__intro">
        <p className="label-caps" data-module="reveal" data-reveal="lines">
          Our story
        </p>
        <h2 className="story__heading t-2xl" id="story-title" data-module="reveal" data-delay="0.1">
          How we got here
        </h2>
      </div>
      <hr className="about-rule story__rule" aria-hidden="true" data-module="draw-line" />
      <div data-module="story-timeline">
        <div className="story__steps" data-ref="steps" />
      </div>
      <hr className="about-rule story__end" aria-hidden="true" />
    </section>
  );
}
