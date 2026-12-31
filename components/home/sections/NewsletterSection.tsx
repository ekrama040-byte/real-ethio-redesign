import NewsletterCopySection from "@/components/home/sections/NewsletterCopySection";
import NewsletterFormSection from "@/components/home/sections/NewsletterFormSection";

export default function NewsletterSection() {
  return (
    <div
      className="newsletter absolute inset-y-0 left-0 z-2 overflow-hidden text-burgundy will-change-transform max-lg:relative max-lg:transform-none! lg:w-[200vw] max-lg:before:absolute max-lg:before:inset-x-0 max-lg:before:top-0 max-lg:before:h-40 max-lg:before:bg-linear-[to_bottom,var(--lv-ground-light)_45%,transparent] max-lg:before:pointer-events-none"
      data-ref="newsletter"
      data-ground-split="(max-width: 1023px)"
      data-module="ground vine-sway"
      data-ground="light"
      data-media="(max-width: 1023px)"
      data-start="top top"
      data-end="top -1px"
    >
      <div className="newsletter__vines absolute top-0 left-[10.5vw] flex h-[18vw] pointer-events-none will-change-transform max-lg:left-[-45vw] max-lg:h-[46vw] max-lg:transform-none! lg:w-[300vw]" data-ref="vines" aria-hidden="true">
        <img
          className="flex-none h-full w-auto max-w-none"
          src="/newsletter/top-vines-2-2400.webp"
          srcSet="/newsletter/top-vines-2-2400.webp 2400w, /newsletter/top-vines-2-4000.webp 4000w"
          sizes="(max-width: 1023px) 356vw, 140vw"
          alt=""
          width="2400"
          height="310"
          loading="lazy"
          data-warm=""
          decoding="async"
          fetchPriority="low"
        />
        <img
          className="flex-none h-full w-auto max-w-none transform-[scaleX(-1)]"
          src="/newsletter/top-vines-2-2400.webp"
          srcSet="/newsletter/top-vines-2-2400.webp 2400w, /newsletter/top-vines-2-4000.webp 4000w"
          sizes="(max-width: 1023px) 356vw, 140vw"
          alt=""
          width="2400"
          height="310"
          loading="lazy"
          data-warm=""
          decoding="async"
          fetchPriority="low"
        />
        <img
          className="flex-none h-full w-auto max-w-none"
          src="/newsletter/top-vines-2-2400.webp"
          srcSet="/newsletter/top-vines-2-2400.webp 2400w, /newsletter/top-vines-2-4000.webp 4000w"
          sizes="(max-width: 1023px) 356vw, 140vw"
          alt=""
          width="2400"
          height="310"
          loading="lazy"
          data-warm=""
          decoding="async"
          fetchPriority="low"
        />
      </div>
      <div className="newsletter__panel newsletter__panel--intro inset-y-0 left-0 grid content-center pt-[16vh] max-lg:px-gutter max-lg:pt-[calc(46vw+4rem)] max-lg:pb-54 lg:absolute lg:w-screen">
        <NewsletterCopySection />
      </div>
      <div className="newsletter__panel inset-y-0 left-[100vw] grid content-center justify-items-center text-center max-lg:grid-cols-[minmax(0,1fr)] max-lg:px-gutter max-lg:pb-24 lg:absolute lg:w-screen lg:pt-[10vh]">
        <div
          className="newsletter__copy flex flex-col items-center gap-[clamp(2.5rem,5.3vw,4.75rem)] max-w-140 will-change-transform max-lg:mx-auto max-lg:w-full max-lg:max-w-112"
          data-ref="copyB"
          data-module="register-form"
          data-msg-invalid="Please enter a valid email address."
          data-msg-success="Thank you. You're on the register, and we'll be in touch with the next release."
          data-msg-error="Something went wrong on our side. Please try again in a moment."
        >
          <h2
            className="text-fluid-2xl font-normal leading-[1.26] tracking-display whitespace-nowrap will-change-transform"
            data-ref="headB"
            data-module="reveal"
            data-when="cue"
            data-cue="newsletter:0.78"
            data-cue-media="(min-width: 1024px)"
          >
            Be notified first
          </h2>
          <NewsletterFormSection />
          <p className="register__status min-h-[1.5em] text-fluid-sm text-burgundy/60 will-change-transform empty:hidden" id="nl-status" data-ref="status" role="status" aria-live="polite" />
          <p
            className="leading-lead text-pretty will-change-transform"
            data-ref="bodyB"
            data-module="reveal"
            data-reveal="lines"
            data-when="cue"
            data-cue="newsletter:0.78"
            data-cue-media="(min-width: 1024px)"
            data-delay="0.4"
          >
            Register to receive private villa releases, diplomatic rentals, and curated Addis Ababa property updates.
          </p>
        </div>
      </div>
    </div>
  );
}
