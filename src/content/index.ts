import { en } from "./en";
import { ru } from "./ru";
import type { Content } from "./types";

export const LOCALES = ["ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);
export const getContent = (locale: Locale): Content => (locale === "ru" ? ru : en);

export type { Content } from "./types";
export * from "./shared";
