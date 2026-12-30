import NewsletterCopySection from "@/components/home/sections/NewsletterCopySection";
import NewsletterFormSection from "@/components/home/sections/NewsletterFormSection";

export default function NewsletterSection() {
  return (
    <div
      className="newsletter"
      data-ref="newsletter"
      data-ground-split="(max-width: 1023px)"
      data-module="ground vine-sway"
      data-ground="light"
      data-media="(max-width: 1023px)"
      data-start="top top"
      data-end="top -1px"
    >
      <div className="newsletter__vines" data-ref="vines" aria-hidden="true">
        <img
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
      <div className="newsletter__panel newsletter__panel--intro">
        <NewsletterCopySection />
      </div>
      <div className="newsletter__panel newsletter__panel--form">
        <div
          className="newsletter__copy"
          data-ref="copyB"
          data-module="register-form"
          data-msg-invalid="Please enter a valid email address."
          data-msg-success="Thank you. You're on the register, and we'll be in touch with the next release."
          data-msg-error="Something went wrong on our side. Please try again in a moment."
        >
          <h2
            className="newsletter__heading t-2xl"
            data-ref="headB"
            data-module="reveal"
            data-when="cue"
            data-cue="newsletter:0.78"
            data-cue-media="(min-width: 1024px)"
          >
            Be notified first
          </h2>
          <NewsletterFormSection />
          <p className="register__status" id="nl-status" data-ref="status" role="status" aria-live="polite" />
          <p
            className="newsletter__body t-base"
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
