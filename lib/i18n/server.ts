import { cookies } from "next/headers";
import { cache } from "react";
import { languageCookie, locales, type Locale, type Messages } from ".";
import ru from "./ru.json";
import en from "./en.json";
import ka from "./ka.json";

const translations: Record<Locale, Messages> = { ru, en, ka };

// The automation identifies each service by its original Russian name.
const planNames = {
  stockholm: ru.stockholm.title,
  start: ru.online.start.name,
  full: ru.online.full.name,
  quarter: ru.online.quarter.name,
  workout: ru.programs.workout.name,
  nutrition: ru.programs.nutrition.name,
};

export const getLanguage = cache(async () => {
  const saved = (await cookies()).get(languageCookie)?.value;
  const locale = locales.find((code) => code === saved) ?? "ru";
  return { locale, t: translations[locale], planNames, rateNames: ru.stockholm.rates };
});

export type LanguageData = Awaited<ReturnType<typeof getLanguage>>;
export type Plan = keyof typeof planNames;
