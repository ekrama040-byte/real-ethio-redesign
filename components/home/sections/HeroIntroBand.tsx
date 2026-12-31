import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function HeroIntroBand() {
  return (
    // data-hero-next: main.js holds this section still under the hero while the hero wipes away.
    // It has to be on whatever section comes straight after the hero.
    <section
      className="relative z-1 grid content-center mt-[calc(var(--wipe,100vh)*-1)] min-h-svh py-[clamp(5rem,10vw,9rem)] bg-burgundy text-cream"
      id="hero-intro"
      data-theme="dark"
      data-hero-next=""
      data-cue-source=""
      data-pin-container=""
    >
      <div className="mx-auto w-full px-gutter">
        <div className="flex items-end justify-between gap-10 max-md:gap-6">
          <h2 className="hero__f2-heading text-fluid-xl font-normal leading-[1.15] tracking-display" data-module="reveal" data-when="cue" data-cue="wipe:0.5">
            Homes, curated
            <br className="max-lg:hidden" />
            {" with intention."}
          </h2>
          <a className="hero__cta relative inline-flex flex-none items-center gap-[20px] text-pretty underline-grow after:pointer-events-none" href="/about">
            {"About Us "}
            <HeroArrowIcon />
          </a>
        </div>

        <span
          className="hero__f2-line block my-[clamp(1.75rem,3vw,2.5rem)] h-px w-full bg-hairline origin-right"
          aria-hidden="true"
        />

        <div className="grid grid-cols-[0.93fr_1.22fr_1fr] items-start gap-x-[clamp(3rem,10vw,14rem)] max-md:grid-cols-1 max-md:gap-4">
          <p className="hero__f2-body max-w-104 text-fluid-base leading-[1.55] text-pretty max-md:text-fluid-sm" data-module="reveal" data-reveal="lines" data-when="cue" data-cue="wipe:0.5">
            We connect diplomats, expats, diaspora families, and local buyers with verified residences and commercial
            spaces across Addis Ababa. For over eight years, our team has guided every client personally from initial
            search through handover.
          </p>
          <p className="hero__f2-body max-w-104 text-fluid-base leading-[1.55] text-pretty max-md:text-fluid-sm" data-module="reveal" data-reveal="lines" data-when="cue" data-cue="wipe:0.5" data-delay="0.1">
            For us, real estate goes well beyond a listing. It&apos;s about neighborhood security, natural light,
            verified ownership, transparent lease agreements, and ongoing property care that lets you settle in with
            complete peace of mind.
          </p>
          <p className="hero__f2-body max-w-104 text-fluid-base leading-[1.55] text-pretty max-md:text-fluid-sm" data-module="reveal" data-reveal="lines" data-when="cue" data-cue="wipe:0.5" data-delay="0.2">
            From Bole and Old Airport to Kazanchis and CMC, we handle every detail—property assessment, legal contract
            support, rent collection, and maintenance—delivering lasting value for both tenants and property owners.
          </p>
        </div>

        <span
          className="hero__f2-line block mt-[clamp(3.5rem,6vw,5.5rem)] mb-[clamp(2.5rem,4vw,3.5rem)] h-px w-full bg-hairline origin-right"
          aria-hidden="true"
        />

        <dl
          className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[clamp(2rem,5vw,4rem)]"
        >
          <div>
            <dt className="text-fluid-xl leading-heading tracking-display uppercase" data-module="reveal" data-when="cue" data-cue="wipe:0.7">8+ Years</dt>
            <dd className="mt-3 text-pretty opacity-82">
              Serving diplomats, expats, diaspora and local clients in Addis Ababa
            </dd>
          </div>
          <div>
            <dt className="text-fluid-xl leading-heading tracking-display uppercase" data-module="reveal" data-when="cue" data-cue="wipe:0.7" data-delay="0.1">1,700+</dt>
            <dd className="mt-3 text-pretty opacity-82">
              Verified residential &amp; commercial listings across Ethiopia
            </dd>
          </div>
          <div>
            <dt className="text-fluid-xl leading-heading tracking-display uppercase" data-module="reveal" data-when="cue" data-cue="wipe:0.7" data-delay="0.2">100%</dt>
            <dd className="mt-3 text-pretty opacity-82">
              End-to-end support from viewing to legal contract &amp; management
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
