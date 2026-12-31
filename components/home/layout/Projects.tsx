export default function Projects() {
  return (
    <nav className="projects__pager absolute top-1/2 left-0 z-3 flex flex-col gap-10 transform-[translateY(-50%)] max-lg:hidden" data-ref="pager" aria-label="Projects">
      <button className="group relative flex items-center gap-4.5" type="button" data-go="0" aria-label="Go to Bole Residence">
        <span className="relative h-px w-11.5 bg-hairline/40" aria-hidden="true">
          <span className="pager__fill absolute top-0 left-0 h-px w-full bg-hairline transform-[scaleX(0)] origin-left" />
        </span>
        <span className="pager__num text-fluid-sm leading-[1.25] tracking-display opacity-40">01</span>
        <span className="-ml-1.5 text-fluid-sm leading-[1.25] tracking-display whitespace-nowrap uppercase opacity-0 transform-[translate(-0.5rem)] transition-[opacity,transform] duration-300 ease-out group-hocus:opacity-100 group-hocus:transform-none" aria-hidden="true">
          Bole Residence
        </span>
      </button>
      <button className="group relative flex items-center gap-4.5" type="button" data-go="1" aria-label="Go to Old Airport Villas">
        <span className="relative h-px w-11.5 bg-hairline/40" aria-hidden="true">
          <span className="pager__fill absolute top-0 left-0 h-px w-full bg-hairline transform-[scaleX(0)] origin-left" />
        </span>
        <span className="pager__num text-fluid-sm leading-[1.25] tracking-display opacity-40">02</span>
        <span className="-ml-1.5 text-fluid-sm leading-[1.25] tracking-display whitespace-nowrap uppercase opacity-0 transform-[translate(-0.5rem)] transition-[opacity,transform] duration-300 ease-out group-hocus:opacity-100 group-hocus:transform-none" aria-hidden="true">
          Old Airport Villas
        </span>
      </button>
      <button className="group relative flex items-center gap-4.5" type="button" data-go="2" aria-label="Go to Kazanchis Suites">
        <span className="relative h-px w-11.5 bg-hairline/40" aria-hidden="true">
          <span className="pager__fill absolute top-0 left-0 h-px w-full bg-hairline transform-[scaleX(0)] origin-left" />
        </span>
        <span className="pager__num text-fluid-sm leading-[1.25] tracking-display opacity-40">03</span>
        <span className="-ml-1.5 text-fluid-sm leading-[1.25] tracking-display whitespace-nowrap uppercase opacity-0 transform-[translate(-0.5rem)] transition-[opacity,transform] duration-300 ease-out group-hocus:opacity-100 group-hocus:transform-none" aria-hidden="true">
          Kazanchis Suites
        </span>
      </button>
    </nav>
  );
}
