export const stockholmRates = [
  { id: "single", price: 350 },
  { id: "pack-8", price: 2600 },
  { id: "pack-12", price: 3600 },
] as const;

export type StockholmRateId = (typeof stockholmRates)[number]["id"];

export function formatStockholmPrice(price: number) {
  return new Intl.NumberFormat("ru-RU").format(price);
}
