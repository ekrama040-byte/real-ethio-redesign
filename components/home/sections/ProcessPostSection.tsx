export default function ProcessPostSection() {
  return (
    <div className="absolute -inset-y-section pointer-events-none max-md:-left-gutter max-md:w-(--post-w) max-md:overflow-clip max-md:transform-[translate(-53.4%)] md:right-[calc(100%+4rem)] md:aspect-[218/1730]" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="/process-post/post-phone-bare.webp" width="342" height="5164" />
        <img
          className="absolute inset-x-0 bottom-0 w-full max-w-none md:top-0 md:h-full"
          src="/process-post/jasmine-climbing-wooden-post-4.webp"
          width="218"
          height="1730"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div
        className="process__post-reveal absolute inset-x-[-10%] inset-y-0 max-md:inset-x-0"
        data-module="post-bloom"
        data-growth="https://lavidagroup.com.au/wp-content/themes/lavida/img/backgrounds/post-growth.png"
        data-growth-phone="https://lavidagroup.com.au/wp-content/themes/lavida/img/backgrounds/post-phone-growth.png"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet="/process-post/post-phone-vines.webp" width="342" height="5164" />
          <img
            className="absolute left-[7.0193%] w-[84.8863%] max-w-none max-md:bottom-0 max-md:left-0 max-md:w-full md:top-[-2.4291%] md:h-[102.4291%]"
            src="/process-post/jasmine-climbing-wooden-post-3.webp"
            width="187"
            height="1265"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
}
