"use client";

import { useEffect, useRef, useState } from "react";
import { RESUME_URL, type Locale } from "@/content";
import type { Content } from "@/content/types";
import { Button, LocaleSwitch } from "@/shared/ui";
import { CloseIcon, MenuIcon } from "@/shared/ui/icons";
import styles from "./Header.module.scss";

interface HeaderProps {
  nav: Content["nav"];
  ui: Content["ui"];
  locale: Locale;
}

const Header = ({ nav, ui, locale }: HeaderProps) => {
  const [hidden, setHidden] = useState(false);
  const [shadow, setShadow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY < 50) {
        setHidden(false);
        setShadow(false);
      } else if (currentY > lastScrollY.current && currentY > 100) {
        setHidden(true);
      } else if (currentY < lastScrollY.current) {
        setHidden(false);
        setShadow(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const headerClasses = [
    styles.header,
    hidden && styles.hidden,
    shadow && styles.shadow,
  ]
    .filter(Boolean)
    .join(" ");
  const overlayClasses = [styles.overlay, menuOpen && styles.overlayVisible]
    .filter(Boolean)
    .join(" ");
  const menuClasses = [styles.menu, menuOpen && styles.menuOpen]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClasses}>
        <div className={styles.inner}>
          <a href="#hero" className={styles.logo} aria-label={ui.toTop}>
            AP
          </a>
          <nav className={styles.nav} aria-label={ui.mainNav}>
            <ul className={styles.navList}>
              {nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={styles.navLink}>
                    <span className={styles.navNum}>{link.num}</span>{" "}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <LocaleSwitch locale={locale} switchLabel={ui.switchLocale} />
            <Button href={RESUME_URL} variant="outline">
              {ui.resume}
            </Button>
          </nav>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      <div
        className={overlayClasses}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />
      <div id="mobile-menu" className={menuClasses}>
        <ul className={styles.menuList}>
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={styles.menuLink}
                onClick={() => setMenuOpen(false)}
              >
                <span className={styles.menuNum}>{link.num}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <LocaleSwitch locale={locale} switchLabel={ui.switchLocale} />
        <Button href={RESUME_URL} variant="outline">
          {ui.resume}
        </Button>
      </div>
    </>
  );
};

export default Header;
