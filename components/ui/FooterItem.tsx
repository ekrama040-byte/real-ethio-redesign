import FooterArrowIcon from "@/components/icons/FooterArrowIcon";

export type FooterItemProps = {
  link: string;
  label: string;
};

export default function FooterItem({ link, label }: FooterItemProps) {
  return (
    <li>
      <a className="footer__link footer__link--caps" href={link} target="_blank" rel="noopener noreferrer">
        {label}
        <FooterArrowIcon />
      </a>
    </li>
  );
}
