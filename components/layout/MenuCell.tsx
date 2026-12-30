export default function MenuCell() {
  return (
    <div className="menu__cell menu__cell--left menu__cell--upper">
      <p
        className="menu__label t-sm"
        data-module="reveal"
        data-duration="0.7"
        data-reveal="lines"
        data-when="cue"
        data-cue="menu:0.5"
        data-delay="0.27"
        data-reverse-speed="7"
      >
        Contact
      </p>
      <a
        className="menu__contact-link t-base"
        href="mailto:info@realethio.com"
        data-module="reveal"
        data-duration="0.7"
        data-reveal="lines"
        data-when="cue"
        data-cue="menu:0.5"
        data-delay="0.3"
        data-reverse-speed="7"
      >
        info@realethio.com
      </a>
      <a
        className="menu__contact-link t-base"
        href="tel:+251911619180"
        data-module="reveal"
        data-duration="0.7"
        data-reveal="lines"
        data-when="cue"
        data-cue="menu:0.5"
        data-delay="0.33"
        data-reverse-speed="7"
      >
        +251 911 619 180
      </a>{" "}
    </div>
  );
}
