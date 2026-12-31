import LegalItem from "@/components/ui/LegalItem";
import LegalItem2 from "@/components/privacy-policy/ui/LegalItem2";

export default function LegalSection() {
  return (
    <section className="legal relative min-h-svh pt-[calc(var(--spacing-section)+4rem)] pb-section text-ink" data-nav-tone="dark" aria-labelledby="legal-title">
      <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-x-16 mx-auto w-full max-w-400 px-gutter max-lg:grid-cols-1 max-lg:gap-y-16">
        <h1
          className="top-[calc(var(--spacing-section)+4rem)] text-fluid-3xl font-semibold leading-heading tracking-display text-balance text-ink lg:sticky"
          id="legal-title"
          data-module="reveal"
          data-when="load"
          data-delay="0.15"
        >
          Privacy Policy
        </h1>
        <ol className="grid gap-10 max-w-160">
          <li className="grid gap-4">
            <div className="flex items-baseline gap-4">
              <span className="text-fluid-sm tabular-nums text-ink-muted" aria-hidden="true" data-module="reveal" data-reveal="self" data-y="16">
                01
              </span>
              <h2 className="text-fluid-lg font-normal leading-[1.3] text-ink" data-module="reveal">
                Collection of Information
              </h2>
            </div>
            <div className="grid gap-4 text-pretty text-ink-muted">
              <p data-module="reveal" data-reveal="lines">
                When you register your interest or make an enquiry, we may collect personal information such as your
                name, email address, phone number, and any preferences you provide.
              </p>
            </div>
          </li>
          <LegalItem
            text="02"
            title="Use of Information"
            description="We use this information to respond to your enquiry, provide you with project updates, and send marketing communications (via email, phone, or SMS) where you have opted in."
          />
          <li className="grid gap-4">
            <hr className="mb-10 h-px w-full bg-line" aria-hidden="true" data-module="draw-line" />
            <div className="flex items-baseline gap-4">
              <span className="text-fluid-sm tabular-nums text-ink-muted" aria-hidden="true" data-module="reveal" data-reveal="self" data-y="16">
                03
              </span>
              <h2 className="text-fluid-lg font-normal leading-[1.3] text-ink" data-module="reveal">
                Cookies and Website Analytics
              </h2>
            </div>
            <div className="grid gap-4 text-pretty text-ink-muted">
              <p data-module="reveal" data-reveal="lines">
                When you visit our website, we use cookies and similar technologies to understand how the site is used
                and to improve our marketing. These may collect information such as the pages you visit, how long you
                stay, your device and browser, your approximate location and how you found our website.
              </p>
              <p data-module="reveal" data-reveal="lines">
                We use:
              </p>
              <ul className="grid gap-3 pl-[1.1em]" data-module="reveal" data-reveal="self" data-y="16">
                <li className="relative before:absolute before:top-[0.72em] before:left-[-1.1em] before:h-px before:w-[0.35em] before:bg-current">
                  <strong className="font-semibold text-ink">Google Analytics</strong>, to measure visits and how our website is used.
                </li>
                <li className="relative before:absolute before:top-[0.72em] before:left-[-1.1em] before:h-px before:w-[0.35em] before:bg-current">
                  <strong className="font-semibold text-ink">HubSpot</strong>, to understand how visitors use our website. If you make an enquiry or sign
                  up for updates, HubSpot links your visits to your contact details so we can follow up with relevant
                  information.
                </li>
                <li className="relative before:absolute before:top-[0.72em] before:left-[-1.1em] before:h-px before:w-[0.35em] before:bg-current">
                  <strong className="font-semibold text-ink">Meta Pixel</strong>, to measure our advertising on Facebook and Instagram and to show relevant
                  ads to people who have visited our website.
                </li>
              </ul>
              <p data-module="reveal" data-reveal="lines">
                These providers may store and process information internationally. You can block or delete cookies in
                your browser settings at any time, and you can still use our website without them.
              </p>
            </div>
          </li>
          <LegalItem
            text="04"
            title="Storage of Information"
            description="We store personal data securely using industry-standard practices to prevent unauthorised access, modification, or disclosure. We regularly review our security measures and data retention practices."
          />
          <LegalItem
            text="05"
            title="Disclosure of Information"
            description="We do not sell or rent your personal information. We may share your information with third-party service providers engaged by us (such as hosting, analytics and marketing platforms) only for the purposes described in this policy, such as responding to your enquiry and keeping you informed about our properties and services."
          />
          <LegalItem2
            text="06"
            title="Opting Out"
            description="You may unsubscribe from our communications at any time by clicking the “unsubscribe” link in our emails or by contacting us directly at "
          />
          <LegalItem
            text="07"
            title="Security"
            description="We take reasonable steps to protect your personal information. However, we cannot guarantee the security of information transmitted over the internet."
          />
          <LegalItem2
            text="08"
            title={"Access & Correction"}
            description="You may request access to the personal information we hold about you, or request corrections, by contacting us at "
          />
          <LegalItem
            text="09"
            title="Updates to this Policy"
            description="This Privacy Policy may be updated from time to time to reflect changes in practices or legal requirements. The updated version will be posted on this website. Continued use of our website indicates your acceptance of the revised policy."
          />
        </ol>{" "}
      </div>
    </section>
  );
}
