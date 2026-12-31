export default function NewsletterFormSection() {
  return (
    <form
      data-hs-do-not-collect="true"
      className="flex will-change-transform max-lg:w-full"
      data-ref="formB"
      data-module="reveal"
      data-reveal="self"
      data-y="16"
      data-when="cue"
      data-cue="newsletter:0.78"
      data-cue-media="(min-width: 1024px)"
      data-delay="0.25"
      action="mailto:info@realethio.com"
      method="post"
      noValidate
    >
      <input type="hidden" name="enquiry_type" defaultValue="signup" />
      <input type="hidden" name="form" defaultValue="home" />
      <div className="enquiry__trap absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          {"Leave this empty "}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="sr-only" htmlFor="nl-email">
        Email
      </label>
      <input
        className="newsletter__input min-w-0 py-2.5 pl-5 pr-10 appearance-none rounded-none border-0 border-b border-burgundy bg-transparent text-burgundy max-lg:flex-[1_1_0] lg:w-65.5 placeholder:text-burgundy placeholder:opacity-20 focus-visible:rounded-none"
        id="nl-email"
        type="email"
        name="email"
        placeholder="Enter Email"
        autoComplete="email"
        required
        aria-describedby="nl-status"
      />
      <button className="newsletter__button relative px-5 py-2.5 overflow-hidden bg-burgundy whitespace-nowrap text-cream [transition:min-width_0.3s_var(--ease-out),opacity_0.2s] after:absolute after:inset-x-5 after:top-[calc(50%+0.77em)] after:h-px after:bg-current after:pointer-events-none after:transform-[scaleX(0)] after:origin-right after:transition-[transform] after:duration-600 after:ease-out enabled:hocus:after:transform-[scaleX(1)] enabled:hocus:after:origin-left" type="submit" data-label="Register">
        Register
      </button>
    </form>
  );
}
