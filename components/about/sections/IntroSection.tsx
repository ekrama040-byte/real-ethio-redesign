export default function IntroSection() {
  return (
    <section
      className="relative z-1 pt-[12.7vw] pb-[max(var(--spacing-section)*1.5,10rem)] text-ink max-md:pt-[calc(48.7226vw+4rem)]"
      data-module="handoff"
      data-blur=".about-hero"
      data-cover="true"
      aria-labelledby="intro-title"
    >
      <img
        className="absolute top-0 left-0 w-[53.8vw] pointer-events-none max-md:w-[80vw]"
        src="/intro/tree-branch-900.webp"
        srcSet="/intro/tree-branch-600.webp 600w, /intro/tree-branch-900.webp 900w, /intro/tree-branch-1300.webp 1300w, /intro/tree-branch-1800.webp 1800w"
        sizes="(max-width: 767px) 80vw, 54vw"
        width="775"
        height="472"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="relative grid grid-cols-12 items-end gap-x-grid mx-auto w-full max-w-400 px-gutter max-md:grid-cols-6">
        <div className="col-[8/-1] max-w-132 max-lg:col-[7/-1] max-md:col-span-full">
          <p className="text-pretty" data-module="reveal" data-reveal="lines">
            Real Ethio supports both property seekers and property owners across Addis Ababa. We source verified homes,
            guide legal contract signing, and manage rentals, sales, and ongoing maintenance on your behalf.
          </p>
          <p className="mt-[1em] text-pretty" data-module="reveal" data-reveal="lines" data-delay="0.15">
            Operating from Sheger Building in Bole for over eight years, we pair deep local market knowledge with
            transparent, responsive service.
          </p>
        </div>
        <h2 className="col-[1/8] mt-[clamp(8rem,19vw,17rem)] text-[calc(var(--text-fluid-3xl)*0.8)] font-normal leading-[1.12] tracking-display text-balance max-lg:col-[1/7] max-md:col-span-full max-md:mt-24 max-md:mb-10 md:row-start-2" id="intro-title" data-module="reveal">
          We source,
          <br />
          verify and manage.
        </h2>
        <div className="col-[8/-1] grid gap-10 max-w-132 max-lg:col-[7/-1] max-md:col-span-full md:row-start-2">
          <p className="leading-[1.28] uppercase" data-module="reveal" data-reveal="lines">
            Our mission
          </p>
          <p className="text-pretty" data-module="reveal" data-reveal="lines" data-delay="0.2">
            To make finding, leasing, buying, and managing property in Ethiopia seamless and trustworthy—combining
            verified listings, clear legal guidance, and hands-on property care for international and local clients alike.
          </p>
        </div>
      </div>
    </section>
  );
}
