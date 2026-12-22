import type ru from "./ru.json";

export const languages = { ru: "Русский", en: "English", ka: "ქართული" };
export type Locale = keyof typeof languages;
export type Messages = typeof ru;
export const languageCookie = "ke-fitness-language";
export const locales = Object.keys(languages) as Locale[];
export type Topic = keyof Messages["pages"];
