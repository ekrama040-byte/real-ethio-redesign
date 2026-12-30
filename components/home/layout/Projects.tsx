export default function Projects() {
  return (
    <nav className="projects__pager" data-ref="pager" aria-label="Projects">
      <button className="pager__item" type="button" data-go="0" aria-label="Go to Bole Residence">
        <span className="pager__track" aria-hidden="true">
          <span className="pager__fill" />
        </span>
        <span className="pager__num">01</span>
        <span className="pager__label" aria-hidden="true">
          Bole Residence
        </span>
      </button>
      <button className="pager__item" type="button" data-go="1" aria-label="Go to Old Airport Villas">
        <span className="pager__track" aria-hidden="true">
          <span className="pager__fill" />
        </span>
        <span className="pager__num">02</span>
        <span className="pager__label" aria-hidden="true">
          Old Airport Villas
        </span>
      </button>
      <button className="pager__item" type="button" data-go="2" aria-label="Go to Kazanchis Suites">
        <span className="pager__track" aria-hidden="true">
          <span className="pager__fill" />
        </span>
        <span className="pager__num">03</span>
        <span className="pager__label" aria-hidden="true">
          Kazanchis Suites
        </span>
      </button>
    </nav>
  );
}
