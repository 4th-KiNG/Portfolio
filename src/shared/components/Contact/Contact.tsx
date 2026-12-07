import type { Content } from "@/content/types";
import { Section } from "@/shared/ui";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.scss";

interface ContactProps {
  title: string;
  contact: Content["contact"];
}

const Contact = ({ title, contact }: ContactProps) => (
  <Section
    id="contact"
    num="05."
    title={title}
    variant="label"
    className={styles.section}
  >
    <h3 className={styles.heading}>{contact.heading}</h3>
    <p className={styles.text}>{contact.text}</p>
    <ContactForm contact={contact} />
  </Section>
);

export default Contact;
