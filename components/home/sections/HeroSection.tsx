import RealEthioHeroCanvas from "@/components/home/sections/RealEthioHeroCanvas";

export default function HeroSection() {
  return (
    <section className="hero relative h-svh overflow-hidden" data-hero="">
      <div className="hero__clip absolute inset-0 [clip-path:inset(0_0_0_var(--hero-clip-l,0%))]">
        <div className="absolute inset-0 z-0 bg-dune bg-[url(/shared/shared-2.webp)] bg-cover bg-center bg-no-repeat" data-entrance-frame="">
          <img
            className="h-full w-full object-cover"
            src="/frames/ezgif-frame-001.webp"
            alt="Luxury villa walkthrough in Addis Ababa curated by Real Ethio"
            width="1280"
            height="720"
            fetchPriority="high"
            data-preload=""
          />
          <RealEthioHeroCanvas />
        </div>
        <div className="hero__leaves absolute inset-0 z-1 overflow-hidden pointer-events-none" data-module="bush-hero" aria-hidden="true" />
        <div className="hero__scrim absolute inset-0 z-2 opacity-20 pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 z-3 flex flex-col justify-end text-cream pointer-events-none" data-hero-content="">
          <h1 className="sr-only">Real Ethio</h1>
          <div
            className="relative flex flex-none items-end mx-auto w-[min(47vw,70rem)] max-md:w-[80vw]"
            aria-hidden="true"
          >
            <span className="block flex-none mr-[11.3626%] w-[34.8914%] overflow-clip [filter:drop-shadow(-4px_4px_13.9px_rgb(0_0_0/0.35))]">
              <span className="hero__glyph block fill-current transform-[translate3d(0,110%,0)] will-change-transform" data-hero-letter="">
                <svg className="w-full" viewBox="0 0 1520 780" fill="currentColor" aria-hidden="true">
                  <text x="760" y="610" textAnchor="middle" fontFamily="Mulish, sans-serif" fontWeight="600" fontSize="560" letterSpacing="-22">
                    REAL
                  </text>
                </svg>
              </span>
            </span>
            <span className="block flex-none mr-[2.4562%] w-[43.1551%] overflow-clip [filter:drop-shadow(-4px_4px_13.9px_rgb(0_0_0/0.35))]">
              <span className="hero__glyph block fill-current transform-[translate3d(0,110%,0)] will-change-transform" data-hero-letter="">
                <svg className="w-full" viewBox="0 0 1880 780" fill="currentColor" aria-hidden="true">
                  <text x="940" y="610" textAnchor="middle" fontFamily="Mulish, sans-serif" fontWeight="600" fontSize="560" letterSpacing="-22">
                    ETHIO
                  </text>
                </svg>
              </span>
            </span>
          </div>
          <div className="hero__foot absolute inset-x-0 bottom-[calc(min(47vw,70rem)*0.1777+var(--cue-lift,3svh))] flex justify-center max-md:bottom-[calc(14.2136vw+var(--cue-lift,3svh))]">
            <a className="inline-flex flex-col items-center gap-[var(--cue-gap,14px)] whitespace-nowrap pointer-events-auto [translate:calc(var(--hero-frame-w,100vw)*var(--cue-shift,0))_0]" href="#hero-intro">
              <span className="text-pretty" data-module="reveal" data-when="load" data-delay="0.3">
                Scroll
              </span>
              <span
                className="flex"
                data-module="reveal"
                data-reveal="self"
                data-when="load"
                data-delay="0.4"
                aria-hidden="true"
              >
                <span className="relative block flex-none h-[var(--cue-len,3.75rem)] w-px overflow-hidden bg-current/25">
                  <span className="absolute top-0 left-0 h-[40%] w-full bg-current transform-[translateY(-100%)] animate-scroll-cue" />
                </span>
              </span>
            </a>
          </div>
        </div>
        {/* Hidden stubs so main.js hero-stage hooks stay error-free */}
        <div className="hero__f2 hidden" aria-hidden="true" />
        <div className="hero__f3 hidden" aria-hidden="true" />
      </div>
      <img
        className="hero__trunk absolute top-1/2 left-0 z-6 h-[210%] w-auto pointer-events-none transform-[translate3d(var(--trunk-x,-200vw),-50%,0)] will-change-transform"
        src="/hero/front-tree.webp"
        alt=""
        width="670"
        height="2400"
        aria-hidden="true"
        decoding="async"
      />
    </section>
  );
}
