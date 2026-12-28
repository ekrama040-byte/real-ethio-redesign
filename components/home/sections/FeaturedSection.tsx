import TheIndustrialistIcon from "@/components/home/icons/TheIndustrialistIcon";
import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function FeaturedSection() {
  return (
    <section className="featured" aria-labelledby="featured-title">
      <div className="featured__media" data-module="parallax" data-speed="0.06">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/featured/granvia-cafe-portrait-800.webp 800w, /featured/granvia-cafe-portrait-1342.webp 1342w"
            sizes="100vw"
          />
          <img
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
      <div className="container featured__grid">
        <div className="featured__content">
          <div className="featured__pub" data-module="parallax" data-speed="-0.10">
            <p className="featured__kicker t-xl" id="featured-title" data-module="reveal">
              Verified agency
            </p>
            <div className="featured__badge" data-module="reveal" data-reveal="self" data-y="16">
              <TheIndustrialistIcon />
            </div>
          </div>
          <div className="featured__story" data-module="parallax" data-speed="-0.14">
            <h2 className="featured__headline t-3xl" data-module="reveal">
              A new benchmark
              <br />
              for real estate
              <br />
              advisory is emerging
              <br />
              in Addis Ababa.
            </h2>
            <a
              className="hero__cta t-base"
              href="https://realethio.com/search-results/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span data-module="reveal" data-delay="0.3">
                Explore listings
              </span>{" "}
              <span className="slide__arrow" data-module="reveal" data-reveal="self" data-y="10" data-delay="0.5">
                <HeroArrowIcon />
              </span>
            </a>
          </div>
        </div>
      </div>
      <hr className="featured__rule" aria-hidden="true" />
      <div className="container featured__grid">
        <p className="featured__meta t-base" data-module="reveal" data-reveal="lines">
          Real Ethio · Bole, Addis Ababa · License 14/673/381287/2006
        </p>
      </div>
    </section>
  );
}
