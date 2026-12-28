export default function IntroSection() {
  return (
    <section
      className="about-intro"
      data-module="handoff"
      data-blur=".about-hero"
      data-cover="true"
      aria-labelledby="intro-title"
    >
      <img
        className="about-intro__branch"
        src="/intro/tree-branch-900.webp"
        srcSet="/intro/tree-branch-600.webp 600w, /intro/tree-branch-900.webp 900w, /intro/tree-branch-1300.webp 1300w, /intro/tree-branch-1800.webp 1800w"
        sizes="(max-width: 767px) 80vw, 54vw"
        width="775"
        height="472"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="container about-intro__grid">
        <div className="about-intro__lede">
          <p className="t-base" data-module="reveal" data-reveal="lines">
            Real Ethio supports both property seekers and property owners across Addis Ababa. We source verified homes,
            guide legal contract signing, and manage rentals, sales, and ongoing maintenance on your behalf.
          </p>
          <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.15">
            Operating from Sheger Building in Bole for over eight years, we pair deep local market knowledge with
            transparent, responsive service.
          </p>
        </div>
        <h2 className="about-intro__title t-3xl" id="intro-title" data-module="reveal">
          We source,
          <br />
          verify and manage.
        </h2>
        <div className="about-intro__mission">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Our mission
          </p>
          <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.2">
            To make finding, leasing, buying, and managing property in Ethiopia seamless and trustworthy—combining
            verified listings, clear legal guidance, and hands-on property care for international and local clients alike.
          </p>
        </div>
      </div>
    </section>
  );
}
