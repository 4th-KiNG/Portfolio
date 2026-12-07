"use client";

import type { Experience as ExperienceItem } from "@/content/types";
import { Section, Tabs, TextLink, type TabItem } from "@/shared/ui";
import styles from "./Experience.module.scss";

interface ExperienceProps {
  title: string;
  items: ExperienceItem[];
  ariaLabel: string;
}

const Experience = ({ title, items, ariaLabel }: ExperienceProps) => {
  const tabItems: TabItem[] = items.map((exp, index) => ({
    id: `exp-${index}`,
    label: exp.company,
  }));

  return (
    <Section id="experience" num="03." title={title}>
      <Tabs items={tabItems} ariaLabel={ariaLabel}>
        {(activeId) => {
          const activeExp = items[tabItems.findIndex((item) => item.id === activeId)];
          if (!activeExp) return null;

          return (
            <div className={styles.panel}>
              <h3 className={styles.heading}>
                {activeExp.role}{" "}
                <span className={styles.company}>
                  @ {activeExp.site ? (
                    <TextLink href={activeExp.site}>{activeExp.company}</TextLink>
                  ) : (
                    activeExp.company
                  )}
                </span>
              </h3>
              <p className={styles.period}>{activeExp.period}</p>
              <ul className={styles.bullets}>
                {activeExp.bullets.map((bullet) => (
                  <li key={bullet} className={styles.bullet}>
                    {bullet}
                  </li>
                ))}
              </ul>
              <ul className={styles.stack}>
                {activeExp.stack.map((item) => (
                  <li key={item} className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        }}
      </Tabs>
    </Section>
  );
};

export default Experience;
