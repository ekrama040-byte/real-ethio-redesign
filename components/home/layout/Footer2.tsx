export default function Footer2() {
  return (
    <nav className="footer__group" aria-label="Footer">
      <p className="footer__label">Navigation</p>
      <ul className="footer__list">
        <li>
          <a className="footer__link" href="/" data-barba-prevent="self" data-no-swup="">
            Home
          </a>
        </li>
        <li>
          <a className="footer__link" href="/about">
            About
          </a>
        </li>
        <li>
          <a className="footer__link" href="https://realethio.com/search-results/">
            Listings
          </a>
        </li>
        <li>
          <a className="footer__link" href="https://realethio.com/contact-us/">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
