export default function NewsletterFormSection() {
  return (
    <form
      data-hs-do-not-collect="true"
      className="newsletter__form"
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
      <div className="enquiry__trap" aria-hidden="true">
        <label>
          {"Leave this empty "}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="visually-hidden" htmlFor="nl-email">
        Email
      </label>
      <input
        className="newsletter__input"
        id="nl-email"
        type="email"
        name="email"
        placeholder="Enter Email"
        autoComplete="email"
        required
        aria-describedby="nl-status"
      />
      <button className="newsletter__button" type="submit" data-label="Register">
        Register
      </button>
    </form>
  );
}
