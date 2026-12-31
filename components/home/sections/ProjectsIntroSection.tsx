export default function ProjectsIntroSection() {
  return (
    <div className="projects__intro flex items-center justify-center gap-[2.8vw] max-lg:pt-[calc(var(--spacing-section)*2)] max-lg:pb-section lg:absolute lg:inset-0" data-ref="intro">
      <h2 className="contents text-fluid-3xl font-semibold leading-heading tracking-display">
        <span className="flex-none text-[calc(var(--text-fluid-3xl)*var(--title-scale))] tracking-display whitespace-nowrap" data-ref="wordL">
          Featured
        </span>
        <span className="projects__column flex flex-none flex-col items-center gap-[1.736vw] w-(--col-w) max-lg:hidden" data-ref="column" aria-hidden="true">
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-off-form-concrete-terrace-mountain-v.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-concrete-timber-planter-facade-480.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-timber-soffit-fern-planter-facade-48.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-design-led-industrial-trellis-walkwa.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
          <figure className="projects__thumb flex-none h-(--focus-h) w-(--col-w) overflow-hidden" data-ref="focus">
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
          </figure>
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-sandstone-timber-entry-garden-480.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-off-form-concrete-balconies-trees-48.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-residential-timber-corner-window-480.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
          <figure className="projects__thumb flex-none h-[5.903vw] w-[min(8.264vw,var(--col-w))] overflow-hidden opacity-20">
            <img
              className="h-full w-full object-cover"
              src="/projects-intro/la-vida-group-off-form-concrete-terrace-mountain-v.webp"
              width="480"
              height="343"
              alt=""
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </figure>
        </span>
        <span className="flex-none text-[calc(var(--text-fluid-3xl)*var(--title-scale))] tracking-display whitespace-nowrap" data-ref="wordR">
          Projects
        </span>
      </h2>
    </div>
  );
}
