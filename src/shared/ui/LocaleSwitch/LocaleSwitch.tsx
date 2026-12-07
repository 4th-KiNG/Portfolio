"use client";

import Link from "next/link";
import { LOCALES, type Locale } from "@/content";
import styles from "./LocaleSwitch.module.scss";

interface LocaleSwitchProps {
  locale: Locale;
  switchLabel: string;
  className?: string;
}

const LocaleSwitch = ({ locale, switchLabel, className }: LocaleSwitchProps) => (
  <div className={[styles.switch, className].filter(Boolean).join(" ")}>
    {LOCALES.map((item, index) => {
      const isActive = item === locale;

      return (
        <span key={item} className={styles.item}>
          {index > 0 && <span className={styles.divider}>/</span>}
          <Link
            href={`/${item}`}
            hrefLang={item}
            lang={item}
            aria-label={isActive ? undefined : switchLabel}
            aria-current={isActive ? "true" : undefined}
            className={[styles.link, isActive && styles.active].filter(Boolean).join(" ")}
          >
            {item.toUpperCase()}
          </Link>
        </span>
      );
    })}
  </div>
);

export default LocaleSwitch;
