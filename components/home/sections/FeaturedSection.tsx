import TheIndustrialistIcon from "@/components/home/icons/TheIndustrialistIcon";
import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function FeaturedSection() {
  return (
    <section className="relative z-1 mt-[clamp(4.5rem,12vh,8.5rem)] pt-[clamp(3.5rem,6vw,5.5rem)]" aria-labelledby="featured-title">
      <div className="absolute top-0 left-0 h-[calc(100%+14vw)] w-[calc(50vw-min(100vw-var(--spacing-gutter)*2,100rem)*0.08)] overflow-hidden max-lg:relative max-lg:mb-10 max-lg:h-[60vw] max-lg:w-full max-md:h-[125vw]" data-module="parallax" data-speed="0.06">
        <picture className="contents">
          <source
            media="(max-width: 767px)"
            srcSet="/featured/granvia-cafe-portrait-800.webp 800w, /featured/granvia-cafe-portrait-1342.webp 1342w"
            sizes="100vw"
          />
          <img
            className="h-full w-full object-cover"
            src="/featured/granvia-street-1600.webp"
            srcSet="/featured/granvia-street-1000.webp 1000w, /featured/granvia-street-1600.webp 1600w"
            sizes="45vw"
            alt="Curated Addis Ababa architectural residence by Real Ethio"
            width="1600"
            height="2572"
            loading="lazy"
            data-warm=""
            decoding="async"
            fetchPriority="low"
            data-module="parallax"
            data-speed="0.35"
            data-scale="1.45"
          />
        </picture>
      </div>
      <div className="grid grid-cols-12 gap-grid mx-auto w-full max-w-400 px-gutter max-md:grid-cols-6">
        <div className="col-[7/-1] flex flex-col gap-[clamp(6rem,13vw,12rem)] max-lg:col-span-full max-lg:gap-24">
          <div className="flex flex-col items-start gap-10 max-md:items-center max-md:gap-4 max-md:text-center" data-module="parallax" data-speed="-0.10">
            <p className="text-fluid-xl leading-[1.25] tracking-display uppercase" id="featured-title" data-module="reveal">
              Verified agency
            </p>
            <div className="inline-flex" data-module="reveal" data-reveal="self" data-y="16">
              <TheIndustrialistIcon />
            </div>
          </div>
          <div className="flex flex-col items-end gap-[clamp(2rem,3.6vw,3.25rem)] text-right max-lg:items-start max-lg:text-left" data-module="parallax" data-speed="-0.14">
            <h2 className="text-[calc(var(--text-fluid-3xl)*0.85)] font-normal leading-[1.22] tracking-display text-balance" data-module="reveal">
              A new benchmark
              <br />
              for real estate
              <br />
              advisory is emerging
              <br />
              in Addis Ababa.
            </h2>
            <a
              className="hero__cta relative inline-flex flex-none items-center gap-[20px] text-pretty underline-grow after:pointer-events-none"
              href="https://realethio.com/search-results/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span data-module="reveal" data-delay="0.3">
                Explore listings
              </span>{" "}
              <span className="inline-flex" data-module="reveal" data-reveal="self" data-y="10" data-delay="0.5">
                <HeroArrowIcon />
              </span>
            </a>
          </div>
        </div>
      </div>
      <hr className="relative z-2 mt-[clamp(3rem,5.6vw,5rem)] h-px w-full bg-hairline" aria-hidden="true" />
      <div className="grid grid-cols-12 gap-grid mx-auto w-full max-w-400 px-gutter max-md:grid-cols-6">
        <p className="col-[7/-1] pt-[clamp(2.5rem,4.3vw,3.9rem)] pb-[26vw] pl-[3vw] text-pretty max-md:pt-10 max-md:pb-2" data-module="reveal" data-reveal="lines">
          Real Ethio · Bole, Addis Ababa · License 14/673/381287/2006
        </p>
      </div>
    </section>
  );
}
