import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function SlideSection3() {
  return (
    <article className="slide" data-project="" data-title="Kazanchis Suites">
      <div className="slide__bg">
        <img
          width="2000"
          height="1116"
          src="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp"
          className="attachment-lv-wide size-lv-wide"
          alt="Kazanchis Suites modern pavilion and garden"
          decoding="async"
          loading="lazy"
          data-warm=""
          fetchPriority="low"
          sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
          srcSet="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-.webp 300w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--2.webp 1024w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--3.webp 768w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--5.webp 1536w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--4.webp 1200w"
        />
      </div>
      <div className="slide__scrim" aria-hidden="true" />
      <div className="slide__meta">
        <p
          className="slide__location t-base"
          data-module="reveal"
          data-reveal="lines"
          data-when="cue"
          data-cue="project-2:0.02"
          data-cue-media="(min-width: 1024px)"
          data-delay="0.15"
        >
          Kazanchis, Addis Ababa
        </p>
        <h3
          className="slide__name t-5xl"
          data-module="reveal"
          data-reveal="chars"
          data-stagger="0.04"
          data-when="cue"
          data-cue="project-2:0.02"
          data-cue-media="(min-width: 1024px)"
        >
          Kazanchis Suites
        </h3>
      </div>
      <a
        className="hero__cta slide__cta t-base"
        href="https://realethio.com/search-results/"
        data-transition-title="Kazanchis Suites"
        data-transition-meta="Kazanchis, Addis Ababa"
      >
        <span>View Listings</span>{" "}
        <span className="slide__arrow">
          <HeroArrowIcon />
        </span>
      </a>
    </article>
  );
}
