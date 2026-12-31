import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function SlideSection2() {
  return (
    <article className="slide absolute inset-0 max-lg:relative max-lg:flex max-lg:flex-col max-lg:pb-36 max-lg:[clip-path:none]! lg:overflow-hidden" data-project="" data-title="Old Airport Villas">
      <div className="slide__bg absolute max-lg:relative max-lg:order-4 max-lg:mx-gutter max-lg:aspect-4/3 max-lg:overflow-hidden lg:inset-0">
        <img
          width="2400"
          height="1290"
          src="/site-menu/la-vida-group-escala-brisbane.webp"
          className="h-full w-full object-cover"
          alt="Old Airport Villas exterior architecture"
          decoding="async"
          loading="lazy"
          data-warm=""
          fetchPriority="low"
          sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
          srcSet="/site-menu/la-vida-group-escala-brisbane.webp 2400w, /site-menu/la-vida-group-escala-brisbane-300x161.webp 300w, /site-menu/la-vida-group-escala-brisbane-1024x550.webp 1024w, /site-menu/la-vida-group-escala-brisbane-768x413.webp 768w, /site-menu/la-vida-group-escala-brisbane-1536x826.webp 1536w, /site-menu/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /site-menu/la-vida-group-escala-brisbane-1200x645.webp 1200w"
        />
      </div>
      <div className="slide__scrim absolute inset-0 bg-slide-scrim max-lg:hidden" aria-hidden="true" />
      <div className="bottom-0 left-0 flex flex-col max-lg:order-1 max-lg:mb-10 max-lg:px-gutter lg:absolute">
        <p
          className="mb-[0.35em] text-pretty lg:pl-[1.74vw]"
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
          className="ml-[-0.04em] text-[min(var(--text-fluid-5xl),calc((100vw-var(--spacing-gutter)-11.5rem)/9.7))] font-normal leading-heading tracking-display text-balance whitespace-nowrap max-lg:text-fluid-3xl max-lg:whitespace-normal lg:mb-[-0.173em]"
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
        className="hero__cta absolute bottom-[clamp(1.5rem,3.6vw,3.25rem)] right-gutter inline-flex flex-none items-center gap-[20px] text-pretty max-lg:relative max-lg:order-5 max-lg:self-end max-lg:mx-gutter max-lg:mt-6 underline-grow after:pointer-events-none"
        href="https://realethio.com/search-results/"
        data-transition-title="Old Airport Villas"
        data-transition-meta="Old Airport, Addis Ababa"
      >
        <span>View Listings</span>{" "}
        <span className="inline-flex">
          <HeroArrowIcon />
        </span>
      </a>
    </article>
  );
}
