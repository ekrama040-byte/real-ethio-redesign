import TipArrowIcon from "@/components/about/icons/TipArrowIcon";

export default function LatestSection() {
  return (
    <section
      className="latest on-light"
      data-module="ground"
      data-ground="light"
      data-start="top 50%"
      data-end="top top"
      aria-labelledby="latest-title"
    >
      <div className="latest__stage">
        <img
          className="latest__panel latest__panel--left"
          src="/latest/greenery-panel-left.webp"
          width="212"
          height="769"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="latest__panel latest__panel--right"
          src="/latest/greenery-panel-right.webp"
          width="212"
          height="769"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="latest__head">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Featured portfolio
          </p>
          <h2
            className="latest__title t-4xl"
            id="latest-title"
            data-module="reveal"
            data-reveal="chars"
            data-stagger="0.04"
            data-delay="0.1"
          >
            Bole Residence
          </h2>
          <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.3">
            Bole, Addis Ababa
          </p>
        </div>
        <a
          className="latest__media"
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
            className=" wp-post-image"
            alt=""
            loading="lazy"
            decoding="async"
            sizes="100vw"
            srcSet="/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w"
          />{" "}
        </a>
        <a
          className="latest__cta footer__link"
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
