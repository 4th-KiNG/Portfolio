import { EMAIL } from "@/content";
import styles from "./ContactRail.module.scss";

const ContactRail = () => (
  <div className={styles.rail}>
    <a href={`mailto:${EMAIL}`} className={styles.link}>
      {EMAIL}
    </a>
    <div className={styles.line} />
  </div>
);

export default ContactRail;
