import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function SlideSection3() {
  return (
    <article className="slide absolute inset-0 max-lg:relative max-lg:flex max-lg:flex-col max-lg:pb-36 max-lg:[clip-path:none]! lg:overflow-hidden" data-project="" data-title="Kazanchis Suites">
      <div className="slide__bg absolute max-lg:relative max-lg:order-4 max-lg:mx-gutter max-lg:aspect-4/3 max-lg:overflow-hidden lg:inset-0">
        <img
          width="2000"
          height="1116"
          src="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp"
          className="h-full w-full object-cover"
          alt="Kazanchis Suites modern pavilion and garden"
          decoding="async"
          loading="lazy"
          data-warm=""
          fetchPriority="low"
          sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
          srcSet="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-.webp 300w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--2.webp 1024w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--3.webp 768w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--5.webp 1536w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--4.webp 1200w"
        />
      </div>
      <div className="slide__scrim absolute inset-0 bg-slide-scrim max-lg:hidden" aria-hidden="true" />
      <div className="bottom-0 left-0 flex flex-col max-lg:order-1 max-lg:mb-10 max-lg:px-gutter lg:absolute">
        <p
          className="mb-[0.35em] text-pretty lg:pl-[1.74vw]"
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
          className="ml-[-0.04em] text-fluid-5xl font-normal leading-heading tracking-display text-balance whitespace-nowrap max-lg:text-fluid-3xl max-lg:whitespace-normal lg:mb-[-0.173em]"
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
        className="hero__cta absolute bottom-[clamp(1.5rem,3.6vw,3.25rem)] right-gutter inline-flex flex-none items-center gap-[20px] text-pretty max-lg:relative max-lg:order-5 max-lg:self-end max-lg:mx-gutter max-lg:mt-6 underline-grow after:pointer-events-none"
        href="https://realethio.com/search-results/"
        data-transition-title="Kazanchis Suites"
        data-transition-meta="Kazanchis, Addis Ababa"
      >
        <span>View Listings</span>{" "}
        <span className="inline-flex">
          <HeroArrowIcon />
        </span>
      </a>
    </article>
  );
}
