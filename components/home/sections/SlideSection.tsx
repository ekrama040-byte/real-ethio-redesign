import SlideGallerySection from "@/components/home/sections/SlideGallerySection";
import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function SlideSection() {
  return (
    <article className="slide absolute inset-0 max-lg:relative max-lg:flex max-lg:flex-col max-lg:pb-36 max-lg:[clip-path:none]! lg:overflow-hidden" data-project="" data-title="Bole Residence">
      <div className="slide__bg absolute inset-0 max-lg:hidden">
        <img
          width="2000"
          height="1116"
          src="/site-menu/granvia-aerial-dusk-1.webp"
          className="h-full w-full object-cover"
          alt=""
          decoding="async"
          loading="lazy"
          data-warm=""
          fetchPriority="auto"
          sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
          srcSet="/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w"
        />
      </div>
      <div className="slide__scrim absolute inset-0 bg-slide-scrim max-lg:hidden" aria-hidden="true" />
      <div className="slide__blur absolute inset-0 bg-white/10 opacity-0 backdrop-blur-[20px] max-lg:hidden" aria-hidden="true" />
      <SlideGallerySection />
      <div className="bottom-0 left-0 flex flex-col max-lg:order-1 max-lg:mb-10 max-lg:px-gutter lg:absolute">
        <p
          className="mb-[0.35em] text-pretty lg:pl-[1.74vw]"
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
          className="ml-[-0.04em] text-fluid-5xl font-normal leading-heading tracking-display text-balance whitespace-nowrap max-lg:text-fluid-3xl max-lg:whitespace-normal lg:mb-[-0.173em]"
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
        className="hero__cta absolute bottom-[clamp(1.5rem,3.6vw,3.25rem)] right-gutter inline-flex flex-none items-center gap-[20px] text-pretty max-lg:relative max-lg:order-5 max-lg:self-end max-lg:mx-gutter max-lg:mt-6 underline-grow after:pointer-events-none"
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
        <span className="inline-flex">
          <HeroArrowIcon />
        </span>
      </a>
    </article>
  );
}
