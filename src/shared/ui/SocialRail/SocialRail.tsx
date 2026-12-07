import type { ComponentType, SVGProps } from "react";
import { socials } from "@/content";
import type { SocialIconName } from "@/content/types";
import { LinkedInIcon, MailIcon } from "@/shared/ui/icons";
import styles from "./SocialRail.module.scss";

const iconMap: Record<SocialIconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedInIcon,
  mail: MailIcon,
};

const SocialRail = () => (
  <div className={styles.rail}>
    <ul className={styles.list}>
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
    <div className={styles.line} />
  </div>
);

export default SocialRail;
