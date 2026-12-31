import FooterArrowIcon from "@/components/icons/FooterArrowIcon";

export type FooterItemProps = {
  link: string;
  label: string;
};

export default function FooterItem({ link, label }: FooterItemProps) {
  return (
    <li className="max-lg:flex-none">
      <a className="relative inline-flex items-center gap-4.5 text-fluid-base leading-[1.25] uppercase max-lg:gap-[0.3rem] max-lg:text-fluid-sm max-lg:whitespace-nowrap underline-grow" href={link} target="_blank" rel="noopener noreferrer">
        {label}
        <FooterArrowIcon />
      </a>
    </li>
  );
}
