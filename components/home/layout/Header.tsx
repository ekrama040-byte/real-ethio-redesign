"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import LaVidaGroupIcon from "@/components/icons/LaVidaGroupIcon";
import MenuToggleIcon from "@/components/icons/MenuToggleIcon";
import BrandmarkSvgIcon from "@/components/icons/BrandmarkSvgIcon";

type NavItem = {
  id: string;
  label: string;
  href: string;
  selector?: string;
};

const NAV_LINKS: NavItem[] = [
  { id: "home", label: "Home", href: "/", selector: ".hero-stage" },
  { id: "process", label: "About", href: "/#process", selector: "#process, .process" },
  { id: "residences", label: "Residences", href: "/#residences", selector: "#residences, .projects-stage" },
  // { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "#contact", selector: "#contact, footer.footer" },
];

const BOOKING_HREF =
  "https://wa.me/251911619180?text=Hello%20Real%20Ethio%2C%20I%20would%20like%20to%20book%20a%20property%20viewing.";

const HEADER_CSS = `
  .re-nav {
    display: none;
  }
  .re-cta {
    display: none;
  }

  @media (min-width: 768px) {
    .header .menu-toggle {
      display: none !important;
    }

    .header__inner {
      display: grid !important;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 1.5rem;
    }

    .header__inner .brandmark {
      justify-self: start;
    }

    .re-nav {
      display: flex;
      align-items: center;
      justify-self: center;
      gap: 2.25rem;
    }

    .re-nav__link {
      position: relative;
      font-family: var(--f-sans, "Mulish", sans-serif);
      font-size: 0.92rem;
      font-weight: 500;
      letter-spacing: 0.02em;
      color: currentColor;
      opacity: 0.85;
      padding: 0.35rem 0;
      transition: opacity 0.25s ease;
      white-space: nowrap;
      cursor: pointer;
    }

    .re-nav__link:hover,
    .re-nav__link.is-active {
      opacity: 1;
    }

    .re-nav__link::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -2px;
      height: 1.5px;
      background: currentColor;
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.28s ease;
    }

    .re-nav__link:hover::after,
    .re-nav__link.is-active::after {
      transform: scaleX(1);
    }

    .re-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      justify-self: end;
      background: #cca96e;
      color: #ffffff !important;
      font-family: var(--f-sans, "Mulish", sans-serif);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      padding: 0.85rem 1.45rem;
      border-radius: 2px;
      white-space: nowrap;
      transition: background 0.25s ease, transform 0.2s ease;
    }

    .re-cta:hover {
      background: #b89458;
      transform: translateY(-1px);
    }
  }
`;

function scrollToSelector(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: "smooth" });
  return true;
}

export default function Header() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>(
    pathname === "/about" ? "about" : "home"
  );

  // Scroll to hash target when arriving from another page (e.g. /about -> /#residences)
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const match = NAV_LINKS.find((item) => item.id === hash);
    if (!match?.selector) return;

    const timer = window.setTimeout(() => {
      if (scrollToSelector(match.selector!)) {
        setActiveId(match.id);
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Move active underline automatically while scrolling
  useEffect(() => {
    let raf = 0;

    const updateActive = () => {
      const triggerY = window.innerHeight * 0.35;

      const footer = document.querySelector<HTMLElement>("#contact, footer.footer");
      if (footer && footer.getBoundingClientRect().top <= window.innerHeight * 0.65) {
        setActiveId("contact");
        return;
      }

      if (pathname === "/about") {
        setActiveId("about");
        return;
      }

      const residences = document.querySelector<HTMLElement>("#residences, .projects-stage");
      if (residences && residences.getBoundingClientRect().top <= triggerY) {
        setActiveId("residences");
        return;
      }

      const process = document.querySelector<HTMLElement>("#process, .process");
      if (process && process.getBoundingClientRect().top <= triggerY) {
        setActiveId("process");
        return;
      }

      setActiveId("home");
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    // Contact works on any page
    if (item.id === "contact" && item.selector) {
      e.preventDefault();
      if (scrollToSelector(item.selector)) {
        setActiveId("contact");
        window.history.replaceState(null, "", "#contact");
      }
      return;
    }

    // Home / Process / Residences scroll smoothly when already on "/"
    if (pathname === "/" && item.selector) {
      e.preventDefault();
      if (item.id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveId("home");
        window.history.replaceState(null, "", "/");
      } else if (scrollToSelector(item.selector)) {
        setActiveId(item.id);
        window.history.replaceState(null, "", `/#${item.id}`);
      }
      return;
    }

    // Cross-page navigation (e.g. "/" -> "/about" or "/about" -> "/#residences")
    e.preventDefault();
    window.location.href = item.href;
  };

  return (
    <header className="header" data-module="header">
      <style dangerouslySetInnerHTML={{ __html: HEADER_CSS }} />

      {/* Interactive Layer */}
      <div className="header__layer">
        <div className="container container--bleed header__inner">
          <a
            className="brandmark"
            href="/"
            aria-label="Real Ethio, home"
            data-barba-prevent="self"
            data-no-swup=""
            onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
          >
            <LaVidaGroupIcon />
          </a>

          <nav className="re-nav" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`re-nav__link${activeId === item.id ? " is-active" : ""}`}
                data-barba-prevent="self"
                data-no-swup=""
                onClick={(e) => handleNavClick(e, item)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="re-cta"
            href={BOOKING_HREF}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a Viewing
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

      {/* Over-Dark Mirror Layer (driven by main.js) */}
      <div
        className="header__layer header__layer--over-dark"
        data-ref="overlay"
        aria-hidden="true"
        inert
      >
        <div className="container container--bleed header__inner">
          <span className="brandmark">
            <BrandmarkSvgIcon />
          </span>

          <div className="re-nav" aria-hidden="true">
            {NAV_LINKS.map((item) => (
              <span
                key={item.id}
                className={`re-nav__link${activeId === item.id ? " is-active" : ""}`}
              >
                {item.label}
              </span>
            ))}
          </div>

          <span className="re-cta" aria-hidden="true">
            Book a Viewing
          </span>

          <span className="menu-toggle">
            <MenuToggleIcon />
          </span>
        </div>
      </div>
    </header>
  );
}
