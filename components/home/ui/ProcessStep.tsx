export type ProcessStepProps = {
  text: string;
  title: string;
  description: string;
};

export default function ProcessStep({ text, title, description }: ProcessStepProps) {
  return (
    <li className="process__step flex items-baseline gap-5.75 max-md:grid max-md:grid-cols-[auto_minmax(0,1fr)] max-md:gap-x-4 max-md:gap-y-6">
      <span className="flex-none min-w-[calc(var(--text-fluid-3xl)*0.989)] text-[calc(var(--text-fluid-3xl)*1.15)] leading-none tracking-display max-md:min-w-[calc(var(--text-fluid-3xl)*1.462)] max-md:text-[calc(var(--text-fluid-3xl)*1.7)]" data-module="reveal" data-trigger=".process__step" aria-hidden="true">
        {text}
      </span>
      <div className="flex flex-col gap-6.5 max-w-120 max-md:contents">
        <h3 className="text-[calc(var(--text-fluid-md)*1.3)] font-normal leading-heading normal-case max-md:col-start-2 max-md:row-start-1" data-module="reveal" data-trigger=".process__step" data-delay="0.12">
          {title}
        </h3>
        <p
          className="leading-lead text-pretty max-md:col-span-full max-md:row-start-2"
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
