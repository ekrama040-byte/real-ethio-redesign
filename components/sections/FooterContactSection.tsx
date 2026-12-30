export default function FooterContactSection() {
  return (
    <div className="footer__contact">
      <p className="footer__label">Contact</p>
      <a className="footer__link" href="mailto:info@realethio.com">
        info@realethio.com
      </a>
      <a className="footer__link" href="tel:+251911619180">
        +251 911 619 180
      </a>{" "}
      <hr className="footer__hr" />
      <p className="footer__label">Office</p>
      <p className="footer__blurb t-base">
        <a
          className="footer__link"
          href="https://www.google.com/maps/search/?api=1&query=Sheger+Building+Namibia+Street+Bole+Addis+Ababa"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sheger Building, Office 701, Namibia St, Bole
        </a>
      </p>{" "}
    </div>
  );
}
