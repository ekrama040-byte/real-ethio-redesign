import { useEffect, type MouseEvent, type RefObject } from "react";
import Link from "next/link";
import LaVidaGroupIcon from "@/components/icons/LaVidaGroupIcon";
import { BOOKING_HREF, NAV_ITEMS, type NavId } from "@/components/site/navigation";

type MobileMenuProps = {
  ref: RefObject<HTMLDialogElement | null>;
  activeId: NavId | null;
  onFollow: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
  onClosed: () => void;
};

/** A modal <dialog>: the browser keeps focus inside it, closes it on Escape and freezes the page behind. */
export default function MobileMenu({ ref, activeId, onFollow, onClosed }: MobileMenuProps) {
  // From 1024px up the links are in the bar itself.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => {
      if (wide.matches) ref.current?.close();
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [ref]);

  return (
    <dialog
      ref={ref}
      id="site-menu"
      aria-label="Menu"
      data-lenis-prevent=""
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-burgundy text-cream"
      onClose={onClosed}
    >
      <div className="flex min-h-full flex-col px-gutter pb-8">
        <div className="flex h-header shrink-0 items-center justify-between">
          <LaVidaGroupIcon />
          <button
            type="button"
            aria-label="Close menu"
            className="-mr-2 flex size-11 items-center justify-center"
            onClick={() => ref.current?.close()}
          >
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="w-7">
              <path d="M3 3 21 21M21 3 3 21" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile" className="my-auto py-8">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={active ? (item.href.includes("#") ? "location" : "page") : undefined}
                    className={`block py-2 text-4xl/tight tracking-tight ${
                      active ? "underline decoration-gold decoration-2 underline-offset-8" : ""
                    }`}
                    data-no-transition=""
                    onClick={(event) => onFollow(event, item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a href="https://realethio.com/search-results/" className="block py-2 text-4xl/tight tracking-tight">
                Listings
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col items-start gap-3 border-t border-cream/20 pt-6">
          <a href="tel:+251911619180" className="py-1">
            +251 911 619 180
          </a>
          <a href="mailto:info@realethio.com" className="py-1">
            info@realethio.com
          </a>
          <a
            href={BOOKING_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 w-full rounded-xs bg-gold px-6 py-4 text-center text-sm/none font-semibold tracking-[0.14em] text-burgundy uppercase"
          >
            Book a Viewing
          </a>
        </div>
      </div>
    </dialog>
  );
}
