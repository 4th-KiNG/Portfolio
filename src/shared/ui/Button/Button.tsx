import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.scss";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "outline" | "raised";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

const Button = ({
  children,
  href,
  variant = "outline",
  type = "button",
  disabled,
  onClick,
  className,
}: ButtonProps) => {
  const classes = [styles[variant], disabled && styles.disabled, className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    if (href.startsWith("http") || href.endsWith(".pdf")) {
      return (
        <a href={href} target="_blank" rel="noreferrer noopener" className={classes} onClick={onClick}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default Button;
