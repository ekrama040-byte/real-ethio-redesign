export default function HeroSection() {
  return (
    <section className="about-hero" data-nav-tone="dark" aria-labelledby="about-title">
      <div className="about-hero__frame" aria-hidden="true">
        <img
          className="about-hero__layer about-hero__layer--bottom"
          src="/hero/about-balcony-bottom-1440.webp"
          srcSet="/hero/about-balcony-bottom-960.webp 960w, /hero/about-balcony-bottom-1440.webp 1440w"
          sizes="(max-aspect-ratio: 5/3) 167vh, 100vw"
          width="1440"
          height="1036"
          alt=""
          decoding="async"
          fetchPriority="high"
          data-module="rise"
          data-distance="-0.3"
          data-phone="0.7"
        />
        <img
          className="about-hero__layer about-hero__layer--top"
          src="/hero/about-balcony-top-1440.webp"
          srcSet="/hero/about-balcony-top-960.webp 960w, /hero/about-balcony-top-1440.webp 1440w"
          sizes="(max-aspect-ratio: 5/3) 167vh, 100vw"
          width="1440"
          height="1036"
          alt=""
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="about-hero__head">
        <p className="label-caps" data-module="reveal" data-reveal="lines" data-when="load">
          About
        </p>
        <h1 className="about-hero__title t-xl" id="about-title" data-module="reveal" data-when="load" data-delay="0.1">
          Curated real estate,
          <br />
          guided with care.
        </h1>
      </div>
      <p
        className="about-hero__body t-base"
        data-module="reveal"
        data-reveal="lines"
        data-when="load"
        data-delay="0.35"
      >
        Real Ethio is an Addis Ababa real estate agency connecting diplomats, expats, diaspora, and local clients with
        verified homes and full-service property management.
      </p>
    </section>
  );
}
