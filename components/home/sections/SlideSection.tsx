import SlideGallerySection from "@/components/home/sections/SlideGallerySection";
import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function SlideSection() {
  return (
    <article className="slide" data-project="" data-title="Bole Residence">
      <div className="slide__bg">
        <img
          width="2000"
          height="1116"
          src="/site-menu/granvia-aerial-dusk-1.webp"
          className="attachment-lv-wide size-lv-wide"
          alt=""
          decoding="async"
          loading="lazy"
          data-warm=""
          fetchPriority="auto"
          sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
          srcSet="/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w"
        />
      </div>
      <div className="slide__scrim" aria-hidden="true" />
      <div className="slide__blur" aria-hidden="true" />
      <SlideGallerySection />
      <div className="slide__meta">
        <p
          className="slide__location t-base"
          data-module="reveal"
          data-reveal="lines"
          data-when="cue"
          data-cue="project-0:0.02"
          data-cue-media="(min-width: 1024px)"
          data-delay="0.15"
        >
          Bole, Addis Ababa
        </p>
        <h3
          className="slide__name t-5xl"
          data-module="reveal"
          data-reveal="chars"
          data-stagger="0.04"
          data-when="cue"
          data-cue="project-0:0.02"
          data-cue-media="(min-width: 1024px)"
        >
          Bole Residence
        </h3>
      </div>
      <a
        className="hero__cta slide__cta t-base"
        href="https://realethio.com/search-results/"
        data-transition-title="Bole Residence"
        data-transition-meta="Bole, Addis Ababa"
      >
        <span
          data-module="reveal"
          data-when="cue"
          data-cue="project-0:0.02"
          data-cue-media="(min-width: 1024px)"
          data-delay="0.3"
        >
          View Listings
        </span>{" "}
        <span className="slide__arrow">
          <HeroArrowIcon />
        </span>
      </a>
    </article>
  );
}
