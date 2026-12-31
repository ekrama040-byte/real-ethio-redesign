export default function HeroSection() {
  return (
    <section className="about-hero relative h-(--hero-h) overflow-hidden text-white before:absolute before:inset-0 before:z-4 before:pointer-events-none md:before:backdrop-blur-[var(--handoff-blur,0px)] after:absolute after:inset-x-0 after:top-0 after:z-2 after:h-[34svh] after:bg-linear-[180deg,#00000052,#0000001f,#0000] after:pointer-events-none" data-nav-tone="dark" aria-labelledby="about-title">
      <div className="absolute top-(--frame-top) left-[clamp(100%-var(--w),45%-var(--w)*var(--focus-x),0px)] h-(--h) w-(--w)" aria-hidden="true">
        <img
          className="absolute top-[-9.65%] left-0 h-full w-full max-w-none"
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
          className="absolute top-0 left-0 z-1 h-full w-full max-w-none"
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
      <div className="absolute bottom-[calc(var(--hero-h)+3.5rem-var(--wall))] left-[13.2vw] z-3 grid gap-6 text-burgundy max-lg:inset-x-gutter">
        <p className="leading-[1.28] uppercase" data-module="reveal" data-reveal="lines" data-when="load">
          About
        </p>
        <h1 className="text-[calc(var(--text-fluid-xl)*1.08)] font-normal leading-[1.2] tracking-display max-md:max-w-[11em]" id="about-title" data-module="reveal" data-when="load" data-delay="0.1">
          Curated real estate,
          <br />
          guided with care.
        </h1>
      </div>
      <p
        className="absolute top-[calc(var(--wall)+4.5rem)] left-[13.2vw] z-3 max-w-108 leading-[1.5] text-pretty max-lg:inset-x-gutter max-md:top-[calc(var(--wall)+3.2rem)]"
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
