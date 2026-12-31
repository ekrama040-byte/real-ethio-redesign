export type LegalItem2Props = {
  text: string;
  title: string;
  description: string;
  link: string;
  label: string;
  description2: string;
};

export default function LegalItem2({ text, title, description, link, label, description2 }: LegalItem2Props) {
  return (
    <li className="grid gap-4">
      <hr className="mb-10 h-px w-full bg-line" aria-hidden="true" data-module="draw-line" />
      <div className="flex items-baseline gap-4">
        <span className="text-fluid-sm tabular-nums text-ink-muted" aria-hidden="true" data-module="reveal" data-reveal="self" data-y="16">
          {text}
        </span>
        <h2 className="text-fluid-lg font-normal leading-[1.3] text-ink" data-module="reveal">
          {title}
        </h2>
      </div>
      <div className="grid gap-4 text-pretty text-ink-muted">
        <p data-module="reveal" data-reveal="lines">
          {description}
          <a href={link} className="wrap-anywhere text-ink underline underline-offset-[0.2em] decoration-1 [&:hover]:decoration-2">
            {label}
          </a>
          {description2}
        </p>
      </div>
    </li>
  );
}
