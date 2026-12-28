import LaVidaGroupIcon from "@/components/icons/LaVidaGroupIcon";
import MenuToggleIcon from "@/components/icons/MenuToggleIcon";
import BrandmarkSvgIcon from "@/components/icons/BrandmarkSvgIcon";

export default function Header() {
  return (
    <header className="header" data-module="header">
      <div className="header__layer">
        <div className="container container--bleed header__inner">
          <a className="brandmark" href="/" aria-label="Real Ethio, home" data-barba-prevent="self" data-no-swup="">
            <LaVidaGroupIcon />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="site-menu"
          >
            <MenuToggleIcon />
          </button>
        </div>
      </div>
      <div className="header__layer header__layer--over-dark" data-ref="overlay" aria-hidden="true" inert>
        <div className="container container--bleed header__inner">
          <span className="brandmark">
            <BrandmarkSvgIcon />
          </span>
          <span className="menu-toggle">
            <MenuToggleIcon />
          </span>
        </div>
      </div>
    </header>
  );
}
