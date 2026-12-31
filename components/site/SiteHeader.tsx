"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LaVidaGroupIcon from "@/components/icons/LaVidaGroupIcon";
import MobileMenu from "@/components/site/MobileMenu";
import {
  BOOKING_HREF,
  NAV_ITEMS,
  activeNavId,
  isOverHero,
  linkedSection,
  scrollToSection,
  type NavId,
} from "@/components/site/navigation";

/** Runs once main.js has finished laying the page out (or could not load). Until then the loading screen covers it. */
function whenPageIsLaidOut(callback: () => void): () => void {
  const root = document.documentElement;
  const isReady = () => root.classList.contains("is-loaded") || root.classList.contains("no-engine");
  let frame = 0;
  const run = () => {
    observer.disconnect();
    frame = requestAnimationFrame(callback);
  };
  const observer = new MutationObserver(() => {
    if (isReady()) run();
  });
  if (isReady()) run();
  else observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}

export default function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overHero, setOverHero] = useState(pathname === "/");
  const [activeId, setActiveId] = useState<NavId | null>(
    pathname === "/" ? "home" : pathname === "/about" ? "about" : null,
  );

  useEffect(() => {
    let frame = 0;
    const update = () => {
      setOverHero(isOverHero());
      setActiveId(activeNavId(pathname));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    schedule();
    // capture: also hears the box that scrolls instead of the window on phones (see scrollToSection).
    const listening = { capture: true, passive: true };
    window.addEventListener("scroll", schedule, listening);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, listening);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  // Arriving from another page at a section (/#residences): pinning moves the sections
  // after the browser's own jump, so go there again once the page has its final layout.
  useEffect(() => {
    const section = linkedSection(window.location.hash);
    if (!section) return;
    const cancel = whenPageIsLaidOut(() => scrollToSection(section, "instant"));
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchmove", cancel, { once: true, passive: true });
    return () => {
      cancel();
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchmove", cancel);
    };
  }, [pathname]);

  const openMenu = () => {
    menuRef.current?.showModal();
    setMenuOpen(true);
  };

  const followLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    menuRef.current?.close();

    const section = linkedSection(href);
    if (section) {
      event.preventDefault();
      scrollToSection(section);
      window.history.replaceState(null, "", `#${section.id}`);
    } else if (href === pathname) {
      event.preventDefault();
      scrollToSection(document.querySelector("main") ?? document.body);
      window.history.replaceState(null, "", pathname);
    }
    // Anything else is another page: the link opens it.
  };

  return (
    // "header" is the name main.js knows the bar by (it freezes it while the page loads).
    <header
      className={`header fixed inset-x-0 top-0 z-200 h-header text-cream transition-colors duration-300 ${
        overHero
          ? "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-1 before:h-[180%] before:bg-linear-to-b before:from-black/70 before:via-black/55 before:via-40% before:to-transparent"
          : "border-b border-cream/15 bg-burgundy"
      }`}
    >
      <div className="flex h-full items-center justify-between gap-6 px-gutter">
        <Link
          href="/"
          aria-label="Real Ethio, home"
          className="shrink-0"
          data-no-transition=""
          onClick={(event) => followLink(event, "/")}
        >
          <LaVidaGroupIcon />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={active ? (item.href.includes("#") ? "location" : "page") : undefined}
                    className={`relative block py-2 text-[0.95rem] font-medium whitespace-nowrap after:absolute after:inset-x-0 after:bottom-0.5 after:h-[1.5px] after:origin-left after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      active ? "after:scale-x-100" : "after:scale-x-0"
                    }`}
                    data-no-transition=""
                    onClick={(event) => followLink(event, item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-5">
          <a
            href={BOOKING_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xs bg-gold px-6 py-3.5 text-xs/none font-semibold tracking-[0.14em] whitespace-nowrap text-burgundy uppercase transition-colors duration-300 hover:bg-cream md:block"
          >
            Book a Viewing
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="-mr-2 flex size-11 items-center justify-center lg:hidden"
            onClick={openMenu}
          >
            <svg viewBox="0 0 35 24" fill="currentColor" aria-hidden="true" className="w-8">
              <path d="M0 0H35V3H0zM0 10.5H35V13.5H0zM0 21H35V24H0z" />
            </svg>
          </button>
        </div>
      </div>

      <MobileMenu ref={menuRef} activeId={activeId} onFollow={followLink} onClosed={() => setMenuOpen(false)} />
    </header>
  );
}
