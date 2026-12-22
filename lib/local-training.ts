import type { Locale, Messages } from "./i18n";
import { tbilisi } from "./site-config";

const stockholmRates = [
  { id: "single", price: 350 },
  { id: "pack-8", price: 2600 },
  { id: "pack-12", price: 3600 },
] as const;

export type LocalRate = {
  id: string;
  title: string;
  short: string;
  term?: string;
  amounts: { amount: string; currency: string }[];
  // Keep the original Russian rate description in the webhook.
  selection: string;
};

const formatPrice = (value: number) => new Intl.NumberFormat("ru-RU").format(value);

export function stockholmPricing(messages: Messages, ru: Messages): LocalRate[] {
  return stockholmRates.map(({ id, price }) => {
    const original = ru.stockholm.rates[id];
    const amount = formatPrice(price);
    return {
      id, ...messages.stockholm.rates[id], amounts: [{ amount, currency: "SEK" }],
      selection: `Тариф: ${original.title} — ${amount} SEK (${original.term}).`,
    };
  });
}

export function tbilisiPricing(locale: Locale): LocalRate[] {
  return tbilisi.rates.map(({ id, title, short, term, prices }) => {
    const amounts = Object.entries(prices).map(([currency, value]) => ({
      amount: formatPrice(value), currency: currency === "EUR" ? "€" : currency,
    }));
    const price = amounts.map(({ amount, currency }) => `${amount} ${currency}`).join(" / ");
    return {
      id, title: title[locale], short: short[locale], term: term?.[locale], amounts,
      selection: `Тариф: ${title.ru} — ${price}${term ? " (" + term.ru + ")" : ""}.`,
    };
  });
}
