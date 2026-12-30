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
    <li className="legal__item">
      <hr className="legal__rule" aria-hidden="true" data-module="draw-line" />
      <div className="legal__head">
        <span className="legal__num" aria-hidden="true" data-module="reveal" data-reveal="self" data-y="16">
          {text}
        </span>
        <h2 className="legal__heading t-lg" data-module="reveal">
          {title}
        </h2>
      </div>
      <div className="legal__body legal__prose t-base">
        <p data-module="reveal" data-reveal="lines">
          {description}
          <a href={link} className="legal__link">
            {label}
          </a>
          {description2}
        </p>
      </div>
    </li>
  );
}
