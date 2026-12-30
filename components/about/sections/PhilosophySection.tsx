export default function PhilosophySection() {
  return (
    <section className="philosophy" aria-labelledby="philosophy-title">
      <div className="philosophy__pergola" aria-hidden="true" data-module="parallax" data-speed="-0.12">
        <img
          src="/philosophy/pergola-2000.webp"
          srcSet="/philosophy/pergola-800.webp 800w, /philosophy/pergola-1200.webp 1200w, /philosophy/pergola-1600.webp 1600w, /philosophy/pergola-2000.webp 2000w, /philosophy/pergola-2800.webp 2800w, /philosophy/pergola-3600.webp 3600w"
          sizes="(max-width: 767px) 190vw, 110vw"
          loading="lazy"
          width="2000"
          height="490"
          alt=""
          decoding="async"
        />
      </div>
      <div className="container philosophy__grid">
        <div className="philosophy__head">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Our philosophy
          </p>
          <h2 className="philosophy__title t-2xl" id="philosophy-title" data-module="reveal" data-delay="0.1">
            Addis real estate
            <br />
            deserved better.
          </h2>
        </div>
        <div className="philosophy__body">
          <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.2">
            Navigating property in a fast-growing capital can be fragmented—unclear pricing, unverified listings, and
            little support after keys change hands.
          </p>
          <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.3">
            We built Real Ethio to raise the standard. Whether you are a diplomat relocating to Bole, a diaspora owner
            managing an investment from abroad, or a family searching for a lasting home, every detail matters.
          </p>
          <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.4">
            From market valuation and contract signing to tax, utility payment, security, and landscaping—we stay
            accountable long after move-in day.
          </p>
        </div>
      </div>
    </section>
  );
}
