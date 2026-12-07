"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/shared/hooks";
import styles from "./Reveal.module.scss";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const Reveal = ({ children, delay = 0, className }: RevealProps) => {
  const [ref, isRevealed] = useReveal<HTMLDivElement>();
  const classes = [styles.reveal, isRevealed && styles.revealed, className]
    .filter(Boolean)
    .join(" ");
  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return (
    <div ref={ref} className={classes} style={style}>
      {children}
    </div>
  );
};

export default Reveal;
