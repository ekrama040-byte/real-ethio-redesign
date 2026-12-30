export type LegalItemProps = {
  text: string;
  title: string;
  description: string;
};

export default function LegalItem({ text, title, description }: LegalItemProps) {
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
        </p>
      </div>
    </li>
  );
}
