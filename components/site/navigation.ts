export type NavId = "home" | "process" | "residences" | "about" | "contact";

export type NavItem = { id: NavId; label: string; href: string };

/** Links with a "#" point at a section by its id; the others are pages. */
export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "process", label: "About", href: "/#process" },
  { id: "residences", label: "Residences", href: "/#residences" },
  // { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const BOOKING_HREF =
  "https://wa.me/251911619180?text=Hello%20Real%20Ethio%2C%20I%20would%20like%20to%20book%20a%20property%20viewing.";

/**
 * main.js pins some sections: it wraps them in a taller .pin-spacer and holds them on
 * screen while it scrolls past. The wrapper is what has the section's real place on the page.
 */
function placedElement(section: Element): Element {
  return section.closest(".pin-spacer") ?? section;
}

function sectionBox(section: Element): DOMRect {
  return placedElement(section).getBoundingClientRect();
}

/** Not window.scrollTo: on phones main.js moves the page into a box of its own (.page-scroll) and that is what scrolls. */
export function scrollToSection(section: Element, behavior: ScrollBehavior = "smooth") {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  placedElement(section).scrollIntoView({ behavior: calm ? "instant" : behavior });
}

/** The section a link points at, when it is on this page. */
export function linkedSection(href: string): HTMLElement | null {
  const id = href.split("#")[1];
  return id ? document.getElementById(id) : null;
}

/** Which link the current scroll position belongs to; null between the linked sections. */
export function activeNavId(pathname: string): NavId | null {
  const contact = document.getElementById("contact");
  if (contact && contact.getBoundingClientRect().top <= window.innerHeight * 0.65) return "contact";
  if (pathname === "/about") return "about";
  if (pathname !== "/") return null;

  const line = window.innerHeight * 0.35;
  for (const id of ["process", "residences"] as const) {
    const section = document.getElementById(id);
    if (!section) continue;
    const box = sectionBox(section);
    if (box.top > line) return id === "process" ? "home" : null;
    if (box.bottom > line) return id;
  }
  return null;
}

/** Only the home hero sits under a see-through bar; it turns solid as the hero's closing wipe starts. */
export function isOverHero(): boolean {
  const stage = document.querySelector(".hero-stage");
  return stage !== null && stage.getBoundingClientRect().bottom > window.innerHeight;
}
