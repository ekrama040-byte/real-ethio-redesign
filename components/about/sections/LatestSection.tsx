import TipArrowIcon from "@/components/about/icons/TipArrowIcon";

export default function LatestSection() {
  return (
    <section
      className="latest relative h-[300svh] text-ink max-md:h-[calc(var(--u)*1489)]"
      data-module="ground"
      data-ground="light"
      data-start="top 50%"
      data-end="top top"
      aria-labelledby="latest-title"
    >
      <div className="sticky top-0 h-svh overflow-hidden max-md:relative max-md:h-full">
        <img
          className="latest__panel--left absolute left-0 z-1 w-auto max-w-none pointer-events-none max-md:top-[calc(var(--u)*187)] max-md:left-[calc(var(--u)*-125)] max-md:w-[calc(var(--u)*247)] md:bottom-0 md:h-[min(60svh,53.4vw)] lg:h-[min(76svh,53.4vw)]"
          src="/latest/greenery-panel-left.webp"
          width="212"
          height="769"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="latest__panel--right absolute z-1 w-auto max-w-none pointer-events-none max-md:top-[calc(var(--u)*187)] max-md:left-[calc(var(--u)*547)] max-md:w-[calc(var(--u)*247)] md:bottom-0 md:right-0 md:h-[min(60svh,53.4vw)] lg:h-[min(76svh,53.4vw)]"
          src="/latest/greenery-panel-right.webp"
          width="212"
          height="769"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="latest__head absolute inset-x-0 z-2 grid justify-items-center text-center max-md:top-[calc(var(--u)*243)] md:bottom-[calc(40%+8.23vw+clamp(3rem,6vw,5.5rem))] md:gap-2">
          <p className="text-fluid-base leading-[1.28] uppercase max-md:text-[calc(var(--u)*19)] max-md:leading-[1.26] max-md:tracking-display" data-module="reveal" data-reveal="lines">
            Featured portfolio
          </p>
          <h2
            className="mt-4 text-[calc(var(--text-fluid-4xl)*0.78)] font-normal leading-none tracking-display text-balance max-md:mt-[calc(var(--u)*20)] max-md:text-[calc(var(--u)*67)] max-md:leading-[1.26]"
            id="latest-title"
            data-module="reveal"
            data-reveal="chars"
            data-stagger="0.04"
            data-delay="0.1"
          >
            Bole Residence
          </h2>
          <p className="text-pretty" data-module="reveal" data-reveal="lines" data-delay="0.3">
            Bole, Addis Ababa
          </p>
        </div>
        <a
          className="group absolute top-[60%] left-1/2 z-3 block overflow-hidden max-md:inset-x-0 max-md:top-[calc(var(--u)*650)] max-md:bottom-0 md:h-[16.46vw] md:w-[29.17vw] md:transform-[translate(-50%,-50%)]"
          href="https://realethio.com/search-results/"
          data-nav-tone="dark"
          data-nav-live=""
          aria-label="View project: Bole Residence"
          data-transition-title="Bole Residence"
          data-transition-meta="Bole, Addis Ababa"
          data-module="grow tip"
          data-grow="fill"
          data-after="0"
          data-until="1"
          data-push-up=".latest__head"
          data-push-left=".latest__panel--left"
          data-push-right=".latest__panel--right"
        >
          <img
            width="2000"
            height="1116"
            src="/site-menu/granvia-aerial-dusk-1.webp"
            className="h-full w-full object-cover transition-[transform] duration-1000 ease-out group-hocus:transform-[scale(1.04)]"
            alt=""
            loading="lazy"
            decoding="async"
            sizes="100vw"
            srcSet="/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w"
          />{" "}
        </a>
        <a
          className="relative hidden leading-[1.25] max-md:absolute max-md:top-[calc(var(--u)*575)] max-md:left-1/2 max-md:z-2 max-md:inline-flex max-md:items-center max-md:gap-[calc(var(--u)*24)] max-md:whitespace-nowrap max-md:transform-[translate(-50%)] underline-grow"
          href="https://realethio.com/search-results/"
          data-transition-title="Bole Residence"
          data-transition-meta="Bole, Addis Ababa"
        >
          <span data-module="reveal">Explore Listings</span>
          <TipArrowIcon />
        </a>
      </div>
    </section>
  );
}
