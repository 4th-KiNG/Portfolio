"use client";

import { useId } from "react";
import type { InputHTMLAttributes } from "react";
import styles from "./Input.module.scss";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input = ({ label, id, className, ...props }: InputProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const classes = [styles.input, className].filter(Boolean).join(" ");

  return (
    <div className={styles.wrapper}>
      <label htmlFor={inputId} className={styles.visuallyHidden}>
        {label}
      </label>
      <input id={inputId} className={classes} {...props} />
    </div>
  );
};

export default Input;
