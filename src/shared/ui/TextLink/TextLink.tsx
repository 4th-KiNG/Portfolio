import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./TextLink.module.scss";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

const TextLink = ({ href, children, className }: TextLinkProps) => {
  const classes = [styles.link, className].filter(Boolean).join(" ");
  if (href.startsWith("http") || href.endsWith(".pdf")) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
};

export default TextLink;
