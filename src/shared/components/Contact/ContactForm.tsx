"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Content } from "@/content/types";
import { Button, Input, TextArea } from "@/shared/ui";
import { sendContactForm } from "@/lib/email";
import styles from "./Contact.module.scss";

type Status = "idle" | "sending" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialValues = { username: "", useremail: "", message: "" };

interface ContactFormProps {
  contact: Content["contact"];
}

const ContactForm = ({ contact }: ContactFormProps) => {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange =
    (field: keyof typeof initialValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!values.username.trim() || !values.message.trim()) {
      setStatus("error");
      setErrorMessage(contact.errorFields);
      return;
    }

    if (!EMAIL_PATTERN.test(values.useremail)) {
      setStatus("error");
      setErrorMessage(contact.errorEmail);
      return;
    }

    setStatus("sending");

    try {
      await sendContactForm(values);
      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setErrorMessage(contact.errorSend);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        label={contact.namePlaceholder}
        name="username"
        placeholder={contact.namePlaceholder}
        autoComplete="name"
        required
        value={values.username}
        onChange={handleChange("username")}
      />
      <Input
        label={contact.emailPlaceholder}
        name="useremail"
        type="email"
        placeholder={contact.emailPlaceholder}
        autoComplete="email"
        required
        value={values.useremail}
        onChange={handleChange("useremail")}
      />
      <TextArea
        label={contact.messagePlaceholder}
        name="message"
        placeholder={contact.messagePlaceholder}
        required
        value={values.message}
        onChange={handleChange("message")}
      />
      <Button type="submit" variant="raised" disabled={status === "sending"}>
        {status === "sending" ? contact.sending : contact.submit}
      </Button>
      {status === "success" && (
        <p role="status" aria-live="polite" className={styles.success}>
          {contact.success}
        </p>
      )}
      {status === "error" && (
        <p role="status" aria-live="polite" className={styles.error}>
          {errorMessage}
        </p>
      )}
    </form>
  );
};

export default ContactForm;
