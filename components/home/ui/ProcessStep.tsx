export type ProcessStepProps = {
  text: string;
  title: string;
  description: string;
};

export default function ProcessStep({ text, title, description }: ProcessStepProps) {
  return (
    <li className="process__step">
      <span className="process__num" data-module="reveal" data-trigger=".process__step" aria-hidden="true">
        {text}
      </span>
      <div className="process__copy">
        <h3 className="process__name t-normal" data-module="reveal" data-trigger=".process__step" data-delay="0.12">
          {title}
        </h3>
        <p
          className="process__text t-base"
          data-module="reveal"
          data-reveal="lines"
          data-trigger=".process__step"
          data-delay="0.2"
        >
          {description}
        </p>
      </div>
    </li>
  );
}
