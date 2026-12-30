import MenuCell from "@/components/layout/MenuCell";
import MenuCell2 from "@/components/layout/MenuCell2";

export default function MenuPanelSection() {
  return (
    <div className="menu__panel menu__panel--contact" data-panel="contact" data-cue-source="" inert>
      <p className="menu__eyebrow t-base">
        <span
          data-module="reveal"
          data-duration="0.7"
          data-reveal="lines"
          data-when="cue"
          data-cue="menu:0.5"
          data-delay="0.21"
          data-reverse-speed="7"
        >
          Let’s talk
        </span>
      </p>
      <MenuCell />
      <MenuCell2 />
      <div className="menu__cell menu__cell--right menu__cell--lower menu__legal">
        <a
          className="menu__contact-link t-base"
          href="/terms-conditions"
          data-module="reveal"
          data-duration="0.7"
          data-reveal="lines"
          data-when="cue"
          data-cue="menu:0.5"
          data-delay="0.39"
          data-reverse-speed="7"
          data-barba-prevent="self"
          data-no-swup=""
        >
          {"Terms & Conditions"}
        </a>
        <a
          className="menu__contact-link t-base"
          href="/privacy-policy"
          data-module="reveal"
          data-duration="0.7"
          data-reveal="lines"
          data-when="cue"
          data-cue="menu:0.5"
          data-delay="0.42"
          data-reverse-speed="7"
        >
          Privacy Policy
        </a>
      </div>
    </div>
  );
}
