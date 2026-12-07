import Image from "next/image";
import { me } from "@/assets/images";
import type { Content } from "@/content/types";
import { Section } from "@/shared/ui";
import styles from "./About.module.scss";

const HIGHLIGHT_TERMS = [
  "React Flow",
  "React",
  "TypeScript",
  "Next.js",
  "NestJS",
  "Node.js",
  "Apache Kafka",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Kubernetes",
];

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlightPattern = new RegExp(
  `(${[...HIGHLIGHT_TERMS]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|")})`,
  "g",
);

const highlightText = (text: string) =>
  text
    .split(highlightPattern)
    .map((part, index) =>
      HIGHLIGHT_TERMS.includes(part) ? (
        <span key={`${part}-${index}`} className={styles.highlight}>
          {part}
        </span>
      ) : (
        part
      ),
    );

interface AboutProps {
  title: string;
  name: string;
  about: Content["about"];
}

const About = ({ title, name, about }: AboutProps) => (
  <Section id="about" num="01." title={title}>
    <div className={styles.grid}>
      <div className={styles.text}>
        {about.paragraphs.map((paragraph, index) => (
          <p key={index}>{highlightText(paragraph)}</p>
        ))}
      </div>
      <div className={styles.photoWrap}>
        <div className={styles.imageWrap}>
          <Image src={me} alt={name} className={styles.image} />
        </div>
      </div>
    </div>
  </Section>
);

export default About;
