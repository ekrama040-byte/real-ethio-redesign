import FooterArrowIcon from "@/components/icons/FooterArrowIcon";

export type SiteMenuItemProps = {
  link: string;
  text: string;
};

export default function SiteMenuItem({ link, text }: SiteMenuItemProps) {
  return (
    <li>
      <a className="footer__link footer__link--caps" href={link} target="_blank" rel="noopener noreferrer">
        <span data-module="reveal" data-duration="0.8" data-when="cue" data-cue="menu:0.5" data-delay="0.33">
          {text}
        </span>
        <FooterArrowIcon />
      </a>
    </li>
  );
}
