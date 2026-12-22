import type { Locale } from "./i18n";

export type SiteMode = "stockholm" | "online" | "tbilisi";

// Единственный переключатель. После изменения пересоберите сайт.
export const siteMode: SiteMode = "stockholm";

type Localized = Record<Locale, string>;
type TbilisiRate = {
  id: string;
  title: Localized;
  short: Localized;
  term?: Localized;
  // Можно указать одну валюту или обе. Конвертации по курсу нет.
  prices: { GEL: number; EUR?: number } | { GEL?: number; EUR: number };
};

export const tbilisi: {
  venues: Localized[];
  conditions: Localized[];
  rates: TbilisiRate[];
} = {
  venues: [],
  conditions: [],
  rates: [],
};

// Не показываем ссылку, пока не задан подтверждённый номер с кодом страны.
export const whatsappNumber: string = "";
