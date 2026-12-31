import ProcessIntroSection from "@/components/home/sections/ProcessIntroSection";
import ProcessPostSection from "@/components/home/sections/ProcessPostSection";
import ProcessStep, { type ProcessStepProps } from "@/components/home/ui/ProcessStep";
import processStepsContent from "@/content/home-process-steps.json";

const processSteps = processStepsContent as ProcessStepProps[];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="process relative text-ink"
      data-module="process"
    >
      <ProcessIntroSection />
      <hr className="process__rule h-px w-full bg-process-line" data-ref="rule" aria-hidden="true" />
      <div className="relative py-section" data-ref="body">
        <div className="relative ml-[calc(50%-min(100%-var(--spacing-gutter)*2,38.75rem)*0.5)] mr-gutter pl-16 max-md:mx-auto max-md:w-[min(100%-var(--spacing-gutter)*2,38.75rem)] max-md:pl-[calc(var(--post-room)+1.5rem-var(--spacing-gutter))] md:pr-16" data-ref="track">
          <ProcessPostSection />
          <span className="absolute -top-section left-0 h-[calc(var(--progress,0)*(100%+var(--spacing-section)*2))] w-px bg-process-line max-md:left-[calc(var(--post-room)-var(--spacing-gutter))]" data-ref="line" aria-hidden="true" />
          <ol className="flex flex-col gap-[clamp(6rem,3rem+6.5vw,10rem)] md:mx-auto md:w-max md:max-w-full">
            {processSteps.map((item, i) => (
              <ProcessStep key={i} {...item} />
            ))}
          </ol>
        </div>
      </div>
      <hr className="process__rule h-px w-full bg-process-line" data-ref="rule" aria-hidden="true" />
    </section>
  );
}
