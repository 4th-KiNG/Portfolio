"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useMediaQuery } from "@/shared/hooks";
import styles from "./Tabs.module.scss";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  items: TabItem[];
  children: (activeId: string) => ReactNode;
  ariaLabel: string;
}

const Tabs = ({ items, children, ariaLabel }: TabsProps) => {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const [indicator, setIndicator] = useState({ offset: 0, size: 0 });
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isHorizontal = useMediaQuery("(max-width: 600px)");
  const baseId = useId();

  const activeIndex = items.findIndex((item) => item.id === activeId);

  useLayoutEffect(() => {
    const node = buttonRefs.current[activeIndex];
    if (!node) return;

    const updateIndicator = () => {
      if (isHorizontal) {
        setIndicator({ offset: node.offsetLeft, size: node.offsetWidth });
      } else {
        setIndicator({ offset: node.offsetTop, size: node.offsetHeight });
      }
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeIndex, isHorizontal, items.length]);

  const focusTab = (index: number) => {
    const item = items[index];
    if (!item) return;
    setActiveId(item.id);
    buttonRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const lastIndex = items.length - 1;
    const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
    const prevKey = isHorizontal ? "ArrowLeft" : "ArrowUp";

    if (event.key === nextKey) {
      event.preventDefault();
      focusTab(activeIndex === lastIndex ? 0 : activeIndex + 1);
    } else if (event.key === prevKey) {
      event.preventDefault();
      focusTab(activeIndex === 0 ? lastIndex : activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(lastIndex);
    }
  };

  const indicatorStyle = isHorizontal
    ? { width: indicator.size, transform: `translateX(${indicator.offset}px)` }
    : { height: indicator.size, transform: `translateY(${indicator.offset}px)` };

  return (
    <div className={styles.tabs}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation={isHorizontal ? "horizontal" : "vertical"}
        className={styles.list}
      >
        <div className={styles.track} />
        <div className={styles.indicator} style={indicatorStyle} />
        {items.map((item, index) => {
          const isActive = item.id === activeId;

          return (
            <button
              key={item.id}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              className={[styles.tab, isActive && styles.active].filter(Boolean).join(" ")}
              onClick={() => setActiveId(item.id)}
              onKeyDown={handleKeyDown}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-${activeId}`}
        aria-labelledby={`${baseId}-tab-${activeId}`}
        className={styles.panel}
      >
        {children(activeId)}
      </div>
    </div>
  );
};

export default Tabs;
