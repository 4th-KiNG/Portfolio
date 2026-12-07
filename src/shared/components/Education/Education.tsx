import type { Content } from "@/content/types";
import { Section, TextLink } from "@/shared/ui";
import styles from "./Education.module.scss";

interface EducationProps {
  title: string;
  education: Content["education"];
}

const Education = ({ title, education }: EducationProps) => (
  <Section id="education" num="04." title={title}>
    <div className={styles.content}>
      {education.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <ul className={styles.documents}>
        <li>
          <TextLink href="/term-paper-ru.pdf">{education.paperLabel}</TextLink>
        </li>
        <li>
          <TextLink href="/supervisor-review-ru.pdf">{education.reviewLabel}</TextLink>
        </li>
      </ul>
    </div>
  </Section>
);

export default Education;
