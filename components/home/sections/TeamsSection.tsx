export default function TeamsSection() {
  return (
    <section className="teams" data-module="teams" data-theme="dark" aria-labelledby="teams-title">
      <div className="teams__media" aria-hidden="true">
        <div className="teams__pic" data-ref="pic">
          <img
            src="/teams/balcony-1800.webp"
            srcSet="/teams/balcony-1200.webp 1200w, /teams/balcony-1800.webp 1800w"
            sizes="100vw"
            alt=""
            width="1800"
            height="2026"
            loading="lazy"
            data-warm=""
            decoding="async"
            fetchPriority="low"
          />
        </div>
      </div>
      <div className="container teams__body">
        <div className="teams__row" data-module="parallax" data-speed="-0.06">
          <h2 className="teams__heading t-2xl" id="teams-title" data-module="reveal">
            No home is
            <br />
            found alone.
          </h2>
          <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.25">
            Real Ethio coordinates vetted legal advisors, property inspectors, maintenance crews, and security & landscaping
            teams so every lease, purchase, and managed asset runs effortlessly.
          </p>
        </div>
      </div>
      <hr className="teams__rule" aria-hidden="true" />
      <div className="container teams__body">
        <p className="teams__label t-base" data-module="reveal" data-reveal="lines">
          Trusted across Addis Ababa
        </p>
        <ul className="teams__grid" data-ref="grid">
          <li className="team">
            <div className="team__logo">
              <img
                className="team__mark"
                src="/teams/owen.svg"
                alt="Owen Consulting"
                width="400"
                height="109"
                style={{ "--mark-scale": "1.01" } as React.CSSProperties}
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <img
                className="team__mark"
                src="/teams/burchills.svg"
                alt="Burchills Engineering Solutions"
                width="416"
                height="105"
                style={{ "--mark-scale": "1.05" } as React.CSSProperties}
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <img
                className="team__mark"
                src="/teams/altitude-town-planning.svg"
                alt="Altitude Town Planning"
                width="663"
                height="442"
                style={{ "--mark-scale": "1.12" } as React.CSSProperties}
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <img
                className="team__mark"
                src="/teams/aqualogical.svg"
                alt="Aqualogical"
                width="1119"
                height="625"
                style={{ "--mark-scale": "1.02" } as React.CSSProperties}
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <img
                className="team__mark"
                src="/teams/agla.svg"
                alt="AGLA"
                width="684"
                height="344"
                style={{ "--mark-scale": "0.97" } as React.CSSProperties}
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <img
                className="team__mark"
                src="/teams/velocity.svg"
                alt="Velocity"
                width="712"
                height="514"
                style={{ "--mark-scale": "1.16" } as React.CSSProperties}
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <img
                className="team__mark"
                src="/teams/tpm-builders.svg"
                alt="TPM Builders"
                width="1385"
                height="643"
                style={{ "--mark-scale": "0.93" } as React.CSSProperties}
                loading="lazy"
                data-warm=""
                decoding="async"
              />
            </div>
          </li>
        </ul>
        <div className="teams__pool" data-ref="pool" hidden>
          <img
            className="team__mark"
            src="/teams/intrax.svg"
            alt="Intrax"
            width="2292"
            height="579"
            style={{ "--mark-scale": "1.05" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/anz.svg"
            alt="ANZ"
            width="1270"
            height="401"
            style={{ "--mark-scale": "0.94" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/abi-interiors.svg"
            alt="ABI Interiors"
            width="1059"
            height="820"
            style={{ "--mark-scale": "1.20" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/ampflo.svg"
            alt="Ampflo"
            width="1114"
            height="388"
            style={{ "--mark-scale": "0.90" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/mitchell-brandtman.svg"
            alt="Mitchell Brandtman"
            width="1232"
            height="266"
            style={{ "--mark-scale": "1.14" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/northrop.svg"
            alt="Northrop"
            width="1997"
            height="287"
            style={{ "--mark-scale": "1.31" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/charter-keck-cramer.svg"
            alt="Charter Keck Cramer"
            width="2399"
            height="763"
            style={{ "--mark-scale": "0.94" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/by-culprit.svg"
            alt="By Culprit"
            width="248"
            height="74"
            style={{ "--mark-scale": "0.97" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/mewing.svg"
            alt="Mewing Planning Consultants"
            width="944"
            height="280"
            style={{ "--mark-scale": "0.97" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/mcgrath.svg"
            alt="McGrath"
            width="1105"
            height="204"
            style={{ "--mark-scale": "1.23" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
          <img
            className="team__mark"
            src="/teams/cbre.svg"
            alt="CBRE"
            width="2186"
            height="543"
            style={{ "--mark-scale": "1.06" } as React.CSSProperties}
            loading="lazy"
            data-warm=""
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
