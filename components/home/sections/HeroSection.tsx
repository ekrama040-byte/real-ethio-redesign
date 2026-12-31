import RealEthioHeroCanvas from "@/components/home/sections/RealEthioHeroCanvas";

export default function HeroSection() {
  return (
    <section className="hero" data-hero="">
      <div className="hero__clip">
        <div className="hero__media" data-entrance-frame="">
          <img
            src="/frames/ezgif-frame-001.webp"
            alt="Luxury villa walkthrough in Addis Ababa curated by Real Ethio"
            width="1280"
            height="720"
            fetchPriority="high"
            data-preload=""
          />
          <RealEthioHeroCanvas />
        </div>
        <div className="hero__leaves" data-module="bush-hero" aria-hidden="true" />
        <div className="hero__scrim" style={{ opacity: 0.2 }} aria-hidden="true" />
        <div className="hero__content" data-hero-content="">
          <h1 className="visually-hidden">Real Ethio</h1>
          <div
            className="hero__mark-row"
            aria-hidden="true"
            style={{ "--gaps": "320 90 90 90" } as React.CSSProperties}
          >
            <span className="hero__letter hero__letter--la" style={{ "--gw": "1520" } as React.CSSProperties}>
              <span className="hero__glyph" data-hero-letter="">
                <svg viewBox="0 0 1520 780" fill="currentColor" aria-hidden="true">
                  <text x="760" y="610" textAnchor="middle" fontFamily="Mulish, sans-serif" fontWeight="600" fontSize="560" letterSpacing="-22">
                    REAL
                  </text>
                </svg>
              </span>
            </span>
            <span className="hero__letter hero__letter--v" style={{ "--gw": "1880" } as React.CSSProperties}>
              <span className="hero__glyph" data-hero-letter="">
                <svg viewBox="0 0 1880 780" fill="currentColor" aria-hidden="true">
                  <text x="940" y="610" textAnchor="middle" fontFamily="Mulish, sans-serif" fontWeight="600" fontSize="560" letterSpacing="-22">
                    ETHIO
                  </text>
                </svg>
              </span>
            </span>
          </div>
          <div className="hero__foot">
            <a className="hero__scroll" href="#hero-intro">
              <span className="t-base" data-module="reveal" data-when="load" data-delay="0.3">
                Scroll
              </span>
              <span
                className="hero__arrow-wrap"
                data-module="reveal"
                data-reveal="self"
                data-when="load"
                data-delay="0.4"
                aria-hidden="true"
              >
                <span className="scroll-cue">
                  <span className="scroll-cue__bar" />
                </span>
              </span>
            </a>
          </div>
        </div>
        {/* Hidden stubs so main.js hero-stage hooks stay error-free */}
        <div className="hero__frame hero__f2" aria-hidden="true" style={{ display: "none" }} />
        <div className="hero__frame hero__f3" aria-hidden="true" style={{ display: "none" }} />
      </div>
      <img
        className="hero__trunk"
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
