export default function ProcessPostSection() {
  return (
    <div className="process__post" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="/process-post/post-phone-bare.webp" width="342" height="5164" />
        <img
          className="process__post-bare"
          src="/process-post/jasmine-climbing-wooden-post-4.webp"
          width="218"
          height="1730"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div
        className="process__post-reveal"
        data-module="post-bloom"
        data-growth="https://lavidagroup.com.au/wp-content/themes/lavida/img/backgrounds/post-growth.png"
        data-growth-phone="https://lavidagroup.com.au/wp-content/themes/lavida/img/backgrounds/post-phone-growth.png"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet="/process-post/post-phone-vines.webp" width="342" height="5164" />
          <img
            className="process__post-vines"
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
