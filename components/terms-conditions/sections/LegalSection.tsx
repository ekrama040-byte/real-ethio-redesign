import LegalItem2 from "@/components/terms-conditions/ui/LegalItem2";
import LegalItem, { type LegalItemProps } from "@/components/ui/LegalItem";
import legalItemsContent from "@/content/terms-conditions-legal-items.json";
import legalItems2Content from "@/content/terms-conditions-legal-items2.json";

const legalItems = legalItemsContent as LegalItemProps[];

const legalItems2 = legalItems2Content as LegalItemProps[];

export default function LegalSection() {
  return (
    <section className="section legal" data-nav-tone="dark" aria-labelledby="legal-title">
      <div className="container legal__grid">
        <h1
          className="legal__title t-3xl t-headline"
          id="legal-title"
          data-module="reveal"
          data-when="load"
          data-delay="0.15"
        >
          {"Terms & Conditions"}
        </h1>
        <ol className="legal__list">
          <li className="legal__item">
            <div className="legal__head">
              <span className="legal__num" aria-hidden="true" data-module="reveal" data-reveal="self" data-y="16">
                01
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                About These Terms
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                These terms apply to your use of this website, operated by Real Ethio. By using the website you agree
                to them. If you do not agree, please do not use the website.
              </p>
            </div>
          </li>
          {legalItems.map((item, i) => (
            <LegalItem key={i} {...item} />
          ))}
          <LegalItem2
            text="07"
            title="Enquiries and Registrations"
            description="Information you provide when you make an enquiry or register your interest is handled in line with our "
            link="/privacy-policy"
            label="Privacy Policy"
            description2=". Registering your interest does not reserve a property or create any obligation for you or for Real Ethio."
          />
          {legalItems2.map((item, i) => (
            <LegalItem key={i} {...item} />
          ))}
          <LegalItem2
            text="12"
            title="Contact Us"
            description="If you have any questions about these terms, contact us at "
            link="mailto:info@realethio.com"
            label="info@realethio.com"
            description2="."
          />
        </ol>{" "}
      </div>
    </section>
  );
}
