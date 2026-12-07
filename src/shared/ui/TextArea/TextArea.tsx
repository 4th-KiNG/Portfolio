"use client";

import { useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import styles from "./TextArea.module.scss";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const TextArea = ({ label, id, className, ...props }: TextAreaProps) => {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const classes = [styles.textarea, className].filter(Boolean).join(" ");

  return (
    <div className={styles.wrapper}>
      <label htmlFor={textareaId} className={styles.visuallyHidden}>
        {label}
      </label>
      <textarea id={textareaId} className={classes} {...props} />
    </div>
  );
};

export default TextArea;
