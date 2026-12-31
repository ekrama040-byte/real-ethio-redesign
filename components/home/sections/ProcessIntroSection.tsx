export default function ProcessIntroSection() {
  return (
    <div className="grid content-center min-h-svh max-md:content-start max-md:pt-[24svh]">
      <div className="grid grid-cols-12 gap-grid mx-auto w-full max-w-400 px-gutter max-md:grid-cols-6">
        <h2 className="col-span-full row-start-1 text-[calc(var(--text-fluid-3xl)*1.5)] font-semibold leading-display max-md:text-[calc(var(--text-fluid-3xl)*1.7)]" data-module="reveal">
          A process built
          <br className="max-md:hidden" />
          {" for peace of mind."}
        </h2>
        <p className="col-[9/-1] row-start-2 justify-self-end mt-16 text-[calc(var(--text-fluid-xl)*1.7)] leading-heading uppercase max-md:col-span-full max-md:mt-36" data-module="reveal" data-delay="0.15">
          Our
          <br />
          process
        </p>
      </div>
    </div>
  );
}
