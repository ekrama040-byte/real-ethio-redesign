import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function SlideSection2() {
  return (
    <article className="slide" data-project="" data-title="Old Airport Villas">
      <div className="slide__bg">
        <img
          width="2400"
          height="1290"
          src="/site-menu/la-vida-group-escala-brisbane.webp"
          className="attachment-lv-wide size-lv-wide"
          alt="Old Airport Villas exterior architecture"
          decoding="async"
          loading="lazy"
          data-warm=""
          fetchPriority="low"
          sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
          srcSet="/site-menu/la-vida-group-escala-brisbane.webp 2400w, /site-menu/la-vida-group-escala-brisbane-300x161.webp 300w, /site-menu/la-vida-group-escala-brisbane-1024x550.webp 1024w, /site-menu/la-vida-group-escala-brisbane-768x413.webp 768w, /site-menu/la-vida-group-escala-brisbane-1536x826.webp 1536w, /site-menu/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /site-menu/la-vida-group-escala-brisbane-1200x645.webp 1200w"
        />
      </div>
      <div className="slide__scrim" aria-hidden="true" />
      <div className="slide__meta">
        <p
          className="slide__location t-base"
          data-module="reveal"
          data-reveal="lines"
          data-when="cue"
          data-cue="project-1:0.02"
          data-cue-media="(min-width: 1024px)"
          data-delay="0.15"
        >
          Old Airport, Addis Ababa
        </p>
        <h3
          className="slide__name t-5xl"
          data-module="reveal"
          data-reveal="chars"
          data-stagger="0.04"
          data-when="cue"
          data-cue="project-1:0.02"
          data-cue-media="(min-width: 1024px)"
        >
          Old Airport Villas
        </h3>
      </div>
      <a
        className="hero__cta slide__cta t-base"
        href="https://realethio.com/search-results/"
        data-transition-title="Old Airport Villas"
        data-transition-meta="Old Airport, Addis Ababa"
      >
        <span>View Listings</span>{" "}
        <span className="slide__arrow">
          <HeroArrowIcon />
        </span>
      </a>
    </article>
  );
}
