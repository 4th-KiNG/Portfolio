import type { ComponentType, SVGProps } from "react";
import { RESUME_URL, socials } from "@/content";
import type { Content, SocialIconName } from "@/content/types";
import { TextLink } from "@/shared/ui";
import { LinkedInIcon, MailIcon } from "@/shared/ui/icons";
import styles from "./Footer.module.scss";

const iconMap: Record<SocialIconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedInIcon,
  mail: MailIcon,
};

const currentYear = new Date().getFullYear();

interface FooterProps {
  ui: Content["ui"];
  name: string;
  location: string;
}

const Footer = ({ ui, name, location }: FooterProps) => (
  <footer className={styles.footer}>
    <ul className={styles.socials}>
      {socials.map((social) => {
        const Icon = iconMap[social.icon];
        const isExternal = social.href.startsWith("http");

        return (
          <li key={social.href}>
            <a
              href={social.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer noopener" : undefined}
              aria-label={social.label}
              className={styles.link}
            >
              <Icon width={20} height={20} />
            </a>
          </li>
        );
      })}
    </ul>
    <p>{location}</p>
    <p>
      {ui.builtWith} · © {currentYear} {name}
    </p>
    <TextLink href={RESUME_URL}>{ui.resume}</TextLink>
  </footer>
);

export default Footer;
