export default function NewsletterCopySection() {
  return (
    <div className="newsletter__copy flex flex-col gap-10 ml-[41.4vw] max-w-140 will-change-transform max-lg:items-center max-lg:mx-auto max-lg:text-center" data-ref="copyA">
      <h2
        className="text-fluid-2xl font-normal leading-[1.26] tracking-display will-change-transform"
        data-ref="headA"
        data-module="reveal"
        data-when="cue"
        data-cue="newsletter:0.3"
        data-cue-media="(min-width: 1024px)"
      >
        New properties
        <br />
        added weekly.
      </h2>
      <p
        className="leading-lead text-pretty will-change-transform"
        data-ref="bodyA"
        data-module="reveal"
        data-reveal="lines"
        data-when="cue"
        data-cue="newsletter:0.3"
        data-cue-media="(min-width: 1024px)"
        data-delay="0.25"
      >
        Real Ethio maintains over 1,580 verified residential and commercial listings across Addis Ababa. Each property
        is vetted for neighborhood quality, clear title, and readiness before it is presented to our clients.
      </p>
    </div>
  );
}
