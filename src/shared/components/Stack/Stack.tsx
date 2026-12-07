import dynamic from "next/dynamic";
import type { StackGroup } from "@/content/types";
import { Section } from "@/shared/ui";
import styles from "./Stack.module.scss";

const Sandbox = dynamic(() => import("../Sandbox/Sandbox"), { ssr: false });

interface StackProps {
  title: string;
  groups: StackGroup[];
}

const Stack = ({ title, groups }: StackProps) => (
  <Section id="stack" num="02." title={title}>
    <div className={styles.grid}>
      <Sandbox />
      <div className={styles.groups}>
        {groups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ul className={styles.skills}>
              {group.skills.map((skill) => (
                <li key={skill} className={styles.skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

export default Stack;
