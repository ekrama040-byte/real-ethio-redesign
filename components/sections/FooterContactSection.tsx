export default function FooterContactSection() {
  return (
    <div className="flex flex-col gap-10 w-max min-w-51.5 max-lg:order-3 max-lg:gap-6 max-lg:w-full max-lg:min-w-0 max-md:order-2 max-md:gap-[5.96vw]">
      <p className="leading-[1.28] uppercase text-white/40">Contact</p>
      <a className="relative inline-block self-start leading-[1.25] underline-grow" href="mailto:info@realethio.com">
        info@realethio.com
      </a>
      <a className="relative inline-block self-start leading-[1.25] underline-grow" href="tel:+251911619180">
        +251 911 619 180
      </a>{" "}
      <hr className="h-px w-full bg-white/40 max-lg:my-3 max-md:hidden" />
      <p className="leading-[1.28] uppercase text-white/40 max-md:mt-[9.09vw]">Office</p>
      <p className="max-w-68 leading-[1.5] text-pretty max-lg:max-w-88">
        <a
          className="relative inline-block leading-[1.25] underline-grow"
          href="https://www.google.com/maps/search/?api=1&query=Sheger+Building+Namibia+Street+Bole+Addis+Ababa"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sheger Building, Office 701, Namibia St, Bole
        </a>
      </p>{" "}
    </div>
  );
}
