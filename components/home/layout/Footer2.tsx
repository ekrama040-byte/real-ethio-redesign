export default function Footer2() {
  return (
    <nav className="flex flex-col gap-6" aria-label="Footer">
      <p className="leading-[1.28] uppercase text-white/40">Navigation</p>
      <ul className="flex flex-col gap-4.5">
        <li>
          <a className="relative inline-block leading-[1.25] underline-grow" href="/" data-barba-prevent="self" data-no-swup="">
            Home
          </a>
        </li>
        <li>
          <a className="relative inline-block leading-[1.25] underline-grow" href="/about">
            About
          </a>
        </li>
        <li>
          <a className="relative inline-block leading-[1.25] underline-grow" href="https://realethio.com/search-results/">
            Listings
          </a>
        </li>
        <li>
          <a className="relative inline-block leading-[1.25] underline-grow" href="https://realethio.com/contact-us/">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
