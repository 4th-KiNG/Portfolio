"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";
import type { Content } from "@/content/types";
import { Button, Reveal } from "@/shared/ui";
import { useMediaQuery } from "@/shared/hooks";
import styles from "./Hero.module.scss";

interface HeroProps {
  profile: Content["profile"];
  ctaLabel: string;
}

const Hero = ({ profile, ctaLabel }: HeroProps) => {
  const typedRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );

  useEffect(() => {
    if (prefersReducedMotion || !typedRef.current) return;

    const typed = new Typed(typedRef.current, {
      strings: [...profile.heroLines],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1800,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    return () => typed.destroy();
  }, [prefersReducedMotion, profile.heroLines]);

  return (
    <section id="hero" className={styles.hero}>
      <Reveal delay={0}>
        <p className={styles.intro}>{profile.heroIntro}</p>
      </Reveal>
      <Reveal delay={100}>
        <h1 className={styles.name}>{profile.name}.</h1>
      </Reveal>
      <Reveal delay={200}>
        <h2 className={styles.sub}>
          {prefersReducedMotion ? (
            profile.heroLines[0]
          ) : (
            <span ref={typedRef} />
          )}
        </h2>
      </Reveal>
      <Reveal delay={300}>
        <p className={styles.text}>{profile.heroText}</p>
      </Reveal>
      <Reveal delay={400} className={styles.buttons}>
        <Button href="#contact" variant="raised" className={styles.cta}>
          {ctaLabel}
        </Button>
      </Reveal>
    </section>
  );
};

export default Hero;
