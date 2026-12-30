import HeroArrowIcon from "@/components/home/icons/HeroArrowIcon";

export default function HeroIntroBand() {
  return (
    <section
      id="hero-intro"
      data-theme="dark"
      style={{
        position: "relative",
        zIndex: 3,
        backgroundColor: "#2b000c",
        color: "#f5f2ee",
        paddingBlock: "clamp(5rem, 10vw, 9rem)",
      }}
    >
      <div className="container container--bleed">
        <div className="hero__f2-top">
          <h2 className="t-xl t-caps hero__f2-heading" data-module="reveal">
            Homes, curated
            <br className="hero__break" />
            {" with intention."}
          </h2>
          <a className="hero__cta t-base" href="/about">
            {"About Us "}
            <HeroArrowIcon />
          </a>
        </div>

        <span
          className="hero__f2-line"
          aria-hidden="true"
          style={{ marginBlock: "clamp(1.75rem, 3vw, 2.5rem)" }}
        />

        <div className="hero__f2-cols">
          <p className="t-base hero__f2-body" data-module="reveal" data-reveal="lines">
            We connect diplomats, expats, diaspora families, and local buyers with verified residences and commercial
            spaces across Addis Ababa. For over eight years, our team has guided every client personally from initial
            search through handover.
          </p>
          <p className="t-base hero__f2-body" data-module="reveal" data-reveal="lines" data-delay="0.1">
            For us, real estate goes well beyond a listing. It&apos;s about neighborhood security, natural light,
            verified ownership, transparent lease agreements, and ongoing property care that lets you settle in with
            complete peace of mind.
          </p>
          <p className="t-base hero__f2-body" data-module="reveal" data-reveal="lines" data-delay="0.2">
            From Bole and Old Airport to Kazanchis and CMC, we handle every detail—property assessment, legal contract
            support, rent collection, and maintenance—delivering lasting value for both tenants and property owners.
          </p>
        </div>

        <span
          className="hero__f2-line"
          aria-hidden="true"
          style={{ marginBlock: "clamp(3.5rem, 6vw, 5.5rem) clamp(2.5rem, 4vw, 3.5rem)" }}
        />

        <dl
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "clamp(2rem, 5vw, 4rem)",
            margin: 0,
          }}
        >
          <div>
            <dt className="t-xl t-caps" data-module="reveal">8+ Years</dt>
            <dd className="t-base" style={{ margin: "0.75rem 0 0", opacity: 0.82 }}>
              Serving diplomats, expats, diaspora and local clients in Addis Ababa
            </dd>
          </div>
          <div>
            <dt className="t-xl t-caps" data-module="reveal" data-delay="0.1">1,700+</dt>
            <dd className="t-base" style={{ margin: "0.75rem 0 0", opacity: 0.82 }}>
              Verified residential &amp; commercial listings across Ethiopia
            </dd>
          </div>
          <div>
            <dt className="t-xl t-caps" data-module="reveal" data-delay="0.2">100%</dt>
            <dd className="t-base" style={{ margin: "0.75rem 0 0", opacity: 0.82 }}>
              End-to-end support from viewing to legal contract &amp; management
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
