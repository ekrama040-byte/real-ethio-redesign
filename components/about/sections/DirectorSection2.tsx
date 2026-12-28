export default function DirectorSection2() {
  return (
    <article className="director" aria-labelledby="director-operations">
      <div>
        <h3 className="director__name t-base" id="director-operations" data-module="reveal">
          Property Management Team
        </h3>
        <p className="director__role" data-module="reveal" data-reveal="lines" data-delay="0.1">
          Legal, Leasing &amp; Operations
        </p>
      </div>
      <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.2">
        Contract signing support, rent collection, and full property care.
      </p>
      <p className="t-base" data-module="reveal" data-reveal="lines" data-delay="0.3">
        Our dedicated operations specialists manage properties on behalf of resident and diaspora owners—handling
        tenant placement, legal documentation, tax and utility payments, preventive maintenance, security, cleaning,
        and landscaping so every asset performs year after year.
      </p>
    </article>
  );
}
