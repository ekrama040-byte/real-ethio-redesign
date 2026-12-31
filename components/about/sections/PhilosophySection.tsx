export default function PhilosophySection() {
  return (
    <section className="relative text-ink" aria-labelledby="philosophy-title">
      <div className="overflow-x-clip" aria-hidden="true" data-module="parallax" data-speed="-0.12">
        <img
          className="ml-[-5%] w-[110%] max-w-none max-md:ml-[-45%] max-md:w-[190%]"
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
      <div className="philosophy__grid relative grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-x-16 mx-auto w-full max-w-400 px-gutter pt-[max(var(--spacing-section)*1.5,9rem)] pb-section max-md:grid-cols-1 max-md:gap-y-10 max-md:pb-24">
        <div className="grid content-start gap-6">
          <p className="leading-[1.28] uppercase" data-module="reveal" data-reveal="lines">
            Our philosophy
          </p>
          <h2 className="text-fluid-2xl font-normal leading-[1.2] tracking-display" id="philosophy-title" data-module="reveal" data-delay="0.1">
            Addis real estate
            <br />
            deserved better.
          </h2>
        </div>
        <div className="grid gap-6 max-w-160">
          <p className="text-pretty" data-module="reveal" data-reveal="lines" data-delay="0.2">
            Navigating property in a fast-growing capital can be fragmented—unclear pricing, unverified listings, and
            little support after keys change hands.
          </p>
          <p className="text-pretty" data-module="reveal" data-reveal="lines" data-delay="0.3">
            We built Real Ethio to raise the standard. Whether you are a diplomat relocating to Bole, a diaspora owner
            managing an investment from abroad, or a family searching for a lasting home, every detail matters.
          </p>
          <p className="text-pretty" data-module="reveal" data-reveal="lines" data-delay="0.4">
            From market valuation and contract signing to tax, utility payment, security, and landscaping—we stay
            accountable long after move-in day.
          </p>
        </div>
      </div>
    </section>
  );
}
