import type { ReactNode } from "react";
import Reveal from "../Reveal/Reveal";
import styles from "./Section.module.scss";

interface SectionProps {
  id: string;
  num: string;
  title: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "label";
}

const Section = ({ id, num, title, children, className, variant = "default" }: SectionProps) => {
  const classes = [styles.section, className].filter(Boolean).join(" ");
  const headingClasses = [styles.heading, variant === "label" && styles.headingLabel]
    .filter(Boolean)
    .join(" ");
  const titleClasses = [styles.title, variant === "label" && styles.titleLabel]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} className={classes}>
      <Reveal className={headingClasses}>
        <h2 className={titleClasses}>
          <span>{num}</span> {title}
        </h2>
      </Reveal>
      <Reveal delay={100}>{children}</Reveal>
    </section>
  );
};

export default Section;
