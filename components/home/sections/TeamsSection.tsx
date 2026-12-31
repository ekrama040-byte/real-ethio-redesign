export default function TeamsSection() {
  return (
    <section className="relative z-2 pt-[47vw] pb-[17vw] bg-transparent text-white max-lg:pt-[62vw] max-lg:pb-section max-md:mt-[-14vw] max-md:pt-[88vw] lg:mt-[-21vw]" data-module="teams" data-theme="dark" aria-labelledby="teams-title">
      <div className="absolute inset-x-0 top-0 bottom-[-12vw] overflow-hidden max-md:bottom-[-40vw]" aria-hidden="true">
        <div className="absolute inset-0 after:absolute after:inset-0 after:bg-linear-[180deg,#0000_30.91%,#0009_60.52%_100%] max-lg:after:bg-linear-[180deg,#0000_14%,#0000008c_34%,#0000009e]" data-ref="pic">
          <img
            className="h-full w-full object-cover object-top"
            src="/teams/balcony-1800.webp"
            srcSet="/teams/balcony-1200.webp 1200w, /teams/balcony-1800.webp 1800w"
            sizes="100vw"
            alt=""
            width="1800"
            height="2026"
            loading="lazy"
            data-warm=""
            decoding="async"
            fetchPriority="low"
          />
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-400 px-gutter">
        <div className="flex items-end justify-between gap-24 max-md:flex-col max-md:items-start max-md:gap-10" data-module="parallax" data-speed="-0.06">
          <h2 className="flex-none max-w-[12em] text-fluid-2xl font-normal leading-heading tracking-display" id="teams-title" data-module="reveal">
            No home is
            <br />
            found alone.
          </h2>
          <p className="max-w-132 leading-lead text-pretty" data-module="reveal" data-reveal="lines" data-delay="0.25">
            Real Ethio coordinates vetted legal advisors, property inspectors, maintenance crews, and security & landscaping
            teams so every lease, purchase, and managed asset runs effortlessly.
          </p>
        </div>
      </div>
      <hr className="relative my-[clamp(3rem,5.5vw,5rem)] h-px w-full bg-hairline" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-400 px-gutter">
        <p className="mb-[clamp(2.5rem,4.5vw,4rem)] text-center tracking-display text-pretty uppercase" data-module="reveal" data-reveal="lines">
          Trusted across Addis Ababa
        </p>
        <ul className="grid grid-cols-7 gap-[1vw] max-md:grid-cols-3 max-md:gap-4" data-ref="grid">
          <li className="group flex flex-col items-center">
            <div className="team__logo relative grid items-center justify-items-center aspect-[174/98] w-full p-2 overflow-hidden bg-black/10 backdrop-blur-[20px] transition-[background-color] duration-600 ease-out group-[:hover]:bg-white/10">
              <img
                className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.01)]"
                src="/teams/owen.svg"
                alt="Owen Consulting"
                width="400"
                height="109"
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="group flex flex-col items-center">
            <div className="team__logo relative grid items-center justify-items-center aspect-[174/98] w-full p-2 overflow-hidden bg-black/10 backdrop-blur-[20px] transition-[background-color] duration-600 ease-out group-[:hover]:bg-white/10">
              <img
                className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.05)]"
                src="/teams/burchills.svg"
                alt="Burchills Engineering Solutions"
                width="416"
                height="105"
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="group flex flex-col items-center">
            <div className="team__logo relative grid items-center justify-items-center aspect-[174/98] w-full p-2 overflow-hidden bg-black/10 backdrop-blur-[20px] transition-[background-color] duration-600 ease-out group-[:hover]:bg-white/10">
              <img
                className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.12)]"
                src="/teams/altitude-town-planning.svg"
                alt="Altitude Town Planning"
                width="663"
                height="442"
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="group flex flex-col items-center">
            <div className="team__logo relative grid items-center justify-items-center aspect-[174/98] w-full p-2 overflow-hidden bg-black/10 backdrop-blur-[20px] transition-[background-color] duration-600 ease-out group-[:hover]:bg-white/10">
              <img
                className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.02)]"
                src="/teams/aqualogical.svg"
                alt="Aqualogical"
                width="1119"
                height="625"
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="group flex flex-col items-center">
            <div className="team__logo relative grid items-center justify-items-center aspect-[174/98] w-full p-2 overflow-hidden bg-black/10 backdrop-blur-[20px] transition-[background-color] duration-600 ease-out group-[:hover]:bg-white/10">
              <img
                className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(0.97)]"
                src="/teams/agla.svg"
                alt="AGLA"
                width="684"
                height="344"
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="group flex flex-col items-center">
            <div className="team__logo relative grid items-center justify-items-center aspect-[174/98] w-full p-2 overflow-hidden bg-black/10 backdrop-blur-[20px] transition-[background-color] duration-600 ease-out group-[:hover]:bg-white/10">
              <img
                className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.16)]"
                src="/teams/velocity.svg"
                alt="Velocity"
                width="712"
                height="514"
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="group flex flex-col items-center max-md:hidden">
            <div className="team__logo relative grid items-center justify-items-center aspect-[174/98] w-full p-2 overflow-hidden bg-black/10 backdrop-blur-[20px] transition-[background-color] duration-600 ease-out group-[:hover]:bg-white/10">
              <img
                className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(0.93)]"
                src="/teams/tpm-builders.svg"
                alt="TPM Builders"
                width="1385"
                height="643"
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
        </ul>
        <div data-ref="pool" hidden>
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.05)]"
            src="/teams/intrax.svg"
            alt="Intrax"
            width="2292"
            height="579"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(0.94)]"
            src="/teams/anz.svg"
            alt="ANZ"
            width="1270"
            height="401"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.20)]"
            src="/teams/abi-interiors.svg"
            alt="ABI Interiors"
            width="1059"
            height="820"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(0.90)]"
            src="/teams/ampflo.svg"
            alt="Ampflo"
            width="1114"
            height="388"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.14)]"
            src="/teams/mitchell-brandtman.svg"
            alt="Mitchell Brandtman"
            width="1232"
            height="266"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.31)]"
            src="/teams/northrop.svg"
            alt="Northrop"
            width="1997"
            height="287"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(0.94)]"
            src="/teams/charter-keck-cramer.svg"
            alt="Charter Keck Cramer"
            width="2399"
            height="763"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(0.97)]"
            src="/teams/by-culprit.svg"
            alt="By Culprit"
            width="248"
            height="74"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(0.97)]"
            src="/teams/mewing.svg"
            alt="Mewing Planning Consultants"
            width="944"
            height="280"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.23)]"
            src="/teams/mcgrath.svg"
            alt="McGrath"
            width="1105"
            height="204"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="[grid-area:1/1] h-[44%] w-[64%] object-contain pointer-events-none transform-[scale(1.06)]"
            src="/teams/cbre.svg"
            alt="CBRE"
            width="2186"
            height="543"
            loading="lazy"
            data-warm=""
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
