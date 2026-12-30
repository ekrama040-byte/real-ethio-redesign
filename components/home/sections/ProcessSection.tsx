import ProcessIntroSection from "@/components/home/sections/ProcessIntroSection";
import ProcessPostSection from "@/components/home/sections/ProcessPostSection";
import ProcessStep, { type ProcessStepProps } from "@/components/home/ui/ProcessStep";
import processStepsContent from "@/content/home-process-steps.json";

const processSteps = processStepsContent as ProcessStepProps[];

export default function ProcessSection() {
  return (
    <section
      className="section process"
      data-module="process"
      data-hero-next=""
      data-cue-source=""
      data-pin-container=""
    >
      <ProcessIntroSection />
      <hr className="process__rule" data-ref="rule" aria-hidden="true" />
      <div className="process__body" data-ref="body">
        <div className="process__track" data-ref="track">
          <ProcessPostSection />
          <span className="process__line" data-ref="line" aria-hidden="true" />
          <ol className="process__steps">
            {processSteps.map((item, i) => (
              <ProcessStep key={i} {...item} />
            ))}
          </ol>
        </div>
      </div>
      <hr className="process__rule" data-ref="rule" aria-hidden="true" />
    </section>
  );
}
