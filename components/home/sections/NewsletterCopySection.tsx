export default function NewsletterCopySection() {
  return (
    <div className="newsletter__copy" data-ref="copyA">
      <h2
        className="newsletter__heading t-2xl"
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
        className="newsletter__body t-base"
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
