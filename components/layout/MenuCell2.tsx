export default function MenuCell2() {
  return (
    <div className="menu__cell menu__cell--left menu__cell--lower">
      <p
        className="menu__label t-sm"
        data-module="reveal"
        data-duration="0.7"
        data-reveal="lines"
        data-when="cue"
        data-cue="menu:0.5"
        data-delay="0.33"
        data-reverse-speed="7"
      >
        Office
      </p>
      <p
        className="menu__based t-base"
        data-module="reveal"
        data-duration="0.7"
        data-reveal="self"
        data-y="12"
        data-when="cue"
        data-cue="menu:0.5"
        data-delay="0.36"
        data-reverse-speed="7"
      >
        <a
          className="menu__contact-link"
          href="https://www.google.com/maps/search/?api=1&query=Sheger+Building+Namibia+Street+Bole+Addis+Ababa"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sheger Building, Office 701, Bole
        </a>
      </p>{" "}
    </div>
  );
}
